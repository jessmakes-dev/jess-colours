// Jess's Colours weather helper.
// Gets the Bureau of Meteorology forecast for the app, for where Jess is or a chosen city.
const APP = "https://jessmakes-dev.github.io";
const BOM = "https://api.weather.bom.gov.au/v1";
const PLACES = {
  melbourne: [-37.81, 144.96], sydney: [-33.87, 151.21], brisbane: [-27.47, 153.03],
  perth: [-31.95, 115.86], adelaide: [-34.93, 138.6], hobart: [-42.88, 147.33],
  canberra: [-35.28, 149.13], darwin: [-12.46, 130.84]
};
const B32 = "0123456789bcdefghjkmnpqrstuvwxyz";

function geohash(lat, lon, len) {
  let latR = [-90, 90], lonR = [-180, 180], out = "", bit = 0, ch = 0, even = true;
  while (out.length < len) {
    const r = even ? lonR : latR, v = even ? lon : lat, mid = (r[0] + r[1]) / 2;
    if (v >= mid) { ch = ch * 2 + 1; r[0] = mid; } else { ch = ch * 2; r[1] = mid; }
    even = !even;
    if (++bit === 5) { out += B32[ch]; bit = 0; ch = 0; }
  }
  return out;
}

async function bom(path) {
  const r = await fetch(BOM + path, {
    headers: { "Accept": "application/json", "User-Agent": "Mozilla/5.0 (Jess's Colours weather helper)" },
    cf: { cacheTtl: 900, cacheEverything: true }
  });
  if (!r.ok) throw new Error("Bureau replied " + r.status + " for " + path);
  return r.json();
}

function reply(body, status, origin) {
  const h = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
  if (origin === APP) { h["Access-Control-Allow-Origin"] = APP; h["Vary"] = "Origin"; }
  return new Response(JSON.stringify(body, null, 2), { status, headers: h });
}

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return reply({}, 204, origin);
    try {
      const u = new URL(request.url);
      const place = (u.searchParams.get("place") || "").toLowerCase();
      let lat, lon;
      if (PLACES[place]) [lat, lon] = PLACES[place];
      else {
        lat = Math.round(parseFloat(u.searchParams.get("lat")) * 100) / 100;
        lon = Math.round(parseFloat(u.searchParams.get("lon")) * 100) / 100;
      }
      if (!isFinite(lat) || !isFinite(lon)) return reply({ ok: false, error: "Add ?place=melbourne or ?lat=..&lon=.." }, 400, origin);

      let gh = geohash(lat, lon, 7), name = null, state = null;
      try {
        const found = await bom("/locations?search=" + lat + "," + lon);
        const first = found.data && found.data[0];
        if (first && first.geohash) { gh = first.geohash; name = first.name; state = first.state; }
      } catch (e) { /* fall back to the grid point's forecast */ }

      const fc = await bom("/locations/" + gh.slice(0, 6) + "/forecasts/daily");
      const days = (fc.data || []).slice(0, 3).map(d => {
        const local = new Date(new Date(d.date).getTime() + 12 * 3600e3).toISOString().slice(0, 10);
        return {
          date: local,
          max: d.temp_max ?? null,
          min: d.temp_min ?? null,
          rainChance: d.rain ? d.rain.chance ?? null : null,
          rainMin: d.rain && d.rain.amount ? d.rain.amount.min ?? null : null,
          rainMax: d.rain && d.rain.amount ? d.rain.amount.max ?? null : null,
          summary: d.short_text || null,
          details: d.extended_text || null
        };
      });
      if (!days.length) throw new Error("The Bureau sent no forecast days");
      return reply({
        ok: true,
        source: "Bureau of Meteorology",
        place: name || (PLACES[place] ? place[0].toUpperCase() + place.slice(1) : "Your area"),
        state,
        issued: fc.metadata ? fc.metadata.issue_time || null : null,
        fetched: new Date().toISOString(),
        days
      }, 200, origin);
    } catch (e) {
      return reply({ ok: false, error: String(e.message || e) }, 502, origin);
    }
  }
};

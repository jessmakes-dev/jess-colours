/* Jess's Colours: interactive version of Jess's Colour Playbook. */
{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem("jcp." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("jcp." + k, JSON.stringify(v)); } catch (e) {} }
};
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const INK = "#17121E", PINK = "#F4DCE6", BLUE = "#DCE8F5", LILAC = "#E8DEF1", WHITE = "#FFFFFF";
const img = (n, alt = "", extra = "") => `<img class="sticker" src="img/${n}.webp" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}>`;
const HEART = `<svg class="heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="#C2185B" stroke="#17121E" stroke-width="1.6"/></svg>`;
const TICK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6" fill="none" stroke="#17121E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* ---------- palette ---------- */
const groups = [
  { id: "neutrals", title: "Everyday neutrals", hint: "build on these", items: [["Black","#111014"],["Charcoal","#3A3D42"],["Navy","#1B2A4A"],["Espresso","#3B2A26"],["Optic white","#FFFFFF"]],
    say: "An everyday neutral. Build the outfit on it." },
  { id: "jewels", title: "Jewel tones", hint: "everyday colour", items: [["Burgundy","#6E1530"],["Black cherry","#4A0E1F"],["Plum","#5B2A6E"],["Aubergine","#3D1F3A"],["Forest green","#1F4D3A"],["Deep teal","#0E4D58"]],
    say: "A jewel tone: your everyday colour. Lovely in a knit, top or scarf near your face." },
  { id: "pops", title: "Little pops + icy lights", hint: "small doses", items: [["Emerald","#00805A"],["Sapphire","#0F3D8C"],["Blue-red","#B3122E"],["Fuchsia","#C2185B"],["Icy pink","#F4DCE6"],["Icy blue","#DCE8F5"]],
    say: "A little pop or icy light. Use it in small doses: a scarf, neckline, bag, lip or nail." },
  { id: "nopes", title: "The nope list", hint: "keep away from the face", items: [["Camel","#C19A6B"],["Beige","#DCC9A8"],["Cream","#F3E9D2"],["Mustard","#D4A017"],["Orange","#E87722"],["Rust","#B7472A"],["Olive","#6B6B2A"]],
    say: "On the nope list for beside your face. Nope does not mean never: trousers, shoes and bags are fine." }
];
const P = {}; groups.forEach(g => g.items.forEach(([n, h]) => P[n] = { name: n, hex: h, group: g }));
const EASY = ["Burgundy", "Plum", "Forest green", "Deep teal"];
let mine = store.get("two", []).filter(n => EASY.includes(n));

const ROT = [-2, 2, 0, -1, 1, 2, -2];
const chip = (n, i = 0, opts = {}) => { const c = P[n]; return `<button class="chip ${c.group.id === "nopes" ? "nope" : ""}" data-sw="${esc(n)}" style="--sw:${c.hex};--r:${opts.r ?? ROT[i % 7]}deg" aria-label="${esc(n)} ${c.hex}">${HEART}<span class="sw"></span><b>${esc(n)}</b>${opts.nohex ? "" : `<small>${c.hex}</small>`}</button>`; };
const dots = names => `<div class="dots">${names.map(n => `<span class="dot" style="--sw:${P[n] ? P[n].hex : n}" title="${esc(n)}"></span>`).join("")}</div>`;
const note = (t, b, c = PINK, r = -1, cls = "") => `<div class="note ${cls}" style="--c:${c};--r:${r}deg">${t ? `<h3>${esc(t)}</h3>` : ""}${b.split("\n").map(p => `<p>${esc(p)}</p>`).join("")}</div>`;
const label = (t, c = BLUE, r = -2) => `<span class="label" style="--c:${c};--r:${r}deg">${esc(t)}</span>`;
const TILE_C = ["#6E1530", "#1B2A4A", "#5B2A6E", "#1F4D3A", "#0E4D58"];
const tiles = (word, s = 46) => `<div class="tiles" role="img" aria-label="${esc(word)}" style="--n:${word.length}">${[...word].map((ch, i) => ch === " " ? `<span class="tile gap" style="--s:${s}px"></span>` : `<span class="tile" aria-hidden="true" style="--s:${s}px;--c:${TILE_C[i % 5]};--r:${[-5,3,-2,4,0][i % 5]}deg;--y:${[0,3,-2,2,-1][i % 5]}px">${esc(ch)}</span>`).join("")}</div>`;
const head = (t, sub) => `<a class="back" href="#home"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>Home</a><div class="kicker">JESS'S COLOUR PLAYBOOK</div><h1 class="title">${esc(t)}</h1>${sub ? `<p class="sub">${esc(sub)}</p>` : ""}`;
const foot = `<div class="foot"><span>Rich, dark and cool. Black is my signature.</span></div>`;

/* ---------- outfits ---------- */
const recipes = [
  { id: "blackout", name: "The blackout", grp: "Easy days", img: "jess-1", items: ["Black puffer","Black knit","Dark jeans","Black Sambas","Silver watch + necklace"], cols: ["Black","Navy"], occ: "off" },
  { id: "burgundy", name: "Burgundy switch", grp: "Easy days", img: "jess-2", items: ["Burgundy knit","Black wide-leg pants","Black ankle boots","Silver details"], cols: ["Burgundy","Black"], occ: "off" },
  { id: "navywhite", name: "Navy + white", grp: "Cool contrast", img: "jess-3", items: ["Navy jumper","Optic white tee","Dark jeans","White low-top Converse"], cols: ["Navy","Optic white"], occ: "off" },
  { id: "plum", name: "Plum day", grp: "Cool contrast", img: "jess-4", items: ["Plum knit","Charcoal trousers","Black boots","Your silver watch"], cols: ["Plum","Charcoal","Black"], occ: "off" },
  { id: "forest", name: "Forest + black", grp: "Rich colour", img: "jess-5", items: ["Forest green knit","Black jeans","Black Sambas","Silver necklace"], cols: ["Forest green","Black"], occ: "off" },
  { id: "teal", name: "Deep teal day", grp: "Rich colour", img: "jess-6", items: ["Deep teal knit","Black relaxed pants","White Converse","Silver details"], cols: ["Deep teal","Black","Optic white"], occ: "off" },
  { id: "scarf", name: "Scarf switch", grp: "Small switches", img: "jess-7", items: ["Black puffer","Black knit","Burgundy scarf","Dark jeans","Black Sambas"], cols: ["Black","Burgundy"], occ: "off" },
  { id: "icy", name: "Icy blue switch", grp: "Small switches", img: "jess-8", items: ["Navy jumper","Icy blue tee","Dark jeans","White Converse","Silver details"], cols: ["Navy","Icy blue"], occ: "off" }
];
const occasions = [
  { occ: "work", title: "Outfits / work days", sub: "Adjust the polish to your workplace. Keep comfort in the formula.", img: "jess-17",
    tip: "Your silver watch and necklace finish the outfit. Repeat a favourite rich colour in your bag or scarf, or keep the whole look dark and crisp.",
    looks: [["Crisp + easy","Optic white shirt + navy trousers + black loafers. Add a charcoal layer.",["Optic white","Navy","Charcoal"]],["Colour in the knit","Burgundy fine knit + black wide-leg pants + black boots.",["Burgundy","Black"]],["Softer contrast","Plum cardigan + black top + charcoal trousers + comfortable flats.",["Plum","Black","Charcoal"]]] },
  { occ: "off", title: "Outfits / off-duty Jess", sub: "Coffee, errands, a walk, or a relaxed catch-up.", img: "jess-18",
    tip: "Keep the shoes comfortable. Swap in boots or another pair you love, and add or remove a cardigan as the day changes.",
    looks: [["Coffee + cardigan","Forest cardigan + optic white tee + dark jeans + white Converse.",["Forest green","Optic white","Navy"]],["The quick switch","Black tee + relaxed navy pants + Sambas. Add a teal overshirt.",["Black","Navy","Deep teal"]],["One-piece easy","Deep-teal midi dress + flats or sandals; denim jacket if needed.",["Deep teal","Navy"]]] },
  { occ: "dinner", title: "Outfits / dinner + going out", sub: "A little texture, a good shape, and the same colours you already enjoy.", img: "jess-19",
    tip: "Satin, ribbing, a dark floral print or a shaped neckline can add interest without bright colour. Wear the version that feels like you; a Coke fits the relaxed mood too.",
    looks: [["Burgundy after dark","Draped burgundy top + black wide-leg trousers + black ankle boots.",["Burgundy","Black"]],["The dark dress","Black or aubergine midi dress + silver details + boots or dressy flats.",["Black","Aubergine"]],["Easy but elevated","Black cherry blouse + dark jeans + black boots. Add a navy coat.",["Black cherry","Navy","Black"]]] }
];
const grpSub = { "Easy days": "Comfort first. Each formula has one clear colour job.", "Cool contrast": "The same relaxed wardrobe, with a different colour doing the work.", "Rich colour": "Use these as alternatives, not a shopping list.", "Small switches": "A scarf or neckline can be the only thing that changes." };
const OCC_NAME = { work: "Work day", off: "Off-duty", dinner: "Dinner + going out" };
const allLooks = [
  ...recipes.map(r => ({ ...r, kind: "recipe", tag: "Recipe / " + r.grp.toLowerCase() })),
  ...occasions.flatMap(o => o.looks.map(([n, t, c], i) => ({ id: o.occ + i, name: n, img: o.img, items: t.replace(/\.$/, "").split(/ \+ |\. |; /).map(x => x[0].toUpperCase() + x.slice(1)), cols: c, occ: o.occ, kind: "occ", tag: OCC_NAME[o.occ] })))
];
const lookCard = (l, i = 0) => `<article class="look" data-cols="${esc(l.cols.join("|"))}" data-occ="${l.occ}" data-kind="${l.kind}"><span class="mine-badge">♥ my colour</span>${img(l.img, "Cartoon Jess wearing " + l.name)}<div class="note rec" style="--c:${[BLUE, LILAC, PINK][i % 3]};--r:${[-2, 2, -1][i % 3]}deg"><div class="tag">${esc(l.tag)}</div><h3>${esc(l.name)}</h3><div class="hand">the recipe...</div><ul>${l.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>${dots(l.cols)}</div></article>`;

/* ---------- Melbourne days ---------- */
const DAYS = {
  puffer: { t: "The puffer day", b: "A black puffer over your base outfit. If it covers the knit, let a burgundy scarf or cool-colour collar show. Jeans, boots or comfortable trainers complete the look.", c: BLUE },
  between: { t: "The in-between day", b: "A cardigan, light jacket or overshirt over a tee. Black, navy and charcoal are easy layers; forest or teal can be the feature.", c: PINK },
  wet: { t: "The cold / wet day", b: "A coat, warm knit, scarf and practical shoes. Check the actual forecast; weather protection and warm feet get priority.", c: LILAC },
  warm: { t: "The warmer day", b: "A breathable top or midi dress, lighter layers you can remove, and flats or sandals. Deep teal, navy and crisp white still feel like your palette.", c: WHITE }
};
const DAY_ORDER = ["puffer", "between", "wet", "warm"];

const TIPS = ["Black is my signature.", "One change is enough.", "Same jeans. Different knit. A whole new outfit.", "A scarf or neckline can be the only thing that changes.", "All-black is a complete outfit.", "Keep the top if you love it.", "Wear the palette. Keep your personality.", "Repeat a colour, add texture, or leave it simple.", "Try the colour by your face in daylight. Do you like the overall effect?", "Buy a piece that works with at least three outfits you already own.", "Coffee-run ready: dark jeans, a comfortable knit and your favourite casual shoes.", "A softer lip with a dark knit, or a stronger lip with black. Both count.", "Colour counts most up top. Pants, shoes and bags can be any colour."];

/* ---------- views ---------- */
const MENU = [
  ["palette", "My palette", "Every swatch, tap for details", "jess-4", PINK, -1.5],
  ["outfits", "Outfit recipes", "17 easy looks, by occasion", "jess-1", BLUE, 1.5],
  ["wardrobe", "Wardrobe", "Tops, knits, denim, trousers, dresses", "knits-1", LILAC, 1],
  ["layers", "Very Melbourne", "Layers for days that change their mind", "jess-13", WHITE, -1],
  ["combos", "What goes with what?", "Five easy pairings", "jess-15", BLUE, -1],
  ["colours", "My two colours", "Plus a little colour maths", "jess-22", PINK, 1.2],
  ["counts", "Colour, where it counts", "Up top vs. freedom below", "jess-10", LILAC, -1.2],
  ["hello", "Hello, Deep Winter", "What your season means", "jess-21", WHITE, 1],
  ["pace", "Colour at your own pace", "No level you have to reach", "jess-12", PINK, -1],
  ["nope", "Nope does not mean never", "Warm colours, worn your way", "warm-1", BLUE, 1.2],
  ["details", "The details", "Metals, shoes, bags, prints", "accessories-4", LILAC, -1],
  ["beauty", "Makeup + nails", "Optional colour play", "jess-23", WHITE, 1.2],
  ["shop", "Shopping helpers", "Colour checker, check-in, cheat sheet", "jess-24", PINK, -1.4]
];

const V = {};

V.home = () => `
<h1 style="margin:4px 0 0" aria-label="Jess's Colours">${tiles("Jess's", 50)}<div style="height:10px"></div>${tiles("Colours", 44)}</h1>
<div class="hand" style="font-size:32px;margin:14px 0 0 12px">my wardrobe playbook</div>
<div class="cover">
  <div class="bubble" id="bubble" aria-live="polite"></div>
  ${img("tops-1", "", 'style="left:1%;top:8%;width:23%;transform:rotate(-7deg)"')}
  ${img("knits-2", "", 'style="right:0;top:6%;width:24%;transform:rotate(6deg)"')}
  ${img("knits-3", "", 'style="left:0;top:47%;width:22%;transform:rotate(-5deg)"')}
  ${img("beauty-1", "", 'style="right:3%;top:49%;width:16%;transform:rotate(8deg)"')}
  ${img("accessories-1", "", 'style="left:5%;bottom:0;width:21%;transform:rotate(-5deg)"')}
  ${img("nails1-2", "", 'style="right:5%;bottom:1%;width:12%;transform:rotate(5deg)"')}
  <img class="sticker me" id="me" src="img/jess-9.webp" alt="Cartoon Jess sitting on a stack of knits with a coffee. Tap her for a tip." role="button" tabindex="0">
</div>
<p class="tap-hint">Tap me for a tip</p>
<div style="text-align:center">${label("Outfits. Layers. Little colour moments.", BLUE, -2)}</div>

<div class="card" id="wxCard" style="--r:0">
  <h2>What's the weather doing?</h2>
  <p class="sub">The Bureau's forecast, and the layer it calls for.</p>
  <div id="wx"><p class="small">Getting the Bureau's forecast…</p></div>
</div>

<div class="card">
  <h2>What should I wear today?</h2>
  <p class="sub">Pick the occasion, then shuffle the recipe cards.</p>
  <div class="pills" role="group" aria-label="Occasion" id="occPills">
    ${[["any","Anything"],["work","Work"],["off","Off-duty"],["dinner","Dinner + out"]].map(([k, t], i) => `<button class="pill" data-occ="${k}" aria-pressed="${i === 0}">${t}</button>`).join("")}
  </div>
  <button class="btn" id="shuffleBtn" style="width:100%"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>Shuffle my outfit</button>
</div>

<div class="card">
  <h2>My two colours</h2>
  <p class="sub">Pick the two easy colours you actually want to wear. They get a heart all through the app.</p>
  <div class="two" data-two></div>
</div>

<h2 style="font-size:22px;margin:30px 0 6px">Jump to</h2>
<nav class="menu" aria-label="Sections">${MENU.map(([id, t, s, im, c, r]) => `<a href="#${id}" style="--c:${c};--r:${r}deg"><div><b>${esc(t)}</b><small>${esc(s)}</small></div>${img(im)}</a>`).join("")}</nav>
<p class="hand" style="text-align:center;margin:26px 0 0">Wear it your way.</p>
${foot}`;

V.hello = () => `${head("Hello, Deep Winter", "Rich colour, cool direction, and enough clarity to hold its own.")}
${label("DEPTH FIRST / COOL + CLEAR", PINK)}
<p>Deep Winter, also called Dark Winter, is the deepest of the Winter palettes. Its strength is rich, dark colour with a neutral-cool direction and clear definition. It is more substantial than a pastel palette, but does not require head-to-toe brights.</p>
<div class="hero">${img("jess-21", "Cartoon Jess in black holding something burgundy")}<div><h3 style="font-size:15px">WHAT THIS MEANS FOR YOU</h3><p class="notefont" style="margin:6px 0 0;font-size:15px">For your palette, the important relationship is the cool direction of the complexion, the depth of the hair, and the contrast between them. Keep that depth near your face, then add crisp light or jewel-colour details. Black is an especially useful anchor.</p></div></div>
${note("01 / DEPTH IS THE ANCHOR", "Deep shades carry the outfit: black, navy, black cherry, burgundy and forest. Light colours work best as a crisp counterpoint to that depth. The overall effect is rich and defined.", LILAC, 1)}
${note("02 / UNDERTONE, NOT SKIN LIGHTNESS", "Undertone is the warm, cool or neutral colour direction beneath the complexion. It is different from redness, tanning or how fair the skin is. Deep Winter can occur across a wide range of skin tones.", BLUE, -1)}
${note("03 / CLARITY + CONTRAST", "Clear colour holds its definition beside dark features. Blue-red, emerald and sapphire are examples; dusty, yellowed shades are less central. Contrast can be a white neckline, a pale scarf or a clean print, rather than a loud outfit.", PINK, 1)}
${foot}`;

V.palette = () => `<a class="back" href="#home"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>Home</a>
<h1 style="margin:4px 0 8px" aria-label="Jess's Colours">${tiles("Jess's", 34)}<div style="height:6px"></div>${tiles("Colours", 34)}</h1>
<p class="sub">Your master palette. Start with the dark shades; the bright ones are optional. Tap any swatch.</p>
<div style="display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px">${label("DEEP WINTER", BLUE)}<b style="font:700 13px Bold,sans-serif;margin-bottom:10px">Cool undertone / Deep / High contrast</b></div>
${groups.map(g => `<div class="grp mt">${esc(g.title)} <span>/ ${esc(g.hint)}</span></div><div class="chips">${g.items.map(([n], i) => chip(n, i)).join("")}</div>`).join("")}
<p class="notefont" style="font-size:15px">Colour counts most up top: tops, dresses, jackets and scarves sit next to your face. Pants, shoes and bags can be any colour.</p>
<div class="grid2 stack-notes">${note("Metals", "Silver, white gold and pearls. No yellow gold.", BLUE, 1)}${note("Prints", "High contrast: black + white, navy + white, or dark florals on black.", PINK, -1)}</div>
${note("Whites", "Crisp optic white is a yes; cream and ivory are a no.", LILAC, 1)}
${foot}`;

V.colours = () => `${head("Colour for your wardrobe", "Your dark neutrals can stay. These are the easy additions.")}
${label("02 / CHOOSE TWO EASY COLOURS", PINK, 2)}
<div class="two" data-two style="margin:6px 0 10px"></div>
<p>Burgundy, plum, forest green or deep teal. Pick the two you actually want to wear and repeat them in knits, tops or scarves.</p>
<div class="hero">${img("jess-14", "Cartoon Jess sitting with a coffee in a plum top")}${note("03 / KEEP ACCENTS OPTIONAL", "Icy pink, icy blue and sapphire: little accents when you want them.", BLUE, 3)}</div>
<div class="chips">${["Icy pink", "Icy blue", "Sapphire"].map((n, i) => chip(n, i, { r: [-3, 3, -2][i] })).join("")}</div>
<h2 class="mt" style="font-size:24px">A little colour maths</h2>
<p class="sub">A neutral base, an everyday colour, and an optional finishing touch.</p>
${label("THE 60 / 30 / 10 IDEA", BLUE)}
<div class="maths" id="maths"></div>
<div class="hero" style="align-items:start">${img("jess-22", "Cartoon Jess in black with a pink scarf")}<div>
<div class="mrow"><span class="dot" data-m="0"></span><div><h3>60 / YOUR BASE</h3><p>Your trousers, denim, jacket or dress: the part that makes getting dressed easy.</p></div></div>
<div class="mrow"><span class="dot" data-m="1"></span><div><h3>30 / YOUR COLOUR</h3><p>A knit, top or cardigan in a rich shade you actually like wearing.</p></div></div>
<div class="mrow"><span class="dot" data-m="2"></span><div><h3>10 / LITTLE ACCENT</h3><p>A scarf, neckline, bag, lip or nail colour. Skip it when you want to.</p></div></div>
</div></div>
${note("Use it as a picture, not a calculation", "These proportions are a loose styling idea. An all-black outfit, two colours, or a single burgundy dress can work beautifully too.", PINK, -1)}
${foot}`;

V.counts = () => `${head("Colour, where it counts", "A useful guide for getting dressed, rather than a reason to replace your wardrobe.")}
<div class="hero">${note("Closest to your face", "Tops, knits, scarves, jacket collars and the upper part of dresses: put your favourite palette colours here.", BLUE, -3)}${img("jess-10", "Cartoon Jess holding up a burgundy knit")}</div>
${note("Your signature", "Black already does a lot of the work. A burgundy or teal knit can be the only change.", PINK, 3)}
${note("More freedom below", "Jeans, trousers, shoes and bags have less effect on how a colour looks beside your face.", LILAC, 2)}
<p class="notefont" style="font-size:15px;margin:22px 4px 0">Your palette in practice: depth + cool colour + crisp contrast.</p>
<div class="hero" style="grid-template-columns:minmax(0,1.4fr) minmax(0,.6fr)">${note("A quick mirror check", "Try the colour by your face in daylight. Do you like the overall effect? That matters more than matching a swatch perfectly.", WHITE, -1)}${img("jess-23", "Cartoon Jess checking a hand mirror")}</div>
${foot}`;

const rail = (items) => `<div class="railbar"></div><div class="rail">${items.map(([im, cap, sm], i) => `<figure>${img(im, cap, `style="--r:${[-2, 2, -1, 2][i % 4]}deg"`)}<figcaption>${esc(cap)}${sm ? `<small>${esc(sm)}</small>` : ""}</figcaption></figure>`).join("")}</div>`;
V.wardrobe = () => `${head("Your wardrobe", "Useful staples in a small palette. You do not need each piece in every colour.")}
<div class="pills" role="group" aria-label="Jump within wardrobe">${[["w-found","Foundations"],["w-tops","Tops"],["w-knits","Knits"],["w-denim","Denim"],["w-trou","Trousers"],["w-dress","Dresses"]].map(([id, t]) => `<button class="pill" data-jump="${id}">${t}</button>`).join("")}</div>
<h2 id="w-found" class="mt" style="font-size:22px">Your wardrobe foundations</h2>
${label("01 / YOUR EVERYDAY STAPLES", BLUE)}
${rail([["basics-1", "Black"], ["basics-2", "Charcoal"], ["basics-3", "Navy"], ["basics-4", "Optic white"]])}
<div class="hero"><p>Black puffer + dark jeans + black pants + comfortable shoes. Dark blue denim is a wardrobe staple, even though it is not a single exact swatch.</p>${img("jess-11", "Cartoon Jess holding up a green cardigan")}</div>
${note("The useful rule", "Buy a piece that works with at least three outfits you already own.", PINK, -2)}

<h2 id="w-tops" class="mt" style="font-size:22px">The tops rail</h2><p class="sub">Everyday pieces that put your chosen colour close to your face.</p>
${rail([["tops-1", "The crisp tee"], ["tops-2", "The easy shirt"], ["tops-3", "The relaxed top"], ["tops-4", "The fitted base"]])}
<div class="stack-notes">${note("TEES + LONG SLEEVES", "Black, optic white and navy are easy starting points. Burgundy or deep teal adds colour without changing the rest of the outfit.")}${note("SHIRTS + BLOUSES", "Try navy, optic white, plum or black cherry. A button-up can be worn open over a tee, tucked in, or loose over jeans.")}${note("THE NECKLINE TRICK", "If a favourite top is outside your palette, an open neckline, dark cardigan or palette scarf can change the colour closest to your face. Keep the top if you love it.")}</div>

<h2 id="w-knits" class="mt" style="font-size:22px">Knits, layers + dressier tops</h2><p class="sub">Choose the shape and texture you like; the palette travels with you.</p>
${rail([["knits-1", "Fine-knit crew"], ["knits-2", "Chunky jumper"], ["knits-3", "Soft cardigan"], ["knits-4", "Dressier top"]])}
<div class="stack-notes">${note("FINE KNITS + TURTLENECKS", "Black, charcoal and navy work as layers. Burgundy, plum or teal make a simple knit the colour feature. High necks give the face more colour contact.")}${note("CHUNKY + OPEN LAYERS", "Forest, charcoal or black for a cosy jumper. An open cardigan lets a white tee or icy neckline create contrast. Ribbing and cables add interest.")}${note("WHEN YOU WANT TO DRESS UP", "Try a draped blouse, satin-feel top or simple cami in black, burgundy, black cherry or aubergine. Add trousers or a skirt and shoes suited to the occasion.")}</div>

<h2 id="w-denim" class="mt" style="font-size:22px">A good pair of jeans</h2><p class="sub">A visual wash guide, with plenty of freedom below the waist.</p>
${label("THE DENIM LINE-UP", BLUE)}
${rail([["denim-1", "Black"], ["denim-2", "Dark indigo"], ["denim-3", "Mid blue"], ["denim-4", "Light blue"]])}
<p class="hand" style="text-align:center">Same jeans. Different knit. A whole new outfit.</p>
<div class="stack-notes">${note("EASIEST DARK BASES", "Black and dark indigo pair easily with your rich knits and cool lights. Mid-blue denim also works well in a relaxed outfit.")}${note("LIGHT WASH IS STILL AN OPTION", "Jeans sit away from your face. A lighter wash can feel casual and fresh; anchor it with black, navy, forest or teal up top.")}${note("FIT BEFORE FORMULA", "Straight, relaxed, wide-leg or your favourite cut: choose what feels good. Black Sambas, white low-top Converse or boots can change the feel without changing the jeans.")}</div>

<h2 id="w-trou" class="mt" style="font-size:22px">Trousers, without the fuss</h2><p class="sub">Useful staples, not a requirement to buy every shape in every shade.</p>
${rail([["trousers-1", "Wide-leg"], ["trousers-2", "Straight-leg"], ["trousers-3", "Relaxed / tailored"], ["trousers-4", "A lighter option"]])}
<div class="stack-notes">${note("YOUR DARK FOUNDATIONS", "Black, charcoal and navy trousers are easy partners for the rest of the palette. A soft tailored pair can bridge work and weekends.")}${note("MORE ROOM TO EXPERIMENT", "Cream, camel or olive trousers are fine if you enjoy them. Keep a favourite palette colour up top; lower-body colour has less impact beside your face.")}${note("MAKE THE SHAPE WORK FOR YOU", "Try a tee and trainers with relaxed pants, a knit and boots with straight legs, or a dressier top with wide legs. Hem length, movement and comfort matter more than a colour rule.")}</div>

<h2 id="w-dress" class="mt" style="font-size:22px">Dresses, skirts + easy outfits</h2><p class="sub">One rich colour can do most of the work. Add layers to suit the day.</p>
${rail([["dresses-1", "Knit dress"], ["dresses-2", "Casual midi"], ["dresses-3", "Everyday skirt"], ["dresses-4", "A colour skirt"]])}
<div class="stack-notes">${note("DRESSES", "Black, navy, burgundy, plum or deep teal put your palette near your face. Try a relaxed midi or knit dress; pick the shape and coverage you enjoy.")}${note("SKIRTS", "A black skirt works with almost any palette top. A plum or navy skirt can be the colour feature under a black knit or crisp white tee.")}${note("FROM COOL TO WARM", "Cool days: tights, black boots and a cardigan, coat or puffer. Warm days: lighter fabric, short sleeves and flats or sandals. White jeans and light bottoms can be worn whenever the outfit and weather suit.")}</div>
${foot}`;

const pairing = (lab, c, r, names, body) => `${label(lab, c, r)}<div class="pair">${names.map((n, i) => chip(n, i, { nohex: true, r: [-5, 3, -2][i] })).join("<i>+</i>")}</div><p class="hand" style="font-size:21px;margin:8px 0 22px">${esc(body)}</p>`;
V.combos = () => `${head("What goes with what?", "Easy combinations for a mostly dark wardrobe. Choose one pairing and get dressed.")}
${pairing("BLACK BASE", LILAC, -1, ["Black", "Burgundy", "Black cherry"], "The easiest dark-colour switch.")}
${pairing("CHARCOAL BASE", LILAC, -1, ["Charcoal", "Plum", "Icy pink"], "Softens an all-black routine.")}
${pairing("NAVY BASE", LILAC, -1, ["Navy", "Optic white", "Icy blue"], "Crisp contrast, without a bright colour.")}
<h2 class="mt" style="font-size:22px">More good combinations</h2><p class="sub">Cool, rich colours with the neutrals already in your wardrobe.</p>
${pairing("FOREST BASE", PINK, -3, ["Forest green", "Black", "Optic white"], "Deep green with simple neutrals.")}
${pairing("TEAL BASE", BLUE, 2, ["Deep teal", "Navy", "Optic white"], "A cool, rich alternative to black.")}
${note("Contrast can be a small detail", "Try a white tee peeking out of a navy knit, a pale scarf over black, or a black-and-white print. You do not need bright colour head to toe.", LILAC, -1)}
${foot}`;

V.outfits = () => `${head("Outfit recipes", "Eight easy recipes, plus looks for work, off-duty and dinner. Filter them, or let me pick.")}
<button class="btn" id="shuffleBtn2" style="width:100%;margin:4px 0 16px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>Pick one for me</button>
<div class="pills" role="group" aria-label="Filter outfits" id="lookPills">${[["all","All"],["recipe","Recipes"],["work","Work"],["off","Off-duty"],["dinner","Dinner + out"],["mine","♥ My colours"]].map(([k, t], i) => `<button class="pill" data-f="${k}" aria-pressed="${i === 0}">${t}</button>`).join("")}</div>
<div id="lookList">
${Object.keys(grpSub).map(g => `<div class="lgroup" data-kind="recipe"><h2 class="mt" style="font-size:21px">Outfit recipes / ${esc(g.toLowerCase())}</h2><p class="sub">${esc(grpSub[g])}</p>${allLooks.filter(l => l.grp === g).map(lookCard).join("")}</div>`).join("")}
${occasions.map(o => `<div class="lgroup" data-kind="occ" data-occ="${o.occ}"><h2 class="mt" style="font-size:21px">${esc(o.title)}</h2><p class="sub">${esc(o.sub)}</p>${allLooks.filter(l => l.kind === "occ" && l.occ === o.occ).map(lookCard).join("")}${label("MAKE IT YOURS", PINK, -3)}<p class="hand" style="font-size:20px;margin:0 0 10px">${esc(o.tip)}</p></div>`).join("")}
<p id="lookEmpty" class="sub" style="display:none">Pick your two colours on the home screen to see the outfits that use them.</p>
</div>
${foot}`;

V.pace = () => `${head("Colour at your own pace", "There is no level you have to reach. All-black is a complete outfit.")}
<div class="hero">${note("01 / YOUR COMFORT ZONE", "Black, charcoal, navy and dark denim. Use texture to make it interesting.", WHITE, -2)}${img("jess-12", "Cartoon Jess in navy and dark denim, tying her shoe")}</div>
<div class="hero">${img("jess-15", "Cartoon Jess in black with a forest green bag")}${note("02 / DARK COLOUR", "Swap one black knit for burgundy, black cherry, forest or teal.", LILAC, 2)}</div>
<div class="hero">${note("03 / LIGHT CONTRAST", "Add an optic white neckline, icy pink scarf or icy blue tee.", BLUE, -2)}${img("jess-16", "Cartoon Jess in a navy jacket over an icy blue tee")}</div>
${note("04 / A BRIGHT ACCENT", "If you feel like it: a sapphire scarf, emerald bag or blue-red detail.", PINK, 2)}
<p class="notefont" style="font-size:15px">One change is enough. A different knit colour can transform the same jeans, shoes and jacket.</p>
${foot}`;

V.nope = () => `${head("Nope does not mean never", "Keep clothes you love. Change what sits beside your face if you want to.")}
<div class="chips">${groups[3].items.map(([n], i) => chip(n, i)).join("")}</div>
${[["Camel", "warm-1", "Camel knit beside your face", "Camel trousers + black knit; camel bag or boots.", PINK], ["Cream", "warm-2", "Cream scarf or high-neck jumper", "Cream trousers + navy top; cream shoes or bag.", BLUE], ["Olive", "warm-3", "Olive jacket collar beside your face", "Olive pants + black or deep teal top.", LILAC]].map(([n, im, less, more, c]) => `<div class="look" style="grid-template-columns:minmax(0,.55fr) minmax(0,1.45fr)">${img(im, n + " trousers")}<div>${label(n.toUpperCase(), c, 2)}<p style="margin:0"><b style="font:700 12px Bold,sans-serif">LESS USEFUL</b><br>${esc(less)}</p><p style="margin:8px 0 0"><b style="font:700 12px Bold,sans-serif">TRY INSTEAD</b><br>${esc(more)}</p></div></div>`).join("")}
${note("Already own a warm coat?", "Try a black, burgundy or navy scarf by your face. It may help the outfit feel more like you, but it will not make the coat disappear. Keep wearing it if you love it.", PINK, -1)}
${foot}`;

V.details = () => `${head("The details are very Jess", "Your watch and necklace do the work. No earrings required.")}
<div class="hero">${note("Your everyday metals", "Silver watch + your necklace. White gold and pearls can fit too; cool silver finishes echo the palette.", BLUE, -2)}${img("jess-20", "Cartoon Jess in a deep teal midi dress")}</div>
${note("Shoes you actually wear", "Black Sambas, white low-top Converse and black boots. Choose the pair for the weather and the outfit.", WHITE, 2)}
${label("PRINTS + TEXTURE", LILAC, -3)}
<div class="prints"><div style="background:repeating-linear-gradient(90deg,#111014 0 11px,#fff 11px 20px)"></div><div style="background:repeating-linear-gradient(90deg,#1B2A4A 0 11px,#fff 11px 20px)"></div><div style="background:radial-gradient(circle at 30% 30%,#F4DCE6 0 4px,transparent 5px) 0 0/22px 22px,radial-gradient(circle at 70% 70%,#F4DCE6 0 3px,transparent 4px) 0 0/22px 22px,#111014"></div></div>
<p class="notefont" style="font-size:15px">Black + white, navy + white, or dark florals on black. Ribbed knits, denim and quilted puffers add interest to dark outfits.</p>
<h2 class="mt" style="font-size:22px">More ways to finish an outfit</h2><p class="sub">Keep your signature pieces, then play with the details around them.</p>
${label("SMALL DETAILS / BIG OPTIONS", PINK)}
${[["accessories-1", "BAGS + BELTS", "Black is an easy anchor. Burgundy, navy or deep teal can repeat a colour in your outfit. An emerald bag is an optional bright accent; silver hardware ties in with your watch.", BLUE], ["accessories-2", "SCARVES + BEANIES", "Black, navy, plum, burgundy and teal sit close to your face. Icy pink or icy blue can be a lighter contrast. Choose warmth and comfort first.", LILAC], ["accessories-3", "SUNGLASSES + FOOTWEAR", "Black, charcoal or cool dark frames are easy options. Black boots, loafers, flats and sandals can join your Sambas and Converse. A bag or shoe outside the palette is still welcome.", PINK], ["accessories-4", "JEWELLERY, YOUR WAY", "Your silver watch and interlocking-loop necklace remain the signature. Silver rings, bracelets or white-gold pieces are optional additions. No pierced ears needed; pearls are an option, not a new signature.", WHITE]].map(([im, t, b, c], i) => `<div class="look" style="grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr)">${img(im, t.toLowerCase())}${note(t, b, c, i % 2 ? 2 : -2)}</div>`).join("")}
<p class="hand" style="text-align:center">Repeat a colour, add texture, or leave it simple.</p>
${foot}`;

V.layers = () => `${head("Very Melbourne. Very Jess.", "Removable layers for days that can change their mind.")}
<div class="hero">${img("jess-13", "Cartoon Jess in a black puffer and burgundy scarf, with an umbrella")}<div id="wxMini" class="small"></div></div>
<div id="dayNotes">${DAY_ORDER.map((k, i) => `<div data-day="${k}">${note(DAYS[k].t, DAYS[k].b, DAYS[k].c, [2, -2, -2, 2][i])}</div>`).join("")}</div>
<p class="notefont" style="font-size:15px">Coffee-run ready: dark jeans, a comfortable knit and your favourite casual shoes. Add the layer the day needs.</p>
${foot}`;

const NAILS = [["nails1-1", "Black cherry", "Deep + easy"], ["nails1-2", "Burgundy", "Rich classic"], ["nails1-3", "Plum", "Soft depth"], ["nails1-4", "Blue-red", "Clear red"], ["nails2-1", "Navy", "Dark alternative"], ["nails2-2", "Deep teal", "Colour quietly"], ["nails2-3", "Icy pink", "A light detail"], ["nails2-4", "Fuchsia", "If you want a pop"]];
V.beauty = () => `${head("A little makeup colour play", "Optional shade families, if you enjoy makeup. No new routine required.")}
${label("SOFT EVERYDAY / OR A BOLDER MOMENT", PINK)}
${[["beauty-1", "LIPS", "Everyday: a cool rose, rosewood that does not lean orange, or sheer berry. Bolder: blue-red, raspberry, burgundy or plum. Finish and depth can change the feel.", PINK], ["beauty-2", "BLUSH", "Try cool pink, muted rose or a light berry tint. Start with a little and build only if you like the effect. You do not need a strong blush to use this palette.", LILAC], ["beauty-3", "EYES", "Charcoal, cool taupe, grey-brown, navy or plum can sit comfortably with the palette. A black or charcoal liner can be the only contrast. Silver shimmer is optional.", BLUE], ["beauty-4", "KEEP WHAT WORKS", "Use these as colour directions, not exact product shades. Try colours with your usual makeup in daylight. Skin finish, coverage and comfort are your choice.", WHITE]].map(([im, t, b, c], i) => `<div class="look" style="grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr)">${img(im, t.toLowerCase())}${note(t, b, c, i % 2 ? 2 : -2)}</div>`).join("")}
<p class="hand" style="font-size:21px">A softer lip with a dark knit, or a stronger lip with black. Both count.</p>
<h2 class="mt" style="font-size:22px">Nails + the smallest colour pops</h2><p class="sub">Another place to enjoy your palette, whenever you feel like it. Tap a polish.</p>
<div class="nails">${NAILS.map(([im, n, c], i) => `<button data-sw="${esc(n)}">${img(im, n + " nail polish", `style="--r:${[-4, 3, -2, 4][i % 4]}deg"`)}<b>${esc(n)}</b><small>${esc(c)}</small></button>`).join("")}</div>
<div class="stack-notes">${note("SUBTLE DAYS", "Clear polish, bare nails, a cool pink tint or a short dark manicure all work. No need to match your nails to every outfit.")}${note("COLOUR DAYS", "Repeat your knit shade or choose a blue-red or berry accent against black. Hands sit away from your face, so experiment freely.")}</div>
<p class="hand" style="text-align:center">Optional, playful, and entirely yours.</p>
${foot}`;

const CHECKS = [["Will I actually wear it?", "Comfort, fit and lifestyle come first."], ["Where will the colour sit?", "Be more selective with tops, scarves and collars."], ["Does it work with what I own?", "Picture three real outfits, including shoes and layers."], ["Is this the shade I want?", "Check in daylight. Burgundy can lean brown; teal can lean yellow."], ["Does it earn a place?", "A useful replacement or a real gap beats a duplicate bought just for its colour."]];
const ROWS = [["DARK FOUNDATIONS", "Black / charcoal / navy tops, dark denim, trousers"], ["EVERYDAY COLOUR", "Two favourite rich shades in tops, knits or scarves"], ["LAYERS + WEATHER", "Puffer, cardigan or jacket, coat, practical shoes"], ["OUTFIT FINISHES", "Your watch + necklace, shoes, bag, belt or scarf"]];
const COLS = ["Already own", "Would wear", "Useful gap"];
const checksList = (pref) => `<ul class="checks">${CHECKS.map(([t, b], i) => `<li><button class="box" role="checkbox" aria-checked="false" data-tmp="${pref}${i}" aria-label="${esc(t)}">${TICK}</button><div><b>${esc(t)}</b><span>${esc(b)}</span></div></li>`).join("")}</ul>`;
V.shop = () => `${head("Shopping helpers", "A quick check before you buy. Comfort, fit and personal taste get the final vote.")}
<div class="card" style="margin-top:6px">
  <h2>Is this my colour?</h2>
  <p class="sub">Snap a top in the shop, then tap the fabric. I'll match it to your palette.</p>
  <label class="drop" id="drop"><input type="file" accept="image/*" capture="environment" id="photo"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#17121E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg><b style="font:700 15px Bold,sans-serif">Take or choose a photo</b><span class="small">Stays on your phone. Nothing is uploaded.</span></label>
  <div id="pickWrap"><canvas id="cv"></canvas><span id="ring"></span><p class="small" style="margin:6px 0 0">Tap the fabric. Tap again to try another spot.</p></div>
  <div class="result" id="result" aria-live="polite"></div>
  <p class="small" style="margin:12px 0 0">Shop lights and phone cameras shift colour, so treat this as a rough guide. Daylight by a window is the best test.</p>
</div>

<h2 class="mt" style="font-size:24px">Save this for shopping</h2>
<button class="btn" id="quickBtn" style="width:100%;margin:8px 0 14px">Open my quick card</button>
${label("MY CORE", BLUE)}<div class="chips">${["Black", "Charcoal", "Navy", "Optic white"].map((n, i) => chip(n, i, { nohex: true })).join("")}</div>
${label("MY EASY COLOURS", PINK, 2)}<div class="chips">${["Burgundy", "Black cherry", "Plum", "Forest green", "Deep teal"].map((n, i) => chip(n, i, { nohex: true })).join("")}</div>
${checksList("s")}
<h3 style="font-size:20px;margin:16px 0">Wear the palette. Keep your personality.</h3>

<h2 class="mt" style="font-size:24px">A wardrobe check-in</h2>
<p class="sub">Use what is there first. A useful gap is different from a long shopping list.</p>
<div class="hero" style="grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr)"><div>${label("OWN IT / WEAR IT / NEED IT?", BLUE)}<p class="notefont" style="margin:0;font-size:15px">Tick what you already have, what you would enjoy wearing, and only the gaps that would earn their place. Your ticks stay on this phone.</p></div>${img("jess-24", "Cartoon Jess kneeling by a stack of knits")}</div>
<div class="ck" id="ck"><div class="row"><span></span>${COLS.map(c => `<span class="head">${c}</span>`).join("")}</div>
${ROWS.map(([t, b], r) => `<div class="row"><div><b>${t}</b><span>${b}</span></div>${COLS.map((c, k) => `<button class="box" role="checkbox" aria-checked="false" data-ck="${r}-${k}" aria-label="${esc(t + ": " + c)}">${TICK}</button>`).join("")}</div>`).join("")}</div>
<button class="btn light" id="ckReset" style="margin-top:12px">Clear ticks</button>
${note("THE THREE-OUTFIT TEST", "Before adding a piece, picture it in three outfits using your existing shoes and layers. Replace a worn favourite or fill a gap you would actually use.", PINK, -1)}
${foot}`;

/* ---------- build DOM ---------- */
const app = $("#app");
app.innerHTML = Object.keys(V).map(k => `<section data-view="${k}" aria-label="${k}">${V[k]()}</section>`).join("");

/* ---------- routing ---------- */
const NAVMAP = { home: "home", palette: "palette", outfits: "outfits", shop: "shop" };
function route() {
  let v = (location.hash || "#home").slice(1);
  if (!V[v]) v = "home";
  $$("section[data-view]").forEach(s => s.classList.toggle("on", s.dataset.view === v));
  $$("nav.bar a").forEach(a => { if (a.dataset.nav === NAVMAP[v]) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  window.scrollTo(0, 0);
  if (sheet.classList.contains("on")) closeSheet();
  if (v === "layers" || v === "home") renderWx();
}
addEventListener("hashchange", route);

/* ---------- my two colours ---------- */
function paintTwo() {
  $$("[data-two]").forEach(el => el.innerHTML = EASY.map(n => `<button aria-pressed="${mine.includes(n)}" data-pick="${esc(n)}"><span class="blob" style="--sw:${P[n].hex}"></span>${esc(n)}</button>`).join(""));
  $$(".chip").forEach(c => c.classList.toggle("mine", mine.includes(c.dataset.sw)));
  $$(".look[data-cols]").forEach(l => l.classList.toggle("mine", l.dataset.cols.split("|").some(n => mine.includes(n))));
  const m = $("#maths"); if (m) {
    const trio = ["Black", mine[0] || "Burgundy", "Icy pink"];
    m.innerHTML = trio.map((n, i) => `<div style="width:${[60, 30, 10][i]}%;background:${P[n].hex};${i === 2 ? "color:#17121E;" : ""}${i ? "border-left:1.5px solid #17121E" : ""}">${[60, 30, 10][i]}</div>`).join("");
    $$("[data-m]").forEach(d => d.style.setProperty("--sw", P[trio[+d.dataset.m]].hex));
  }
  filterLooks();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-pick]"); if (!b) return;
  const n = b.dataset.pick;
  if (mine.includes(n)) mine = mine.filter(x => x !== n); else { mine.push(n); if (mine.length > 2) mine.shift(); }
  store.set("two", mine); paintTwo();
});

/* ---------- swatch sheet ---------- */
const sheet = $("#sheet"), scrim = $("#scrim"), sheetIn = $("#sheetIn");
let lastFocus = null;
function openSheet(html) {
  lastFocus = document.activeElement;
  sheetIn.innerHTML = `<div class="grab"></div><button class="x" aria-label="Close" data-close>×</button>` + html;
  scrim.classList.add("on"); requestAnimationFrame(() => sheet.classList.add("on"));
  $("[data-close]", sheet).focus({ preventScroll: true });
}
function closeSheet() { sheet.classList.remove("on"); scrim.classList.remove("on"); if (lastFocus) lastFocus.focus({ preventScroll: true }); }
scrim.addEventListener("click", closeSheet);
addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("on")) closeSheet(); });
sheet.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeSheet(); });

function swatchSheet(n) {
  const c = P[n]; if (!c) return;
  const uses = allLooks.filter(l => l.cols.includes(n));
  openSheet(`<div class="kicker">${esc(c.group.title.toUpperCase())}</div><h2 id="sheetTitle" style="font-size:28px;margin-bottom:12px">${esc(n)} ${mine.includes(n) ? "♥" : ""}</h2>
  <div class="bigsw" style="background:${c.group.id === "nopes" ? `linear-gradient(to top right,transparent calc(50% - 2px),#17121E calc(50% - 2px) calc(50% + 2px),transparent calc(50% + 2px)),${c.hex}` : c.hex}"></div>
  <p class="notefont" style="font-size:16px;margin:0 0 14px">${esc(c.group.say)}</p>
  ${uses.length ? `<p style="margin:0 0 6px"><b style="font:700 14px Bold,sans-serif">In ${uses.length} outfit${uses.length > 1 ? "s" : ""}:</b> ${uses.map(u => esc(u.name)).join(", ")}</p>` : ""}
  <div style="display:flex;gap:10px;align-items:center;margin-top:14px"><code style="font:700 18px Bold,sans-serif">${c.hex}</code><button class="btn light" id="copyHex">Copy code</button><span class="small" id="copied" aria-live="polite"></span></div>`);
  $("#copyHex").onclick = async () => { try { await navigator.clipboard.writeText(c.hex); $("#copied").textContent = "Copied"; } catch (e) { $("#copied").textContent = "Copy didn't work here"; } };
}
document.addEventListener("click", e => { const s = e.target.closest("[data-sw]"); if (s && !e.target.closest("[data-pick]")) swatchSheet(s.dataset.sw); });

/* ---------- outfits filter ---------- */
let lookFilter = "all";
function filterLooks() {
  const list = $("#lookList"); if (!list) return;
  let shown = 0;
  $$(".lgroup", list).forEach(g => {
    let any = 0;
    $$(".look", g).forEach(l => {
      const ok = lookFilter === "all" || (lookFilter === "recipe" && l.dataset.kind === "recipe") || (lookFilter === "mine" && l.classList.contains("mine")) || (["work", "off", "dinner"].includes(lookFilter) && l.dataset.kind === "occ" && l.dataset.occ === lookFilter);
      l.style.display = ok ? "" : "none"; if (ok) any++;
    });
    g.style.display = any ? "" : "none"; shown += any;
  });
  $("#lookEmpty").style.display = shown ? "none" : "";
}
$("#lookPills").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; lookFilter = b.dataset.f; $$("[data-f]").forEach(x => x.setAttribute("aria-pressed", x === b)); filterLooks(); });

/* ---------- shuffle ---------- */
let occ = "any";
$("#occPills").addEventListener("click", e => { const b = e.target.closest("[data-occ]"); if (!b) return; occ = b.dataset.occ; $$("#occPills [data-occ]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
let lastPick = null;
function shuffle(o = occ) {
  const pool = allLooks.filter(l => o === "any" || l.occ === o);
  let pick; do { pick = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && pick === lastPick);
  lastPick = pick;
  openSheet(`<div class="kicker">${o === "any" ? "TODAY'S PICK" : esc(OCC_NAME[o].toUpperCase())}</div><h2 id="sheetTitle" style="font-size:26px">What should I wear today?</h2><div id="shuffleCard"></div><div style="display:flex;gap:10px;margin-top:6px"><button class="btn" id="again" style="flex:1">Another one</button><a class="btn light" href="#outfits" data-close style="flex:1;text-decoration:none">All outfits</a></div>`);
  const card = $("#shuffleCard");
  const show = l => { card.innerHTML = lookCard(l); const el = $(".look", card); el.classList.toggle("mine", l.cols.some(n => mine.includes(n))); };
  $("#again").onclick = () => shuffle(o);
  if (reduce) { show(pick); return; }
  card.classList.add("spin");
  let i = 0; const steps = 9;
  const tick = () => { if (i < steps) { show(pool[(Math.random() * pool.length) | 0]); i++; setTimeout(tick, 60 + i * 22); } else { card.classList.remove("spin"); show(pick); $(".look", card).classList.add("land"); } };
  tick();
}
$("#shuffleBtn").onclick = () => shuffle();
$("#shuffleBtn2").onclick = () => shuffle(lookFilter === "work" || lookFilter === "off" || lookFilter === "dinner" ? lookFilter : "any");

/* ---------- weather (Bureau of Meteorology, via Jess's Cloudflare helper) ---------- */
const WX_URL = "https://jess-weather.jessica-huddy.workers.dev/";
const CITIES = ["Melbourne", "Sydney", "Brisbane", "Perth", "Adelaide", "Hobart", "Canberra", "Darwin"];
const STALE_H = 12;
let wxLoc = store.get("wxLoc", "here");          // "here" or a city name
let wxDay = 0;                                    // 0 today, 1 tomorrow
let wxData = null, wxNote = "", wxBusy = false;
let dayOverride = store.get("dayOverride2", {}); // { "2026-11-28": "wet" }
const localDate = (d = new Date()) => d.toLocaleDateString("en-CA");
const prettyDate = iso => new Date(iso + "T12:00:00").toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long" });
const prettyTime = iso => new Date(iso).toLocaleString("en-AU", { hour: "numeric", minute: "2-digit", weekday: "short", day: "numeric", month: "short" });
function classifyDay(d) {
  const wet = (d.rainChance ?? 0) >= 60 || (d.rainMax ?? 0) >= 4;
  const hi = d.max ?? 18;
  if (wet && hi < 20) return "wet";
  if (hi < 16) return "puffer";
  if (hi <= 23) return "between";
  return "warm";
}
function getPos() {
  return new Promise((res, rej) => {
    if (!navigator.geolocation) return rej(new Error("no location"));
    navigator.geolocation.getCurrentPosition(p => res(p.coords), rej, { enableHighAccuracy: false, timeout: 12000, maximumAge: 20 * 60e3 });
  });
}
async function loadWx(force) {
  if (wxBusy) return; wxBusy = true;
  const key = "wx2." + wxLoc;
  const cached = store.get(key, null);
  if (cached) { wxData = cached; }
  if (!force && cached && Date.now() - cached.got < 30 * 60e3) { wxBusy = false; return renderWx(); }
  wxNote = ""; renderWx(true);
  try {
    let q;
    if (wxLoc === "here") {
      try { const c = await getPos(); q = `lat=${c.latitude.toFixed(2)}&lon=${c.longitude.toFixed(2)}`; }
      catch (e) { q = "place=melbourne"; wxNote = "Location is switched off or blocked for this app, so this is Melbourne. Turn location on to see where you are."; }
    } else q = "place=" + wxLoc.toLowerCase();
    const r = await fetch(WX_URL + "?" + q, { cache: "no-store" });
    const d = await r.json();
    if (!d.ok) throw new Error(d.error || "no forecast");
    d.got = Date.now(); d.note = wxNote;
    wxData = d; store.set(key, d);
  } catch (e) {
    wxNote = cached ? "Couldn't reach the Bureau just now, so this is the last forecast saved on your phone." : "Couldn't reach the Bureau just now. Check your connection and tap refresh.";
    if (cached) wxData = { ...cached, note: wxNote }; else wxData = null;
  }
  wxBusy = false; renderWx();
}
function pickDays(d) {
  const today = localDate();
  let i = d.days.findIndex(x => x.date === today); if (i < 0) i = 0;
  return [d.days[i], d.days[i + 1]].filter(Boolean);
}
function currentDay() {
  if (!wxData) return dayOverride[localDate()] || null;
  const day = pickDays(wxData)[0]; if (!day) return null;
  return dayOverride[day.date] || classifyDay(day);
}
function locPills() {
  const other = wxLoc !== "here" && wxLoc !== "Melbourne";
  return `<div class="locs" role="group" aria-label="Forecast location">
  <button class="pill" data-loc="here" aria-pressed="${wxLoc === "here"}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/></svg>Where I am</button>
  <button class="pill" data-loc="Melbourne" aria-pressed="${wxLoc === "Melbourne"}">Melbourne</button>
  <button class="pill" id="otherCities" aria-pressed="${other}" aria-haspopup="dialog">${other ? esc(wxLoc) : "Other"} ▾</button></div>`;
}
function renderWx(loading) {
  const el = $("#wx"); if (!el) return;
  let html = locPills();
  if (!wxData) {
    html += `<p class="small" style="margin:10px 0">${loading ? "Getting the Bureau's forecast…" : esc(wxNote || "No forecast yet.")}</p>`;
  } else {
    const days = pickDays(wxData), d = days[Math.min(wxDay, days.length - 1)];
    const ageH = wxData.issued ? (Date.now() - new Date(wxData.issued)) / 3600e3 : 99;
    const kind = dayOverride[d.date] || classifyDay(d);
    html += `<div class="wx-head"><b>${esc(wxData.place)}${wxData.state ? ", " + esc(wxData.state) : ""}</b><span>${esc(prettyDate(d.date))}</span></div>
    <div class="pills" role="group" aria-label="Day">${days.map((x, i) => `<button class="pill" data-wxday="${i}" aria-pressed="${i === wxDay}">${i ? "Tomorrow" : "Today"}</button>`).join("")}</div>
    <div class="wx"><div class="temp">${d.max != null ? d.max + "°" : "–"}</div><div class="meta">${d.min != null ? `Low ${d.min}° · ` : ""}High ${d.max != null ? d.max + "°" : "not given"}<br>${d.rainChance != null ? d.rainChance + "% chance of rain" : ""}${d.rainMax ? ` (${d.rainMin ?? 0}–${d.rainMax} mm)` : ""}</div></div>
    ${d.summary || d.details ? `<p class="notefont" style="margin:10px 0 0;font-size:15px"><b style="font:700 15px Bold,sans-serif;font-style:normal">${esc(d.summary || "")}</b> ${esc(d.details || "")}</p>` : ""}
    <div class="wx-day" style="background:${DAYS[kind].c}"><h3>${DAYS[kind].t}<span class="today-tag">${wxDay ? "tomorrow" : "today"}</span></h3><p>${DAYS[kind].b}</p>${(d.rainChance ?? 0) >= 60 && kind !== "wet" ? `<p style="margin-top:8px"><b style="font:700 14px Bold,sans-serif;font-style:normal">Plus:</b> rain is likely, so pack an umbrella.</p>` : ""}</div>
    ${ageH > STALE_H ? `<p class="stale">Heads up: this forecast was issued ${Math.round(ageH)} hours ago, so it may be out of date.</p>` : ""}
    ${wxData.note ? `<p class="small" style="margin:10px 0 0">${esc(wxData.note)}</p>` : ""}
    <p class="small" style="margin:12px 0 6px">Not quite right? Pick the layer:</p>
    <div class="pills">${DAY_ORDER.map(k => `<button class="pill" data-day-pick="${k}" data-for="${d.date}" aria-pressed="${k === kind}">${DAYS[k].t.replace("The ", "").replace(" day", "")}</button>`).join("")}</div>
    <div class="wx-src"><span>Source: Bureau of Meteorology${wxData.issued ? ` · issued ${esc(prettyTime(wxData.issued))}` : ""}</span><button class="refresh" id="wxRefresh" aria-label="Refresh forecast">${loading ? "…" : "↻"}</button></div>`;
  }
  el.innerHTML = html;
  const day = currentDay();
  $$("#dayNotes [data-day]").forEach(n => { const h = $("h3", n); h.querySelector(".today-tag")?.remove(); if (n.dataset.day === day) h.insertAdjacentHTML("beforeend", '<span class="today-tag">today</span>'); });
  const mini = $("#wxMini");
  if (mini) {
    const t = wxData && pickDays(wxData)[0];
    mini.innerHTML = t ? `<div style="font:700 36px Bold,sans-serif">${t.max != null ? t.max + "°" : "–"}</div><p class="notefont" style="margin:4px 0 0;font-size:15px">${esc(wxData.place)} today${t.rainChance != null ? `, ${t.rainChance}% chance of rain` : ""}.<br>${esc(t.summary || "")}</p>${day ? `<p style="margin:8px 0 0"><b style="font:700 14px Bold,sans-serif">Today: ${DAYS[day].t.toLowerCase()}</b></p>` : ""}<p class="small" style="margin:6px 0 0">Bureau of Meteorology</p>` : `<p class="notefont" style="font-size:15px">Check the actual forecast; weather protection and warm feet get priority.</p>`;
  }
}
document.addEventListener("click", e => {
  const p = e.target.closest("[data-day-pick]");
  if (p) { dayOverride[p.dataset.for] = p.dataset.dayPick; const keep = {}; Object.keys(dayOverride).filter(k => k >= localDate()).forEach(k => keep[k] = dayOverride[k]); dayOverride = keep; store.set("dayOverride2", dayOverride); return renderWx(); }
  const dd = e.target.closest("[data-wxday]"); if (dd) { wxDay = +dd.dataset.wxday; return renderWx(); }
  const l = e.target.closest("[data-loc]");
  if (l) { wxLoc = l.dataset.loc; wxDay = 0; store.set("wxLoc", wxLoc); if (sheet.classList.contains("on")) closeSheet(); return loadWx(); }
  if (e.target.closest("#wxRefresh")) return loadWx(true);
  if (e.target.closest("#otherCities")) openSheet(`<div class="kicker">FORECAST FOR</div><h2 id="sheetTitle" style="font-size:24px;margin-bottom:14px">Other cities</h2><div class="citylist">${CITIES.filter(c => c !== "Melbourne").map(c => `<button data-loc="${c}" aria-pressed="${wxLoc === c}">${c}</button>`).join("")}</div>`);
});

/* ---------- tips + tile wobble ---------- */
let tipI = -1;
const me = $("#me"), bubble = $("#bubble");
const tip = () => { let i; do { i = (Math.random() * TIPS.length) | 0; } while (i === tipI); tipI = i; bubble.textContent = TIPS[i]; bubble.classList.remove("on"); void bubble.offsetWidth; bubble.classList.add("on"); clearTimeout(tip.t); tip.t = setTimeout(() => bubble.classList.remove("on"), 5000); };
me.addEventListener("click", tip); me.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tip(); } });
document.addEventListener("click", e => { const t = e.target.closest(".tile:not(.gap)"); if (!t) return; t.classList.remove("wob"); void t.offsetWidth; t.classList.add("wob"); });

/* ---------- wardrobe jump ---------- */
document.addEventListener("click", e => { const b = e.target.closest("[data-jump]"); if (b) document.getElementById(b.dataset.jump)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); });

/* ---------- check-in + confetti ---------- */
let ck = store.get("ck", {});
const rowsDone = () => ROWS.every((_, r) => COLS.some((_, k) => ck[`${r}-${k}`]));
function paintCk() { $$("[data-ck]").forEach(b => b.setAttribute("aria-checked", !!ck[b.dataset.ck])); }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-ck]");
  if (b) { const before = rowsDone(); ck[b.dataset.ck] = !ck[b.dataset.ck]; store.set("ck", ck); paintCk(); if (!before && rowsDone()) confetti(); return; }
  const t = e.target.closest("[data-tmp]");
  if (t) { t.setAttribute("aria-checked", t.getAttribute("aria-checked") !== "true"); const box = t.closest(".checks"); if ($$("[data-tmp]", box).every(x => x.getAttribute("aria-checked") === "true")) confetti(); }
});
$("#ckReset").onclick = () => { ck = {}; store.set("ck", ck); paintCk(); };
function confetti() {
  if (reduce) return;
  const cols = ["#6E1530", "#5B2A6E", "#1F4D3A", "#0E4D58", "#F4DCE6", "#DCE8F5", "#C2185B", "#0F3D8C"];
  for (let i = 0; i < 46; i++) {
    const p = document.createElement("i"); p.className = "confetti";
    p.style.cssText = `left:${Math.random() * 100}vw;background:${cols[i % cols.length]};animation-duration:${1.6 + Math.random() * 1.4}s;animation-delay:${Math.random() * .3}s;border-radius:${i % 3 ? "2px" : "50%"};border:1px solid #17121E`;
    document.body.appendChild(p); setTimeout(() => p.remove(), 3400);
  }
}

/* ---------- quick card ---------- */
$("#quickBtn").onclick = () => openSheet(`<div class="kicker">SAVE THIS FOR SHOPPING</div><h2 id="sheetTitle" style="font-size:26px;margin-bottom:10px">My quick card</h2>
${label("MY CORE", BLUE)}<div class="chips">${["Black", "Charcoal", "Navy", "Optic white"].map((n, i) => chip(n, i, { nohex: true })).join("")}</div>
${label("MY EASY COLOURS", PINK, 2)}<div class="chips">${["Burgundy", "Black cherry", "Plum", "Forest green", "Deep teal"].map((n, i) => chip(n, i, { nohex: true })).join("")}</div>
${label("KEEP AWAY FROM MY FACE", LILAC)}${dots(groups[3].items.map(x => x[0]))}
${checksList("q")}<h3 style="font-size:19px;margin:10px 0 0">Wear the palette. Keep your personality.</h3>`);
$("#quickBtn").addEventListener("click", () => $$(".chip", sheet).forEach(c => c.classList.toggle("mine", mine.includes(c.dataset.sw))));

/* ---------- colour checker ---------- */
const lab = hex => {
  let [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92);
  let x = (r * .4124 + g * .3576 + b * .1805) / .95047, y = r * .2126 + g * .7152 + b * .0722, z = (r * .0193 + g * .1192 + b * .9505) / 1.08883;
  [x, y, z] = [x, y, z].map(v => v > .008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
const LABS = Object.values(P).map(c => ({ ...c, lab: lab(c.hex) }));
const toHex = (r, g, b) => "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("").toUpperCase();
const cv = $("#cv"), cx = cv.getContext("2d", { willReadFrequently: true }), ring = $("#ring");
$("#photo").addEventListener("change", e => {
  const f = e.target.files && e.target.files[0]; if (!f) return;
  const url = URL.createObjectURL(f), im = new Image();
  im.onload = () => {
    const s = Math.min(1, 1100 / Math.max(im.width, im.height));
    cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s);
    cx.drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
    $("#pickWrap").style.display = "block"; ring.style.display = "none"; $("#result").style.display = "none";
    $("#drop").querySelector("b").textContent = "Use a different photo";
    $("#pickWrap").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
  };
  im.src = url;
});
cv.addEventListener("click", e => {
  const rect = cv.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width * cv.width, py = (e.clientY - rect.top) / rect.height * cv.height;
  const R = Math.max(4, Math.round(cv.width / 90));
  const d = cx.getImageData(Math.max(0, px - R), Math.max(0, py - R), R * 2, R * 2).data;
  let r = 0, g = 0, b = 0, n = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
  const hex = toHex(Math.round(r / n), Math.round(g / n), Math.round(b / n)), L = lab(hex);
  const ranked = LABS.map(c => ({ c, d: Math.hypot(L[0] - c.lab[0], L[1] - c.lab[1], L[2] - c.lab[2]) })).sort((a, b) => a.d - b.d);
  const best = ranked[0], c = best.c, nope = c.group.id === "nopes", close = best.d < 18, near = best.d < 32;
  ring.style.left = (e.clientX - rect.left) + "px"; ring.style.top = (e.clientY - rect.top) + "px"; ring.style.display = "block";
  const verdict = nope ? (near ? "Nope list territory" : "Leans warm") : close ? (mine.includes(c.name) ? "Yes! One of my two ♥" : "Yes, that's in my palette") : near ? "Close to my palette" : "Not a close match";
  const why = nope ? `Closest to ${c.name}. ${c.group.say}` : near ? `Closest to ${c.name}. ${c.group.say}` : `The nearest swatch is ${c.name}, but it's a fair way off. Check it by your face in daylight.`;
  const res = $("#result");
  res.innerHTML = `<div class="cmp"><div style="background:${hex};color:${L[0] > 60 ? "#17121E" : "#fff"}">You tapped</div><div style="background:${c.hex};color:${c.lab[0] > 60 ? "#17121E" : "#fff"}">${esc(c.name)}</div></div><div class="verdict">${esc(verdict)}</div><p>${esc(why)}</p>${!nope && ranked[1] ? `<p class="small" style="font-style:normal">Also near: ${esc(ranked[1].c.name)}${ranked[2] ? ", " + esc(ranked[2].c.name) : ""}</p>` : ""}`;
  res.style.display = "block";
});

/* ---------- start ---------- */
paintTwo(); paintCk(); route(); loadWx();
if ("serviceWorker" in navigator && location.protocol === "https:") { try { navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {} }
}

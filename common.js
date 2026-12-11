/* Shared by every page: theme, header, footer, helpers and the product preview engine. */
document.documentElement.classList.add("js");
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const toast = m => { const t = $("toast"); if (!t) return; t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2600); };
/* Stage 2 swaps this for the online database. Pages only read D. */
const Store = { load: async () => CONFIG };

let D, WORKS = [], TAROT = [], PRODUCTS = [], MATS = [], PAL = [], ALL = [], REAL = [], HAS_WA = false;
const wa = t => "https://wa.me/" + D.whatsapp + (t ? "?text=" + encodeURIComponent(t) : "");
const lum = hex => { const n = parseInt(String(hex).slice(1), 16); return (0.299*(n>>16) + 0.587*((n>>8)&255) + 0.114*(n&255)) / 255; };
const enc = s => esc(encodeURI(s));
const ratioNum = r => { const p = String(r || "4/5").split("/").map(Number); return p[1] ? p[0] / p[1] : (p[0] || .8); };

const NAV = [["art","Art","art.html"],["studio","Studio","studio.html"],["nails","Nails","nails.html"],["tarot","Tarot","tarot.html"],["collaborate","Collaborate","index.html#collaborate"],["about","About","index.html#about"]];
function themes() { return {
  sky:      { bg: "images/clouds.jpg",      hero: D.heroArt || "images/art-2.jpg", pos: "57% 38%", alt: D.heroAlt || "" },
  charcoal: { bg: "images/bg-charcoal.jpg", hero: "images/art-4.jpg", pos: "50% 38%", alt: "Charcoal drawing by Maru" },
  mustard:  { bg: "images/bg-mustard.jpg",  hero: "images/art-1.jpg", pos: "42% 30%", alt: "Illustrated portrait by Maru" }
}; }
let TH = "sky", THEME_SET = {};

function chrome(page, opts) {
  const nav = NAV.map(n => '<a href="' + n[2] + '"' + (n[0] === page ? ' class="on" aria-current="page"' : '') + '>' + n[1] + '</a>').join("");
  document.body.insertAdjacentHTML("afterbegin",
    '<a class="skip" href="#top">Skip to content</a><div class="sky" aria-hidden="true"></div>' +
    '<header id="hdr"><div class="wrap"><a class="mark" href="index.html" aria-label="Home"><span class="nm"></span></a><nav aria-label="Main">' + nav + '</nav></div></header>');
  document.body.insertAdjacentHTML("beforeend",
    '<footer><div class="in"><div class="flinks"><a href="art.html">Art</a><a href="studio.html">Studio</a><a href="nails.html">Nails</a><a href="tarot.html">Tarot</a></div>' +
    '<div class="s"><span class="nm"></span></div>by <span id="artist3"></span> &nbsp;·&nbsp; <span id="yr"></span><p class="cp" id="copy"></p></div>' +
    '<details class="status"><summary>What works today</summary><h4>Working now</h4><ul><li>Exhibition of every artwork you add, with a zoom viewer</li><li>Studio previews: products, materials, colours, sizes, personal messages</li><li>Ten-nail puzzle designer and individual nail view</li><li>Tarot gallery with your own card interpretations</li><li>Collaboration brief and enquiries by WhatsApp, email or copy (once you add your details)</li></ul>' +
    '<h4>Demonstration only</h4><ul><li>Product pictures are illustrations until you add real footage</li><li>Sizes and materials are samples for you to edit</li></ul>' +
    '<h4>Still to be connected (next stage)</h4><ul><li>Admin dashboard and secure online uploads</li><li>Database, contact form and payments</li><li>Pricing, print-on-demand and delivery partners (none are connected)</li></ul></details></footer>' +
    '<div class="toast" id="toast" role="status" aria-live="polite"></div>');
  const hdr = $("hdr"), on = () => hdr.classList.toggle("stuck", opts.solid || scrollY > 30);
  addEventListener("scroll", on, {passive:true}); on();
}

async function boot(page, ready, opts) {
  opts = opts || {};
  D = await Store.load();
  HAS_WA = !!D.whatsapp; WORKS = D.works || []; TAROT = D.tarot || []; PRODUCTS = D.products || []; MATS = D.materials || []; PAL = D.palettes || [];
  ALL = WORKS.map(w => ({title: w.title, image: w.image}));   /* Studio and the nail designer use only the physical artworks. Tarot cards live on their own page. */
  REAL = ALL.map((a, i) => ({a, i})).filter(o => o.a.image);
  THEME_SET = themes();
  const q = new URLSearchParams(location.search).get("theme");
  TH = (q && THEME_SET[q]) ? q : (THEME_SET[D.theme] ? D.theme : "sky");
  document.documentElement.dataset.theme = TH;
  document.documentElement.style.setProperty("--bgimg", 'url("' + THEME_SET[TH].bg + '")');
  chrome(page, opts);
  document.title = (opts.title ? opts.title + " · " : "") + D.name + " by " + D.artist;
  document.querySelectorAll(".nm").forEach(e => e.textContent = D.name);
  ["artist","artist2","artist3"].forEach(id => { const e = $(id); if (e) e.textContent = D.artist; });
  $("yr").textContent = new Date().getFullYear(); $("copy").textContent = D.copyright || "";
  await ready(D);
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), {threshold:.1}) : null;
  document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));
  if (page === "home" && "IntersectionObserver" in window) {
    const links = [...document.querySelectorAll("nav a")];
    const so = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "index.html#" + en.target.id)); }), {rootMargin:"-45% 0px -50% 0px"});
    ["collaborate","about"].forEach(id => { const s = $(id); if (s) so.observe(s); });
  }
}

function thumbBtns(host, current, onPick) {
  host.innerHTML = REAL.length ? REAL.map(o => '<button class="thumb" data-i="' + o.i + '" aria-pressed="' + (o.i === current) + '" aria-label="' + esc(o.a.title) + '"><img src="' + enc(o.a.image) + '" alt=""></button>').join("") : '<p class="fine">Add artwork in config.js to preview it here.</p>';
  host.onclick = e => { const b = e.target.closest(".thumb"); if (b) onPick(+b.dataset.i); };
}
function colourPicker(host, get, set) {
  let pal = Math.max(0, PAL.findIndex(p => p.colours.map(c => c.toLowerCase()).includes(String(get()).toLowerCase())));
  host.innerHTML = '<div class="pills"></div><div class="sw"></div>';
  const tabs = host.firstChild, sw = host.lastChild;
  function draw() {
    tabs.innerHTML = PAL.map((p, i) => '<button class="pill sm" data-p="' + i + '" aria-pressed="' + (i === pal) + '">' + esc(p.name) + '</button>').join("");
    sw.innerHTML = (PAL[pal] ? PAL[pal].colours : []).map(c => '<button class="swatch" data-c="' + c + '" style="background:' + c + '" aria-pressed="' + (c.toLowerCase() === String(get()).toLowerCase()) + '" aria-label="Colour ' + c + '"></button>').join("") +
      '<label class="swatch custom" title="Choose any colour"><input type="color" value="' + get() + '" aria-label="Custom colour"></label>';
  }
  tabs.onclick = e => { const b = e.target.closest(".pill"); if (b) { pal = +b.dataset.p; draw(); } };
  sw.onclick = e => { const b = e.target.closest(".swatch[data-c]"); if (b) { set(b.dataset.c); draw(); } };
  sw.addEventListener("input", e => { if (e.target.type === "color") set(e.target.value); });
  draw(); return draw;
}
function enquiryButtons(host, textFn, subject) {
  const e = [];
  if (HAS_WA) e.push('<a class="btn" data-k="wa" target="_blank" rel="noopener" href="#">Enquire on WhatsApp</a>');
  if (D.email) e.push('<a class="btn" data-k="mail" href="#">Enquire by email</a>');
  e.push('<button class="btn ghost" data-k="copy" type="button">Copy my idea</button>');
  host.innerHTML = e.join("");
  const upd = () => { const t = textFn(), w = host.querySelector('[data-k=wa]'), m = host.querySelector('[data-k=mail]');
    if (w) w.href = wa(t); if (m) m.href = "mailto:" + D.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(t); };
  host.querySelector('[data-k=copy]').onclick = () => { const t = textFn();
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast("Copied. Paste it into a message to " + D.artist + "."), () => prompt("Copy your idea:", t)); };
  return upd;
}

/* ---------- textures & product scenes ---------- */
const MAT = {
  cotton:{f:"0.85",o:2,top:.12,body:.09}, linen:{f:"0.02 0.75",o:3,top:.2,body:.12},
  canvas:{f:"0.5",o:1,top:.24,body:.13,weave:1}, satin:{f:"0.02",o:1,top:.03,body:.03,sheen:1},
  paper:{f:"0.7",o:2,top:.08,body:.04}, ceramic:{f:"0.02",o:1,top:0,body:0,gloss:1},
  denim:{f:"0.9 0.35",o:2,top:.22,body:.16}, wool:{f:"0.4",o:3,top:.3,body:.2}
};
const texCache = {};
function texURI(id) { if (texCache[id]) return texCache[id]; const m = MAT[id]; if (!m) return "none";
  const w = m.weave ? "<pattern id='w' width='4' height='4' patternUnits='userSpaceOnUse'><path d='M0 .5H4M.5 0V4' stroke='black' stroke-opacity='.22'/></pattern><rect width='100%' height='100%' fill='url(#w)'/>" : "";
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='" + m.f + "' numOctaves='" + m.o + "' stitchTiles='stitch'/><feColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.5 -.5'/></filter><rect width='100%' height='100%' filter='url(#n)'/>" + w + "</svg>";
  return texCache[id] = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'; }
const FIXED = {print:"#3A2F27", canvas:"#F7F3EC", card:"#FFFDF8", bookmark:"#FFFDF8", tiles:"#EDE8E0", calendar:"#FFFDF8"};
const WALL = ["print","canvas","card","bookmark","wallpaper","tiles","calendar","diary","carpet"];
function over(kind){ if (kind !== "tiles") return "";
  return '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M130 100V400M200 100V400M270 100V400M60 175H340M60 250H340M60 325H340" stroke="rgba(60,50,40,.45)" stroke-width="3.5" fill="none"/><path d="M60 100H340V400H60Z" fill="none" stroke="rgba(60,50,40,.45)" stroke-width="3.5"/></svg>'; }
const SHAPES = {
shirt:"M130 62 L170 48 Q200 74 230 48 L270 62 L350 122 L316 178 L284 158 L284 442 L116 442 L116 158 L84 178 L50 122 Z",
  hoodie:"M138 76 L262 76 L332 124 L356 340 L318 346 L298 212 L298 444 L102 444 L102 212 L82 346 L44 340 L68 124 Z",
  tote:"M104 150 H296 L304 444 H96 Z",
  mug:"M120 150 H280 V340 Q280 392 200 392 Q120 392 120 340 Z",
  cushion:"M78 138 Q200 112 322 138 Q340 250 322 366 Q200 392 78 366 Q60 250 78 138 Z",
  robe:"M128 56 L176 44 L200 150 L224 44 L272 56 L356 128 L340 424 L298 446 L102 446 L60 424 L44 128 Z",
  print:"M86 70H314V422H86Z", canvas:"M88 78H312V410H88Z", card:"M104 70H296V420H104Z",
  bookmark:"M146 50H254Q262 50 262 58V430H138V58Q138 50 146 50Z",
  dress:"M170 50 L230 50 L238 112 Q262 132 258 192 L318 442 L82 442 L142 192 Q138 132 162 112 Z",
  backpack:"M110 122 Q110 72 200 72 Q290 72 290 122 V420 Q290 444 266 444 H134 Q110 444 110 420 Z",
  pillowcase:"M70 150 H330 V362 H70 Z",
  headwrap:"M60 180 Q130 158 200 180 T340 180 V330 Q270 352 200 330 T60 330 Z",
  wallpaper:"M40 60H360V402H40Z", tiles:"M60 100H340V400H60Z", carpet:"M80 110H320V390H80Z",
  laptop:"M70 150 H330 Q344 150 344 164 V360 Q344 374 330 374 H70 Q56 374 56 360 V164 Q56 150 70 150Z",
  diary:"M104 70H300Q312 70 312 82V418Q312 430 300 430H104Z", calendar:"M96 70H304V430H96Z",
  bottle:"M178 62 H222 V112 Q262 142 262 202 V420 Q262 444 238 444 H162 Q138 444 138 420 V202 Q138 142 178 112Z"
};
let UID = 0;
function scene(kind, c, matId) {
  const u = ++UID, m = MAT[matId] || {}, dark = lum(c) < .4, line = dark ? "rgba(255,255,255,.16)" : "rgba(0,0,0,.14)";
  const SH = SHAPES;
  const d = SH[kind] || SH.shirt; let back = "", extra = "";
  const st = 'fill="none" stroke="' + line + '" stroke-width="1.5"';
  if (kind === "shirt") extra = '<path d="M170 48 Q200 82 230 48" ' + st + ' stroke-width="3"/><path d="M116 158 Q140 300 124 440 M284 158 Q262 300 276 440" ' + st + '/>';
  if (kind === "hoodie") { back = '<path d="M146 80 Q200 -6 254 80 Q200 118 146 80Z" fill="' + c + '" stroke="' + line + '" stroke-width="1.5"/>';
    extra = '<path d="M158 78 Q200 22 242 78 Q200 106 158 78Z" fill="rgba(0,0,0,.2)"/><path d="M186 104 V160 M214 104 V160" ' + st + ' stroke-width="3"/><path d="M138 350 H262 L276 410 H124 Z" ' + st + '/>'; }
  if (kind === "tote") { back = '<path d="M150 160 C146 50 254 50 250 160" fill="none" stroke="' + (dark ? "#3a3742" : "#b9a68a") + '" stroke-width="13" stroke-linecap="round"/>'; extra = '<path d="M104 168 H296" ' + st + '/>'; }
  if (kind === "mug") { back = '<path d="M278 210 C350 200 350 330 276 330" fill="none" stroke="' + (dark ? "#3a3742" : c) + '" stroke-width="22" stroke-linecap="round"/><path d="M278 210 C350 200 350 330 276 330" fill="none" stroke="rgba(0,0,0,.14)" stroke-width="22" stroke-linecap="round"/>';
    extra = '<ellipse cx="200" cy="150" rx="80" ry="9" fill="' + (dark ? "#17151e" : "#ece8e1") + '" stroke="' + line + '"/>'; }
  if (kind === "cushion") extra = '<path d="M78 138 L112 170 M322 138 L288 170 M78 366 L112 334 M322 366 L288 334" ' + st + '/>';
  if (kind === "robe") extra = '<path d="M176 44 L200 150 L224 44" ' + st + ' stroke-width="2"/><rect x="58" y="268" width="284" height="24" rx="6" fill="rgba(0,0,0,.14)"/>';
  if (kind === "print") extra = '<rect x="96" y="80" width="208" height="332" fill="#F7F3EC"/>';
  if (kind === "canvas") back = '<path d="M312 78 L328 92 V424 L312 410Z" fill="#d6ccbc"/>';
  if (kind === "card") extra = '<rect x="104" y="70" width="9" height="350" fill="rgba(0,0,0,.07)"/>';
  if (kind === "bookmark") { extra = '<circle cx="200" cy="74" r="7" fill="rgba(0,0,0,.15)"/>'; back = '<path d="M200 430V472M192 430L187 468M208 430L213 468" stroke="#C9A66B" stroke-width="3" fill="none"/>'; }
  if (kind === "dress") extra = '<path d="M142 200 Q200 216 258 200" ' + st + ' stroke-dasharray="5 4"/><path d="M170 50 Q200 84 230 50" ' + st + '/><path d="M200 216 V442" ' + st + ' stroke-dasharray="5 4"/>';
  if (kind === "backpack") { back = '<path d="M180 76 Q200 36 220 76" fill="none" stroke="' + (dark ? "#3a3742" : "#b9a68a") + '" stroke-width="12" stroke-linecap="round"/><path d="M110 150 Q70 260 100 380 M290 150 Q330 260 300 380" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="12" stroke-linecap="round"/>';
    extra = '<path d="M120 150 H280" ' + st + '/><path d="M138 304 H262 V412 Q262 422 252 422 H148 Q138 422 138 412Z" ' + st + '/><circle cx="270" cy="150" r="4" fill="rgba(0,0,0,.3)"/>'; }
  if (kind === "pillowcase") extra = '<path d="M70 336 H330" ' + st + '/><path d="M70 150 Q200 168 330 150" ' + st + '/>';
  if (kind === "headwrap") extra = '<path d="M60 255 Q130 235 200 255 T340 255" ' + st + ' stroke-dasharray="2 6"/>';
  if (kind === "wallpaper") extra = '<rect x="40" y="402" width="320" height="22" fill="rgba(0,0,0,.14)"/><rect x="40" y="424" width="320" height="30" fill="rgba(120,90,60,.35)"/>';
  if (kind === "carpet") { let fr = ""; for (let x = 92; x <= 308; x += 12) fr += "M" + x + " 94V110M" + x + " 390V406"; back = '<path d="' + fr + '" stroke="' + (dark ? "#6b6672" : "#cdbfa8") + '" stroke-width="3" fill="none"/>';
    extra = '<rect x="94" y="124" width="212" height="252" ' + st + ' stroke-width="2.5" stroke-dasharray="3 5"/>'; }
  if (kind === "laptop") { back = '<path d="M160 150 Q200 106 240 150" fill="none" stroke="' + (dark ? "#3a3742" : "#b9a68a") + '" stroke-width="11" stroke-linecap="round"/>';
    extra = '<path d="M56 194 H344" ' + st + '/><circle cx="326" cy="194" r="6" fill="rgba(0,0,0,.3)"/>'; }
  if (kind === "diary") extra = '<path d="M104 70H130V430H104Z" fill="rgba(0,0,0,.18)"/><rect x="284" y="70" width="9" height="360" fill="rgba(0,0,0,.28)"/>';
  if (kind === "calendar") { let g = "M96 300H304"; for (let x = 124; x < 304; x += 30) g += "M" + x + " 300V424"; for (let y = 324; y < 424; y += 25) g += "M96 " + y + "H304"; extra = '<circle cx="200" cy="56" r="8" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="3"/><path d="' + g + '" stroke="rgba(0,0,0,.2)" fill="none"/>'; }
  if (kind === "bottle") extra = '<rect x="172" y="42" width="56" height="34" rx="6" fill="rgba(0,0,0,.4)"/><path d="M178 112 H222" ' + st + '/>';
  const f = m.f || "0.5";
  const defs = '<defs><path id="s' + u + '" d="' + d + '"/>' +
   '<linearGradient id="sh' + u + '" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>' +
   '<linearGradient id="sn' + u + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".28" stop-color="#fff" stop-opacity=".6"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".68" stop-color="#fff" stop-opacity=".32"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
   '<linearGradient id="gl' + u + '" x1="0" x2="1"><stop offset=".1" stop-color="#fff" stop-opacity="0"/><stop offset=".2" stop-color="#fff" stop-opacity=".75"/><stop offset=".28" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
   '<radialGradient id="fl' + u + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
   '<filter id="tx' + u + '" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="' + f + '" numOctaves="' + (m.o || 1) + '" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.5 -.5" result="a"/><feComposite in="a" in2="SourceGraphic" operator="in"/></filter>' +
   '<filter id="bl' + u + '"><feGaussianBlur stdDeviation="7"/></filter></defs>';
  const wall = WALL.includes(kind);
  const ground = wall ? '<use href="#s' + u + '" fill="rgba(30,20,10,.28)" transform="translate(7 10)" filter="url(#bl' + u + ')"/>' : '<ellipse cx="200" cy="452" rx="130" ry="18" fill="url(#fl' + u + ')"/>';
  const lay = '<use href="#s' + u + '" fill="' + c + '" stroke="' + line + '" stroke-width="1.5"/><use href="#s' + u + '" fill="url(#sh' + u + ')"/>' +
    (m.body ? '<use href="#s' + u + '" fill="#000" filter="url(#tx' + u + ')" opacity="' + m.body + '"/>' : "") +
    (m.sheen ? '<use href="#s' + u + '" fill="url(#sn' + u + ')"/>' : "") + (m.gloss ? '<use href="#s' + u + '" fill="url(#gl' + u + ')"/>' : "");
  return '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + defs + ground + back + lay + extra + '</svg>';
}

function mountStage(host, mini) {
  host.classList.add("stage-m"); if (mini) host.classList.add("mini");
  host.innerHTML = '<div class="bg"></div><div class="prt"><img alt=""><canvas></canvas></div><div class="ov"></div><div class="txt"></div><div class="tag">Preview</div>';
  host._m = {bg: host.children[0], prt: host.children[1], img: host.children[1].firstChild, cv: host.children[1].lastChild, ov: host.children[2], txt: host.children[3], tag: host.children[4]};
}

/* ---------- print engine: fill, pattern, mirror and wrap-around ---------- */
const IMGC = {}, TILEC = {}; let BAKE = 0;
function loadImg(src) { return IMGC[src] || (IMGC[src] = new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; })); }
function smallOf(img, max) { const k = img.src + "s" + max; if (TILEC[k]) return TILEC[k]; const r = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  const c = document.createElement("canvas"); c.width = Math.max(2, Math.round(img.naturalWidth * r)); c.height = Math.max(2, Math.round(img.naturalHeight * r)); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); return TILEC[k] = c; }
function mirrorOf(src) { const k = (src.src || "") + "m" + src.width; if (TILEC[k]) return TILEC[k]; const w = src.width, h = src.height, c = document.createElement("canvas"); c.width = w * 2; c.height = h * 2; const x = c.getContext("2d");
  [[0,0,1,1],[w*2,0,-1,1],[0,h*2,1,-1],[w*2,h*2,-1,-1]].forEach(q => { x.save(); x.translate(q[0], q[1]); x.scale(q[2], q[3]); x.drawImage(src, 0, 0); x.restore(); }); return TILEC[k] = c; }
/* paints the artwork into box b = {w,h} of ctx using the chosen layout */
function paintLayout(x, src, mode, o, bw, bh, wrapN) {
  const k = (o.scale || 100) / 100, dx = (o.dx || 0) / 100, dy = (o.dy || 0) / 100, ar = src.width / src.height;
  if (mode === "fill") {
    if (wrapN) { const n = Math.max(1, Math.round(bw / (bh * ar * k))), tw = bw / n; for (let i = 0; i < n; i++) x.drawImage(src, i * tw + dx * bw, 0, tw, bh); if (dx) for (let i = 0; i < n; i++) x.drawImage(src, i * tw + dx * bw - bw, 0, tw, bh); return; }
    const s = Math.max(bw / src.width, bh / src.height) * k, w = src.width * s, h = src.height * s; x.drawImage(src, (bw - w) / 2 + dx * bw, (bh - h) / 2 + dy * bh, w, h); return; }
  if (mode === "pattern" || mode === "mirror") {
    const t = mode === "mirror" ? mirrorOf(src) : src, tr = t.width / t.height;
    let tw = bw * (mode === "mirror" ? .5 : .3) * k, th = tw / tr;
    if (wrapN) { const n = Math.max(1, Math.round(bw / tw)); tw = bw / n; th = tw / tr; }
    const ox = ((dx * bw) % tw + tw) % tw - tw, oy = ((dy * bh) % th + th) % th - th;
    for (let yy = oy; yy < bh; yy += th) for (let xx = ox; xx < bw; xx += tw) x.drawImage(t, xx, yy, tw + .5, th + .5); return; }
  const h = bh * .92 * k, w = h * ar; x.drawImage(src, bw / 2 - w / 2 + dx * bw, bh / 2 - h / 2 + dy * bh, w, h);
}
async function bake(M, p, o, art, col, mini) {
  const tok = ++BAKE; M._tok = tok;
  const [img0, mask, photo] = await Promise.all([loadImg(art.image), p.tint ? loadImg(p.tint) : null, p.tint && p.media ? loadImg(p.media) : null]);
  if (!img0 || M._tok !== tok) return;
  const W = mini ? 240 : 800, ar = ((String(p.ratio || "4/5").split("/")).reduce((a, b) => a / b) ) , H = Math.round(W / ar), cv = M.cv;
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const x = cv.getContext("2d"); x.clearRect(0, 0, W, H);
  const src = smallOf(img0, mini ? 240 : 900), mode = o.mode || "single";
  if (p.curve) {
    const c = p.curve, bx = W * c.x / 100, by = H * c.y / 100, bw = W * c.w / 100, bh = H * c.h / 100, uw = bw * Math.PI;
    const U = document.createElement("canvas"); U.width = Math.round(uw); U.height = Math.round(bh);
    paintLayout(U.getContext("2d"), src, mode, o, U.width, U.height, true);
    for (let i = 0; i < bw; i++) { const nx = (i + .5) / bw * 2 - 1, th = Math.asin(nx), sx = Math.min(U.width - 1, Math.max(0, Math.round(U.width * (.5 + th / (2 * Math.PI)))));
      const dw = Math.max(1, Math.ceil(bw / (2 * bw) * 2)); x.drawImage(U, sx, 0, 1, U.height, bx + i, by, dw, bh); }
    const g = x.createLinearGradient(bx, 0, bx + bw, 0); g.addColorStop(0, "rgba(0,0,0,.55)"); g.addColorStop(.16, "rgba(0,0,0,.12)"); g.addColorStop(.34, "rgba(255,255,255,.0)"); g.addColorStop(.62, "rgba(0,0,0,.06)"); g.addColorStop(1, "rgba(0,0,0,.6)");
    x.globalCompositeOperation = "source-atop"; x.fillStyle = g; x.fillRect(bx, by, bw, bh);
    const hl = x.createLinearGradient(bx, 0, bx + bw, 0); hl.addColorStop(.2, "rgba(255,255,255,0)"); hl.addColorStop(.3, "rgba(255,255,255,.28)"); hl.addColorStop(.38, "rgba(255,255,255,0)"); x.fillStyle = hl; x.fillRect(bx, by, bw, bh);
    x.globalCompositeOperation = "source-over";
  } else {
    paintLayout(x, src, mode, o, W, H, false);
    if (!p.tint) { const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, "rgba(0,0,0,.14)"); g.addColorStop(.38, "rgba(255,255,255,.0)"); g.addColorStop(.7, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.18)");
      x.globalCompositeOperation = "source-atop"; x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalCompositeOperation = "source-over"; }
  }
  /* keep the print inside the product's outline */
  x.globalCompositeOperation = "destination-in";
  if (mask) x.drawImage(mask, 0, 0, W, H);
  else { x.save(); x.fillStyle = "#000"; x.scale(W / 400, H / 500); x.fill(new Path2D(SHAPES[p.kind] || SHAPES.shirt)); x.restore(); }
  x.globalCompositeOperation = "source-over";
  if (photo && !mini) { try { x.globalCompositeOperation = "multiply"; x.filter = "brightness(1.1)"; x.drawImage(photo, 0, 0, W, H); x.filter = "none"; } catch (e) {}
    x.globalCompositeOperation = "destination-in"; x.drawImage(mask, 0, 0, W, H); x.globalCompositeOperation = "source-over"; }
}

const isVideo = p => /\.(mp4|webm|mov)(\?|$)/i.test(p.media || "");
function renderStage(host, p, o, mini) {
  if (!host._m) mountStage(host, mini);
  const M = host._m, foot = !!p.media, matId = o.mat || (p.materials || [])[0], mat = MAT[matId] || {};
  const col = p.colourable === false ? (FIXED[p.kind] || "#EFE9DF") : (o.colour || "#EFE9DF");
  host.style.aspectRatio = p.ratio || "4/5"; host.style.setProperty("--ar", ratioNum(p.ratio));
  const sig = [p.id, matId, col, foot].join("|");
  if (host._sig !== sig) { host._sig = sig;
    M.bg.innerHTML = foot ? (isVideo(p) ? '<video src="' + enc(p.media) + '" ' + (p.poster ? 'poster="' + enc(p.poster) + '" ' : '') + 'autoplay muted loop playsinline preload="metadata"></video>' : '<img src="' + enc(p.media) + '" alt="' + esc(p.name) + ' mock-up">') + (p.tint ? '<div class="tint" style="background:' + esc(col) + ';-webkit-mask-image:url(' + enc(p.tint) + ');mask-image:url(' + enc(p.tint) + ')"></div>' : "") : scene(p.kind, col, matId);
    M.ov.innerHTML = foot ? (p.tint ? '<div class="shade" style="background-image:url(' + enc(p.media) + ');-webkit-mask-image:url(' + enc(p.tint) + ');mask-image:url(' + enc(p.tint) + ')"></div>' : "") : over(p.kind); }
  const a = ALL[o.art], pr = p.print || {x:30,y:30,w:40,h:40,rotate:0};
  if (a && a.image) {
    M.img.src = a.image; M.img.alt = a.title + " on a " + p.name.toLowerCase();
    const k = (o.scale || 100) / 100, w = pr.w * k, h = pr.h * k, cx = pr.x + pr.w/2 + (o.dx || 0) * .5, cy = pr.y + pr.h/2 + (o.dy || 0) * .5;
    const patch = !foot && p.colourable !== false && lum(col) < .4 && (pr.blend || "multiply") === "multiply";
    const dyed = foot && !!p.tint && lum(col) < .62;
    M.prt.style.cssText = "left:" + (cx - w/2) + "%;top:" + (cy - h/2) + "%;width:" + w + "%;height:" + h + "%;transform:rotate(" + (pr.rotate || 0) + "deg)" + (pr.skewX ? " skewX(" + pr.skewX + "deg)" : "") + (pr.skewY ? " skewY(" + pr.skewY + "deg)" : "") +
      ";mix-blend-mode:" + (patch || dyed ? "normal" : (pr.blend || "multiply")) + ";opacity:" + (pr.opacity != null ? pr.opacity : .96);
    M.prt.style.setProperty("--tex", texURI(matId)); M.prt.style.setProperty("--txo", foot ? 0 : (mat.top || 0));
    M.prt.style.setProperty("--sheen", mat.sheen ? "linear-gradient(115deg,transparent 22%,rgba(255,255,255,.55) 40%,transparent 55%,rgba(255,255,255,.3) 75%,transparent)" : (mat.gloss ? "linear-gradient(90deg,transparent 12%,rgba(255,255,255,.7) 22%,transparent 32%)" : "none"));
    M.prt.classList.toggle("patch", patch); M.prt.style.display = "";
    const cvMode = (o.mode && o.mode !== "single") || !!p.curve;
    M.img.style.display = cvMode ? "none" : ""; M.cv.style.display = cvMode ? "block" : "none";
    if (cvMode) { const s = M.prt.style; s.left = "0"; s.top = "0"; s.width = "100%"; s.height = "100%"; s.transform = "none";
      s.mixBlendMode = lum(col) < .55 ? "normal" : "multiply"; s.opacity = "1"; M.prt.classList.remove("patch");
      bake(M, p, o, a, col, !!mini); }
  } else M.prt.style.display = "none";
  const t = M.txt, msg = p.msg;
  if (p.personalise && msg && (o.pname || o.pmsg || o.occ)) {
    const fs = msg.fs || (msg.w < 34 ? .7 : 1);
    t.style.cssText = "left:" + msg.x + "%;top:" + msg.y + "%;width:" + msg.w + "%;font-size:" + fs + "em;display:block";
    t.innerHTML = (o.occ ? '<span class="to">' + esc(o.occ) + '</span>' : "") + (o.pname ? '<span class="mm">For ' + esc(o.pname) + '</span>' : "") + (o.pmsg ? '<span class="mm" style="font-size:' + (o.pname ? 3.6 : 4.4) + 'cqw;margin-top:.3em">' + esc(o.pmsg) + '</span>' : "");
    t.style.fontSize = ""; t.style.setProperty("font-size", fs + "em");
  } else t.style.display = "none";
  M.tag.textContent = (foot ? p.name + " · " : "") + "Preview";
}

const tints = ["linear-gradient(160deg,#BFE0E8,#F4D2BC)","linear-gradient(160deg,#F4D2BC,#E3D6EC)","linear-gradient(160deg,#C9D9DC,#FBF6EE)"];
const phHTML = (ratio, i, t) => '<div class="ph" style="aspect-ratio:' + esc(ratio) + ';background:' + tints[i % 3] + '">' + (t || "Artwork coming soon") + '</div>';
const imgHTML = (src, alt, ratio, i, lazy) => src ? '<img src="' + enc(src) + '" alt="' + esc(alt) + '" ' + (lazy ? 'loading="lazy" ' : '') + 'onerror="this.outerHTML=\'<div class=ph style=aspect-ratio:' + esc(ratio) + '>Coming soon</div>\'">' : phHTML(ratio, i);

/* Art protection: raises the effort needed to copy images. It cannot stop screenshots. */
(function () {
  const block = e => { if (e.target.closest && e.target.closest("img,video,.frame,.zwrap,.pi,.tface,.stage-m,.work,dialog")) e.preventDefault(); };
  document.addEventListener("contextmenu", block);
  document.addEventListener("dragstart", e => { if (e.target.tagName === "IMG" || e.target.tagName === "VIDEO") e.preventDefault(); });
  document.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && ["s","p","u"].includes(e.key.toLowerCase())) e.preventDefault(); });
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.querySelectorAll) { (n.tagName === "IMG" ? [n] : n.querySelectorAll("img")).forEach(i => i.draggable = false); } })))
    .observe(document.documentElement, {childList: true, subtree: true});
  document.querySelectorAll("img").forEach(i => i.draggable = false);
})();

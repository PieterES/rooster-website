// Second set of Google Ads (Performance Max) image assets: price and customisation.
// Usage: node scripts/ad-assets/render-v2.mjs [filter]  → writes PNGs at 2x to scripts/ad-assets/out/v2/
// The optional filter renders only assets whose name contains it (e.g. "bon").
//
// Fonts come from the app repo (../HorecaRooster: Newsreader, Libre Franklin, Courier Prime) so the
// ads match the product. Phone screens are built in HTML from the app's own labels; the desktop crops
// are the real screenshots in src/assets/screenshots and public/videos.
//
// Three styles: "papier" (the app's warm paper), "veld" (a whole flat field of green or the app's
// yellow highlighter) and "bon" (a till receipt). No gradients, no shadows, no eyebrows.
import { chromium } from "playwright";
import { readFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const app = path.resolve(root, "../HorecaRooster");
const out = path.join(root, "scripts/ad-assets/out/v2");
mkdirSync(out, { recursive: true });

const mime = { ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const data = (abs) => `data:${mime[path.extname(abs)]};base64,${readFileSync(abs).toString("base64")}`;
const font = (pkg, f) => {
  const p = path.join(app, "node_modules", pkg, "files", f);
  if (!existsSync(p)) throw new Error(`Font not found: ${p} (run npm install in ../HorecaRooster)`);
  return data(p);
};
const logo = readFileSync(path.join(root, "public/favicon.svg"), "utf8");
const img = {
  schedule: data(path.join(root, "src/assets/screenshots/admin-schedule.png")),
  settings: data(path.join(root, "public/videos/settings-nl.jpg")),
};

// Colours. The app's paper and ink, the site's green, and the app's highlighter yellow.
const C = {
  paper: "#efe9dc",
  ink: "#1d2620",
  ink2: "#4a554e",
  green: "#22342B",
  greenInk: "#f3efe4",
  yellow: "#ffe873",
};

const base = `
<style>
  @font-face { font-family: Newsreader; src: url(${font("@fontsource-variable/newsreader", "newsreader-latin-wght-normal.woff2")}) format("woff2"); font-weight: 200 800; }
  @font-face { font-family: Franklin; src: url(${font("@fontsource-variable/libre-franklin", "libre-franklin-latin-wght-normal.woff2")}) format("woff2"); font-weight: 100 900; }
  @font-face { font-family: Courier Prime; src: url(${font("@fontsource/courier-prime", "courier-prime-latin-400-normal.woff2")}) format("woff2"); font-weight: 400; }
  @font-face { font-family: Courier Prime; src: url(${font("@fontsource/courier-prime", "courier-prime-latin-700-normal.woff2")}) format("woff2"); font-weight: 700; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 100%; height: 100%; }
  body { font-family: Franklin, sans-serif; color: ${C.ink}; background: ${C.paper}; overflow: hidden; position: relative; }
  .h { font-family: Newsreader, serif; font-weight: 600; letter-spacing: -0.025em; line-height: 0.98; }
  .sub { font-weight: 400; line-height: 1.35; }
  .brand { display: flex; align-items: center; gap: .32em; font-family: Newsreader, serif; font-weight: 500; letter-spacing: -0.01em; }
  .brand svg { width: 1.25em; height: 1.25em; display: block; }
  .btn { display: inline-block; font-weight: 600; padding: .62em 1.05em; background: ${C.green}; color: #fff; }
  .abs { position: absolute; }

  /* Phone. A flat bezel, no shadow: it sits on the field by tone. */
  .phone { position: absolute; width: 390px; height: 844px; border-radius: 58px; background: #0d1310; padding: 13px; transform-origin: top left; }
  .scr { width: 100%; height: 100%; border-radius: 46px; overflow: hidden; position: relative;
    background: var(--sheet); color: var(--ink); font-family: Franklin, sans-serif; }
  .bar { height: 104px; padding: 46px 22px 0; display: flex; align-items: center; gap: 10px; background: var(--bar); color: var(--barInk);
    border-bottom: 4px solid var(--accent2); }
  .bar .wm { font-family: Newsreader, serif; font-size: 25px; font-weight: 500; }
  .bar .venue { font-size: 15px; opacity: .85; padding-left: 10px; border-left: 1px solid currentColor; }
  .bar .mono { width: 30px; height: 30px; border-radius: 50%; background: var(--accent2); color: var(--bar); display: grid; place-items: center;
    font-family: Newsreader, serif; font-weight: 700; font-size: 16px; }
  .bar .bell { margin-left: auto; width: 22px; height: 22px; opacity: .9; }
  .body { padding: 22px 22px 0; }
  .lbl { font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--accent); }
  .ttl { font-family: Newsreader, serif; font-weight: 600; letter-spacing: -0.01em; }
  .muted { color: var(--ink2); }
  .row { display: flex; align-items: center; gap: 14px; padding: 13px 0; border-bottom: 1px solid var(--rule); }
  .day { width: 46px; text-align: center; font-size: 11px; font-weight: 700; letter-spacing: .1em; color: var(--ink2); }
  .day b { display: block; font-family: Newsreader, serif; font-size: 22px; letter-spacing: 0; color: var(--ink); }
  .slot { flex: 1; border-left: 4px solid var(--accent); padding-left: 12px; font-size: 16px; font-weight: 600; }
  .slot span { display: block; font-weight: 400; color: var(--ink2); font-size: 14px; }
  .time { font-size: 15px; color: var(--ink2); }
  .nav { position: absolute; bottom: 0; left: 0; right: 0; height: 86px; background: var(--sheet); border-top: 1px solid var(--rule);
    display: flex; justify-content: space-around; padding-top: 14px; font-size: 12px; color: var(--ink2); }
  .nav div { display: flex; flex-direction: column; align-items: center; gap: 6px; }
  .nav svg { width: 24px; height: 24px; display: block; }
  .nav .on { color: var(--accent); font-weight: 700; }
  .tog { width: 46px; height: 24px; border: 2px solid var(--ink); position: relative; flex: none; }
  .tog::after { content: ""; position: absolute; top: 3px; width: 14px; height: 14px; }
  .tog.on { background: var(--ink); } .tog.on::after { right: 3px; background: var(--sheet); }
  .tog.off { border-color: var(--rule2); } .tog.off::after { left: 3px; background: var(--rule2); }
  .seg { display: flex; gap: 6px; margin-top: 8px; } .seg span { border: 1.5px solid var(--rule2); padding: 6px 8px; font-size: 12.5px; font-weight: 600; }
  .seg .sel { border: 2px solid var(--accent); background: var(--tint); color: var(--accent); }
  .field { border-bottom: 1.5px solid var(--rule2); padding: 8px 0 10px; font-size: 16px; color: var(--accent); line-height: 1.35; }

  /* Receipt */
  .bon { position: absolute; background: #fdfcf8; color: #23211d; font-family: "Courier Prime", monospace; padding: 54px 46px 70px; }
  .bon .r { display: flex; justify-content: space-between; }
  .bon .dash { border-top: 3px dashed #23211d; margin: 22px 0; opacity: .8; }
  .bon .tear { position: absolute; left: 0; right: 0; bottom: -18px; height: 18px;
    background: conic-gradient(from -45deg at 50% 100%, #fdfcf8 90deg, transparent 0) 0 0 / 36px 18px repeat-x; }
</style>`;

// ---------- building blocks ----------

const brand = (size, dark = false) =>
  `<div class="brand" style="font-size:${size}px">${dark ? logo.replace("<svg ", '<svg style="outline:2px solid rgba(243,239,228,.45)" ') : logo}<span>Gedekt</span></div>`;

const themes = {
  // The app as it ships (the demo company "De Gouden Lepel").
  standaard: { bar: "#22342B", barInk: "#f3efe4", accent2: "#a3a83e", sheet: "#fbf8f1", ink: "#1d2620", ink2: "#5d655f", rule: "#ddd8cb", rule2: "#9aa097", accent: "#55652a", tint: "#eef0dc" },
  // The app's real dark mode.
  donker: { bar: "#12161b", barInk: "#ece8dc", accent2: "#6fcf97", sheet: "#1b222b", ink: "#ece8dc", ink2: "#a9b2be", rule: "#36414e", rule2: "#66738a", accent: "#6fcf97", tint: "#1c3328" },
  // An example of a look built on request.
  bordeaux: { bar: "#6e1f2b", barInk: "#fff4ec", accent2: "#e9b44c", sheet: "#fff8f2", ink: "#2a1a1c", ink2: "#6f5d5f", rule: "#eadbd2", rule2: "#a89490", accent: "#8c2f39", tint: "#f8e6e2" },
};
const vars = (t) => Object.entries(themes[t]).map(([k, v]) => `--${k}:${v}`).join(";");

const barHtml = (venue, mono) =>
  `<div class="bar">${mono ? `<div class="mono">${mono}</div><span class="wm">${venue}</span>` : `<span class="wm">Gedekt</span><span class="venue">${venue}</span>`}<svg class="bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></div>`;

const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const navIcons = [
  '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  '<path d="M5 12l5 5L20 7"/>',
  '<path d="M7 7h13l-3-3M17 17H4l3 3"/>',
  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  '<path d="M4 6h16M4 12h16M4 18h16"/>',
];
const navHtml = (on = 0) =>
  `<div class="nav">${["Rooster", "Beschikbaar", "Ruilen", "Klokken", "Meer"].map((n, i) => `<div class="${i === on ? "on" : ""}">${icon(navIcons[i])}${n}</div>`).join("")}</div>`;

const screens = {
  dashboard: (venue, mono) => `${barHtml(venue, mono)}
    <div class="body">
      <p class="lbl" style="text-align:center">Jouw rooster</p>
      <p class="ttl" style="font-size:40px;text-align:center;line-height:1.05;margin:6px 0 18px">Donderdag<br>19 november</p>
      <div class="row"><div class="day">NU<b style="font-size:17px">bezig</b></div><div class="slot">Bediening<span>Diner</span></div><div class="time">17:00–23:00</div></div>
      <div class="row"><div class="day">VR<b>20</b></div><div class="slot">Bediening<span>Diner</span></div><div class="time">17:00–23:00</div></div>
      <div class="row"><div class="day">MA<b>23</b></div><div class="slot">Bar<span>Avond</span></div><div class="time">17:00–23:30</div></div>
      <div style="text-align:center;padding:22px 0 18px"><p class="ttl" style="font-size:30px">Week 47</p><p class="muted" style="font-size:15px">16 t/m 22 november</p></div>
      <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;letter-spacing:.1em"><span>DEZE WEEK GEWERKT</span><span style="letter-spacing:0;font-weight:500">22,5 / 38 u</span></div>
      <div style="height:6px;background:var(--rule);margin-top:8px"><div style="width:59%;height:100%;background:var(--ink)"></div></div>
      <div class="row" style="margin-top:8px"><div class="day">MA<b>16</b></div><div class="slot">Bediening<span>Lunch</span></div><div class="time">11:00–15:30</div></div>
      <div class="row"><div class="day">DI<b>17</b></div><div class="slot">Bediening<span>Diner</span></div><div class="time">17:00–23:00</div></div>
    </div>${navHtml(0)}`,

  verzoek: (venue) => `${barHtml(venue)}
    <div class="body">
      <p class="ttl" style="font-size:30px;margin-bottom:6px">Hulp</p>
      <div class="seg" style="margin:10px 0 16px"><span>Vraag</span><span>Probleem</span><span class="sel">Eigen functie</span></div>
      <p class="muted" style="font-size:14.5px;line-height:1.45">Een eigen functie, pagina of look. Beschrijf wat jullie nodig hebben en we bouwen het voor jullie zaak.</p>
      <p class="lbl" style="color:var(--ink);margin-top:22px">Wat wil je in de app?</p>
      <p class="field" style="min-height:92px">Een overzicht van wie de meeste sluitdiensten draait.</p>
      <p class="lbl" style="color:var(--ink);margin-top:20px">Zodat ik kan… <span style="font-weight:500;letter-spacing:.06em">(optioneel)</span></p>
      <p class="field">de sluitdiensten eerlijk verdelen.</p>
      <div style="margin-top:24px;background:var(--bar);color:var(--barInk);text-align:center;padding:14px;font-weight:600;font-size:16px">Versturen</div>
    </div>${navHtml(4)}`,

  instellingen: (venue) => `${barHtml(venue)}
    <div class="body">
      <p class="ttl" style="font-size:34px">Instellingen</p>
      <p class="muted" style="font-size:14.5px;margin:4px 0 14px">Kies welke onderdelen je gebruikt en hoeveel je zelf goedkeurt.</p>
      <p class="lbl" style="color:var(--ink)">Functies</p>
      ${[["Vakantie", "on", "Vakantieaanvragen door medewerkers."], ["Uren registratie", "on", "Klok in/uit, urenoverzicht en loonexport."], ["Medewerkers mogen zelf klokken via hun telefoon", "on", ""], ["Donkere modus", "off", "Donkere kleuren voor deze telefoon."]]
        .map(([t, s, d]) => `<div class="row" style="align-items:flex-start"><div style="flex:1"><p style="font-weight:600;font-size:15.5px;line-height:1.3">${t}</p>${d ? `<p class="muted" style="font-size:13px;margin-top:3px">${d}</p>` : ""}</div><span class="tog ${s}"></span></div>`).join("")}
      <p class="lbl" style="color:var(--ink);margin-top:18px">Verzoeken &amp; goedkeuring</p>
      <p style="font-weight:600;font-size:15.5px;margin-top:10px">Open diensten claimen</p>
      <div class="seg"><span class="sel">Ik beslis</span><span>Zelfde functie gaat vanzelf</span><span>Altijd goed</span></div>
    </div>${navHtml(4)}`,

  // The page from the example request, as it looks once it is built.
  sluitdiensten: (venue) => `${barHtml(venue)}
    <div class="body">
      <span style="display:inline-block;background:#ffe873;color:#1b2430;font-size:12px;font-weight:700;padding:3px 8px">Nieuw, door jullie gevraagd</span>
      <p class="ttl" style="font-size:32px;margin-top:10px">Sluitdiensten</p>
      <p class="muted" style="font-size:14.5px;margin:4px 0 14px">Wie sloot het vaakst, laatste 8 weken.</p>
      ${[["Thomas Bakker", "Barchef", 9], ["Mila Pietersen", "Bartender", 7], ["Sanne de Graaf", "Bartender", 6], ["Jesse Bos", "Barchef", 4], ["Lisa Kuiper", "Barista", 2], ["Milan Peters", "Bartender", 1]]
        .map(([n, f, c]) => `<div class="row" style="display:block"><div style="display:flex;justify-content:space-between;align-items:baseline"><p style="font-weight:600;font-size:15.5px">${n} <span class="muted" style="font-weight:400;font-size:13px">${f}</span></p><p class="ttl" style="font-size:20px">${c}</p></div><div style="height:6px;background:var(--rule);margin-top:7px"><div style="width:${c * 11}%;height:100%;background:var(--accent)"></div></div></div>`).join("")}
      <p class="muted" style="font-size:13px;margin-top:14px">Gemiddeld 4,8 per persoon. Thomas en Mila sluiten het vaakst.</p>
    </div>${navHtml(0)}`,
};

// A phone at (x, y) with height h, optionally rotated.
const phone = ({ x, y, h, theme = "standaard", screen = "dashboard", venue = "De Gouden Lepel", mono, rot = 0 }) => {
  const s = h / 844;
  return `<div class="phone" style="left:${x}px;top:${y}px;transform:scale(${s}) rotate(${rot}deg)"><div class="scr" style="${vars(theme)}">${screens[screen](venue, mono)}</div></div>`;
};

// A crop of a real screenshot: (sx, sy, sw) in source pixels → box (x, y, w, h).
const crop = ({ src, srcW, x, y, w, h, sx, sy, sw }) => {
  const k = w / sw;
  return `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#fff url(${src}) no-repeat;background-size:${srcW * k}px auto;background-position:${-sx * k}px ${-sy * k}px;outline:2px solid rgba(0,0,0,.12)"></div>`;
};

const receipt = ({ x, y, w, fs, rot = 0, compact = false }) => `
  <div class="bon" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;line-height:1.55;transform:rotate(${rot}deg)">
    <p style="text-align:center;font-weight:700;font-size:1.5em;letter-spacing:.08em">GEDEKT</p>
    <p style="text-align:center;font-size:.85em;white-space:nowrap">roosterapp voor de horeca</p>
    <div class="dash"></div>
    <div class="r"><span>Starter, per maand</span><span>10,00</span></div>
    <div class="r"><span>Per medewerker</span><span>0,00</span></div>
    <div class="r"><span>Jaarcontract</span><span>0,00</span></div>
    <div class="r"><span>Eerste maand</span><span>0,00</span></div>
    <div class="dash"></div>
    <div class="r" style="font-weight:700;font-size:1.35em"><span>TOTAAL</span><span>€10,00</span></div>
    ${compact ? "" : `<p style="margin-top:.9em">Tot 15 medewerkers.<br>Maandelijks opzegbaar.</p>`}
    <p style="text-align:center;margin-top:1.1em">*** gedekt.com ***</p>
    <div class="tear"></div>
  </div>`;

// ---------- the ads ----------

const L = { w: 1200, h: 628 };
const S = { w: 1200, h: 1200 };
const P = { w: 960, h: 1200 };
const dim = "rgba(243,239,228,.86)";
const cta = (fs, onDark) => `<span class="btn" style="font-size:${fs}px;${onDark ? `background:${C.yellow};color:${C.ink}` : ""}">Probeer een maand gratis</span>`;
// The three steps of a request, as on the home page. Plain sentences, no numbers.
const steps = (fs, color) => `<div style="font-size:${fs}px;line-height:1.4;color:${color};display:flex;flex-direction:column;gap:.7em">
  <p><b>Jullie beschrijven</b> wat je wilt: een functie, een pagina of een andere look.</p>
  <p><b>AI-agents bouwen het</b> meteen voor jullie zaak.</p>
  <p><b>Even later</b> staat het in jullie app.</p></div>`;

// Three phones side by side, sized to fit the width they are given.
const trio = ({ x0, y, width, gap, cap }) => {
  const w = (width - 2 * gap) / 3;
  const h = (w * 844) / 390;
  const list = [
    ["standaard", undefined, "De Gouden Lepel", "Standaard"],
    ["donker", undefined, "Café Kade", "Donkere modus"],
    ["bordeaux", "BN", "Bistro Noord", "Eigen look, op aanvraag"],
  ];
  return list.map(([t, mono, venue, label], i) => {
    const x = x0 + i * (w + gap);
    return phone({ x, y, h, theme: t, mono, venue }) +
      `<p class="abs" style="left:${x}px;top:${y - cap * 1.9}px;width:${w}px;text-align:center;font-size:${cap}px;font-weight:600">${label}</p>`;
  }).join("");
};

const assets = [
  // ===== 2. Eigen functie aanvragen =====
  {
    name: "verzoek-papier-square", ...S,
    html: `<body>
      <div class="abs" style="left:72px;top:72px">${brand(44)}</div>
      <h1 class="h abs" style="left:72px;top:180px;font-size:84px">Mis je iets?<br>Wij bouwen het.</h1>
      <p class="sub abs" style="left:72px;top:400px;width:560px;font-size:30px">Vraag in de app een eigen functie, pagina of look aan.</p>
      <div class="abs" style="left:72px;top:540px;width:520px">${steps(25, C.ink)}</div>
      <div class="abs" style="left:72px;top:1040px">${cta(30)}</div>
      ${phone({ x: 690, y: 250, h: 1180, screen: "verzoek" })}
    </body>`,
  },
  {
    name: "verzoek-veld-landscape", ...L,
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:56px;top:52px">${brand(32, true)}</div>
      <h1 class="h abs" style="left:56px;top:150px;font-size:64px">Mis je iets?<br>Wij bouwen het.</h1>
      <p class="sub abs" style="left:56px;top:310px;width:460px;font-size:24px;color:${dim}">Een eigen functie, pagina of look. Vraag het aan in de app.</p>
      <div class="abs" style="left:56px;top:510px">${cta(22, true)}</div>
      ${phone({ x: 900, y: 70, h: 860, screen: "dashboard", rot: 4 })}
      ${phone({ x: 620, y: 90, h: 860, screen: "verzoek", rot: -3 })}
    </body>`,
  },
  {
    name: "verzoek-geel-portrait", ...P,
    html: `<body style="background:${C.yellow}">
      <div class="abs" style="left:60px;top:60px">${brand(38)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:92px">Mis je iets?<br>Wij bouwen het.</h1>
      <p class="sub abs" style="left:60px;top:360px;width:760px;font-size:30px">Vraag in de app een eigen functie, pagina of look aan.</p>
      ${phone({ x: 250, y: 500, h: 1120, screen: "verzoek" })}
    </body>`,
  },
  {
    name: "verzoek-papier-landscape", ...L,
    html: `<body>
      <div class="abs" style="left:56px;top:52px">${brand(32)}</div>
      <h1 class="h abs" style="left:56px;top:150px;font-size:66px">Mis je iets?<br>Wij bouwen het.</h1>
      <p class="sub abs" style="left:56px;top:315px;width:600px;font-size:24px">Vraag in de app een eigen functie, pagina of look aan.</p>
      <div class="abs" style="left:56px;top:400px;width:620px">${steps(19, C.ink)}</div>
      ${phone({ x: 790, y: 60, h: 900, screen: "verzoek" })}
    </body>`,
  },

  // ===== 3. Jullie eigen look =====
  {
    name: "look-papier-landscape", ...L,
    html: `<body>
      <div class="abs" style="left:56px;top:52px">${brand(32)}</div>
      <h1 class="h abs" style="left:56px;top:150px;font-size:50px">Jullie kleuren.<br>Jullie logo.</h1>
      <p class="sub abs" style="left:56px;top:275px;width:330px;font-size:22px">Dezelfde complete roosterapp, in de look van jullie zaak.</p>
      <div class="abs" style="left:56px;top:510px">${cta(20)}</div>
      ${trio({ x0: 430, y: 130, width: 724, gap: 18, cap: 15 })}
    </body>`,
  },
  {
    name: "look-papier-square", ...S,
    html: `<body>
      <div class="abs" style="left:72px;top:72px">${brand(44)}</div>
      <h1 class="h abs" style="left:72px;top:170px;font-size:96px">Jullie kleuren. Jullie logo.</h1>
      <p class="sub abs" style="left:72px;top:300px;width:1000px;font-size:32px">Dezelfde complete roosterapp, in de look van jullie zaak.</p>
      ${trio({ x0: 72, y: 470, width: 1056, gap: 28, cap: 24 })}
    </body>`,
  },
  {
    name: "look-veld-portrait", ...P,
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:60px;top:60px">${brand(38, true)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:92px">Jullie kleuren.<br>Jullie logo.</h1>
      <p class="sub abs" style="left:60px;top:360px;width:760px;font-size:30px;color:${dim}">Dezelfde roosterapp, in de look van jullie zaak.</p>
      ${trio({ x0: 60, y: 540, width: 840, gap: 20, cap: 20 })}
    </body>`,
  },

  // ===== 4. €10 per maand =====
  {
    name: "prijs-bon-square", ...S,
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:72px;top:72px">${brand(44, true)}</div>
      <h1 class="h abs" style="left:72px;top:180px;font-size:88px">De hele bon.<br>Geen kleine<br>lettertjes.</h1>
      <p class="sub abs" style="left:72px;top:490px;width:440px;font-size:30px;color:${dim}">Vaste prijs per maand. Geen kosten per medewerker, geen jaarcontract.</p>
      <div class="abs" style="left:72px;top:1040px">${cta(30, true)}</div>
      ${receipt({ x: 590, y: 150, w: 550, fs: 31, rot: 3 })}
    </body>`,
  },
  {
    name: "prijs-bon-landscape", ...L,
    html: `<body>
      <div class="abs" style="left:56px;top:52px">${brand(32)}</div>
      <h1 class="h abs" style="left:56px;top:150px;font-size:62px">De hele bon. Geen<br>kleine lettertjes.</h1>
      <p class="sub abs" style="left:56px;top:300px;width:520px;font-size:24px">Een vaste prijs per maand. Geen kosten per medewerker, geen jaarcontract.</p>
      <div class="abs" style="left:56px;top:510px">${cta(22)}</div>
      ${receipt({ x: 720, y: 40, w: 420, fs: 20, rot: -3, compact: true })}
    </body>`,
  },
  {
    name: "prijs-bon-portrait", ...P,
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:60px;top:60px">${brand(38, true)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:80px">De hele bon. Geen<br>kleine lettertjes.</h1>
      ${receipt({ x: 170, y: 380, w: 620, fs: 30, rot: -2 })}
    </body>`,
  },
  {
    name: "prijs-geel-square", ...S,
    html: `<body style="background:${C.yellow}">
      <div class="abs" style="left:72px;top:72px">${brand(44)}</div>
      <p class="h abs" style="left:50px;top:150px;font-size:600px;letter-spacing:-0.05em;line-height:1">€10</p>
      <h1 class="h abs" style="left:72px;top:690px;font-size:80px">per maand, voor je hele team.</h1>
      <p class="abs" style="left:72px;top:840px;font-size:34px;line-height:1.5;font-weight:500">Geen kosten per medewerker.<br>Geen jaarcontract.<br>Eerste maand gratis.</p>
      <div class="abs" style="left:72px;top:1040px">${cta(30)}</div>
    </body>`,
  },
  {
    name: "prijs-geel-landscape", ...L,
    html: `<body style="background:${C.yellow}">
      <p class="h abs" style="left:40px;top:40px;font-size:420px;letter-spacing:-0.05em;line-height:1">€10</p>
      <div class="abs" style="left:780px;top:52px">${brand(32)}</div>
      <h1 class="h abs" style="left:780px;top:150px;font-size:54px">per maand, voor<br>je hele team.</h1>
      <p class="abs" style="left:780px;top:300px;width:380px;font-size:22px;line-height:1.5;font-weight:500">Geen kosten per medewerker.<br>Geen jaarcontract.<br>Eerste maand gratis.</p>
      <p class="abs" style="left:56px;bottom:52px;font-size:24px;font-weight:600">Roosterapp voor de horeca</p>
      <div class="abs" style="left:780px;top:510px">${cta(22)}</div>
    </body>`,
  },
  {
    name: "prijs-geel-portrait", ...P,
    html: `<body style="background:${C.yellow}">
      <div class="abs" style="left:60px;top:60px">${brand(38)}</div>
      <p class="h abs" style="left:36px;top:160px;font-size:470px;letter-spacing:-0.05em;line-height:1">€10</p>
      <h1 class="h abs" style="left:60px;top:590px;font-size:78px">per maand, voor<br>je hele team.</h1>
      <p class="abs" style="left:60px;top:810px;font-size:32px;line-height:1.5;font-weight:500">Geen kosten per medewerker.<br>Geen jaarcontract.<br>Eerste maand gratis.</p>
      <div class="abs" style="left:60px;top:1060px">${cta(30)}</div>
    </body>`,
  },

  // ===== 5. Instellingen en eigen functies =====
  {
    name: "aanpasbaar-rooster-landscape", ...L,
    html: `<body>
      <div class="abs" style="left:56px;top:52px">${brand(32)}</div>
      <h1 class="h abs" style="left:56px;top:150px;font-size:50px">Begin compleet.<br>Maak hem van jullie.</h1>
      <p class="sub abs" style="left:56px;top:290px;width:420px;font-size:22px">Zet onderdelen aan of uit in de instellingen. Mis je iets, dan bouwen wij het.</p>
      <div class="abs" style="left:56px;top:510px">${cta(20)}</div>
      ${crop({ src: img.schedule, srcW: 2520, x: 560, y: 70, w: 700, h: 620, sx: 60, sy: 130, sw: 1200 })}
    </body>`,
  },
  {
    name: "aanpasbaar-instellingen-square", ...S,
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:72px;top:72px">${brand(44, true)}</div>
      <h1 class="h abs" style="left:72px;top:170px;font-size:92px">Begin compleet.<br>Maak hem van jullie.</h1>
      <p class="sub abs" style="left:72px;top:390px;width:900px;font-size:32px;color:${dim}">Zet onderdelen aan of uit. Mis je iets, dan bouwen wij het.</p>
      ${crop({ src: img.settings, srcW: 2560, x: 72, y: 540, w: 1200, h: 700, sx: 440, sy: 540, sw: 1380 })}
    </body>`,
  },
  {
    name: "aanpasbaar-instellingen-portrait", ...P,
    html: `<body>
      <div class="abs" style="left:60px;top:60px">${brand(38)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:76px">Begin compleet.<br>Maak hem van jullie.</h1>
      <p class="sub abs" style="left:60px;top:340px;width:780px;font-size:30px">Zet onderdelen aan of uit. Mis je iets, dan bouwen wij het.</p>
      ${crop({ src: img.settings, srcW: 2560, x: 60, y: 500, w: 1000, h: 700, sx: 440, sy: 540, sw: 1150 })}
    </body>`,
  },
  {
    name: "aanpasbaar-telefoons-landscape", ...L,
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:56px;top:52px">${brand(32, true)}</div>
      <h1 class="h abs" style="left:56px;top:150px;font-size:50px">Begin compleet.<br>Maak hem van jullie.</h1>
      <p class="sub abs" style="left:56px;top:290px;width:430px;font-size:22px;color:${dim}">Zet onderdelen aan of uit in de instellingen. Mis je iets, dan bouwen wij het.</p>
      <div class="abs" style="left:56px;top:510px">${cta(22, true)}</div>
      ${phone({ x: 600, y: 60, h: 880, screen: "instellingen", rot: -3 })}
      ${phone({ x: 880, y: 120, h: 880, screen: "verzoek", rot: 3 })}
    </body>`,
  },
  // ===== 6. Beschrijf wat je wilt. De app past zich aan. (request → result) =====
  ...(() => {
    const pair = ({ x0, y, h, gap, cap, color = "inherit" }) => {
      const w = (h * 390) / 844;
      const caps = ["Jullie vragen", "Even later in de app"];
      return [["verzoek", -2], ["sluitdiensten", 2]].map(([screen, rot], i) => {
        const x = x0 + i * (w + gap);
        return `<p class="abs" style="left:${x}px;top:${y - cap * 2}px;width:${w}px;text-align:center;font-size:${cap}px;font-weight:600;color:${color}">${caps[i]}</p>` +
          phone({ x, y, h, screen, rot });
      }).join("");
    };
    return [
      {
        name: "beschrijf-voorna-landscape", ...L,
        html: `<body>
          <div class="abs" style="left:56px;top:52px">${brand(32)}</div>
          <h1 class="h abs" style="left:56px;top:150px;font-size:48px">Beschrijf wat je wilt.<br>De app past zich aan.</h1>
          <p class="sub abs" style="left:56px;top:280px;width:420px;font-size:22px">Een functie, een pagina of een eigen look. Vraag het in de app, en even later staat het erin.</p>
          <div class="abs" style="left:56px;top:510px">${cta(20)}</div>
          ${pair({ x0: 540, y: 130, h: 640, gap: 24, cap: 16 })}
        </body>`,
      },
      {
        name: "beschrijf-voorna-square", ...S,
        html: `<body style="background:${C.green};color:${C.greenInk}">
          <div class="abs" style="left:72px;top:72px">${brand(44, true)}</div>
          <h1 class="h abs" style="left:72px;top:170px;font-size:88px">Beschrijf wat je wilt.<br>De app past zich aan.</h1>
          <p class="sub abs" style="left:72px;top:390px;width:1000px;font-size:30px;color:${dim}">Vraag het in de app, en even later staat het erin.</p>
          ${pair({ x0: 164, y: 560, h: 900, gap: 40, cap: 24 })}
        </body>`,
      },
      {
        name: "beschrijf-voorna-portrait", ...P,
        html: `<body>
          <div class="abs" style="left:60px;top:60px">${brand(38)}</div>
          <h1 class="h abs" style="left:60px;top:150px;font-size:72px">Beschrijf wat je wilt.<br>De app past zich aan.</h1>
          <p class="sub abs" style="left:60px;top:330px;width:780px;font-size:28px">Vraag het in de app, en even later staat het erin.</p>
          ${pair({ x0: 109, y: 500, h: 760, gap: 40, cap: 22 })}
        </body>`,
      },
    ];
  })(),

  // ===== 7. Beschrijf wat je wilt, en even later staat het in je app (type poster with the input field) =====
  ...(() => {
    const field = ({ x, y, w, h, fs, dark }) => `
      <div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#fffdf6;color:${C.ink};padding:${fs * 0.7}px ${fs * 0.8}px;border:3px solid ${dark ? "#fffdf6" : C.ink}">
        <p style="font-size:${fs * 0.42}px;font-weight:700;letter-spacing:.14em;text-transform:uppercase">Wat wil je in de app?</p>
        <p style="font-size:${fs}px;line-height:1.25;margin-top:${fs * 0.35}px;color:#3d4a1d">Een extra vraag bij het uitklokken: hoe druk was het vandaag?<span style="display:inline-block;width:${fs * 0.07}px;height:${fs * 1.05}px;background:${C.ink};vertical-align:-0.2em;margin-left:4px"></span></p>
      </div>`;
    return [
      {
        name: "beschrijf-type-geel-square", ...S,
        html: `<body style="background:${C.yellow}">
          <div class="abs" style="left:72px;top:72px">${brand(44)}</div>
          <h1 class="h abs" style="left:72px;top:180px;font-size:104px">Beschrijf wat je wilt.</h1>
          ${field({ x: 72, y: 360, w: 1056, h: 280, fs: 50 })}
          <p class="h abs" style="left:72px;top:700px;font-size:72px">Even later staat het in je app.</p>
          <p class="sub abs" style="left:72px;top:820px;width:1000px;font-size:32px">Een functie, een pagina of een eigen look. Vanaf €10 per maand.</p>
          <div class="abs" style="left:72px;top:1040px">${cta(30)}</div>
        </body>`,
      },
      {
        name: "beschrijf-type-geel-landscape", ...L,
        html: `<body style="background:${C.yellow}">
          <div class="abs" style="left:56px;top:48px">${brand(30)}</div>
          <h1 class="h abs" style="left:56px;top:118px;font-size:62px">Beschrijf wat je wilt.</h1>
          ${field({ x: 56, y: 210, w: 1088, h: 150, fs: 34 })}
          <p class="h abs" style="left:56px;top:400px;font-size:48px">Even later staat het in je app.</p>
          <div class="abs" style="right:56px;top:530px">${cta(22)}</div>
        </body>`,
      },
      {
        name: "beschrijf-type-veld-portrait", ...P,
        html: `<body style="background:${C.green};color:${C.greenInk}">
          <div class="abs" style="left:60px;top:60px">${brand(38, true)}</div>
          <h1 class="h abs" style="left:60px;top:160px;font-size:80px">Beschrijf wat je wilt.</h1>
          ${field({ x: 60, y: 320, w: 840, h: 330, fs: 52, dark: true })}
          <p class="h abs" style="left:60px;top:710px;font-size:60px;width:840px">Even later staat het in je app.</p>
          <p class="sub abs" style="left:60px;top:820px;width:820px;font-size:30px;color:${dim}">Een functie, een pagina of een eigen look. Vanaf €10 per maand.</p>
          <div class="abs" style="left:60px;top:1050px">${cta(30, true)}</div>
        </body>`,
      },
    ];
  })(),

  // ===== 8. Begin met een complete roosterapp. Pas hem aan zoals jullie willen. (the home page headline) =====
  {
    name: "begin-landscape", ...L,
    html: `<body>
      <div class="abs" style="left:56px;top:48px">${brand(30)}</div>
      <h1 class="h abs" style="left:56px;top:118px;font-size:46px">Begin met een complete roosterapp.<br>Pas hem aan zoals jullie willen.</h1>
      <p class="sub abs" style="left:56px;top:250px;width:420px;font-size:22px">Beschrijf in de app wat je wilt: een functie, een pagina of een eigen look. Even later staat het erin.</p>
      <div class="abs" style="left:56px;top:520px">${cta(20)}</div>
      ${crop({ src: img.schedule, srcW: 2520, x: 540, y: 250, w: 720, h: 420, sx: 60, sy: 130, sw: 1200 })}
      ${phone({ x: 930, y: 190, h: 540, screen: "sluitdiensten" })}
    </body>`,
  },
  {
    name: "begin-square", ...S,
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:72px;top:72px">${brand(44, true)}</div>
      <h1 class="h abs" style="left:72px;top:170px;font-size:60px">Begin met een complete roosterapp.<br>Pas hem aan zoals jullie willen.</h1>
      <p class="sub abs" style="left:72px;top:320px;width:1000px;font-size:30px;color:${dim}">Beschrijf in de app wat je wilt: een functie, een pagina of een eigen look. Even later staat het erin.</p>
      ${phone({ x: 183, y: 490, h: 860, screen: "dashboard", rot: -2 })}
      ${phone({ x: 620, y: 490, h: 860, screen: "sluitdiensten", rot: 2 })}
    </body>`,
  },
  {
    name: "begin-portrait", ...P,
    html: `<body style="background:${C.yellow}">
      <div class="abs" style="left:60px;top:60px">${brand(38)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:50px">Begin met een complete roosterapp.<br>Pas hem aan zoals jullie willen.</h1>
      <p class="sub abs" style="left:60px;top:290px;width:800px;font-size:28px">Beschrijf in de app wat je wilt, en even later staat het erin.</p>
      ${phone({ x: 250, y: 440, h: 1060, screen: "sluitdiensten" })}
    </body>`,
  },

];

const filter = process.argv[2];
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2 });
for (const a of assets.filter((a) => !filter || a.name.includes(filter))) {
  await page.setViewportSize({ width: a.w, height: a.h });
  await page.setContent(`<!doctype html><html lang="nl"><head><meta charset="utf-8">${base}</head>${a.html}</html>`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const file = `gedekt-${a.name}-${a.w * 2}x${a.h * 2}.png`;
  await page.screenshot({ path: path.join(out, file) });
  console.log(file);
}
await browser.close();

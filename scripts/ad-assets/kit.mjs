// Shared building blocks for the Google Ads images (render-v2.mjs) and videos (video.mjs):
// fonts from ../HorecaRooster, colours, base CSS, the brand lockup, and phone screens built from the
// app's own labels.
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const app = path.resolve(root, "../HorecaRooster");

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
  .brand .tag { font-family: Franklin, sans-serif; font-weight: 500; font-size: .56em; letter-spacing: 0; margin-left: .25em; padding-left: .6em; border-left: 2px solid currentColor; line-height: 1.3; opacity: .9; }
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
  .bon .r { display: flex; justify-content: space-between; gap: 1em; white-space: nowrap; }
  .bon .dash { border-top: 3px dashed #23211d; margin: 22px 0; opacity: .8; }
  .bon .tear { position: absolute; left: 0; right: 0; bottom: -18px; height: 18px;
    background: conic-gradient(from -45deg at 50% 100%, #fdfcf8 90deg, transparent 0) 0 0 / 36px 18px repeat-x; }
</style>`;

// ---------- building blocks ----------

const brand = (size, dark = false) =>
  `<div class="brand" style="font-size:${size}px">${dark ? logo.replace("<svg ", '<svg style="outline:2px solid rgba(243,239,228,.45)" ') : logo}<span>Gedekt</span><span class="tag">Roosterapp voor de horeca</span></div>`;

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
const navHtml = (on = 0, labels = ["Rooster", "Beschikbaar", "Ruilen", "Klokken", "Meer"]) =>
  `<div class="nav">${labels.map((n, i) => `<div class="${i === on ? "on" : ""}">${icon(navIcons[i])}${n}</div>`).join("")}</div>`;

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
    <div class="r"><span>Automatisch roosteren</span><span>0,00</span></div>
    <div class="r"><span>Per medewerker</span><span>0,00</span></div>
    <div class="r"><span>Jaarcontract</span><span>0,00</span></div>
    <div class="r"><span>Eerste maand</span><span>0,00</span></div>
    <div class="dash"></div>
    <div class="r" style="font-weight:700;font-size:1.35em"><span>TOTAAL</span><span>€10,00</span></div>
    <p style="margin-top:.9em;text-align:center;font-weight:700;font-size:1.15em">Jouw zaak, jouw app.</p>
    <p style="text-align:center;margin-top:1.1em">*** gedekt.com ***</p>
    <div class="tear"></div>
  </div>`;


export { root, data, logo, img, C, base, brand, themes, vars, barHtml, navHtml, screens, phone, crop, receipt };

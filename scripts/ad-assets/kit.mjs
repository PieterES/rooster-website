// Shared building blocks for the Google Ads images (render-v2.mjs) and videos (video.mjs):
// fonts from ../HorecaRooster, colours, base CSS, the brand lockup, the price, and the frames that hold the
// app screens (app-screens.mjs).
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const appRepo = path.resolve(root, "../HorecaRooster");

const mime = { ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const data = (abs) => `data:${mime[path.extname(abs)]};base64,${readFileSync(abs).toString("base64")}`;
const font = (pkg, f) => {
  const p = path.join(appRepo, "node_modules", pkg, "files", f);
  if (!existsSync(p)) throw new Error(`Font not found: ${p} (run npm install in ../HorecaRooster)`);
  return data(p);
};
const logo = readFileSync(path.join(root, "public/favicon.svg"), "utf8");
// The price, as on the pricing page (src/pages/prijzen.astro). "Automatisch" is the plan with automatic scheduling.
const PRICE = { base: "€2", auto: "€2,50", line: "Vanaf €2 per medewerker per maand" };

// Colours of the app's green-and-cream look and the site's amber.
const C = {
  paper: "#faf6ec",
  ink: "#18201b",
  ink2: "#58645b",
  green: "#1b4332",
  greenInk: "#f1f3e6",
  yellow: "#fbbf24",
};
// The app's green: two soft lights and the faint square grid.
const greenField = `background-color:${C.green};background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px),radial-gradient(circle at 18% 6%,rgba(251,191,36,.30),rgba(245,158,11,.10) 24%,transparent 44%),radial-gradient(circle at 98% 30%,rgba(82,183,136,.38),rgba(82,183,136,.12) 30%,transparent 52%);background-size:64px 64px,64px 64px,100% 100%,100% 100%`;

const base = `
<style>
  @font-face { font-family: Newsreader; src: url(${font("@fontsource-variable/newsreader", "newsreader-latin-wght-normal.woff2")}) format("woff2"); font-weight: 200 800; }
  @font-face { font-family: Franklin; src: url(${font("@fontsource-variable/libre-franklin", "libre-franklin-latin-wght-normal.woff2")}) format("woff2"); font-weight: 100 900; }
  @font-face { font-family: Courier Prime; src: url(${font("@fontsource/courier-prime", "courier-prime-latin-400-normal.woff2")}) format("woff2"); font-weight: 400; }
  @font-face { font-family: Courier Prime; src: url(${font("@fontsource/courier-prime", "courier-prime-latin-700-normal.woff2")}) format("woff2"); font-weight: 700; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 100%; height: 100%; }
  :root { --font-display: Newsreader; --font-body: Franklin; }
  body { font-family: Franklin, sans-serif; color: ${C.ink}; background: ${C.paper}; overflow: hidden; position: relative; }
  .h { font-family: Newsreader, serif; font-weight: 500; letter-spacing: -0.025em; line-height: 0.98; }
  .sub { font-weight: 400; line-height: 1.35; }
  .brand { display: flex; align-items: center; gap: .32em; font-family: Newsreader, serif; font-weight: 500; letter-spacing: -0.01em; }
  .brand svg { width: 1.25em; height: 1.25em; display: block; }
  .brand .tag { font-family: Franklin, sans-serif; font-weight: 500; font-size: .56em; letter-spacing: 0; margin-left: .25em; padding-left: .6em; border-left: 2px solid currentColor; line-height: 1.3; opacity: .9; }
  .btn { display: inline-block; font-weight: 600; padding: .62em 1.05em; background: ${C.green}; color: #fff; }
  .abs { position: absolute; }

  /* Phone. A flat bezel around a 390x844 app screen, no shadow: it sits on the field by tone. */
  .phone { position: absolute; width: 416px; height: 870px; border-radius: 58px; background: #0d1310; padding: 13px; transform-origin: top left; }
  .scr { width: 390px; height: 844px; border-radius: 46px; overflow: hidden; position: relative; background: #1b4332; }
  /* An admin screen (1400x875), cut to a window. */
  .desk { position: absolute; overflow: hidden; background: ${C.green}; border-radius: 18px; outline: 2px solid rgba(0,0,0,.14); }
  .desk > div { position: absolute; left: 0; top: 0; width: 1400px; height: 875px; transform-origin: 0 0; }

  /* Receipt */
  .bon { position: absolute; background: #fdfcf8; color: #23211d; font-family: "Courier Prime", monospace; padding: 54px 46px 70px; }
  .bon .r { display: flex; justify-content: space-between; gap: 1em; white-space: nowrap; }
  .bon .dash { border-top: 3px dashed #23211d; margin: 22px 0; opacity: .8; }
  .bon .tear { position: absolute; left: 0; right: 0; bottom: -18px; height: 18px;
    background: conic-gradient(from -45deg at 50% 100%, #fdfcf8 90deg, transparent 0) 0 0 / 36px 18px repeat-x; }
</style>`;

// ---------- building blocks ----------

const brand = (size, dark = false) =>
  `<div class="brand" style="font-size:${size}px">${dark ? logo.replace("<svg ", '<svg style="outline:2px solid rgba(243,239,228,.45)" ') : logo}<span>Gedekt.</span><span class="tag">Roosterapp voor de horeca</span></div>`;

const app = (o) => `<div data-app='${JSON.stringify(o)}'></div>`;

// The screens the still ads use.
const SCREENS = {
  rooster: { scene: "e-rooster", at: 0, still: true },
  verzoek: { story: "sluitdiensten", at: "typed" },
  sluitdiensten: { story: "sluitdiensten", at: "result" },
  standaard: { story: "look", at: "start" },
  bordeaux: { story: "look", at: "result" },
};

// A phone at (x, y) with height h, optionally rotated.
const phone = ({ x, y, h, screen = "rooster", rot = 0 }) =>
  `<div class="phone" style="left:${x}px;top:${y}px;transform:scale(${h / 870}) rotate(${rot}deg)"><div class="scr">${app(SCREENS[screen])}</div></div>`;

// A window on an admin screen: (sx, sy, sw) in the scene's 1400x875 pixels → box (x, y, w, h).
const desk = ({ scene, at, x, y, w, h, sx = 0, sy = 0, sw = 1400 }) => {
  const k = w / sw;
  return `<div class="desk" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div style="transform:scale(${k}) translate(${-sx}px,${-sy}px)" data-app='${JSON.stringify({ scene, at, still: true })}'></div></div>`;
};

const receipt = ({ x, y, w, fs, rot = 0 }) => `
  <div class="bon" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;line-height:1.55;transform:rotate(${rot}deg)">
    <p style="text-align:center;font-weight:700;font-size:1.5em;letter-spacing:.08em">GEDEKT.</p>
    <p style="text-align:center;font-size:.85em;white-space:nowrap">roosterapp voor de horeca</p>
    <div class="dash"></div>
    <p style="margin-bottom:.4em">Voorbeeld: 8 medewerkers</p>
    <div class="r"><span>8 × €2,00 per maand</span><span>16,00</span></div>
    <div class="r"><span>Vast bedrag</span><span>0,00</span></div>
    <div class="r"><span>Jaarcontract</span><span>0,00</span></div>
    <div class="r"><span>Eerste maand</span><span>0,00</span></div>
    <div class="dash"></div>
    <div class="r" style="font-weight:700;font-size:1.35em"><span>PER MAAND</span><span>€16,00</span></div>
    <p style="margin-top:.9em;text-align:center;font-weight:700;font-size:1.04em">Simpel roosteren.<br>Precies zoals jij dat wilt.</p>
    <p style="text-align:center;margin-top:1.1em">*** gedekt.com ***</p>
    <div class="tear"></div>
  </div>`;


export { root, data, logo, C, PRICE, greenField, base, brand, app, phone, desk, receipt };

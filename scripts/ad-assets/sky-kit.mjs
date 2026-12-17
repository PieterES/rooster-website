// Building blocks for the Google Ads in the app's current "sky" look, for images (render-v3.mjs) and videos
// (video-v3.mjs): the sky by day and by night, the type, the dial and the ticket as objects, and the website's live app
// scenes (src/scripts/ring-scenes/sky-*.ts) in a laptop screen or a phone, flat or in perspective.
import { build } from "esbuild";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
// As on the pricing page (src/components/ev/EvPricing.astro). "auto" is the plan with automatic scheduling.
export const PRICE = { base: "€2", auto: "€2,50", line: "Vanaf €2 per medewerker per maand" };

const G = "M717 737.1H760.8V747.7Q721.6 760.8 685 768.8Q648.4 776.8 615.2 780.4Q582.1 784 552.8 784Q490.3 784 436.8 767.1Q383.3 750.2 343.7 716.3Q304 682.3 281.9 631.6Q259.8 581 259.8 513.7Q259.8 436.2 296.2 377.6Q332.6 319.1 397.4 286.2Q462.2 253.4 546.8 253.4Q588.2 253.4 621.8 259.1Q655.4 264.9 682.8 273.5L637.9 277.6L683.2 240H688.4L722.6 422.1L712.7 423.9L626.1 282.8L685 343.5Q651.5 310.8 614 291.9Q576.4 272.9 533.2 272.9Q498.3 272.9 467 284.7Q435.6 296.4 411.3 322.9Q387.1 349.4 373.2 393.3Q359.4 437.3 359.4 502.1Q359.4 591.6 386.8 650.4Q414.2 709.2 459.5 738.3Q504.8 767.4 557.9 767.4Q575.2 767.4 591.2 764.7Q607.1 762.1 620.6 756.7Q634.2 751.3 644.3 743.8L627.2 769V574L553.1 557.6V545.8H764.2V557.6L717 571.8Z";
const sky = `data:image/webp;base64,${readFileSync(path.join(root, "src/assets/evening/sky.webp")).toString("base64")}`;

export const css = `
  *, ::before, ::after { box-sizing: border-box; margin: 0; padding: 0; border: 0 solid; transition: none !important; }
  .still .rs-ptr, .still .rs-ring { display: none !important; }
  html, body { width: 100%; height: 100%; overflow: hidden; }
  .ad { --ink: #14201a; --soft: #2c3a33; --sun: #e8963a; --fit: #1d4a38; --later: #7d9c88; --line: #d97a17; --mark: #1d4a38; --markg: #fdfaf2;
    position: relative; width: 100%; height: 100%; overflow: hidden; color: var(--ink); background: #e6ebe4; font-family: "Hanken Grotesk Variable"; -webkit-font-smoothing: antialiased; }
  .ad .a { position: absolute; }
  .ad .h { font: 400 80px/1 "Newsreader Variable"; letter-spacing: -0.042em; white-space: nowrap; }
  .ad .h i { font-style: normal; color: var(--sun); }
  .ad .p { font-weight: 400; line-height: 1.42; color: var(--soft); letter-spacing: -0.005em; }
  .ad .n { font-weight: 250; letter-spacing: -0.06em; line-height: 0.84; font-variant-numeric: tabular-nums; }
  /* the hour before service: a warm horizon under thin clouds */
  .bg { position: absolute; inset: 0; }
  .bg::after { content: ""; position: absolute; inset: 0; background: url(${sky}) 50% 0 / cover no-repeat; -webkit-mask: linear-gradient(#000 45%, transparent 92%); mask: linear-gradient(#000 45%, transparent 92%); }
  .day { background: radial-gradient(closest-side, rgb(255 200 120 / .95), rgb(251 210 150 / .5) 45%, rgb(251 217 165 / 0)) var(--gx, 60%) var(--gy, 85%) / var(--gw, 90%) var(--gh, 110%) no-repeat, linear-gradient(180deg, #9fb9b6 0, #bccec7 20%, #dfe0d0 42%, #f3dfba 66%, #f1e2c6 82%, #e9e8da 100%); }
  /* after sunset: ink above, the last ember on the horizon */
  .night { background: radial-gradient(75% 46% at var(--ex, 60%) 104%, rgb(255 190 104 / .92), rgb(232 140 58 / .5) 34%, rgb(176 98 48 / .16) 66%, rgb(120 70 40 / 0)), linear-gradient(180deg, #0a120e 0, #101b16 38%, #1a2a23 64%, #31382e 84%, #54492f 100%); }
  .night::after { opacity: .13; filter: saturate(.4); }
  .tall.night { background: radial-gradient(95% 30% at var(--ex, 50%) 102%, rgb(255 190 104 / .95), rgb(232 140 58 / .5) 36%, rgb(176 98 48 / .16) 68%, rgb(120 70 40 / 0)), linear-gradient(180deg, #0a120e 0, #101b16 40%, #1a2a23 68%, #31382e 88%, #54492f 100%); }
  .on-night { --ink: #f5f1e6; --soft: #c9d0c4; --fit: #f1ede4; --later: #7f9a8a; --line: #f0a24c; --sun: #f0a24c; --mark: #f1ede4; --markg: #1d4a38; }
  /* the app on a thin slab of glass */
  .slab { position: absolute; transform-style: preserve-3d; }
  .slab > .face { position: absolute; inset: 0; overflow: hidden; border-radius: var(--r); box-shadow: 0 0 0 1.5px rgb(255 255 255 / .55), 0 2px 3px rgb(60 40 10 / .12), 0 40px 70px -10px rgb(70 46 10 / .34), 0 110px 150px -30px rgb(60 38 10 / .42); }
  .slab::before { content: ""; position: absolute; inset: 0; border-radius: var(--r); background: linear-gradient(160deg, #f8f4e8, #b9b29b); transform: translate3d(0, 0, -14px); }
  .on-night .slab > .face { box-shadow: 0 0 0 1.5px rgb(255 240 214 / .3), 0 40px 80px rgb(0 0 0 / .5), 0 120px 160px -20px rgb(0 0 0 / .6); }
  .on-night .slab::before { background: linear-gradient(160deg, #6d6a56, #1a231d); }
  .slab .glare { position: absolute; inset: 0; border-radius: var(--r); background: linear-gradient(115deg, rgb(255 255 255 / .22) 0, rgb(255 255 255 / 0) 34%); }
  .tel { position: absolute; width: 418px; height: 872px; border-radius: 66px; padding: 14px; transform-origin: 0 0; background: linear-gradient(135deg, #3a423c 0, #10180f 16%, #0b110e 60%, #2d352f 100%); box-shadow: inset 0 0 0 2px rgb(255 255 255 / .16), inset 0 0 0 6px #0b110e, 0 50px 80px -14px rgb(60 38 8 / .5), 0 10px 22px rgb(50 32 8 / .22); }
  .on-night .tel { box-shadow: inset 0 0 0 2px rgb(255 240 214 / .34), inset 0 0 0 6px #0b110e, 0 60px 100px rgb(0 0 0 / .6); }
  .tel > div { position: relative; width: 390px; height: 844px; overflow: hidden; border-radius: 52px; }
  .app { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
  .dialx { overflow: visible; } .dialx path { stroke-linecap: round; } .dialx .d { stroke: var(--fit); } .dialx .f { stroke: var(--later); } .dialx .o { stroke: var(--line); }
  .on-night .dialx .d { filter: drop-shadow(0 0 5px rgb(255 226 180 / .3)); } .on-night .dialx .o { filter: drop-shadow(0 0 7px rgb(240 162 76 / .8)); }
  /* the ticket of a shift */
  .tk { position: absolute; width: 460px; transform-origin: 0 0; color: #f5f6ec; font-size: 18px; filter: drop-shadow(0 46px 50px rgb(60 38 8 / .38)); }
  .on-night .tk { filter: drop-shadow(0 46px 60px rgb(0 0 0 / .55)); }
  .tk .t1 { display: flex; justify-content: space-between; height: 92px; padding: 19px 30px; border-radius: 34px 34px 0 0; background: linear-gradient(100deg, #f2ae5c, #e8963a); color: #14201a; font-weight: 650; }
  .tk .t2 { margin-top: -33px; padding: 30px 30px 26px; border-radius: 34px 34px 0 0; background: radial-gradient(90% 130% at 82% 0%, #3d6a4e 0, rgb(55 95 70 / 0) 64%), #1d4a38; -webkit-mask: radial-gradient(circle 14px at 0 100%, #0000 97%, #000) 0 0 / 51% 100% no-repeat, radial-gradient(circle 14px at 100% 100%, #0000 97%, #000) 100% 0 / 51% 100% no-repeat; }
  .tk .t3 { position: relative; padding: 22px 30px 26px; border-radius: 0 0 34px 34px; background: #1d4a38; -webkit-mask: radial-gradient(circle 14px at 0 0, #0000 97%, #000) 0 0 / 51% 100% no-repeat, radial-gradient(circle 14px at 100% 0, #0000 97%, #000) 100% 0 / 51% 100% no-repeat; }
  .tk .t3::before { content: ""; position: absolute; left: 24px; right: 24px; top: -1px; border-top: 2.5px dotted rgb(255 255 255 / .38); }
  .tk .tm { display: flex; align-items: center; gap: 12px; font-size: 56px; font-weight: 280; line-height: 1; letter-spacing: -.055em; } .tk .tm u { position: relative; flex: 1; height: 3px; background: radial-gradient(circle 1.5px, #f0a24c 96%, transparent) 0 0 / 9px 3px repeat-x; } .tk .tm em { position: absolute; left: 50%; top: 50%; padding: 4px 13px; border-radius: 99px; background: #4b5d3d; color: #ffcf9b; font: 650 15px/1.4 "Hanken Grotesk Variable"; letter-spacing: 0; white-space: nowrap; transform: translate(-50%, -50%); }
  .tk .rw { display: flex; justify-content: space-between; margin-top: 12px; } .tk .rw span { color: #cfdcd1; }
  .tk .pp { display: flex; align-items: center; gap: 15px; } .tk .pp i { display: grid; place-items: center; width: 50px; height: 50px; border-radius: 99px; background: rgb(255 255 255 / .17); font: 650 16px "Hanken Grotesk Variable"; } .tk .pp p { flex: 1; line-height: 1.3; } .tk .pp small { display: block; font-size: 16px; color: #cfdcd1; } .tk .pp b.go { padding: 0 24px; border-radius: 99px; background: #fff; color: #14201a; line-height: 50px; font-weight: 600; }
  .bub { position: absolute; padding: .82em 1em .9em; border-radius: 1em 1em .28em 1em; background: #14201a; color: #f5f1e6; font: 400 50px/1.1 "Newsreader Variable"; letter-spacing: -.03em; box-shadow: 0 40px 70px -14px rgb(60 38 8 / .45); }
  .crd { position: absolute; border-radius: 34px; background: #fff; color: #14201a; box-shadow: 0 46px 80px -16px rgb(70 46 10 / .42), 0 4px 10px rgb(70 46 10 / .08); }
  .crd h3 { font: 400 1.75em/1.1 "Newsreader Variable"; letter-spacing: -.03em; } .crd .tl { display: grid; grid-template-columns: 1fr auto auto; align-items: center; gap: 0 .9em; padding: .62em 0; border-top: 1px solid #e8ece6; } .crd .tl span { display: flex; gap: .28em; } .crd .tl i { width: .72em; height: .72em; border-radius: 99px; background: #1d4a38; } .crd .tl b { min-width: .7em; text-align: right; font-weight: 300; font-size: 1.5em; letter-spacing: -.05em; }
`;

// ---------- parts ----------
export const mark = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="display:block;flex:none"><rect width="100" height="100" rx="25" style="fill:var(--mark)"/><path style="fill:var(--markg)" transform="translate(-14.526 -7.344) scale(.112)" d="${G}"/><circle cx="78.8" cy="73.5" r="6.6" fill="#e8963a"/></svg>`;
/** The name with its mark, and what it is. */
export const logo = (x, y, s, tag = true) => `<div class="a" style="left:${x}px;top:${y}px;display:flex;align-items:center;gap:${s * 0.34}px;white-space:nowrap">${mark(s * 1.28)}<span style="font:500 ${s}px/1 'Newsreader Variable';letter-spacing:-.025em">Gedekt<span style="color:var(--sun)">.</span></span>${tag ? `<span style="margin-left:${s * 0.16}px;font-size:${s * 0.54}px;font-weight:500;color:var(--soft)">Roosterapp voor de horeca</span>` : ""}</div>`;
export const head = (x, y, fs, html, extra = "") => `<h1 class="h a" style="left:${x}px;top:${y}px;font-size:${fs}px;${extra}">${html}<i>.</i></h1>`;
export const text = (x, y, fs, w, html, extra = "") => `<p class="p a" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;${extra}">${html}</p>`;
export const bg = (kind, vars = "") => `<div class="bg ${kind}" style="${vars}"></div>`;

/** An app scene at second t. Admin scenes are 1440x900, employees' 390x844. */
const scene = (id, t, k, sx = 0, sy = 0, name = "") => `<div class="app" data-scene="${id}" data-t="${t}" ${name ? `data-name="${name}"` : ""} style="transform:scale(${k}) translate(${-sx}px,${-sy}px)"></div>`;
/** The laptop screen as a slab: w wide; rotate = CSS rotations for a view in perspective; crop = the part that shows. */
export const slab = ({ id, t = 0, x, y, w, rotate = "", persp = 2400, origin = "50% 50%", crop, name }) => {
  const c = { sx: 0, sy: 0, sw: 1440, sh: 900, ...crop }, k = w / c.sw, h = c.sh * k;
  return `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;perspective:${persp}px"><div class="slab" style="inset:0;--r:${26 * k * 1.15}px;transform-origin:${origin};transform:${rotate || "none"}"><div class="face">${scene(id, t, k, c.sx, c.sy, name)}</div><div class="glare"></div></div></div>`;
};
export const phone = ({ id, t = 0, x, y, h, rot = 0, name, z = 1 }) => `<div class="tel" style="left:${x}px;top:${y}px;z-index:${z};transform:scale(${h / 872}) rotate(${rot}deg)"><div>${scene(id, t, 1, 0, 0, name)}</div></div>`;

/**
 * The dial as a sun: an evening in a big restaurant, every dash somebody for a quarter of an hour. r = radius of the open
 * middle, reach = how far the longest rays come; now = 0..1 how much of the evening has been worked; open = dashes in amber.
 */
export const sun = ({ cx, cy, r, reach, rings = 12, cols = 64, now = 0.45, open = 5, plate = "", weight = 1 }) => {
  const step = (reach - r) / rings, len = step * 0.66;
  const shape = (u) => 0.34 + 0.5 * Math.exp(-((u - 0.66) ** 2) / 0.035) + 0.22 * Math.exp(-((u - 0.27) ** 2) / 0.012) + 0.05 * Math.sin(u * 41);
  let out = "";
  for (let i = 0; i < cols; i++) {
    const u = (i + 0.5) / cols, a = Math.PI * (0.022 + u * 0.956), n = Math.max(2, Math.round(shape(u) * rings * 1.12));
    for (let j = 0; j < Math.min(rings, n); j++) {
      const R = r + j * step, isOpen = u > 0.8 && u < 0.8 + open / cols && j >= n - 2;
      const p = (q) => `${(cx - Math.cos(a) * q).toFixed(1)} ${(cy - Math.sin(a) * q).toFixed(1)}`;
      out += `<path class="${isOpen ? "o" : u < now ? "d" : "f"}" data-u="${u.toFixed(4)}" data-open="${isOpen ? 1 : 0}" d="M${p(R)}L${p(R + len)}" stroke-width="${((r / 34) * (1 + j * 0.09) * weight).toFixed(2)}"/>`;
    }
  }
  return `<svg class="a dialx" style="left:0;top:0;width:100%;height:100%">${plate ? `<path d="M${cx - r * 0.87} ${cy}A${r * 0.87} ${r * 0.87} 0 0 1 ${cx + r * 0.87} ${cy}V${cy + 4000}H${cx - r * 0.87}Z" fill="${plate}" stroke="none"/>` : ""}${out}</svg>`;
};

export const ticket = ({ x, y, w, rot = 0, done = false }) => `<div class="tk" style="left:${x}px;top:${y}px;transform:scale(${w / 460}) rotate(${rot}deg)"><div class="t1"><span>Open dienst, vanavond</span><span>Bar</span></div>
  <div class="t2"><div class="tm">21:30<u><em>3,5 uur</em></u>01:00</div><div class="rw"><b>Sluit</b><span>Bartender</span></div></div>
  <div class="t3"><div class="pp"><i>SG</i><p><b>Sanne de Graaf</b><small>9,5 uur deze week</small></p><b class="go">${done ? "Staat erop" : "Zet in"}</b></div><div class="pp" style="margin-top:16px"><i>JB</i><p><b>Jesse Bos</b><small>6 uur deze week</small></p><b class="go" style="background:rgb(255 255 255/.14);color:#f5f6ec">Zet in</b></div></div></div>`;
export const tally = ({ x, y, w, fs, rot = 0, n = 5 }) => `<div class="crd" style="left:${x}px;top:${y}px;width:${w}px;padding:${fs * 1.5}px ${fs * 1.6}px ${fs}px;font-size:${fs}px;transform:rotate(${rot}deg)"><h3 style="margin-bottom:.45em">Sluitdiensten</h3>${[["Thomas", 9], ["Mila", 7], ["Sanne", 6], ["Jesse", 4], ["Lisa", 2]].slice(0, n).map(([a, c]) => `<div class="tl">${a}<span>${"<i></i>".repeat(c)}</span><b>${c}</b></div>`).join("")}</div>`;

// ---------- the page ----------
let code;
/** Puts the fonts, styles and scenes in a page; call after setContent. Afterwards window.adScenes holds every scene. */
export async function dress(page, size) {
  if (!code) {
    const dir = path.join(root, "src/scripts/ring-scenes");
    const files = readdirSync(dir).filter((f) => /^sky-(?!(kit|today|phone|week|wish)\.)/.test(f));
    const entry = `import { trackSmooth } from "./src/scripts/ring-scenes/kit"; import "@fontsource-variable/newsreader/wght.css"; import "@fontsource-variable/hanken-grotesk/wght.css"; import "./src/styles/ring-scenes.css";
${files.map((f, i) => `import s${i} from "./src/scripts/ring-scenes/${f}";`).join("\n")}
const S = { ${files.map((f, i) => `"${f.replace(".ts", "").replace("sky-e-", "sky-")}": s${i}`).join(", ")} };
window.adMount = async () => {
  await Promise.all(["400 20px 'Newsreader Variable'", "500 20px 'Newsreader Variable'", "300 20px 'Hanken Grotesk Variable'"].map((f) => document.fonts.load(f, "€2 aé")));
  await document.fonts.ready;
  window.adScenes = [...document.querySelectorAll("[data-scene]")].map((host) => {
    const def = S[host.dataset.scene];
    host.classList.add("rs-stage"); host.style.width = (window.adSize?.w || def.w) + "px"; host.style.height = (window.adSize?.h || def.h) + "px"; host.dataset.cam = "0";
    const run = def.create(host, "nl"); run.update(Number(host.dataset.t));
    return { host, def, update: (t) => run.update(t), cam: (t) => trackSmooth(def.camera, t) };
  });
};`;
    const r = await build({ stdin: { contents: entry, resolveDir: root, loader: "ts" }, bundle: true, write: false, format: "iife", outdir: "out", loader: { ".woff2": "dataurl", ".woff": "dataurl", ".webp": "dataurl" } });
    code = { js: r.outputFiles.find((f) => f.path.endsWith(".js")).text, css: r.outputFiles.find((f) => f.path.endsWith(".css")).text };
  }
  await page.addStyleTag({ content: code.css + css });
  await page.addScriptTag({ content: code.js });
  await page.evaluate((z) => { window.adSize = z; return window.adMount(); }, size || null);
}
/** `still`: without the mouse pointer. */
export const doc = (night, body, still = true) => `<!doctype html><html lang="nl"><head><meta charset="utf-8"></head><body><div class="ad ${night ? "on-night" : ""} ${still ? "still" : ""}">${body}</div></body></html>`;

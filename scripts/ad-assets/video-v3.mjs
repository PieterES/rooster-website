// Google Ads videos in the app's sky look: the live app scenes with one line of text, closing in the same daylight with the price;
// and "film", a short brand film of one evening (an open spot, one click, covered).
// Usage: node scripts/ad-assets/video-v3.mjs [name] [16x9|1x1|9x16]   → MP4s in scripts/ad-assets/out/video-v3/
//        STILLS=1,5 node scripts/ad-assets/video-v3.mjs [name] [size]  → single moments as PNG, to check a layout
// Every frame is drawn at its own time, so each run gives the same video. No sound. Run a few at once for speed.
import { chromium } from "playwright";
import { mkdirSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import ffmpeg from "ffmpeg-static";
import { root, PRICE, bg, doc, dress, head, logo, sun, text, ticket } from "./sky-kit.mjs";

const out = path.join(root, "scripts/ad-assets/out/video-v3");
mkdirSync(out, { recursive: true });
const FPS = 30;
const OUT = 4 / 3; // the video is this much larger than the layout (1080 -> 1440); frames are drawn at 2x, so small text stays sharp
const END = 3.6; // seconds of the closing card
const SIZES = { "16x9": { w: 1920, h: 1080 }, "1x1": { w: 1080, h: 1080 }, "9x16": { w: 1080, h: 1920 } };

// from/to: the part of the scene that shows; say: [second of the video, words]; price: the closing line.
const auto = `Automatisch roosteren, vanaf ${PRICE.auto}<br>per medewerker per maand.`;
const wish = (id) => ({ scene: id, phone: true, from: 0.4, to: 13.2, say: [[0, "Mis je iets?<br>Beschrijf het"], [7.2, "Even later staat<br>het in je app"]] });
const VIDEOS = {
  overzicht: { scene: "sky-vandaag", from: 0.4, to: 11.8, say: [[0, "Nog één<br>plek open"], [3.2, "Eén klik, en<br>je bent gedekt"]] },
  rooster: { scene: "sky-automatisch", from: 1.2, to: 13, say: [[0, "Een nieuwe<br>week"], [4.6, "In een paar<br>klikken gevuld"]], price: auto },
  instellingen: { scene: "sky-instellingen", wide: true, from: 0.8, to: 11.8, say: [[0, "Stel hem in<br>zoals jij werkt"]] },
  beschikbaarheid: { scene: "sky-beschikbaar", phone: true, from: 0.4, to: 12.2, say: [[0, "Je team tikt<br>wanneer het kan"], [5.9, "Eén tik: kan.<br>Twee: liever"]] },
  "wens-pagina": wish("sky-wens-pagina"),
  "wens-look": wish("sky-wens-look"),
  "wens-weer": wish("sky-wens-weer"),
  film: { film: true, to: 8.6, from: 0 },
};

const L = {
  "16x9": { logo: [110, 96, 44], say: [106, 388, 104], end: [106, 330, 136], sub: [112, 640, 36, 620], down: 0, phone: { x: 1230, y: 70, h: 1180 }, desk: { x: 770, y: 206, w: 1080, h: 675 }, tk: { x: 1110, y: 150, w: 680 }, sun: { cx: 1330, cy: 1090, r: 300, reach: 900 }, endSun: { cx: 1380, cy: 1090, r: 290, reach: 860 } },
  "1x1": { logo: [64, 60, 38], say: [60, 152, 96], end: [60, 160, 140], sub: [66, 462, 36, 950], down: 270, phone: { x: 322, y: 384, h: 930 }, desk: { x: 54, y: 388, w: 972, h: 608, follow: 1.4 }, tk: { x: 250, y: 452, w: 580 }, sun: { cx: 540, cy: 1084, r: 240, reach: 650 }, endSun: { cx: 540, cy: 1084, r: 170, reach: 450 } },
  "9x16": { logo: [72, 150, 44], say: [68, 268, 124], end: [68, 268, 170], sub: [74, 640, 44, 940], down: 260, phone: { x: 254, y: 600, h: 1200 }, desk: { x: 60, y: 620, w: 960, h: 900, follow: 1.3 }, tk: { x: 170, y: 720, w: 740 }, sun: { cx: 540, cy: 1924, r: 270, reach: 740 }, endSun: { cx: 540, cy: 1924, r: 320, reach: 940 } },
};

const html = (v, size) => {
  const l = L[size], s = SIZES[size], tall = s.h > s.w;
  const say = (w, i) => `<div class="a say" data-i="${i}" style="inset:0;opacity:0">${head(l.say[0], l.say[1], l.say[2], w)}</div>`;
  const closing = (v.film ? `<div id="endsun" class="a" style="inset:0">${sun({ ...l.endSun, now: 2, open: 0, plate: "#fffdf7" })}</div>` : "")
    + `<div id="endsay" class="a" style="inset:0;opacity:0">${head(l.end[0], l.end[1], l.end[2], "Simpel<br>roosteren")}</div>`
    + `<div id="endsub" class="a" style="inset:0;opacity:0">${text(...l.sub, `${v.price ?? `${PRICE.line}.`}<br>Eerste maand gratis. <b style="font-weight:600;color:var(--ink)">gedekt.com</b>`)}</div>`;
  if (v.film) {
    return bg("day", `--gx:${size === "16x9" ? "72%" : "50%"};--gy:92%`) + `<div id="sun" class="a" style="inset:0">${sun({ ...l.sun, now: 0.45, plate: "#fffdf7" })}</div>` + logo(...l.logo) + say("Nog één<br>plek open", 0) + say("Vanavond<br>ben je gedekt", 1)
      + `<div id="tk" class="a" style="inset:0;z-index:5">${ticket({ ...l.tk, rot: 4 })}</div>` + closing;
  }
  const app = `<div class="app" data-scene="${v.scene}" data-t="${v.from}"></div>`;
  const screen = v.phone
    ? `<div id="dev" class="a" style="inset:0;z-index:3"><div class="tel" style="left:${l.phone.x}px;top:${l.phone.y}px;transform:scale(${l.phone.h / 872})"><div>${app}</div></div></div>`
    : `<div class="a" style="left:${l.desk.x}px;top:${l.desk.y}px;width:${l.desk.w}px;height:${l.desk.h}px;z-index:3"><div id="dev" class="slab" style="inset:0;--r:${size === "9x16" ? 34 : 24}px"><div class="face">${app}</div></div></div>`;
  // the screen stands straight, without the glass shine: tilted, small text turns soft
  return `<style>.ad .slab { transform-style: flat; } .slab::before { display: none; }</style>` + bg("day", `--gx:${size === "16x9" ? "74%" : "50%"};--gy:${tall ? "62%" : "80%"}`) + logo(...l.logo) + v.say.map(([, w], i) => say(w, i)).join("") + screen + closing;
};

// Runs in the page: everything as it stands at second t.
function frame(t, o) {
  const clamp = (x) => Math.max(0, Math.min(1, x)), p = (a, b) => clamp((t - a) / (b - a));
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), outE = (x) => 1 - Math.pow(1 - x, 4);
  const $ = (id) => document.getElementById(id);
  const rise = (el, a, b, d = 0.7) => { const i = outE(p(a, a + d)), z = b === undefined ? 0 : io(p(b, b + 0.35)); el.style.opacity = i * (1 - z); el.style.transform = `translateY(${(1 - i) * 46 - z * 26}px)`; };
  const body = o.to - o.from;
  document.querySelectorAll(".say").forEach((el, i) => rise(el, o.says[i] + (i ? 0.25 : 0.1), o.says[i + 1]));
  // the app plays; in the square and tall videos the view is closer (readable on a phone) and follows what happens
  const s = window.adScenes[0];
  if (s) {
    const at = o.from + Math.min(t, body);
    s.update(at);
    if (!o.phone) {
      const { w, h, follow, fixed } = o.desk, base = w / s.def.w;
      let k = base, tx = 0, ty = 0;
      if (follow) {
        const [cx, cy, z] = s.cam(at), near = Math.max(h / s.def.h, base);
        k = near * follow * (fixed ? 1 : 1 + 0.12 * z);
        tx = fixed ? -104 * k : Math.min(-104 * k, Math.max(w - s.def.w * k, w / 2 - cx * k));
        ty = Math.min(0, Math.max(h - s.def.h * k, h / 2 - cy * k));
        // it ends at the top left of the page, past the side menu
        const e = io(p(body - 0.2, body + 0.7));
        tx += (-104 * k - tx) * e; ty -= ty * e;
      }
      s.host.style.transform = `translate(${tx}px,${ty}px) scale(${k})`;
    }
    // it rises into place, and at the end slides down to make room for the closing words
    const far = 1 - outE(p(0, 1.7)), down = io(p(body - 0.2, body + 0.7)) * o.down;
    $("dev").style.opacity = outE(p(0, 0.5));
    $("dev").style.transform = `translateY(${far * 160 + down}px)`;
  }
  if (o.film) {
    const filled = io(p(4.5, 5.1)), run = 0.45 + 0.6 * io(p(5.6, 8.4));
    $("sun").querySelectorAll("path[data-u]").forEach((e) => {
      const u = Number(e.dataset.u), open = e.dataset.open === "1";
      e.style.opacity = outE(clamp((t - 0.15 - u * 1.1) / 0.5));
      const cls = open && filled < 0.5 ? "o" : u < run ? "d" : "f";
      if (e.getAttribute("class") !== cls) e.setAttribute("class", cls);
      if (open) e.style.strokeWidth = filled < 0.5 ? `${Number(e.getAttribute("stroke-width")) * (1 + 0.28 * Math.max(0, Math.sin(t * 5)) * p(1.4, 1.8))}` : "";
    });
    const i = outE(p(2.0, 2.9)), z = io(p(5.0, 5.6));
    $("tk").style.opacity = p(2.0, 2.3) * (1 - z);
    $("tk").style.transform = `translateY(${(1 - i) * 520 - z * 120}px)`;
    const go = $("tk").querySelector(".go"), press = p(4.0, 4.12) * (1 - p(4.14, 4.3)), done = t >= 4.14;
    go.style.transform = `scale(${1 - press * 0.09})`;
    go.textContent = done ? "Staat erop" : "Zet in";
    const hd = $("tk").querySelector(".t1");
    hd.style.background = done ? "#dbe5dc" : "";
    hd.firstElementChild.textContent = done ? "Gedekt, vanavond" : "Open dienst, vanavond";
  }
  // the closing words, in the same light
  rise($("endsay"), body + 0.35);
  rise($("endsub"), body + 0.75);
  if (o.film) $("sun").style.opacity = 1 - io(p(body - 0.2, body + 0.4));
  $("endsun")?.querySelectorAll("path[data-u]").forEach((e) => (e.style.opacity = outE(clamp((t - body - 0.3 - Number(e.dataset.u) * 0.9) / 0.4))));
}

const args = process.argv.slice(2);
const stills = process.env.STILLS?.split(",").map(Number);
const browser = await chromium.launch();
for (const [name, v] of Object.entries(VIDEOS)) {
  if (args.some((a) => VIDEOS[a]) && !args.includes(name)) continue;
  for (const [size, s] of Object.entries(SIZES)) {
    if (args.some((a) => SIZES[a]) && !args.includes(size)) continue;
    const page = await browser.newPage({ viewport: { width: s.w, height: s.h }, deviceScaleFactor: 2 });
    page.on("pageerror", (e) => console.error(name, size, e.message));
    await page.setContent(doc(false, html(v, size), false));
    await dress(page);
    const o = { from: v.from, to: v.to, phone: !!v.phone, film: !!v.film, desk: v.wide && size === "9x16" ? { ...L[size].desk, follow: 1, fixed: true } : L[size].desk, // whole sentences in view
      down: L[size].down, says: [...(v.film ? [0.4, 4.6] : v.say.map(([a]) => a)), v.to - v.from - 0.2] };
    await page.evaluate(`window.adFrame = ${frame.toString()}`);
    const step = (t) => page.evaluate(([x, c]) => window.adFrame(x, c), [t, o]);
    const total = v.to - v.from + END;
    if (stills) {
      for (const t of stills) {
        await step(t < 0 ? total + t : t);
        await page.screenshot({ path: path.join(out, `still-${name}-${size}-${t}.png`) });
      }
      await page.close();
      continue;
    }
    const frames = path.join(os.homedir(), ".cache/gedekt-ad-frames", `v3-${name}-${size}`);
    rmSync(frames, { recursive: true, force: true });
    mkdirSync(frames, { recursive: true });
    for (let i = 0; i < Math.round(total * FPS); i++) {
      await step(i / FPS);
      await page.screenshot({ path: path.join(frames, `f${String(i).padStart(4, "0")}.jpg`), type: "jpeg", quality: 97 });
    }
    await page.close();
    const file = path.join(out, `gedekt-${name}-${size}-${s.w * OUT}x${s.h * OUT}.mp4`);
    const r = spawnSync(ffmpeg, ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(frames, "f%04d.jpg"), "-vf", `scale=${s.w * OUT}:${s.h * OUT}:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p`, "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", file], { stdio: "inherit" });
    if (r.status !== 0) throw new Error("ffmpeg failed");
    rmSync(frames, { recursive: true, force: true });
    console.log(`${path.relative(root, file)}  (${total.toFixed(1)}s)`);
  }
}
await browser.close();

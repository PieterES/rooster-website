// Short Google Ads cuts of the website's live app scenes (src/scripts/ring-scenes, via app-screens.mjs), framed with
// the brand line, a headline and an end card with the price.
// Usage: node scripts/ad-assets/cuts.mjs [name]  → MP4s in scripts/ad-assets/out/video/
//        STILLS=1,5 node scripts/ad-assets/cuts.mjs [name]   renders single moments instead
//
// The page is loaded once per cut and size and stepped frame by frame, then encoded with ffmpeg-static.
import { chromium } from "playwright";
import { mkdirSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import ffmpeg from "ffmpeg-static";
import { root, C, PRICE, greenField, base, brand, app } from "./kit.mjs";
import { mountApps } from "./app-screens.mjs";

const out = path.join(root, "scripts/ad-assets/out/video");
mkdirSync(out, { recursive: true });
const FPS = 30;
const END = 3; // seconds of end card
const FADE = 0.4;

const SIZES = {
  "16x9": { w: 1920, h: 1080 },
  "1x1": { w: 1080, h: 1080 },
  "9x16": { w: 1080, h: 1920 },
};

// scene: a ring scene; from/to: seconds of the scene that are shown.
const CUTS = [
  {
    name: "rooster", scene: "a-rooster", from: 6, to: 16.5, sizes: ["16x9", "1x1"],
    // automatic scheduling is not in the €2 plan, so this cut names its own price
    title: "Je weekrooster<br>in één klik gevuld.", sub: `Automatisch roosteren, vanaf ${PRICE.auto} per medewerker per maand.`,
    price: `Automatisch roosteren: ${PRICE.auto}<br>per medewerker per maand.`,
  },
  {
    name: "instellingen", scene: "a-instellingen", from: 0, to: 12, sizes: ["16x9", "1x1"],
    title: "Stel hem in<br>zoals jij werkt.", sub: "Zet onderdelen aan of uit. Mis je iets, dan bouwen wij het.",
  },
  {
    name: "beschikbaarheid", scene: "e-beschikbaar", from: 0, to: 12.6, sizes: ["9x16"], phone: true,
    title: "Je team geeft<br>beschikbaarheid door.", sub: "Op hun eigen telefoon, in een paar tikken.",
  },
];

// Where the screen goes and where the words go, per size. Admin screens are 1400x875, phone screens 390x843.
const layout = (size) => {
  if (size === "16x9") return { clip: { x: 700, y: 194, w: 1110 }, brand: [110, 96, 38], title: [110, 300, 64, 560], sub: [110, 500, 30, 520] };
  if (size === "1x1") return { clip: { x: 64, y: 360, w: 952 }, brand: [64, 60, 32], title: [64, 140, 62, 950], sub: [64, 985, 26, 950] };
  return { clip: { x: 220, y: 540, w: 640 }, brand: [72, 90, 38], title: [72, 210, 80, 940], sub: [72, 410, 32, 900] };
};

const frameHtml = (s, L, cut) => {
  const [cw, ch] = cut.phone ? [390, 843] : [1400, 875];
  const k = L.clip.w / cw, h = Math.round(ch * k);
  const v = s.h > s.w, sq = s.w === s.h;
  const fs = v ? 104 : sq ? 100 : 128;
  const x = v ? 72 : sq ? 64 : 110;
  return `<!doctype html><html lang="nl"><head><meta charset="utf-8">${base}</head>
  <body style="${greenField};color:${C.greenInk}">
    <div class="abs" style="left:${L.brand[0]}px;top:${L.brand[1]}px">${brand(L.brand[2], true)}</div>
    <h1 class="h abs" style="left:${L.title[0]}px;top:${L.title[1]}px;width:${L.title[3]}px;font-size:${L.title[2]}px">${cut.title}</h1>
    <p class="sub abs" style="left:${L.sub[0]}px;top:${L.sub[1]}px;width:${L.sub[3]}px;font-size:${L.sub[2]}px;color:rgba(241,243,230,.86)">${cut.sub}</p>
    <div class="abs" style="left:${L.clip.x - 10}px;top:${L.clip.y - 10}px;width:${L.clip.w + 20}px;height:${h + 20}px;background:#0d1310;border-radius:${cut.phone ? 52 : 18}px"></div>
    <div class="abs" style="left:${L.clip.x}px;top:${L.clip.y}px;width:${L.clip.w}px;height:${h}px;overflow:hidden;border-radius:${cut.phone ? 42 : 10}px">
      <div style="width:${cw}px;height:${ch}px;transform-origin:0 0;transform:scale(${k})">${app({ scene: cut.scene, at: cut.from })}</div>
    </div>
    <div id="end" class="abs" style="inset:0;z-index:10;opacity:0;${greenField}">
      <div class="abs" style="left:${x}px;top:${v ? 90 : sq ? 60 : 96}px">${brand(v ? 38 : sq ? 32 : 40, true)}</div>
      <h1 class="h abs" style="left:${x}px;top:${v ? 680 : sq ? 300 : 300}px;white-space:nowrap;font-size:${fs}px">Simpel roosteren.</h1>
      <p class="abs" style="left:${x}px;top:${v ? 815 : sq ? 430 : 465}px;font-size:${Math.round(fs * 0.48)}px;font-weight:500">Precies zoals jij dat wilt.</p>
      <p class="abs" style="left:${x}px;top:${v ? 915 : sq ? 520 : 570}px;width:${s.w - 2 * x}px;font-size:${Math.round(fs * 0.34)}px;font-weight:700;color:${C.yellow}">${cut.price ?? `${PRICE.line}.`}</p>
      <div class="abs" style="left:${x}px;top:${v ? 1060 : sq ? 640 : 690}px"><span class="btn" style="font-size:${v ? 40 : 34}px;background:${C.yellow};color:${C.ink}">Probeer een maand gratis · gedekt.com</span></div>
    </div>
  </body></html>`;
};

const only = process.argv[2];
const stills = process.env.STILLS?.split(",").map(Number);
const browser = await chromium.launch();
for (const cut of CUTS.filter((c) => !only || c.name === only)) {
  const clipDur = cut.to - cut.from;
  const total = clipDur + END - FADE;
  for (const size of cut.sizes) {
    const s = SIZES[size];
    const page = await browser.newPage({ viewport: { width: s.w, height: s.h } });
    await page.setContent(frameHtml(s, layout(size), cut), { waitUntil: "load" });
    await mountApps(page);
    const step = (t) => page.evaluate(([at, end]) => {
      document.querySelector("[data-app]").update(at);
      document.getElementById("end").style.opacity = end;
    }, [cut.from + Math.min(t, clipDur), Math.max(0, Math.min(1, (t - (clipDur - FADE)) / FADE))]);
    if (stills) {
      for (const t of stills) {
        await step(t);
        await page.screenshot({ path: path.join(out, `still-${cut.name}-${size}-${t}s.png`) });
      }
      await page.close();
      continue;
    }
    const frames = path.join(os.homedir(), ".cache/gedekt-ad-frames", `${cut.name}-${size}`);
    rmSync(frames, { recursive: true, force: true });
    mkdirSync(frames, { recursive: true });
    for (let i = 0; i < Math.round(total * FPS); i++) {
      await step(i / FPS);
      await page.screenshot({ path: path.join(frames, `f${String(i).padStart(4, "0")}.jpg`), type: "jpeg", quality: 92 });
    }
    await page.close();
    const file = path.join(out, `gedekt-${cut.name}-${size}-${s.w}x${s.h}.mp4`);
    const r = spawnSync(ffmpeg, ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(frames, "f%04d.jpg"),
      "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", file], { stdio: "inherit" });
    if (r.status !== 0) throw new Error("ffmpeg failed");
    rmSync(frames, { recursive: true, force: true });
    console.log(`${path.relative(root, file)}  (${total.toFixed(1)}s)`);
  }
}
await browser.close();

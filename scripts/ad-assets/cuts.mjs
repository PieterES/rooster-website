// Short Google Ads cuts of the website demo videos (public/videos), framed with the brand line, a
// headline and the same end card as video.mjs.
// Usage: node scripts/ad-assets/cuts.mjs [name]  → MP4s in scripts/ad-assets/out/video/
//
// Each cut: a still frame rendered in the browser (brand, headline, a window for the clip), the clip
// trimmed, sped up and laid into that window by ffmpeg, then a 3-second end card with a short fade.
import { chromium } from "playwright";
import { mkdirSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import ffmpeg from "ffmpeg-static";
import { root, C, base, brand } from "./kit.mjs";

const out = path.join(root, "scripts/ad-assets/out/video");
const tmp = path.join(os.homedir(), ".cache/gedekt-ad-frames/cuts");
mkdirSync(out, { recursive: true });
mkdirSync(tmp, { recursive: true });
const FPS = 30;
const END = 3; // seconds of end card

const SIZES = {
  "16x9": { w: 1920, h: 1080 },
  "1x1": { w: 1080, h: 1080 },
  "9x16": { w: 1080, h: 1920 },
};

// src: clip in public/videos; from/to: seconds in the source; speed: playback speed.
const CUTS = [
  {
    name: "rooster", src: "schedule-nl.mp4", from: 14.5, to: 25, speed: 1, sizes: ["16x9", "1x1"],
    title: "Je weekrooster<br>in één klik gevuld.", sub: "Op basis van beschikbaarheid, functie en rusttijd.",
  },
  {
    name: "instellingen", src: "settings-nl.mp4", from: 2, to: 16, speed: 1.3, sizes: ["16x9", "1x1"],
    title: "Stel hem in<br>zoals jij werkt.", sub: "Zet onderdelen aan of uit. Mis je iets, dan bouwen wij het.",
  },
  {
    name: "beschikbaarheid", src: "staff-availability-nl.mp4", from: 0, to: 14.6, speed: 1.2, sizes: ["9x16"],
    title: "Je team geeft<br>beschikbaarheid door.", sub: "Op hun eigen telefoon, in een paar tikken.",
  },
];

// Where the clip goes and where the words go, per size. Desktop clips are 16:10, phone clips ~1:2.17.
const layout = (size, phoneClip) => {
  if (size === "16x9") return { clip: { x: 700, y: 184, w: 1110 }, brand: [110, 96, 38], title: [110, 300, 64, 580], sub: [110, 470, 30, 520] };
  if (size === "1x1") return { clip: { x: 64, y: 360, w: 952 }, brand: [64, 60, 32], title: [64, 140, 62, 950], sub: null };
  return { clip: { x: 270, y: 560, w: 540 }, brand: [72, 90, 38], title: [72, 210, 80, 940], sub: [72, 410, 32, 900], phoneClip };
};

const page = (s, inner) => `<!doctype html><html lang="nl"><head><meta charset="utf-8">${base}</head>
  <body style="background:${C.green};color:${C.greenInk};width:${s.w}px;height:${s.h}px">${inner}</body></html>`;

const frameHtml = (s, L, cut, clipH) => page(s, `
  <div class="abs" style="left:${L.brand[0]}px;top:${L.brand[1]}px">${brand(L.brand[2], true)}</div>
  <h1 class="h abs" style="left:${L.title[0]}px;top:${L.title[1]}px;width:${L.title[3]}px;font-size:${L.title[2]}px">${cut.title}</h1>
  ${L.sub ? `<p class="sub abs" style="left:${L.sub[0]}px;top:${L.sub[1]}px;width:${L.sub[3]}px;font-size:${L.sub[2]}px;color:rgba(243,239,228,.86)">${cut.sub}</p>` : ""}
  <div class="abs" style="left:${L.clip.x - 10}px;top:${L.clip.y - 10}px;width:${L.clip.w + 20}px;height:${clipH + 20}px;background:#0d1310;border-radius:${L.phoneClip ? 48 : 14}px"></div>`);

const endHtml = (s) => {
  const v = s.h > s.w, sq = s.w === s.h;
  const fs = v ? 92 : sq ? 84 : 116;
  const x = v ? 72 : sq ? 64 : 110;
  return page(s, `
    <div class="abs" style="left:${x}px;top:${v ? 90 : sq ? 60 : 96}px">${brand(v ? 38 : sq ? 32 : 40, true)}</div>
    <h1 class="h abs" style="left:${x}px;top:${v ? 700 : sq ? 340 : 330}px;white-space:nowrap;font-size:${fs}px">Jouw zaak, jouw app.</h1>
    <p class="abs" style="left:${x}px;top:${v ? 820 : sq ? 445 : 470}px;font-size:${Math.round(fs * 0.4)}px;font-weight:500">Roosteren, precies zoals jij dat wil.</p>
    <div class="abs" style="left:${x}px;top:${v ? 960 : sq ? 560 : 610}px"><span class="btn" style="font-size:${v ? 40 : 34}px;background:${C.yellow};color:${C.ink}">Probeer een maand gratis · gedekt.com</span></div>`);
};

const run = (args) => {
  const r = spawnSync(ffmpeg, ["-y", "-loglevel", "error", ...args], { stdio: "inherit" });
  if (r.status !== 0) throw new Error("ffmpeg failed: " + args.join(" "));
};

const only = process.argv[2];
const browser = await chromium.launch();
const tab = await browser.newPage({ deviceScaleFactor: 1 });
for (const cut of CUTS.filter((c) => !only || c.name === only)) {
  const src = path.join(root, "public/videos", cut.src);
  const phoneClip = cut.src.startsWith("staff-");
  const ratio = phoneClip ? 1688 / 780 : 1600 / 2560;
  const clipDur = (cut.to - cut.from) / cut.speed;
  for (const size of cut.sizes) {
    const s = SIZES[size];
    const L = layout(size, phoneClip);
    const clipH = Math.round((L.clip.w * ratio) / 2) * 2;
    const bg = path.join(tmp, `${cut.name}-${size}-bg.png`);
    const end = path.join(tmp, `${cut.name}-${size}-end.png`);
    await tab.setViewportSize({ width: s.w, height: s.h });
    await tab.setContent(frameHtml(s, L, cut, clipH), { waitUntil: "load" });
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: bg });
    await tab.setContent(endHtml(s), { waitUntil: "load" });
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: end });

    const file = path.join(out, `gedekt-${cut.name}-${size}-${s.w}x${s.h}.mp4`);
    const total = clipDur + END - 0.4;
    run([
      "-loop", "1", "-framerate", String(FPS), "-t", String(clipDur), "-i", bg,
      "-ss", String(cut.from), "-t", String(cut.to - cut.from), "-i", src,
      "-loop", "1", "-framerate", String(FPS), "-t", String(END), "-i", end,
      "-filter_complex",
      `[1:v]setpts=(PTS-STARTPTS)/${cut.speed},fps=${FPS},scale=${L.clip.w}:${clipH}:flags=lanczos,format=yuv420p[clip];` +
      `[0:v][clip]overlay=${L.clip.x}:${L.clip.y}:shortest=1,format=yuv420p,setsar=1[main];` +
      `[2:v]format=yuv420p,setsar=1[end];` +
      `[main][end]xfade=transition=fade:duration=0.4:offset=${(clipDur - 0.4).toFixed(2)}[v]`,
      "-map", "[v]", "-t", total.toFixed(2), "-an",
      "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", file,
    ]);
    console.log(`${path.relative(root, file)}  (${total.toFixed(1)}s)`);
  }
}
await browser.close();
rmSync(tmp, { recursive: true, force: true });

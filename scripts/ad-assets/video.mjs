// Google Ads videos: someone describes what they want in the app, it gets built, and the app changes.
// Usage: node scripts/ad-assets/video.mjs [story] [v|h|s]   (STILLS=2,7,11 renders single frames instead)
//   stories: sluitdiensten (a new page), look (their own colours and logo), weer (weather per shift)
//   formats: v = 1080x1920 (9:16, Shorts), h = 1920x1080 (16:9), s = 1080x1080 (1:1). Default: all.
//   site:    `p` renders only the phone screen (no captions, no end card), in Dutch and English, straight into
//            public/videos/build-<story>-<lang>.{mp4,webm,jpg} for the "Wat jij wilt, staat er even later" demo page.
//            Usage: node scripts/ad-assets/video.mjs p [story] [nl|en]
//
// The page is loaded once and stepped frame by frame with window.seek(t), then encoded with
// ffmpeg-static, so every run gives the same video. Frames go to ~/.cache/gedekt-ad-frames.
// The phone is the website's live hero phone (src/scripts/hero-phone, via app-screens.mjs), so the stories and
// the app's look are the same as on the home page.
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
const DURATION = 16;
const SITE_DURATION = 13.5;
const END_IN = 12.8;

// The end card: the slogan and the price.
const END = `<span style="white-space:nowrap">Simpel roosteren.</span><span class="say-sub">Precies zoals jij dat wilt.</span><span class="say-sub" style="font-weight:700;color:${C.yellow}">${PRICE.line}.</span>`;

// The words next to the phone, per story of the hero phone.
const STORIES = {
  sluitdiensten: { label: "beschrijf", says: ["Beschrijf<br>wat je wilt.", "Even later staat<br>het in je app."] },
  look: { label: "look", says: ["Beschrijf<br>wat je wilt.", "Even later is het<br>jullie eigen app."] },
  weer: { label: "weer", says: ["Beschrijf<br>wat je wilt.", "Even later staat<br>het in je app."] },
};

const css = `<style>
  .say { position: absolute; opacity: 0; }
  .say-sub { display: block; font-family: Franklin, sans-serif; font-weight: 500; font-size: .5em; letter-spacing: 0; line-height: 1.25; margin-top: .3em; }
</style>`;

// ---------- the three formats ----------
const formats = {
  v: { w: 1080, h: 1920, brand: [64, 70, 46], say: [64, 180, 108, 980], endFs: 104, phone: { x: 201, y: 470, h: 1420 }, cta: [64, 1770, 42] },
  h: { w: 1920, h: 1080, brand: [100, 80, 48], say: [100, 370, 128, 1160], endFs: 128, phone: { x: 1333, y: 36, h: 1010 }, cta: [100, 720, 44] },
  s: { w: 1080, h: 1080, brand: [56, 50, 40], say: [56, 124, 90, 970], endFs: 100, phone: { x: 287, y: 410, h: 1060 }, cta: null },
};

const doc = (body, style) => `<!doctype html><html lang="nl"><head><meta charset="utf-8">${base}${css}</head><body style="${style}">${body}</body></html>`;

const pageHtml = (f, name) => {
  const [sx, sy, sfs, sw] = f.say;
  const says = [...STORIES[name].says, END];
  const say = (id, text, fs) => `<h1 class="h say" id="${id}" style="left:${sx}px;top:${sy}px;width:${sw}px;font-size:${fs}px">${text}</h1>`;
  return doc(`
    <div class="abs" style="left:${f.brand[0]}px;top:${f.brand[1]}px">${brand(f.brand[2], true)}</div>
    ${says.map((s, i) => say(`say${i + 1}`, s, i === 2 ? f.endFs : sfs)).join("")}
    ${f.cta ? `<div class="abs say" id="cta" style="left:${f.cta[0]}px;top:${f.cta[1]}px;z-index:5"><span class="btn" style="font-size:${f.cta[2]}px;background:${C.yellow};color:${C.ink}">Probeer een maand gratis · gedekt.com</span></div>` : ""}
    <div class="phone" style="left:${f.phone.x}px;top:${f.phone.y}px;transform:scale(${f.phone.h / 870})"><div class="scr">${app({ story: name })}</div></div>`,
    `${greenField};color:${C.greenInk}`);
};

// Runs in the page: puts the phone and the words next to it in their state at time t.
function seek(t, END_IN) {
  const host = document.querySelector("[data-app]");
  host.update(t);
  const T = host.timeline;
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const ease = (x) => 1 - Math.pow(1 - x, 3);
  const show = (id, a, b, rise = 24, d = 0.45) => {
    const el = document.getElementById(id);
    if (!el) return;
    const i = ease(clamp((t - a) / d)), o = 1 - ease(clamp((t - (b - d)) / d));
    el.style.opacity = Math.min(i, o);
    el.style.transform = `translateY(${(1 - i) * rise}px)`;
  };
  show("say1", 0.2, T.tap + 0.2);
  show("say2", T.tap + 0.3, END_IN - 0.1);
  show("say3", END_IN, 99);
  show("cta", END_IN + 0.4, 99);
}

const open = async (browser, html, width, height, deviceScaleFactor) => {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor });
  await page.setContent(html, { waitUntil: "load" });
  await mountApps(page);
  return page;
};

const run = (a) => {
  const r = spawnSync(ffmpeg, ["-y", "-loglevel", "error", ...a], { stdio: "inherit" });
  if (r.status !== 0) throw new Error("ffmpeg failed");
};

// Screenshots every frame into a fresh folder and returns ffmpeg's input arguments for them.
const record = async (page, id, seconds, step) => {
  const frames = path.join(os.homedir(), ".cache/gedekt-ad-frames", id);
  rmSync(frames, { recursive: true, force: true });
  mkdirSync(frames, { recursive: true });
  for (let i = 0; i < seconds * FPS; i++) {
    await step(i / FPS);
    await page.screenshot({ path: path.join(frames, `f${String(i).padStart(4, "0")}.jpg`), type: "jpeg", quality: 92 });
  }
  return { input: ["-framerate", String(FPS), "-i", path.join(frames, "f%04d.jpg")], done: () => rmSync(frames, { recursive: true, force: true }) };
};

// ---------- render ----------
const args = process.argv.slice(2);
const stories = args.filter((a) => STORIES[a]);
const siteMode = args.includes("p");
const langs = args.filter((a) => a === "nl" || a === "en");
const sizes = args.filter((a) => formats[a]);
// STILLS=2,7,11 renders only those moments as PNGs, to check a layout without encoding.
const stills = process.env.STILLS?.split(",").map(Number);
const browser = await chromium.launch();

for (const name of stories.length ? stories : Object.keys(STORIES)) {
  if (siteMode) {
    // Phone-only clips for the website, per story and language: just the screen (the site draws its own bezel).
    for (const lang of langs.length ? langs : ["nl", "en"]) {
      const page = await open(browser, doc(app({ story: name, lang }), "margin:0"), 390, 844, 2);
      const step = (t) => page.evaluate((t) => document.querySelector("[data-app]").update(t), t);
      if (stills) {
        for (const t of stills) {
          await step(t);
          await page.screenshot({ path: path.join(out, `still-site-${name}-${lang}-${t}s.png`) });
        }
        await page.close();
        continue;
      }
      const effect = await page.evaluate(() => document.querySelector("[data-app]").timeline.effect);
      const { input, done } = await record(page, `site-${name}-${lang}`, SITE_DURATION, step);
      await page.close();
      const file = path.join(root, "public/videos", `build-${name}-${lang}`);
      const vf = "fps=30,scale='trunc(min(iw,780)/2)*2':-2:flags=lanczos,format=yuv420p";
      run([...input, "-vf", vf, "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-movflags", "+faststart", "-an", `${file}.mp4`]);
      run([...input, "-vf", vf, "-c:v", "libvpx-vp9", "-crf", "36", "-b:v", "0", "-row-mt", "1", "-deadline", "good", "-cpu-used", "4", "-an", `${file}.webm`]);
      // Poster: the finished state, so the page looks like the result before play.
      run(["-i", `${file}.mp4`, "-ss", String(effect + 1.6), "-frames:v", "1", "-q:v", "3", `${file}.jpg`]);
      done();
      console.log(path.relative(root, file));
    }
    continue;
  }
  for (const key of sizes.length ? sizes : Object.keys(formats)) {
    const f = formats[key];
    const page = await open(browser, pageHtml(f, name), f.w, f.h, 1);
    const step = (t) => page.evaluate(`(${seek.toString()})(${t}, ${END_IN})`);
    if (stills) {
      for (const t of stills) {
        await step(t);
        await page.screenshot({ path: path.join(out, `still-${name}-${key}-${t}s.png`) });
      }
      await page.close();
      continue;
    }
    const { input, done } = await record(page, `${name}-${key}`, DURATION, step);
    await page.close();
    const file = path.join(out, `gedekt-${STORIES[name].label}-${key === "v" ? "9x16" : key === "h" ? "16x9" : "1x1"}-${f.w}x${f.h}.mp4`);
    run([...input, "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", file]);
    done();
    console.log(path.relative(root, file));
  }
}
await browser.close();

// App Store and Google Play screenshots: the live app scenes (src/scripts/ring-scenes/sky-*.ts) full-bleed, no captions or
// backgrounds, so the store shows the app as it is.
// Usage: node scripts/ad-assets/render-store.mjs [filter]   → PNGs in scripts/ad-assets/out/store/
//   apple/   iphone 1320x2868 (6.9"), 1284x2778 (6.5"), 1206x2622 (6.3"), ipad 2752x2064 (13", landscape)
//   google/  phone 1080x2160, laptop 2560x1600 (tablets, Chromebooks)
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { root, doc, dress } from "./sky-kit.mjs";

const out = path.join(root, "scripts/ad-assets/out/store");
const PHONE = [["1-rooster", "sky-rooster", 0], ["2-ruilen", "sky-ruilen", 5.4], ["3-klokken", "sky-klokken", 5.2], ["4-beschikbaar", "sky-beschikbaar", 3]];
const ADMIN = [["1-vandaag", "sky-vandaag", 5.8], ["2-rooster", "sky-automatisch", 7.25], ["3-dienst", "sky-vast", 5], ["4-afdelingen", "sky-afdelingen", 5], ["5-instellingen", "sky-instellingen", 5]];
// [folder, kind, scenes, pixel w, pixel h, css w of the scene] — the scene is laid out at css w x (css w * ph / pw) and scaled to fill
const JOBS = [
  ["apple", "iphone", PHONE, 1320, 2868, 390],
  ["apple", "iphone63", PHONE, 1206, 2622, 402],
  ["apple", "iphone65", PHONE, 1284, 2778, 428],
  ["google", "phone", PHONE, 1080, 2160, 390],
  ["apple", "ipad", ADMIN, 2752, 2064, 1440],
  ["google", "laptop", ADMIN, 2560, 1600, 1440],
];

const browser = await chromium.launch();
for (const [dir, kind, scenes, pw, ph, cw] of JOBS) {
  mkdirSync(path.join(out, dir), { recursive: true });
  const ch = Math.round((cw * ph) / pw), k = pw / cw;
  for (const [name, id, t] of scenes) {
    if (process.argv[2] && !`${kind}-${name}`.includes(process.argv[2])) continue;
    const page = await browser.newPage({ viewport: { width: cw, height: ch }, deviceScaleFactor: k });
    page.on("pageerror", (e) => console.error(name, e.message));
    await page.setContent(doc(false, `<div data-scene="${id}" data-t="${t}" class="app"></div>`));
    await dress(page, { w: cw, h: ch });
    const file = path.join(out, dir, `gedekt-${kind}-${name}-${pw}x${ph}.png`);
    await page.screenshot({ path: file, type: "png" });
    console.log(path.relative(root, file));
    await page.close();
  }
}
await browser.close();

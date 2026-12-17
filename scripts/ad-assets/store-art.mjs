// The store listing art: the app icon (App Store 1024x1024, Google Play 512x512; square, no transparency, the stores round
// the corners) and Google Play's feature graphic (1024x500)
// and the iOS splash image (2732x2732). Usage: node scripts/ad-assets/store-art.mjs → out/store/
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { root, bg, doc, dress, head, logo, mark, phone, text } from "./sky-kit.mjs";

const out = path.join(root, "scripts/ad-assets/out/store");
const icon = (s) => `<style>.ad{background:#1d4a38}</style>` + mark(s).replace('rx="25"', 'rx="0"');
const feature = bg("day", "--gx:80%;--gy:90%") + logo(56, 56, 34, false) + head(54, 160, 76, "De roosterapp<br>voor de horeca") + text(58, 352, 27, 480, "Rooster, ruilen, klokken en uren.")
  // one phone, upright and large: small or tilted screens go soft at this size
  + phone({ id: "sky-rooster", t: 0, x: 612, y: 26, h: 790 });

// the iOS splash screen: the G and its dot alone on the tile's green
const splash = `<style>.ad{background:#1d4a38;display:flex;align-items:center;justify-content:center}</style>` + mark(970).replace(/<rect[^>]*\/>/, "").replace("var(--markg)", "#fdfaf2");

const browser = await chromium.launch();
for (const [file, w, h, html] of [["apple/gedekt-icon-1024x1024.png", 1024, 1024, icon(1024)], ["google/gedekt-icon-512x512.png", 512, 512, icon(512)], ["google/gedekt-feature-1024x500.png", 1024, 500, feature], ["apple/gedekt-splash-2732x2732.png", 2732, 2732, splash]]) {
  mkdirSync(path.dirname(path.join(out, file)), { recursive: true });
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: w > 2000 ? 1 : 4 });
  await page.setContent(doc(false, html));
  await dress(page);
  // drawn at 4x and scaled down to the exact size, which keeps small text sharp
  await sharp(await page.screenshot()).resize(w, h).removeAlpha().png().toFile(path.join(out, file));
  console.log(file);
  await page.close();
}
await browser.close();

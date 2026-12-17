// Draws the logo files and the picture for shared links: public/favicon.svg|png|ico, apple-touch-icon.png, og-image.png.
// The same mark as src/components/ev/EvLogo.astro. Small icons have their own drawing: a bolder G and a bigger dot.
// Usage: node scripts/brand-images.mjs
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";
import { doc, dress, head, logo, root, slab, text } from "./ad-assets/sky-kit.mjs";

const pub = (f) => path.join(root, "public", f);
const G = readFileSync(path.join(root, "src/components/ev/EvLogo.astro"), "utf8").match(/"(M717[^"]+)"/)[1];
// G: 501 x 544 in its own units, from (260, 240); the dot stands on its baseline and the pair is centred
const icon = ({ k, r, gap, bold = 0, round = 25 }) => {
  const w = 501 * k, h = 544 * k, x = (100 - (w + gap + 2 * r)) / 2, y = (100 - h) / 2, n = (v) => +v.toFixed(3);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 100 100" role="img" aria-label="Gedekt"><rect width="100" height="100" rx="${round}" fill="#1d4a38"/><path transform="translate(${n(x - 260 * k)} ${n(y - 240 * k)}) scale(${k})" d="${G}" fill="#fdfaf2" stroke="#fdfaf2" stroke-width="${bold}"/><circle cx="${n(x + w + gap + r)}" cy="${n(y + h - r - 0.4)}" r="${r}" fill="#e8963a"/></svg>\n`;
};
const big = { k: 0.112, r: 6.6, gap: 1.5 }, small = icon({ k: 0.118, r: 9, gap: 0, bold: 34 });
const png = (svg, size) => sharp(Buffer.from(svg), { density: 144 }).resize(size, size).png().toBuffer();

writeFileSync(pub("favicon.svg"), small);
writeFileSync(pub("favicon.png"), await png(icon(big), 512));
// iOS rounds the corners itself
writeFileSync(pub("apple-touch-icon.png"), await sharp(await png(icon({ ...big, round: 0 }), 180)).flatten({ background: "#1d4a38" }).png().toBuffer());

const sizes = [16, 32, 48], pics = await Promise.all(sizes.map((s) => png(small, s)));
const dir = Buffer.alloc(6 + 16 * sizes.length);
dir.writeUInt16LE(1, 2);
dir.writeUInt16LE(sizes.length, 4);
let at = dir.length;
sizes.forEach((s, i) => {
  const o = 6 + 16 * i;
  dir.writeUInt8(s, o); dir.writeUInt8(s, o + 1);
  dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
  dir.writeUInt32LE(pics[i].length, o + 8); dir.writeUInt32LE(at, o + 12);
  at += pics[i].length;
});
writeFileSync(pub("favicon.ico"), Buffer.concat([dir, ...pics]));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(doc(false, `<div class="a" style="inset:0;background:linear-gradient(160deg, #fbe3bd, #f3bd7c)"></div>${logo(60, 54, 38, false)}${head(58, 196, 76, "Je personeels-<br>rooster, altijd<br>gedekt")}${text(62, 474, 26, 400, "De roosterapp voor de horeca")}${slab({ id: "sky-automatisch", t: 13.7, x: 560, y: 104, w: 860, crop: { sx: 104, sy: 74, sw: 960, sh: 700 } })}`, true));
await dress(page);
await page.screenshot({ path: pub("og-image.png") });
await browser.close();

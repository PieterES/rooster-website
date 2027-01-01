// The Facebook page's cover photos. A computer shows 820x312, a phone 640x360; Facebook fills both from the middle.
// - 1640x624 fits a computer exactly; a phone cuts the sides off, so what matters stays between x 265 and 1375.
// - 1640x924 fits a phone exactly; a computer cuts the top and bottom off, so what matters stays between y 150 and 774.
// The files are twice that size, so they stay sharp after Facebook has compressed them.
// The profile picture covers the bottom left. No logo: that is the profile picture.
// Usage: node scripts/ad-assets/facebook-cover.mjs → out/facebook/
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { root, bg, doc, dress, head, phone, slab, text } from "./sky-kit.mjs";

const out = path.join(root, "scripts/ad-assets/out/facebook");
const w = 1640;
const words = (x, y, title, line) => bg("day", "--gx:75%;--gy:90%") + head(x, y, 88, title) + text(x + 3, y + 220, 32, 500, line);
const covers = {
  "omslagfoto": [624, words(300, 130, "De roosterapp<br>voor de horeca", "Rooster, ruilen, klokken en uren.") + phone({ id: "sky-rooster", t: 0, x: 965, y: 40, h: 790 })],
  // the manager's dashboard, from the title down (sy skips the bar above it); it runs off the right and the bottom.
  // Straight and without the glass shine: a tilted screen turns small text soft
  "omslagfoto-roostertool": [924, `<style>.ad .slab { transform-style: flat; } .slab::before, .slab .glare { display: none; }</style>` + words(80, 285, "De roostertool<br>voor de horeca", "Maak het weekrooster en deel het met je team.")
    + slab({ id: "sky-vandaag", t: 5.8, x: 670, y: 168, w: 1010, crop: { sx: 104, sy: 54, sw: 960, sh: 840 } })],
};

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const [name, [h, html]] of Object.entries(covers)) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 4 });
  await page.setContent(doc(false, html));
  await dress(page);
  await sharp(await page.screenshot()).resize(w * 2, h * 2).removeAlpha().png().toFile(path.join(out, `gedekt-${name}-${w * 2}x${h * 2}.png`));
  await page.close();
}
await browser.close();

// The logo for Google Ads as transparent PNGs, square 1200x1200 and wide 1200x300 (4:1), in out/logo/.
// Usage: node scripts/ad-assets/logos.mjs
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { root, doc, dress, mark } from "./sky-kit.mjs";

const out = path.join(root, "scripts/ad-assets/out/logo");
mkdirSync(out, { recursive: true });
const centre = (html) => `<style>html,body,.ad{background:transparent !important}</style><div style="height:100%;display:flex;align-items:center;justify-content:center">${html}</div>`;
// the tile stays inside the circle Google sometimes crops a square logo to
const tile = mark(940);
// the G and its dot without the tile, green on nothing
const bare = mark(1300).replace(/<rect[^>]*\/>/, "").replace("var(--markg)", "#1d4a38");
const wide = `<div style="display:flex;align-items:center;gap:70px;white-space:nowrap">${mark(272)}<span style="font:500 232px/1 'Newsreader Variable';letter-spacing:-.025em;color:#14201a">Gedekt<span style="color:var(--sun)">.</span></span></div>`;

const browser = await chromium.launch();
for (const [name, w, h, html] of [["vierkant", 1200, 1200, tile], ["vierkant-zonder-vlak", 1200, 1200, bare], ["breed", 1200, 300, wide]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.setContent(doc(false, centre(html)));
  await dress(page);
  await page.screenshot({ path: path.join(out, `gedekt-logo-${name}-${w}x${h}.png`), omitBackground: true });
  await page.close();
}
await browser.close();

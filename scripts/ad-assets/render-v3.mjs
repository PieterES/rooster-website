// Google Ads (Performance Max) images in the app's sky look: the app itself as the picture, calm type, one idea per image.
// Usage: node scripts/ad-assets/render-v3.mjs [filter]   → JPGs at 2x in scripts/ad-assets/out/v3/ (Google's limit: 5 MB)
// Every ad comes as landscape (1.91:1), square (1:1) and portrait (4:5). The "beeld-*" ones have no words: Google puts its
// own text next to them. No drawn buttons: Google adds the real one.
import { chromium } from "playwright";
import { mkdirSync, statSync } from "node:fs";
import path from "node:path";
import { root, PRICE, bg, doc, dress, head, logo, phone, slab, sun, tally, text, ticket } from "./sky-kit.mjs";

const out = path.join(root, "scripts/ad-assets/out/v3");
mkdirSync(out, { recursive: true });
const F = { landscape: { w: 1200, h: 628 }, square: { w: 1200, h: 1200 }, portrait: { w: 960, h: 1200 } };
const free = "Eerste maand gratis. gedekt.com";

// name → [night?, landscape, square, portrait]
const ADS = {
  // the evening as a sun over the horizon
  vanavond: [false,
    bg("day", "--gx:88%;--gy:100%") + sun({ cx: 880, cy: 640, r: 190, reach: 540, open: 0, plate: "#fffdf7" }) + logo(60, 54, 32) + head(58, 190, 80, "Vanavond<br>ben je gedekt") + text(62, 378, 24, 300, `Simpel roosteren voor de horeca. ${PRICE.line}.`),
    bg("day", "--gy:98%") + sun({ cx: 600, cy: 1205, r: 270, reach: 720, open: 0, plate: "#fffdf7" }) + logo(72, 72, 42) + head(68, 190, 138, "Vanavond<br>ben je gedekt") + text(600 - 150, 1078, 27, 300, PRICE.line, "text-align:center;color:#14201a"),
    bg("day", "--gy:98%") + sun({ cx: 480, cy: 1205, r: 236, reach: 640, open: 0, plate: "#fffdf7" }) + logo(60, 62, 38) + head(56, 172, 120, "Vanavond<br>ben je gedekt") + text(480 - 135, 1092, 24, 270, PRICE.line, "text-align:center;color:#14201a")],
  // the same sun after closing time
  nacht: [true,
    bg("night", "--ex:80%") + sun({ cx: 850, cy: 640, r: 190, reach: 560, now: 0.62 }) + logo(60, 54, 32) + head(58, 200, 96, "Simpel<br>roosteren") + text(62, 424, 27, 420, "Precies zoals jij het wilt. Voor restaurants, cafés en bars."),
    bg("night", "--ex:50%") + sun({ cx: 600, cy: 1205, r: 250, reach: 730, now: 0.62 }) + logo(72, 72, 42) + head(68, 196, 168, "Simpel<br>roosteren"),
    bg("night", "--ex:50%") + sun({ cx: 480, cy: 1205, r: 220, reach: 650, now: 0.62 }) + logo(60, 62, 38) + head(56, 176, 148, "Simpel<br>roosteren")],
  // Vandaag on a slab of glass
  overzicht: [false,
    bg("day", "--gx:70%;--gy:60%") + slab({ id: "sky-vandaag", t: 5.8, x: 470, y: 84, w: 900, rotate: "rotateX(14deg) rotateY(-22deg) rotateZ(5deg)", persp: 2000 }) + logo(60, 54, 32) + head(58, 196, 70, "In één blik<br>zie je of<br>vanavond loopt") + text(62, 452, 24, 330, free),
    bg("day", "--gy:70%") + slab({ id: "sky-vandaag", t: 5.8, x: 110, y: 500, w: 1220, rotate: "rotateX(18deg) rotateY(-20deg) rotateZ(6deg)", persp: 2300 }) + logo(72, 72, 42) + head(68, 186, 108, "In één blik zie je<br>of vanavond loopt"),
    bg("day", "--gy:70%") + slab({ id: "sky-vandaag", t: 5.8, x: 60, y: 530, w: 1180, rotate: "rotateX(18deg) rotateY(-20deg) rotateZ(6deg)", persp: 2300 }) + logo(60, 62, 38) + head(56, 170, 92, "In één blik zie je<br>of vanavond loopt")],
  // the week that fills itself; automatic scheduling is in the "Automatisch" plan, so it names that price
  rooster: [true,
    bg("night", "--ex:80%") + slab({ id: "sky-automatisch", t: 7.25, x: 480, y: 70, w: 930, rotate: "rotateX(16deg) rotateY(-24deg) rotateZ(6deg)", persp: 2000 }) + logo(60, 54, 32) + head(58, 190, 72, "Je weekrooster,<br>in een paar<br>klikken gevuld") + text(62, 452, 23, 360, `Automatisch roosteren, vanaf ${PRICE.auto} per medewerker per maand.`),
    bg("night", "--ex:60%") + slab({ id: "sky-automatisch", t: 7.25, x: 90, y: 480, w: 1260, rotate: "rotateX(20deg) rotateY(-20deg) rotateZ(6deg)", persp: 2300 }) + logo(72, 72, 42) + head(68, 180, 100, "Je weekrooster, in<br>een paar klikken gevuld") + text(72, 404, 30, 900, `Automatisch roosteren, vanaf ${PRICE.auto} per medewerker per maand.`),
    bg("night", "--ex:60%") + slab({ id: "sky-automatisch", t: 7.25, x: 50, y: 560, w: 1180, rotate: "rotateX(20deg) rotateY(-20deg) rotateZ(6deg)", persp: 2300 }) + logo(60, 62, 38) + head(56, 166, 94, "Je weekrooster,<br>in een paar<br>klikken gevuld") + text(60, 470, 27, 800, `Automatisch roosteren, vanaf ${PRICE.auto} per medewerker per maand.`)],
  // three phones of the team
  team: [false,
    bg("day", "--gx:80%") + phone({ id: "sky-ruilen", t: 5.4, x: 560, y: 150, h: 700, rot: -9 }) + phone({ id: "sky-klokken", t: 5.2, x: 935, y: 92, h: 700, rot: 9 }) + phone({ id: "sky-rooster", t: 0, x: 722, y: 52, h: 790, z: 3 }) + logo(60, 54, 32) + head(58, 200, 78, "Je team<br>regelt het<br>zelf") + text(62, 462, 24, 360, "Rooster, beschikbaarheid, ruilen en klokken. Op hun eigen telefoon."),
    bg("day", "--gx:50%") + phone({ id: "sky-ruilen", t: 5.4, x: 92, y: 560, h: 880, rot: -8 }) + phone({ id: "sky-klokken", t: 5.2, x: 700, y: 492, h: 880, rot: 8 }) + phone({ id: "sky-rooster", t: 0, x: 364, y: 436, h: 985, z: 3 }) + logo(72, 72, 42) + head(68, 186, 124, "Je team regelt het zelf"),
    bg("day", "--gx:50%") + phone({ id: "sky-ruilen", t: 5.4, x: 10, y: 610, h: 800, rot: -8 }) + phone({ id: "sky-klokken", t: 5.2, x: 588, y: 548, h: 800, rot: 8 }) + phone({ id: "sky-rooster", t: 0, x: 264, y: 470, h: 900, z: 3 }) + logo(60, 62, 38) + head(56, 172, 124, "Je team<br>regelt het zelf")],
  // the ticket of an open shift
  ticket: [true,
    bg("night", "--ex:78%") + ticket({ x: 690, y: 92, w: 440, rot: 5 }) + logo(60, 54, 32) + head(58, 200, 84, "Nog één<br>plek open") + text(62, 402, 27, 440, "Je ziet wie er kan. Eén klik en de avond is rond."),
    bg("night", "--ex:50%") + ticket({ x: 330, y: 500, w: 640, rot: 4 }) + logo(72, 72, 42) + head(68, 196, 134, "Nog één plek open") + text(72, 372, 34, 900, "Je ziet wie er kan. Eén klik en de avond is rond."),
    bg("night", "--ex:50%") + ticket({ x: 192, y: 548, w: 610, rot: 4 }) + logo(60, 62, 38) + head(56, 172, 124, "Nog één plek<br>open") + text(60, 438, 31, 800, "Je ziet wie er kan. Eén klik en de avond is rond.")],
  // the price, as thin as a clock time
  prijs: [true,
    bg("night", "--ex:24%") + `<p class="n a" style="left:54px;top:140px;font-size:460px;color:var(--ink)">${PRICE.base}</p>` + logo(690, 56, 32) + head(688, 216, 62, "per medewerker,<br>per maand") + text(692, 372, 25, 430, "Alles om te roosteren, klokken en ruilen. Eerste maand gratis, geen jaarcontract."),
    bg("night", "--ex:40%") + `<p class="n a" style="left:62px;top:220px;font-size:690px;color:var(--ink)">${PRICE.base}</p>` + logo(72, 72, 42) + head(72, 846, 92, "per medewerker, per maand") + text(76, 980, 32, 900, "Alles om te roosteren, klokken en ruilen.<br>Eerste maand gratis, geen jaarcontract."),
    bg("night", "--ex:40%") + `<p class="n a" style="left:50px;top:214px;font-size:600px;color:var(--ink)">${PRICE.base}</p>` + logo(60, 62, 38) + head(60, 770, 96, "per medewerker,<br>per maand") + text(64, 1000, 29, 820, "Alles om te roosteren, klokken en ruilen.<br>Eerste maand gratis, geen jaarcontract.")],
  // describe it, and it is in your app
  wens: [false,
    bg("day", "--gx:80%") + `<div class="bub" style="left:610px;top:70px;width:470px;font-size:37px">Een overzicht van wie de meeste sluitdiensten draait</div>` + tally({ x: 720, y: 262, w: 420, fs: 21, rot: 2 }) + logo(60, 54, 32) + head(58, 196, 68, "Mis je iets?<br>Beschrijf het") + text(62, 356, 25, 400, "Wij bouwen het, en even later staat het in je app."),
    bg("day", "--gx:60%") + `<div class="bub" style="left:72px;top:440px;width:760px;font-size:56px">Een overzicht van wie de meeste sluitdiensten draait</div>` + tally({ x: 470, y: 700, w: 650, fs: 32, rot: 2, n: 4 }) + logo(72, 72, 42) + head(68, 176, 104, "Mis je iets? Beschrijf het") + text(72, 316, 32, 900, "Wij bouwen het, en even later staat het in je app."),
    bg("day", "--gx:60%") + `<div class="bub" style="left:60px;top:500px;width:680px;font-size:50px">Een overzicht van wie de meeste sluitdiensten draait</div>` + tally({ x: 270, y: 742, w: 620, fs: 30, rot: 2, n: 4 }) + logo(60, 62, 38) + head(56, 168, 112, "Mis je iets?<br>Beschrijf het") + text(60, 414, 29, 800, "Wij bouwen het, en even later staat het in je app.")],
  // their own look
  look: [false,
    bg("day", "--gx:80%") + phone({ id: "sky-wens-weer", t: 12.5, x: 640, y: 120, h: 690, rot: -5 }) + phone({ id: "sky-wens-look", t: 12.8, x: 868, y: 46, h: 760, rot: 5, z: 3 }) + logo(60, 54, 32) + head(58, 200, 84, "Jullie kleuren.<br>Jullie naam") + text(62, 402, 25, 420, "Dezelfde complete roosterapp, in de look van jullie zaak."),
    bg("day", "--gx:50%") + phone({ id: "sky-wens-weer", t: 12.5, x: 170, y: 500, h: 900, rot: -5 }) + phone({ id: "sky-wens-look", t: 12.8, x: 580, y: 400, h: 990, rot: 5, z: 3 }) + logo(72, 72, 42) + head(68, 180, 106, "Jullie kleuren. Jullie naam"),
    bg("day", "--gx:50%") + phone({ id: "sky-wens-weer", t: 12.5, x: 70, y: 560, h: 830, rot: -5 }) + phone({ id: "sky-wens-look", t: 12.8, x: 450, y: 470, h: 920, rot: 5, z: 3 }) + logo(60, 62, 38) + head(56, 168, 112, "Jullie kleuren.<br>Jullie naam")],
  // without words
  "beeld-zon": [false,
    bg("day", "--gx:50%;--gy:100%") + sun({ cx: 600, cy: 634, r: 190, reach: 560, plate: "#fffdf7" }),
    bg("day", "--gx:50%;--gy:100%") + sun({ cx: 600, cy: 1206, r: 340, reach: 1000, rings: 14, cols: 72, plate: "#fffdf7" }),
    bg("day", "--gx:50%;--gy:100%") + sun({ cx: 480, cy: 1206, r: 300, reach: 960, rings: 15, cols: 68, plate: "#fffdf7" })],
  "beeld-scherm": [false,
    bg("day", "--gx:60%;--gy:60%") + slab({ id: "sky-vandaag", t: 5.8, x: 170, y: 46, w: 860, rotate: "rotateX(20deg) rotateY(-18deg) rotateZ(6deg)", persp: 2100 }),
    bg("day", "--gx:60%;--gy:60%") + slab({ id: "sky-vandaag", t: 5.8, x: 70, y: 270, w: 1060, rotate: "rotateX(24deg) rotateY(-20deg) rotateZ(8deg)", persp: 2400 }),
    bg("night", "--ex:50%") + slab({ id: "sky-vandaag", t: 5.8, x: 40, y: 320, w: 880, rotate: "rotateX(24deg) rotateY(-20deg) rotateZ(8deg)", persp: 2400 })],
  "beeld-telefoons": [true,
    bg("night", "--ex:50%") + phone({ id: "sky-ruilen", t: 5.4, x: 262, y: 130, h: 720, rot: -8 }) + phone({ id: "sky-klokken", t: 5.2, x: 690, y: 78, h: 720, rot: 8 }) + phone({ id: "sky-rooster", t: 0, x: 420, y: 40, h: 800, z: 3 }),
    bg("night", "--ex:50%") + phone({ id: "sky-ruilen", t: 5.4, x: 50, y: 250, h: 960, rot: -8 }) + phone({ id: "sky-klokken", t: 5.2, x: 720, y: 176, h: 960, rot: 8 }) + phone({ id: "sky-rooster", t: 0, x: 346, y: 104, h: 1060, z: 3 }),
    bg("night", "--ex:50%") + phone({ id: "sky-ruilen", t: 5.4, x: -60, y: 260, h: 900, rot: -8 }) + phone({ id: "sky-klokken", t: 5.2, x: 560, y: 190, h: 900, rot: 8 }) + phone({ id: "sky-rooster", t: 0, x: 232, y: 110, h: 1040, z: 3 })],
};

const filter = process.argv[2];
const browser = await chromium.launch();
for (const [name, [night, ...html]] of Object.entries(ADS)) {
  if (filter && !name.includes(filter)) continue;
  for (const [i, [shape, f]] of Object.entries(F).entries()) {
    const page = await browser.newPage({ viewport: { width: f.w, height: f.h }, deviceScaleFactor: 2 });
    page.on("pageerror", (e) => console.error(name, e.message));
    await page.setContent(doc(night, html[i].replace('class="bg night"', `class="bg night ${i ? "tall" : ""}"`)));
    await dress(page);
    const file = path.join(out, `gedekt-${name}-${shape}-${f.w * 2}x${f.h * 2}.jpg`);
    await page.screenshot({ path: file, type: "jpeg", quality: 92 });
    console.log(path.relative(root, file), `${(statSync(file).size / 1e6).toFixed(1)} MB`);
    await page.close();
  }
}
await browser.close();

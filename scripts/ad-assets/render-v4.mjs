// Google Ads images in the sky look, all by daylight, in Google's three image shapes: 1.91:1 (1200x628), 1:1 (1200x1200)
// and 4:5 (960x1200). Usage: node scripts/ad-assets/render-v4.mjs [filter]   → JPGs at 3x in scripts/ad-assets/out/v4/
// The two banners (uploaded display ads) also come out at their exact pixel size, max 150 KB.
import { chromium } from "playwright";
import { mkdirSync, statSync } from "node:fs";
import path from "node:path";
import { root, PRICE, bg, doc, dress, head, logo, phone, slab, text } from "./sky-kit.mjs";

const out = path.join(root, "scripts/ad-assets/out/v4");
mkdirSync(out, { recursive: true });

const day = (vars = "--gy:80%") => bg("day", vars);
const WEEK = { sx: 104, sy: 74, sw: 1000, sh: 720 };
const week = ({ crop, ...o }) => slab({ id: "sky-automatisch", t: 13.7, crop: { ...WEEK, ...crop }, ...o });
const price = (x, y, fs, w, extra = "") => text(x, y, fs, w, `${PRICE.line}.`, `font-weight:500;${extra}`);
const centre = "text-align:center;";

// The admin's settings in the sentences of the app's Instellingen, with example answers. The first sentence (the automatic
// schedule) and the last line are ours.
const ans = (t) => `<span style="white-space:nowrap;padding:0 .32em;border-radius:.36em;background:#dfe9e0;color:#1d4a38">${t}</span>`;
const SENTENCES = [
  `Het rooster wordt elke ${ans("maandag")} gemaakt, ${ans("3 weken")} vooruit.`,
  `Het team geeft door wanneer het kan, per ${ans("dienst")}. De herinnering ${ans("komt maandag om 10:00")}, en een week ${ans("sluit 2 weken vooraf")}.`,
  `Een open dienst mag ${ans("alleen de eigen functie")} pakken. Een claim ${ans("beslis ik zelf")}, ruilen ${ans("gaat vanzelf bij dezelfde functie")}.`,
  `Vakantie ${ans("beslis ik zelf")}. Wie zich ziek meldt, ${ans("is meteen bevestigd")}.`,
  `De uren komen ${ans("van de klok")}. Klokken kan met ${ans("de telefoon en de klokpaal")}. We ronden af op ${ans("een kwartier")}. Een correctie ${ans("beslis ik zelf")}.`,
  `Een bericht over je dienst komt ${ans("2 uur van tevoren")}.`,
];
const settings = `<div class="crd" style="left:60px;top:268px;width:1080px;padding:38px 48px 34px;font:400 33px/1.55 'Newsreader Variable';letter-spacing:-.015em">${SENTENCES.map((t) => `<p style="margin-bottom:.5em">${t}</p>`).join("")}<p style="margin-top:20px;padding-top:20px;border-top:1px solid #e8ece6;font:500 21px/1.4 'Hanken Grotesk Variable';letter-spacing:0;color:#56635b">En ook: uitklokformulier, pauzes, teamchat, afdelingen, functies en rechten.</p></div>`;
/** A cream strip along the bottom, so the price stays readable over a screen. */
const foot = (w, h, fs, html) => `<div class="a" style="left:0;bottom:0;width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;background:#f8f4ea;z-index:6;font-size:${fs}px;font-weight:500;color:#2c3a33">${html}</div>`;

// the week itself, seen almost straight on, so it reads as a schedule at a glance; sy 0 keeps "Week 2" and the dates
const plan = ({ x, y, w, sw = 1328, sh = 760, tilt = 2 }) => slab({ id: "sky-automatisch", t: 13.7, x, y, w, crop: { sx: 104, sy: 0, sw, sh }, rotate: `rotateX(${tilt * 2}deg) rotateY(${-tilt * 2}deg) rotateZ(${tilt / 2}deg)`, persp: 2600 });

// ad 15's words, for the same ad with another screen
const hoursWords = logo(60, 54, 32) + head(58, 170, 70, "Van rooster<br>tot gewerkte<br>uren") + text(62, 412, 24, 420, "Je team klokt in. De uren staan klaar.") + text(62, 540, 21, 440, `${PRICE.line}.`, "font-weight:500");

// the dashboard flat and large: only its main column (the dial and today's shifts), without the side menu and cards
const dash = (o) => slab({ id: "sky-vandaag", t: 5.8, crop: { sx: 104, sy: 0, sw: 922, sh: 820 }, ...o });
const staff = (x, y, h, rot = 0, z = 1) => phone({ id: "sky-rooster", t: 0, x, y, h, rot, z });

// name → [width, height, html, banner?]
const ADS = {
  "01-precies": [1200, 628,
    day() + week({ x: 600, y: 96, w: 820, rotate: "rotateX(8deg) rotateY(-14deg) rotateZ(2deg)", persp: 2000 }) + logo(60, 54, 32) + head(58, 186, 80, "Simpel<br>roosteren") + text(62, 376, 34, 440, "Precies zoals je wilt.") + price(62, 540, 21, 440)],
  "03-zonder-excel": [960, 1200,
    day() + logo(60, 62, 38) + head(56, 174, 108, "Je rooster,<br>zonder Excel") + text(60, 424, 33, 840, "Zet je team op de week en publiceer. Iedereen ziet het meteen.")
    + week({ x: 60, y: 560, w: 1180, rotate: "rotateX(14deg) rotateY(-14deg) rotateZ(4deg)", persp: 2300 }) + `<div class="a" style="left:0;bottom:0;width:100%;height:92px;background:#f8f4ea;z-index:2"></div>` + price(0, 1138, 25, 960, `${centre}z-index:3`)],
  "04-halve-pagina": [300, 600,
    day() + logo(22, 22, 24, false) + text(22, 62, 13, 260, "Roosterapp voor de horeca", "font-weight:600") + head(20, 96, 46, "Simpel<br>roosteren") + text(22, 200, 18, 260, "Precies zoals je wilt.")
    + phone({ id: "sky-rooster", t: 0, x: 62, y: 244, h: 380, rot: 0 }) + `<div class="a" style="left:0;bottom:0;width:300px;height:40px;background:#f8f4ea;z-index:2"></div>` + price(0, 572, 12.5, 300, `${centre}z-index:3`), true],
  "10-mobiel": [320, 100,
    day("--gx:30%;--gy:100%") + logo(12, 10, 16, false) + text(92, 13, 9.5, 130, "Roosterapp horeca", "font-weight:600;white-space:nowrap") + head(11, 42, 24, "Simpel roosteren") + text(12, 76, 11, 200, `Vanaf ${PRICE.base} per medewerker p.m.`)
    + phone({ id: "sky-rooster", t: 0, x: 224, y: 8, h: 170, rot: 6 }), true],

  // the three dark ones from v3, by daylight
  "licht-rooster-landscape": [1200, 628,
    day("--gx:80%") + slab({ id: "sky-automatisch", t: 13.7, x: 480, y: 70, w: 930, rotate: "rotateX(16deg) rotateY(-24deg) rotateZ(6deg)", persp: 2000 }) + logo(60, 54, 32) + head(58, 190, 72, "Je weekrooster,<br>in een paar<br>klikken gevuld") + text(62, 452, 23, 360, `Automatisch roosteren, vanaf ${PRICE.auto} per medewerker per maand.`)],
  "licht-rooster-square": [1200, 1200,
    day() + slab({ id: "sky-automatisch", t: 13.7, x: 90, y: 480, w: 1260, rotate: "rotateX(20deg) rotateY(-20deg) rotateZ(6deg)", persp: 2300 }) + logo(72, 72, 42) + head(68, 180, 100, "Je weekrooster, in<br>een paar klikken gevuld") + text(72, 404, 30, 900, `Automatisch roosteren, vanaf ${PRICE.auto} per medewerker per maand.`)],
  "licht-beeld-telefoons-square": [1200, 1200,
    day("--gy:75%") + logo(60, 58, 36) + head(58, 164, 92, "Het rooster op ieders telefoon") + text(62, 290, 31, 1080, "Je team ziet de diensten, ruilt en klokt in.")
    + phone({ id: "sky-ruilen", t: 5.4, x: 80, y: 500, h: 800, rot: -8 }) + phone({ id: "sky-klokken", t: 5.2, x: 706, y: 440, h: 800, rot: 8 }) + phone({ id: "sky-rooster", t: 0, x: 372, y: 385, h: 900, z: 3 })
    + foot(1200, 90, 27, `${PRICE.line}.`)],

  // the second round
  "11-instellingen": [1200, 1200,
    day() + logo(60, 58, 36) + head(58, 156, 80, "Jij bepaalt de regels") + settings
    + foot(1200, 104, 23, `<p style="text-align:center;line-height:1.5"><b>${PRICE.line}.</b><br>Automatisch roosteren, goedkeuren en herinneringen vanaf ${PRICE.auto}.</p>`)],
  "12-simpel": [1200, 1200,
    day() + logo(60, 58, 36) + head(58, 164, 112, "Simpel roosteren") + text(62, 318, 40, 1000, "Precies zoals je wilt.")
    + dash({ x: 140, y: 415, w: 920 })
    + foot(1200, 90, 27, `${PRICE.line}.`)],
  "13-morgen": [1200, 628,
    day("--gx:80%") + logo(60, 54, 32) + head(58, 170, 82, "Wie werkt er<br>morgen").replace("<i>.</i>", "<i>?</i>") + text(62, 376, 28, 460, "In je roosterapp zie je het meteen. Je team ook.") + text(62, 540, 21, 440, `${PRICE.line}.`, "font-weight:500")
    + phone({ id: "sky-ruilen", t: 5.4, x: 900, y: 120, h: 660, rot: 6 }) + phone({ id: "sky-rooster", t: 0, x: 636, y: 48, h: 720, rot: -4, z: 3 })],
  "14-ruilen": [960, 1200,
    day() + logo(60, 62, 38) + head(56, 174, 108, "Ruilen zonder<br>appjes") + text(60, 424, 33, 820, "Dienst ruilen gaat in de app. Het rooster klopt meteen weer.")
    + phone({ id: "sky-rooster", t: 0, x: 108, y: 600, h: 720, rot: -6 }) + phone({ id: "sky-ruilen", t: 5.4, x: 492, y: 560, h: 760, rot: 5, z: 3 })
    + foot(960, 90, 27, `Roosterapp voor de horeca, vanaf ${PRICE.base} per medewerker.`)],
  "15-uren": [1200, 628,
    day("--gx:80%") + slab({ id: "sky-uren", t: 0, x: 570, y: 96, w: 800, crop: { sx: 104, sy: 72, sw: 900, sh: 526 }, rotate: "rotateX(8deg) rotateY(-14deg) rotateZ(2deg)", persp: 2000 })
    + logo(60, 54, 32) + head(58, 170, 70, "Van rooster<br>tot gewerkte<br>uren") + text(62, 412, 24, 420, "Je team klokt in. De uren staan klaar.") + text(62, 540, 21, 440, `${PRICE.line}.`, "font-weight:500")],
  "16-beschikbaar": [960, 1200,
    day() + logo(60, 62, 38) + head(56, 170, 108, "Rooster maken<br>wordt makkelijk") + text(60, 420, 33, 820, "Je team geeft door wie wanneer kan. Jij zet ze in het rooster.")
    + plan({ x: 50, y: 570, w: 1150, sw: 900, sh: 700 }) + phone({ id: "sky-beschikbaar", t: 8.9, x: 610, y: 720, h: 600, rot: 5, z: 4 })
    + foot(960, 90, 27, `Roosterapp voor de horeca, vanaf ${PRICE.base} per medewerker.`)],

  // the third round: "rooster" large in the headline, a week schedule as the picture
  "17-roosterapp": [1200, 628,
    day("--gx:80%") + plan({ x: 590, y: 70, w: 840, sw: 880, sh: 640 }) + logo(60, 54, 32, false) + head(58, 170, 92, "De roosterapp<br>voor de horeca") + text(62, 404, 30, 440, "Maak het weekrooster en deel het met je team.") + text(62, 540, 21, 440, `${PRICE.line}.`, "font-weight:500")],
  "18-rooster-maken": [1200, 1200,
    day() + logo(60, 58, 36, false) + head(58, 160, 112, "Rooster maken<br>voor je horecazaak") + text(62, 420, 34, 1080, "De roosterapp voor restaurants, cafés en bars.")
    + plan({ x: 50, y: 520, w: 1130, sw: 1200, sh: 700 }) + foot(1200, 90, 27, `${PRICE.line}.`)],
  "19-personeelsrooster": [960, 1200,
    day() + logo(60, 62, 38, false) + head(56, 170, 108, "Personeels&shy;rooster<br>in één app") + text(60, 420, 33, 840, "Zet je team op de week, publiceer, klaar.")
    + plan({ x: 40, y: 530, w: 1040, sw: 800, sh: 720 }) + foot(960, 90, 27, `Roosterapp voor de horeca, vanaf ${PRICE.base} per medewerker.`)],
  "20-online-rooster": [1200, 628,
    day("--gx:50%;--gy:100%") + logo(60, 40, 30) + head(58, 108, 76, "Online roosters maken voor de horeca") + plan({ x: 60, y: 220, w: 1080, sh: 640, tilt: 0 }) + foot(1200, 62, 22, `${PRICE.line}.`)],
  "21-weekrooster": [1200, 1200,
    day() + logo(60, 58, 36, false) + head(58, 160, 108, "Het weekrooster<br>van je hele team") + text(62, 412, 34, 1080, "Jij maakt het rooster. Zij zien het op hun telefoon.")
    + plan({ x: 50, y: 520, w: 1150, sw: 1100, sh: 760 }) + phone({ id: "sky-rooster", t: 0, x: 850, y: 640, h: 650, rot: 5, z: 4 }) + foot(1200, 90, 27, `Roosterapp voor de horeca. ${PRICE.line}.`)],
  "22-restaurant": [960, 1200,
    day() + logo(60, 62, 38, false) + head(56, 170, 100, "Roosters voor<br>restaurants,<br>cafés en bars") + text(60, 500, 33, 840, "Maak je rooster in een roosterapp, niet in Excel.")
    + plan({ x: 40, y: 600, w: 1100, sw: 900, sh: 680 }) + foot(960, 90, 27, `${PRICE.line}.`)],
  "23-uren-dashboard": [1200, 628,
    day("--gx:80%") + dash({ x: 530, y: 36, w: 720 }) + hoursWords],
  "24-uren-medewerker": [1200, 628,
    day("--gx:80%") + phone({ id: "sky-klokken", t: 5.2, x: 900, y: 110, h: 670, rot: 6 }) + phone({ id: "sky-rooster", t: 0, x: 636, y: 48, h: 720, rot: -4, z: 3 }) + hoursWords],

  // the headlines of 17-22 again, with the dashboard or the employee's phone
  "25-roosterapp-dashboard": [1200, 628,
    day("--gx:80%") + dash({ x: 566, y: 36, w: 700 }) + logo(60, 54, 32, false) + head(58, 170, 80, "De roosterapp<br>voor de horeca") + text(62, 380, 28, 440, "Maak het weekrooster en deel het met je team.") + text(62, 540, 21, 440, `${PRICE.line}.`, "font-weight:500")],
  "26-rooster-maken-medewerker": [1200, 1200,
    day() + logo(60, 58, 36, false) + head(58, 160, 112, "Rooster maken<br>voor je horecazaak") + text(62, 420, 34, 1080, "De roosterapp voor restaurants, cafés en bars.")
    + phone({ id: "sky-ruilen", t: 5.4, x: 130, y: 620, h: 720, rot: -7 }) + phone({ id: "sky-beschikbaar", t: 8.9, x: 700, y: 580, h: 720, rot: 7 }) + staff(392, 530, 820, 0, 3) + foot(1200, 90, 27, `${PRICE.line}.`)],
  "27-personeelsrooster-dashboard": [960, 1200,
    day() + logo(60, 62, 38, false) + head(56, 170, 108, "Personeels&shy;rooster<br>in één app") + text(60, 420, 33, 840, "Zet je team op de week, publiceer, klaar.")
    + dash({ x: 60, y: 490, w: 840 }) + foot(960, 90, 27, `Roosterapp voor de horeca, vanaf ${PRICE.base} per medewerker.`)],
  "28-online-rooster-medewerker": [1200, 628,
    day("--gx:80%") + staff(668, 210, 700, -4, 3) + phone({ id: "sky-beschikbaar", t: 8.9, x: 920, y: 250, h: 660, rot: 6 })
    + logo(60, 40, 30) + head(58, 108, 76, "Online roosters maken voor de horeca") + text(62, 260, 30, 480, "Je team ziet het rooster op hun eigen telefoon.") + text(62, 540, 21, 440, `${PRICE.line}.`, "font-weight:500")],
  "29-weekrooster-dashboard": [1200, 1200,
    day() + logo(60, 58, 36, false) + head(58, 160, 108, "Het weekrooster<br>van je hele team") + text(62, 412, 34, 1080, "Jij maakt het rooster. Zij zien het op hun telefoon.")
    + dash({ x: 140, y: 480, w: 920, crop: { sx: 104, sy: 60, sw: 922, sh: 760 } }) + foot(1200, 90, 27, `Roosterapp voor de horeca. ${PRICE.line}.`)],
  "30-restaurant-medewerker": [960, 1200,
    day() + logo(60, 62, 38, false) + head(56, 170, 100, "Roosters voor<br>restaurants,<br>cafés en bars") + text(60, 500, 33, 840, "Maak je rooster in een roosterapp, niet in Excel.")
    + staff(270, 600, 920) + foot(960, 90, 27, `${PRICE.line}.`)],
};

const filter = process.argv[2];
const browser = await chromium.launch();
for (const [name, [w, h, html, banner]] of Object.entries(ADS)) {
  if (filter && !name.includes(filter)) continue;
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 3 });
  page.on("pageerror", (e) => console.error(name, e.message));
  // a softer phone shadow: the kit's large box-shadow renders with a hard edge at 3x
  await page.setContent(doc(false, `<style>.ad .tel{filter:drop-shadow(0 36px 36px rgb(60 38 8 / .36));box-shadow:inset 0 0 0 2px rgb(255 255 255 / .16), inset 0 0 0 6px #0b110e}</style>` + html));
  await dress(page);
  for (const k of banner ? [3, 1] : [3]) {
    const file = path.join(out, `gedekt-${name}-${w * k}x${h * k}.jpg`);
    let quality = 92;
    do await page.screenshot({ path: file, type: "jpeg", quality, scale: k === 1 ? "css" : "device" });
    while (k === 1 && statSync(file).size > 150_000 && (quality -= 6) > 40);
    console.log(path.relative(root, file), `${Math.round(statSync(file).size / 1000)} KB`);
  }
  await page.close();
}
await browser.close();

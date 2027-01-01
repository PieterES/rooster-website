// Ads as posters, January 2027: no sky and no app screens. Five ideas taken from the restaurant itself (a dictionary entry
// for "gedekt", the bill, the kitchen's ticket rail, an afternoon in three times, a big business in three numbers), each in
// Google's and Meta's three shapes: 1.91:1 (1200x628), 1:1 (1200x1200) and 4:5 (960x1200).
// Usage: node scripts/ad-assets/render-v5.mjs [filter]   → JPGs at 2x in scripts/ad-assets/out/v5/
import { chromium } from "playwright";
import { mkdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { root, mark } from "./sky-kit.mjs";

const out = path.join(root, "scripts/ad-assets/out/v5");
mkdirSync(out, { recursive: true });

// As on the pricing page (src/components/ev/EvPricing.astro).
const PRICE = "€2";
const BIG = { people: 120, perMonth: "€240" }; // 120 x €2

const font = (pkg, file) => `url(data:font/woff2;base64,${readFileSync(path.join(root, "node_modules", pkg, "files", file)).toString("base64")}) format("woff2")`;
const FONTS = `
  @font-face { font-family: "News"; font-weight: 200 800; src: ${font("@fontsource-variable/newsreader", "newsreader-latin-wght-normal.woff2")}; }
  @font-face { font-family: "News"; font-weight: 200 800; font-style: italic; src: ${font("@fontsource-variable/newsreader", "newsreader-latin-wght-italic.woff2")}; }
  @font-face { font-family: "Hanken"; font-weight: 100 900; src: ${font("@fontsource-variable/hanken-grotesk", "hanken-grotesk-latin-wght-normal.woff2")}; }
  @font-face { font-family: "Bon"; font-weight: 400; src: ${font("@fontsource/courier-prime", "courier-prime-latin-400-normal.woff2")}; }
  @font-face { font-family: "Bon"; font-weight: 700; src: ${font("@fontsource/courier-prime", "courier-prime-latin-700-normal.woff2")}; }
`;

const CSS = `
  *, ::before, ::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; }
  .ad { --green: #1d4a38; --deep: #123326; --ink: #0e1512; --cream: #f4efe2; --paper: #fbf8f0; --amber: #e8963a; --mute: #8fa497;
    position: relative; width: 100%; height: 100%; overflow: hidden; font-family: "Hanken"; -webkit-font-smoothing: antialiased; }
  .ad > * { position: absolute; }
  .serif { font-family: "News"; font-weight: 400; letter-spacing: -0.035em; line-height: 0.98; }
  .dot { color: var(--amber); }
  .brand { display: flex; align-items: center; gap: .36em; font: 500 1em/1 "News"; letter-spacing: -0.025em; white-space: nowrap; }
  .base { display: flex; align-items: center; justify-content: space-between; gap: 1.2em; white-space: nowrap; }
  .base p { font-weight: 500; letter-spacing: -0.005em; }
  /* a fine grain, so the flat colours look printed */
  .grain::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .5; mix-blend-mode: soft-light;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E"); }

  /* 1: the dictionary */
  .dict { background: var(--cream); color: var(--ink); }
  .dict .word { font-weight: 380; letter-spacing: -0.055em; line-height: .8; white-space: nowrap; }
  .dict .word b { font-weight: inherit; color: var(--amber); }
  .dict .kind { font: italic 400 1em/1 "News"; color: #5d6a61; white-space: nowrap; }
  .dict ol { list-style: none; counter-reset: n; display: grid; }
  .dict li { counter-increment: n; display: grid; grid-template-columns: 1.5em 1fr; padding: .62em 0; border-top: 1.5px solid #d9d2bf; font: 400 1em/1.22 "News"; letter-spacing: -0.02em; }
  .dict li::before { content: counter(n); font: 600 .5em/2.3 "Hanken"; letter-spacing: 0; color: #5d6a61; }
  .dict li em { display: block; margin-bottom: .2em; font: 500 .46em/1.3 "Hanken"; font-style: normal; letter-spacing: .09em; text-transform: uppercase; color: #5d6a61; }
  .dict li q { display: block; margin-top: .18em; font-style: italic; color: #5d6a61; quotes: "“" "”"; font-size: .8em; }
  .dict li.hot { margin: 0 -.7em; padding: .62em .7em; border: 0; border-radius: .42em; background: var(--green); color: var(--cream); }
  .dict li.hot + li { border-top: 0; }
  .dict li.hot::before, .dict li.hot em { color: #a9c4b3; } .dict li.hot q { color: #f3c892; }

  /* 2: the bill */
  .bill { background: radial-gradient(120% 90% at 78% 20%, #2b6248 0, var(--green) 46%, var(--deep) 100%); color: var(--cream); }
  .bon { background: var(--paper); color: #1b211d; font: 400 1em/1.5 "Bon"; padding: 2.1em 1.7em 2.6em; filter: drop-shadow(0 1.6em 1.8em rgb(0 0 0 / .38));
    -webkit-mask: conic-gradient(from -45deg at 50% 100%, #0000 0 90deg, #000 0) 0 100% / .9em .45em repeat-x, linear-gradient(#000 0 0) 0 0 / 100% calc(100% - .44em) no-repeat; }
  .bon h3 { font: 500 2.1em/1 "News"; letter-spacing: -0.03em; text-align: center; }
  .bon .sub { text-align: center; font-size: .78em; margin: .3em 0 1em; color: #5b645e; }
  .bon hr { border: 0; border-top: 1.5px dashed #9aa39c; margin: .7em 0; }
  .bon div { display: flex; justify-content: space-between; gap: 1em; white-space: nowrap; }
  .bon div span:last-child { color: #5b645e; }
  .bon .tot { font-weight: 700; font-size: 1.24em; margin-top: .1em; } .bon .tot span:last-child { color: inherit; }
  .bon .per { font-size: .78em; color: #5b645e; }
  .bon .house { margin-top: 1em; text-align: center; display: block; font-weight: 700; }
  .bon .house i { display: inline-block; font-style: normal; padding: .18em .7em; border: 2px solid var(--amber); border-radius: .3em; color: #b8680f; transform: rotate(-3deg); }

  /* 3: the ticket rail */
  .rail { background: radial-gradient(90% 60% at 50% -6%, #3a3326 0, #1a1f1a 44%, var(--ink) 100%); color: var(--cream); }
  .bar { left: -2%; right: -2%; background: linear-gradient(180deg, #9aa19b 0, #e9ece8 18%, #7b837d 46%, #4c534e 78%, #2a302c 100%); box-shadow: 0 .5em 1.2em rgb(0 0 0 / .55); }
  .slips { display: flex; justify-content: center; align-items: flex-start; }
  .slip { position: relative; flex: none; background: var(--paper); color: #1b211d; padding: 1.5em 1.05em 1.7em; transform-origin: 50% 0; box-shadow: 0 1.3em 1.6em -.4em rgb(0 0 0 / .6);
    -webkit-mask: conic-gradient(from -45deg at 50% 100%, #0000 0 90deg, #000 0) 0 100% / .8em .4em repeat-x, linear-gradient(#000 0 0) 0 0 / 100% calc(100% - .39em) no-repeat; }
  .slip small { display: block; font: 700 .62em/1 "Hanken"; letter-spacing: .14em; text-transform: uppercase; color: #5b645e; }
  .slip b { display: block; margin: .5em 0 .3em; font: 300 1.75em/1 "Hanken"; letter-spacing: -0.05em; white-space: nowrap; }
  .slip span { display: block; font: 500 .72em/1.2 "Hanken"; color: #5b645e; }
  .slip u { display: block; margin-top: .8em; padding-top: .6em; border-top: 1.5px dashed #b9c0ba; text-decoration: none; font: italic 500 1.32em/1 "News"; letter-spacing: -0.02em; white-space: nowrap; }
  .slip.open { background: linear-gradient(170deg, #f5b466, var(--amber)); } .slip.open small, .slip.open span { color: #5a3608; } .slip.open u { border-color: #9a5f14; font-style: normal; font-size: 1.02em; line-height: 1.3; }

  /* 4: the afternoon in three times */
  .times { background: linear-gradient(165deg, #23573f 0, var(--green) 40%, var(--deep) 100%); color: var(--cream); }
  .tl { display: grid; grid-template-columns: auto 1fr; align-items: baseline; }
  .tl b { font: 250 1em/1 "Hanken"; letter-spacing: -0.06em; font-variant-numeric: tabular-nums; color: #b9cfc0; padding-right: .42em; }
  .tl span { font: 400 .43em/1.15 "News"; letter-spacing: -0.02em; color: #dfe8df; }
  .tl .last { color: var(--amber); } .tl .last + span { color: var(--cream); }
  .times .pay { font-weight: 420; letter-spacing: -0.05em; line-height: .86; white-space: nowrap; }

  /* 5: a big business in three numbers */
  .grand { background: var(--ink); color: var(--cream); }
  .grand .rows { display: grid; }
  .grand .row { display: flex; align-items: baseline; justify-content: space-between; gap: .3em; border-top: 1.5px solid #2c3832; white-space: nowrap; }
  .grand .row:last-child { border-bottom: 1.5px solid #2c3832; }
  .grand .row b { font: 200 1em/1.02 "Hanken"; letter-spacing: -0.065em; font-variant-numeric: tabular-nums; }
  .grand .row span { font: 400 .3em/1 "News"; letter-spacing: -0.02em; color: #b9c6bd; }
  .grand .row.hot b { color: var(--amber); } .grand .row.hot span { color: var(--cream); }
`;

// ---------- parts ----------
/** The name with its mark. dark = on a dark ground. */
const brand = (fs, dark) => `<div class="brand" style="font-size:${fs}px;--mark:${dark ? "#f4efe2" : "#1d4a38"};--markg:${dark ? "#1d4a38" : "#fdfaf2"}">${mark(fs * 1.28)}<span>Gedekt<span class="dot">.</span></span></div>`;
/** The bottom line: the name on the left, what it is and what it costs on the right. */
const base = ({ x, y, w, fs, dark, line = `Roosterapp voor de horeca. Vanaf ${PRICE} per medewerker per maand.`, stack = false }) =>
  `<div class="base" style="left:${x}px;bottom:${y}px;width:${w}px;${stack ? "flex-direction:column;align-items:flex-start;gap:.9em;white-space:normal;" : ""}color:${dark ? "#dfe8df" : "#2c3a33"}">${brand(fs * 1.55, dark)}<p style="font-size:${fs}px;${stack ? "" : "text-align:right"}">${line}</p></div>`;
const ad = (cls, body) => `<div class="ad grain ${cls}">${body}</div>`;

// ---------- 1: the dictionary ----------
const DEFS = `<ol>
  <li><span><em>van een tafel</em>Klaar voor de gasten.</span></li>
  <li class="hot"><span><em>van een dienst</em>Er staat iemand op.<q>Zaterdagavond is gedekt.</q></span></li>
  <li><span><em>van een zaak</em>Het rooster klopt, de hele week.</span></li>
</ol>`;
const dict = (s) => ad("dict", {
  L: `<div class="word serif" style="left:56px;top:170px;font-size:204px">ge<b>·</b>dekt</div><div class="kind" style="left:66px;top:70px;font-size:30px">bijvoeglijk naamwoord</div>
      <div style="left:724px;top:52px;width:404px;font-size:34px">${DEFS}</div>${base({ x: 62, y: 44, w: 1076, fs: 23 })}`,
  S: `<div class="kind" style="left:74px;top:84px;font-size:38px">bijvoeglijk naamwoord</div><div class="word serif" style="left:60px;top:170px;font-size:392px">ge<b>·</b>dekt</div>
      <div style="left:96px;top:540px;width:1008px;font-size:47px">${DEFS}</div>${base({ x: 72, y: 56, w: 1056, fs: 25 })}`,
  P: `<div class="kind" style="left:62px;top:84px;font-size:34px">bijvoeglijk naamwoord</div><div class="word serif" style="left:50px;top:166px;font-size:316px">ge<b>·</b>dekt</div>
      <div style="left:84px;top:500px;width:792px;font-size:50px">${DEFS}</div>${base({ x: 60, y: 52, w: 840, fs: 21.5 })}`,
}[s]);

// ---------- 2: the bill ----------
const bon = (x, y, w, fs, rot) => `<div class="bon" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;transform:rotate(${rot}deg)">
  <h3>Gedekt<span class="dot">.</span></h3><p class="sub">roosterapp voor de horeca</p><hr>
  <div><span>1x Weekrooster</span><span>incl.</span></div><div><span>1x Beschikbaarheid</span><span>incl.</span></div><div><span>1x Diensten ruilen</span><span>incl.</span></div>
  <div><span>1x Open diensten</span><span>incl.</span></div><div><span>1x Verlof</span><span>incl.</span></div><div><span>1x Klokken en uren</span><span>incl.</span></div>
  <div><span>1x App voor je team</span><span>incl.</span></div><hr>
  <div class="tot"><span>TOTAAL</span><span>€ 2,00</span></div><p class="per">per medewerker, per maand</p><hr>
  <span class="house"><i>Eerste maand van het huis</i></span></div>`;
const bill = (s) => ad("bill", {
  L: `<h1 class="serif" style="left:62px;top:150px;font-size:96px">De hele<br>rekening<span class="dot">.</span></h1><p style="left:66px;top:372px;width:470px;font-size:27px;line-height:1.4;color:#dfe8df">Zonder jaarcontract. Beginnen kan zonder betaalgegevens.</p>
      ${bon(700, 40, 400, 18.2, 4)}${base({ x: 62, y: 44, w: 560, fs: 21, dark: true, line: "Roosterapp voor de horeca." })}`,
  S: `<h1 class="serif" style="left:72px;top:84px;font-size:150px">De hele rekening<span class="dot">.</span></h1><p style="left:78px;top:258px;width:1000px;font-size:36px;color:#dfe8df">Zonder jaarcontract. Beginnen kan zonder betaalgegevens.</p>
      ${bon(470, 356, 600, 27, 3)}${base({ x: 72, y: 56, w: 380, fs: 25, dark: true, line: "Roosterapp voor de horeca.", stack: true })}`,
  P: `<h1 class="serif" style="left:60px;top:84px;font-size:138px">De hele<br>rekening<span class="dot">.</span></h1><p style="left:66px;top:376px;width:830px;font-size:31px;color:#dfe8df">Zonder jaarcontract. Beginnen kan zonder betaalgegevens.</p>
      ${bon(356, 468, 540, 24, 3)}${base({ x: 60, y: 52, w: 290, fs: 21.5, dark: true, line: "Roosterapp voor de horeca.", stack: true })}`,
}[s]);

// ---------- 3: the ticket rail ----------
const SLIPS = [["Keuken", "15:00", "Prep", "Joost", -3], ["Bediening", "17:00", "Diner", "Sophie", 2], ["Bar", "17:00", "Avond", "Thomas", -1.5], ["Bar", "21:30", "Sluit", "", 3.5], ["Bediening", "18:00", "Diner 2", "Vera", -2.5], ["Keuken", "17:00", "Diner", "Daan", 1.5]];
const slips = ({ y, w, fs, gap, pick = [0, 1, 2, 3, 4, 5], barH }) => `<div class="bar" style="top:${y}px;height:${barH}px"></div>
  <div class="slips" style="left:0;right:0;top:${y + barH * 0.55}px;gap:${gap}px;font-size:${fs}px">${pick.map((i) => SLIPS[i]).map(([dep, t, name, who, rot]) =>
    `<div class="slip ${who ? "" : "open"}" style="width:${w}px;transform:rotate(${rot}deg)"><small>${dep}</small><b>${t}</b><span>${name}</span><u>${who || "Wie pakt hem?"}</u></div>`).join("")}</div>`;
const rail = (s) => ad("rail", {
  L: `${slips({ y: 40, w: 168, fs: 20, gap: 18, barH: 22 })}<h1 class="serif" style="left:62px;top:356px;font-size:84px">Op elke bon een naam<span class="dot">.</span></h1>
      <p style="left:66px;top:452px;width:760px;font-size:26px;line-height:1.4;color:#c9d0c4">Staat er nog een dienst open? Je team pakt hem in de app.</p>${base({ x: 62, y: 40, w: 1076, fs: 23, dark: true })}`,
  S: `${slips({ y: 70, w: 250, fs: 31, gap: 24, pick: [1, 2, 3, 4], barH: 30 })}<h1 class="serif" style="left:72px;top:600px;font-size:150px">Op elke bon<br>een naam<span class="dot">.</span></h1>
      <p style="left:78px;top:920px;width:1000px;font-size:36px;color:#c9d0c4">Staat er nog een dienst open? Je team pakt hem in de app.</p>${base({ x: 72, y: 56, w: 1056, fs: 25, dark: true })}`,
  P: `${slips({ y: 70, w: 262, fs: 32, gap: 22, pick: [2, 3, 4], barH: 30 })}<h1 class="serif" style="left:60px;top:610px;font-size:138px">Op elke bon<br>een naam<span class="dot">.</span></h1>
      <p style="left:66px;top:906px;width:800px;font-size:32px;line-height:1.35;color:#c9d0c4">Staat er nog een dienst open? Je team pakt hem in de app.</p>${base({ x: 60, y: 52, w: 840, fs: 21.5, dark: true })}`,
}[s]);

// ---------- 4: the afternoon in three times ----------
const TL = (x, y, fs, w) => `<div class="tl" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;row-gap:${fs * 0.13}px">
  <b>16:02</b><span>Daan meldt zich ziek.</span><b>16:03</b><span>Je zet zijn dienst open.</span><b class="last">16:09</b><span>Sanne pakt hem.</span></div>`;
const times = (s) => ad("times", {
  L: `${TL(62, 60, 76, 560)}<div class="pay serif" style="right:56px;top:96px;font-size:178px;text-align:right">Gedekt<span class="dot">.</span></div>
      <p style="left:66px;top:376px;width:660px;font-size:26px;line-height:1.4;color:#dfe8df">Vanavond draait gewoon door. Zonder rondbellen, zonder groepsapp.</p>${base({ x: 62, y: 44, w: 1076, fs: 23, dark: true })}`,
  S: `${TL(72, 84, 134, 1056)}<div class="pay serif" style="left:60px;top:590px;font-size:330px">Gedekt<span class="dot">.</span></div>
      <p style="left:78px;top:920px;width:1000px;font-size:36px;color:#dfe8df">Vanavond draait gewoon door. Zonder rondbellen, zonder groepsapp.</p>${base({ x: 72, y: 56, w: 1056, fs: 25, dark: true })}`,
  P: `${TL(60, 90, 122, 840)}<div class="pay serif" style="left:50px;top:600px;font-size:282px">Gedekt<span class="dot">.</span></div>
      <p style="left:66px;top:900px;width:800px;font-size:33px;line-height:1.35;color:#dfe8df">Vanavond draait gewoon door. Zonder rondbellen, zonder groepsapp.</p>${base({ x: 60, y: 52, w: 840, fs: 21.5, dark: true })}`,
}[s]);

// ---------- 5: a big business in three numbers ----------
const ROWS = (x, y, w, fs) => `<div class="rows" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px">
  <div class="row"><b>${BIG.people}</b><span>medewerkers</span></div><div class="row"><b>1</b><span>rooster</span></div><div class="row hot"><b>${BIG.perMonth}</b><span>per maand</span></div></div>`;
const grand = (s) => ad("grand", {
  L: `${ROWS(62, 44, 600, 142)}<h1 class="serif" style="left:730px;top:70px;font-size:70px;line-height:1.02">Een grote zaak,<br>een kleine<br>rekening<span class="dot">.</span></h1>
      <p style="left:734px;top:316px;width:410px;font-size:24px;line-height:1.42;color:#b9c6bd">Keuken, bar en bediening in één rooster. ${PRICE} per medewerker per maand, ook bij 120 man.</p>${base({ x: 730, y: 44, w: 410, fs: 21, dark: true, line: "Roosterapp voor de horeca.", stack: true })}`,
  S: `<h1 class="serif" style="left:72px;top:80px;font-size:112px">Een grote zaak,<br>een kleine rekening<span class="dot">.</span></h1>${ROWS(72, 356, 1056, 218)}
      ${base({ x: 72, y: 56, w: 1056, fs: 25, dark: true, line: `Roosterapp voor de horeca. ${PRICE} per medewerker per maand.` })}`,
  P: `<h1 class="serif" style="left:60px;top:80px;font-size:108px">Een grote zaak,<br>een kleine rekening<span class="dot">.</span></h1>${ROWS(60, 352, 840, 214)}
      ${base({ x: 60, y: 52, w: 840, fs: 21.5, dark: true, line: `Roosterapp voor de horeca. ${PRICE} per medewerker per maand.` })}`,
}[s]);

const SHAPES = { L: [1200, 628, "1200x628"], S: [1200, 1200, "1200x1200"], P: [960, 1200, "960x1200"] };
const IDEAS = { "1-woordenboek": dict, "2-rekening": bill, "3-bonnenrail": rail, "4-tijden": times, "5-grote-zaak": grand };

const filter = process.argv[2];
const browser = await chromium.launch();
for (const [name, make] of Object.entries(IDEAS)) {
  for (const [s, [w, h, label]] of Object.entries(SHAPES)) {
    if (filter && !`${name}-${label}`.includes(filter)) continue;
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    page.on("pageerror", (e) => console.error(name, e.message));
    await page.setContent(`<!doctype html><html lang="nl"><head><meta charset="utf-8"><style>${FONTS}${CSS}</style></head><body>${make(s)}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    const file = path.join(out, `gedekt-${name}-${label}.jpg`);
    await page.screenshot({ path: file, type: "jpeg", quality: 92 });
    console.log(path.relative(root, file), `${Math.round(statSync(file).size / 1000)} KB`);
    await page.close();
  }
}
await browser.close();

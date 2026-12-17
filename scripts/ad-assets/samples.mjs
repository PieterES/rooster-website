// Sample ads, landscape only. First the ones that say "schedules" at a glance, with the price; then three about making the app
// your own (own order on the dashboard, notes, every place is different).
// Usage: node scripts/ad-assets/samples.mjs [filter]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { root, doc, dress, head, logo, phone, PRICE, slab, text } from "./sky-kit.mjs";

const out = path.join(root, "scripts/ad-assets/out/samples");
mkdirSync(out, { recursive: true });
// a light, quiet ground: warm white, hardly any sky
const light = `<div class="a" style="inset:0;background:radial-gradient(70% 90% at 78% 100%, #fbe6c3 0, rgb(251 230 195 / 0) 70%), linear-gradient(180deg, #e9efe9, #f8f4ea)"></div>`;
const base = (title, fs, sub, w = 340) => light + logo(60, 54, 32) + head(58, 196, fs, title) + text(62, 196 + fs * 2.35, 24, w, sub);
// one column of Vandaag, with its cards in a place's own order
const column = (x, y, name, order) => `<p class="a" style="left:${x}px;top:${y - 36}px;width:236px;text-align:center;font-size:18px;font-weight:600">${name}</p><div class="col" data-order="${order}">${slab({ id: "sky-indelen", x, y, w: 236, crop: { sx: 1028, sy: 8, sw: 408, sh: 1000 } })}</div>`;
// the price as a number you can't miss
const price = (x, y, fs, color = "#14201a") => `<div class="a" style="left:${x}px;top:${y}px;display:flex;align-items:center;gap:${fs * 0.2}px;color:${color};white-space:nowrap"><span class="n" style="font-size:${fs}px;font-weight:300">${PRICE.base}</span><span style="font-size:${fs * 0.25}px;line-height:1.25;font-weight:500">per medewerker<br>per maand</span></div>`;
const week = (o) => slab({ id: "sky-automatisch", t: 13.7, ...o });
// one day as a list: who works when
const saturday = [["Lunch", "11:00", "Sophie"], ["Middag", "12:00", "Mila"], ["Diner", "17:00", "Vera"], ["Avond", "17:00", "Thomas"], ["Diner 2", "18:00", "Roos"], ["Sluit", "21:30", "Jesse"]];
const day = (x, y, w) => `<div class="crd" style="left:${x}px;top:${y}px;width:${w}px;padding:30px 34px 14px;font-size:24px"><div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px"><h3 style="font-size:40px">Zaterdag</h3><span style="font-size:19px;color:#56635b">iedereen staat</span></div>${saturday.map(([a, b, c]) => `<div style="display:flex;align-items:center;height:64px;border-top:1px solid #e8ece6"><span style="width:104px;font-weight:300;font-size:30px;letter-spacing:-.04em">${b}</span><span style="flex:1;color:#56635b">${a}</span><span style="display:flex;align-items:center;gap:10px;height:44px;padding:0 20px 0 5px;border-radius:99px;background:#1d4a38;color:#fff;font-weight:550"><i style="display:grid;place-items:center;width:34px;height:34px;border-radius:99px;background:#fff;color:#14201a;font-style:normal;font-size:14px;font-weight:650">${c[0]}</i>${c}</span></div>`).join("")}</div>`;
// grounds with more colour, still light
const ground = (c) => `<div class="a" style="inset:0;background:${c}"></div>`;
const PEACH = ground("linear-gradient(160deg, #fbe3bd, #f3bd7c)"), SAGE = ground("linear-gradient(160deg, #dfe9dd, #b9cdbc)"), CREAM = ground("linear-gradient(160deg, #fdfaf2, #f3ead6)");
const pill = (name, o = {}) => `<span style="display:inline-flex;align-items:center;gap:.5em;height:2.1em;padding:0 1em 0 .22em;border-radius:99px;font-size:${o.fs ?? 22}px;font-weight:550;white-space:nowrap;background:${o.bg ?? "#1d4a38"};color:${o.ink ?? "#fff"};${o.css ?? ""}"><i style="display:grid;place-items:center;flex:none;width:1.66em;height:1.66em;border-radius:99px;background:${o.dot ?? "#fff"};color:#14201a;font-style:normal"><span style="font-size:.66em;font-weight:650">${name[0]}</span></i>${name}</span>`;
const says = (x, y, t, me = false, rot = 0) => `<div class="a" style="left:${x}px;top:${y}px;padding:15px 22px;border-radius:${me ? "24px 24px 6px 24px" : "24px 24px 24px 6px"};background:${me ? "#14201a" : "#fff"};color:${me ? "#fff" : "#14201a"};font-size:24px;box-shadow:0 12px 26px -10px rgb(80 50 10 / .35);transform:rotate(${rot}deg);white-space:nowrap">${t}</div>`;
const hand = (x, y, k = 2.2) => `<svg class="a" style="left:${x}px;top:${y}px;z-index:9;filter:drop-shadow(0 5px 6px rgb(0 0 0 / .3))" width="${24 * k}" height="${28 * k}" viewBox="0 0 24 28"><path d="M2.5 2v19l4.6-4.2 3.2 7.2 3.3-1.5-3.2-7H17z" fill="#fff" stroke="#14201a" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
// a week as seven columns with names
const WEEKDAYS = [["ma", "Lisa", "Daan"], ["di", "Mila", "Daan"], ["wo", "Lisa", "Roos"], ["do", "Anna", "Vera"], ["vr", "Jesse", "Mila", "Milan"], ["za", "Sophie", "Vera", "Jesse"], ["zo", "Mila", "Anna"]];
const weekstrip = (x, y, w, h, hole) => `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:10px">${WEEKDAYS.map(([d, ...n]) => `<div style="padding:16px 9px;border-radius:24px;background:#fff;box-shadow:0 18px 34px -18px rgb(80 50 10 / .4)"><p style="font:400 38px/1 'Newsreader Variable';letter-spacing:-.03em;text-align:center;margin-bottom:14px">${d}</p>${n.map((a) => `<div style="margin-bottom:8px">${hole === d && a === "Vera" ? `<div style="height:44px;border-radius:99px;border:2px dashed #d97a17;background:repeating-linear-gradient(135deg,#f4ca9a 0 1.6px,#fdf6ed 1.6px 7px)"></div>` : pill(a, { fs: 21, css: "width:100%" })}</div>`).join("")}</div>`).join("")}</div>`;
// the rules for the automatic schedule, as sentences with answers you can change. The rules and choices are the app's own
// (Instellingen, Roostermotor and Automatisch rooster); there they are separate settings, the sentences are ours.
const ans = (t, open) => `<span style="position:relative;display:inline-block;white-space:nowrap;padding:0 .32em;border-radius:.36em;background:#dfe9e0;color:#1d4a38;${open ? "box-shadow:0 0 0 3px #1d4a38" : ""}">${t}${open ?? ""}</span>`;
const choices = (list, on) => `<span style="position:absolute;left:0;top:calc(100% + 10px);z-index:9;display:block;width:190px;padding:8px;border-radius:20px;background:#fff;box-shadow:0 24px 50px -12px rgb(60 45 15 / .45), 0 0 0 1px rgb(20 32 26 / .06);font:500 21px/46px 'Hanken Grotesk Variable';letter-spacing:0;color:#14201a">${list.map((c, i) => `<span style="display:block;padding:0 16px;border-radius:13px;${i === on ? "background:#e6ede5;font-weight:650" : ""}">${c}</span>`).join("")}</span>`;
const rules = (x, y, w, fs, lines, pad = "34px 38px") => `<div class="crd" style="left:${x}px;top:${y}px;width:${w}px;padding:${pad};z-index:5;overflow:visible;font:400 ${fs}px/1.55 'Newsreader Variable';letter-spacing:-.015em;color:#14201a">${lines.map((l, i) => `<p style="${i ? "margin-top:.6em" : ""}">${l}</p>`).join("")}</div>`;
const autoPrice = (x, y, fs) => price(x, y, fs).replace(PRICE.base, PRICE.auto);
const ADS = {
  regels: SAGE + logo(60, 54, 32) + head(58, 170, 72, "Jouw regels.<br>Het rooster<br>maakt zichzelf") + autoPrice(62, 462, 88)
    + rules(610, 62, 530, 33, [`Maak het rooster elke ${ans("maandag")}, ${ans("3 weken")} vooruit.`, `Contracturen gaan ${ans("voor flex")}.`, `Publiceren ${ans("doe ik zelf")}.`, `Liever niet meer dan ${ans("5 dagen", choices(["4 dagen", "5 dagen", "6 dagen"], 0))} achter elkaar.`]) + hand(1066, 448, 1.9),
  "regels-week": PEACH + logo(60, 46, 30) + head(58, 108, 62, "Jij zet de regels. Gedekt vult de week")
    + week({ x: 60, y: 222, w: 900, crop: { sx: 104, sy: 74, sw: 1000, sh: 560 } })
    + rules(690, 196, 450, 27, [`Maak het rooster elke ${ans("maandag")}.`, `Contracturen gaan ${ans("voor flex")}.`, `Liever niet meer dan ${ans("5 dagen", " ")} achter elkaar.`], "22px 30px 24px") + `<div class="crd" style="left:690px;top:486px;width:450px;height:96px;z-index:5">${autoPrice(30, 16, 62)}</div>`,
  appjes: PEACH + logo(60, 54, 32) + head(58, 180, 78, "Een rooster<br>zonder 47 appjes") + price(62, 420, 92)
    + says(720, 62, "Wie kan er zaterdag?", true, 2) + says(656, 142, "Ik niet, verjaardag", false, -2) + says(772, 218, "Wacht, was ik vrijdag niet vrij?", false, 1) + says(690, 300, "Kan iemand ruilen met mij", false, -1) + says(900, 378, "Hoe laat begin ik?", false, 2) + says(716, 452, "Wie sluit er??", false, -2) + says(806, 530, "Staat het rooster al ergens?", false, 1),
  rekensom: CREAM + logo(60, 54, 32) + `<div class="a" style="left:60px;top:176px;display:flex;gap:10px">${["Sanne", "Thomas", "Mila", "Vera", "Roos", "Lisa", "Jesse", "Emma"].map((n, i) => `<i style="display:grid;place-items:center;width:104px;height:104px;border-radius:99px;font-style:normal;font-size:34px;font-weight:550;background:${["#1d4a38", "#dbe5dc", "#e8963a", "#b9cdbc", "#f3d3a4", "#1d4a38", "#dbe5dc", "#e8963a"][i]};color:${i % 5 ? "#14201a" : "#fff"}">${n[0]}</i>`).join("")}</div><p class="n a" style="left:54px;top:356px;font-size:150px;font-weight:280;white-space:nowrap">8 × €2 = €16</p>` + text(64, 518, 30, 900, "Per maand. Zoveel kost roosteren voor je hele team."),
  slepen: SAGE + logo(60, 46, 30) + head(58, 112, 74, "Zet Vera op zaterdag") + weekstrip(60, 238, 1080, 300, "za") + `<div class="a" style="left:850px;top:474px;z-index:8;transform:rotate(-6deg);filter:drop-shadow(0 22px 18px rgb(20 40 30 / .35))">${pill("Vera", { fs: 34, bg: "#14201a" })}</div>` + hand(988, 522, 1.9) + text(62, 566, 23, 1000, "Zo simpel maak je je rooster. €2 per medewerker per maand."),
  ruilen: light + logo(60, 54, 32) + head(58, 180, 76, "Dienst ruilen?<br>Regelen ze<br>in de app") + text(62, 440, 25, 420, "Jij keurt het goed, en het rooster klopt weer.") + phone({ id: "sky-ruilen", t: 5.4, x: 836, y: 40, h: 720, rot: 4, z: 3 }) + phone({ id: "sky-rooster", t: 0, x: 600, y: 120, h: 660, rot: -5 }),
  beschikbaar: PEACH + logo(60, 54, 32) + head(58, 180, 88, "Wie kan er<br>wanneer") .replace("<i>.</i>", "<i style='color:#14201a'>?</i>") + text(62, 392, 26, 420, "Je team tikt het zelf aan. Jij maakt er het rooster van.") + phone({ id: "sky-beschikbaar", t: 8.9, x: 760, y: 48, h: 800, rot: 3 }),
  lijst: CREAM + logo(60, 54, 32) + head(58, 176, 74, "Ruilen, vrij,<br>ziek, uren") + text(62, 352, 27, 400, "Alle vragen van je team in één lijst. Niet in zes appgroepen.") + price(62, 488, 78) + slab({ id: "sky-verzoeken", t: 0, x: 530, y: 120, w: 800, crop: { sx: 104, sy: 134, sw: 640, sh: 346 } }),
  uren: SAGE + logo(60, 54, 32) + head(58, 180, 72, "Van rooster tot<br>gewerkte uren") + text(62, 352, 26, 400, "Je team klokt in met de telefoon. De uren staan klaar voor de loonadministratie.") + slab({ id: "sky-uren", t: 0, x: 530, y: 100, w: 880, crop: { sx: 104, sy: 72, sw: 900, sh: 526 } }),
  week: ground("linear-gradient(160deg, #f6c487, #e99a45)") + logo(60, 46, 30) + head(58, 104, 118, "Je week staat") .replace("<i>.</i>", "<i style='color:#fff'>.</i>") + weekstrip(60, 262, 1080, 300) + text(62, 580, 23, 1000, "<b style='font-weight:600'>De roosterapp voor de horeca.</b> €2 per medewerker per maand.", "color:#14201a"),
  "rooster-horeca": light + logo(60, 54, 32, false) + head(58, 176, 70, "Roosters maken<br>voor de horeca") + price(60, 372, 108) + text(62, 518, 22, 360, "Eerste maand gratis. gedekt.com") + week({ x: 540, y: 96, w: 820, crop: { sx: 104, sy: 74, sw: 960, sh: 700 } }),
  "rooster-team": light + logo(60, 54, 32) + head(58, 180, 60, "Jij maakt het<br>rooster. Je team<br>ziet het meteen") + price(60, 420, 96) + week({ x: 610, y: 120, w: 900, crop: { sx: 104, sy: 74, sw: 1000, sh: 720 } }) + phone({ id: "sky-rooster", t: 0, x: 520, y: 206, h: 640, z: 4 }),
  zaterdag: light + logo(60, 54, 32) + head(58, 180, 84, "Wie werkt er<br>zaterdag") .replace("<i>.</i>", "<i>?</i>") + text(62, 378, 26, 440, "Maak je rooster in Gedekt. Je team ziet het meteen.") + price(60, 484, 80) + day(664, 56, 470),
  "prijs-rooster": light + `<p class="n a" style="left:52px;top:128px;font-size:330px;font-weight:280">${PRICE.base}</p>` + logo(60, 46, 30) + head(62, 440, 50, "per medewerker, per maand") + text(64, 512, 25, 520, "De roosterapp voor de horeca. Eerste maand gratis, geen jaarcontract.") + week({ x: 660, y: 110, w: 760, crop: { sx: 104, sy: 74, sw: 820, sh: 700 } }),
  "rooster-groot": light + logo(60, 50, 30) + head(58, 122, 60, "Je personeelsrooster, zonder Excel") + week({ x: 60, y: 232, w: 1080, crop: { sx: 104, sy: 74, sw: 1328, sh: 640 } }) + `<div class="a" style="right:60px;top:38px;z-index:5;width:300px;height:68px">${price(0, 0, 72)}</div>`,
  "elke-zaak-anders": base("Elke zaak<br>is anders", 76, "Dus zet jij vooraan wat voor jou telt.", 300) + column(420, 150, "Het café", "open,notes,week,waiting") + column(676, 118, "De bistro", "week,waiting,notes") + column(932, 150, "De strandtent", "notes,month,open"),
  indelen: base("Sleep het<br>op jouw plek", 66, "Elke beheerder deelt het dashboard zelf in.") + slab({ id: "sky-indelen", t: 7.5, x: 452, y: 130, w: 900, crop: { sx: 104, sy: 332, sw: 1060, sh: 568 } }),
  notities: base("Opgeschreven.<br>En het blijft staan", 56, "Een notitie gaat met je mee, van pagina naar pagina.") + slab({ id: "sky-notities", t: 11.6, x: 500, y: 112, w: 860, crop: { sx: 620, sy: 84, sw: 830, sh: 560 } }),
};
const browser = await chromium.launch();
for (const [name, html] of Object.entries(ADS).filter(([n]) => !process.argv[2] || n.includes(process.argv[2]))) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 628 }, deviceScaleFactor: 2 });
  page.on("pageerror", (e) => console.error(name, e.message));
  await page.setContent(doc(false, html, name !== "indelen"));
  await dress(page);
  await page.evaluate(() => document.querySelectorAll(".col").forEach((col) => {
    let y = 20;
    const cards = [...col.querySelectorAll("[data-w]")], order = col.dataset.order.split(",");
    cards.forEach((c) => { if (!order.includes(c.dataset.w)) c.style.display = "none"; });
    order.forEach((w) => { const c = cards.find((e) => e.dataset.w === w); c.style.transform = `translate(1040px,${y}px)`; y += c.offsetHeight + 12; });
    col.querySelectorAll(".sk-dial, .sk-tools").forEach((e) => (e.style.display = "none"));
  }));
  await page.screenshot({ path: path.join(out, `${name}.jpg`), type: "jpeg", quality: 92 });
  await page.close();
}
await browser.close();

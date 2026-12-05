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
// Phone screens use the same building blocks and labels as the ad images (kit.mjs).
import { chromium } from "playwright";
import { mkdirSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import ffmpeg from "ffmpeg-static";
import { root, C, base, brand, themes, navHtml } from "./kit.mjs";

// English for the site clips (`en`): every Dutch phrase on the phone, with enough context to be unique.
const EN = [
  ["Een overzicht van wie de meeste sluitdiensten draait.", "An overview of who works the most closing shifts."],
  ["de sluitdiensten eerlijk verdelen.", "share the closing shifts fairly."],
  ["Onze eigen kleuren en ons logo: bordeauxrood met goud.", "Our own colours and logo: burgundy with gold."],
  ["dat het voelt als onze eigen app.", "it feels like our own app."],
  ["Laat bij elke dienst zien wat voor weer het wordt.", "Show the weather for every shift."],
  ["op tijd extra mensen op het terras zetten.", "put extra people on the terrace in time."],
  ["Jullie pagina<br>wordt gebouwd", "Your page<br>is being built"],
  ["Jullie nieuwe look<br>wordt gebouwd", "Your new look<br>is being built"],
  ["Jullie functie<br>wordt gebouwd", "Your feature<br>is being built"],
  ["Pagina gebouwd", "Page built"], ["Look gebouwd", "Look built"], ["Functie gebouwd", "Feature built"],
  ["Nieuw in jullie app: Sluitdiensten", "New in your app: Closing shifts"],
  ["Jullie nieuwe look staat klaar", "Your new look is ready"],
  ["Nieuw in jullie app: het weer bij elke dienst", "New in your app: the weather on every shift"],
  ["<span>nu</span>", "<span>now</span>"],
  ["Verzoek ontvangen", "Request received"],
  ["Klaar voor ", "Ready for "],
  ["Bijv. een overzicht van wie de meeste sluitdiensten draait, een extra vraag bij het uitklokken of jullie eigen kleuren", "E.g. an overview of who works the most closing shifts, an extra question when clocking out or your own colours"],
  ["Een eigen functie, pagina of look. Beschrijf wat jullie nodig hebben en we bouwen het voor jullie zaak.", "An own feature, page or look. Describe what you need and we build it for your business."],
  ["<span>Vraag</span><span>Probleem</span><span class=\"sel\">Eigen functie</span>", "<span>Question</span><span>Problem</span><span class=\"sel\">Own feature</span>"],
  ["Wat wil je in de app?", "What do you want in the app?"],
  ["Zodat ik kan… <span", "So that I can… <span"], ["(optioneel)", "(optional)"],
  [">Versturen<", ">Send<"], [">Hulp<", ">Help<"],
  ["Nieuw, door jullie gevraagd", "New, requested by you"],
  [">Sluitdiensten<", ">Closing shifts<"],
  ["Wie sloot het vaakst, laatste 8 weken.", "Who closed most often, last 8 weeks."],
  ["Gemiddeld 4,8 per persoon. Thomas en Mila sluiten het vaakst.", "On average 4.8 per person. Thomas and Mila close most often."],
  ["Nieuw: weer bij elke dienst", "New: weather on every shift"],
  [">Jouw rooster<", ">Your schedule<"],
  ["Donderdag<br>19 november", "Thursday<br>19 November"],
  ["Week 47", "Week 47"], ["16 t/m 22 november", "16 to 22 November"], ["DEZE WEEK GEWERKT", "WORKED THIS WEEK"], ["22,5 / 38 u", "22.5 / 38 h"],
  ["21°, zon", "21°, sun"], ["24°, zon", "24°, sun"], ["17°, bewolkt", "17°, cloudy"], ["13°, regen", "13°, rain"],
  [">NU<", ">NOW<"], [">VR<", ">FRI<"], [">ZA<", ">SAT<"], [">MA<", ">MON<"], [">bezig<", ">on<"],
  ["Bediening</span>", "Floor</span>"], ["Bediening<span>", "Floor<span>"], ["Diner<", "Dinner<"], ["Avond<", "Evening<"], ["Terras<", "Terrace<"],
  ["Barchef", "Head bartender"], ["Barista", "Barista"],
];
const NAV_EN = ["Schedule", "Availability", "Swaps", "Clock", "More"];
const tr = (html, lang) => (lang === "en" ? EN.reduce((h, [nl, en]) => h.split(nl).join(en), html) : html);

const out = path.join(root, "scripts/ad-assets/out/video");
mkdirSync(out, { recursive: true });
const FPS = 30;
const DURATION = 16;

// Typing times with a little human unevenness, the same on every run.
const typeTimes = (text, start, perChar) => {
  let t = start, seed = 7;
  return [...text].map((ch) => {
    seed = (seed * 9301 + 49297) % 233280;
    t += perChar * (0.6 + (seed / 233280) * 0.8) + (ch === " " ? perChar * 0.4 : 0);
    return +t.toFixed(3);
  });
};

// Two timelines: straight into the form (sluitdiensten), or first the dashboard, then the form.
const timeline = (request, value, fromDashboard) => {
  const d = fromDashboard ? 0.5 : 0;
  const f1 = typeTimes(request, 1.0 + d, 0.05);
  const f2 = typeTimes(value, f1.at(-1) + 0.35, 0.042);
  const tap = f2.at(-1) + 0.4;
  return {
    formIn: fromDashboard ? 1.0 : -1, f1, f2, tap,
    loadIn: tap + 0.6, loadDone: tap + 3.5,
    notifIn: tap + 3.6, notifOut: tap + 5.1,
    resultIn: tap + 3.9, effect: tap + 4.3,
    endIn: 12.8,
  };
};

// The end card: the tagline, with the line about scheduling under it.
const END = "<span style=\"white-space:nowrap\">Jouw zaak, jouw app.</span><span class=\"say-sub\">Roosteren, precies zoals jij dat wil.</span>";

// ---------- the stories ----------
const STORIES = {
  sluitdiensten: {
    venue: "De Gouden Lepel", startTheme: "standaard",
    request: "Een overzicht van wie de meeste sluitdiensten draait.",
    value: "de sluitdiensten eerlijk verdelen.",
    building: "Jullie pagina<br>wordt gebouwd", built: "Pagina gebouwd",
    notif: "Nieuw in jullie app: Sluitdiensten",
    says: ["Beschrijf<br>wat je wilt.", "Even later staat<br>het in je app.", END],
    fromDashboard: false, result: "page",
  },
  look: {
    venue: "Bistro Noord", startTheme: "standaard", endTheme: "bordeaux", mono: "BN",
    request: "Onze eigen kleuren en ons logo: bordeauxrood met goud.",
    value: "dat het voelt als onze eigen app.",
    building: "Jullie nieuwe look<br>wordt gebouwd", built: "Look gebouwd",
    notif: "Jullie nieuwe look staat klaar",
    says: ["Beschrijf<br>wat je wilt.", "Even later is het<br>jullie eigen app.", END],
    fromDashboard: true, result: "dash",
  },
  weer: {
    venue: "De Gouden Lepel", startTheme: "standaard",
    request: "Laat bij elke dienst zien wat voor weer het wordt.",
    value: "op tijd extra mensen op het terras zetten.",
    building: "Jullie functie<br>wordt gebouwd", built: "Functie gebouwd",
    notif: "Nieuw in jullie app: het weer bij elke dienst",
    says: ["Beschrijf<br>wat je wilt.", "Even later staat<br>het in je app.", END],
    fromDashboard: true, result: "dash", weather: true,
  },
};

// ---------- phone parts ----------
const ROWS = [["Thomas Bakker", "Barchef", 9], ["Mila Pietersen", "Bartender", 7], ["Sanne de Graaf", "Bartender", 6], ["Jesse Bos", "Barchef", 4], ["Lisa Kuiper", "Barista", 2], ["Milan Peters", "Bartender", 1]];

const WX = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="#c77700" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5" fill="#f2b632" stroke="none"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
  cloud: '<svg viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 18z" fill="#9aa3ad"/></svg>',
  rain: '<svg viewBox="0 0 24 24" fill="none" stroke="#2f5c7a" stroke-width="2" stroke-linecap="round"><path d="M7 14h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 14z" fill="#7d93a6" stroke="none"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/></svg>',
};

// The employee dashboard. With weather, each upcoming shift has a (hidden) weather line under its time.
const dashboard = (weather) => {
  const row = (day, num, slot, sub, time, wx, i) => `
    <div class="row"><div class="day">${day}<b${num === "bezig" ? ' style="font-size:17px"' : ""}>${num}</b></div>
      <div class="slot">${slot}<span>${sub}</span></div>
      <div style="text-align:right"><div class="time">${time}</div>${weather && wx ? `<div class="wx" data-i="${i}">${WX[wx[0]]}<span>${wx[1]}</span></div>` : ""}</div></div>`;
  return `
    <div class="body">
      <div style="text-align:center;height:22px"><span class="lbl" id="lbl">Jouw rooster</span>${weather ? `<span id="wxtag">Nieuw: weer bij elke dienst</span>` : ""}</div>
      <p class="ttl" style="font-size:40px;text-align:center;line-height:1.05;margin:4px 0 16px">Donderdag<br>19 november</p>
      ${row("NU", "bezig", "Bediening", "Diner", "17:00–23:00", ["sun", "21°, zon"], 0)}
      ${row("VR", "20", "Bediening", "Terras", "12:00–18:00", ["sun", "24°, zon"], 1)}
      ${row("ZA", "21", "Bar", "Avond", "17:00–23:30", ["cloud", "17°, bewolkt"], 2)}
      ${row("MA", "23", "Bediening", "Terras", "12:00–18:00", ["rain", "13°, regen"], 3)}
      <div style="text-align:center;padding:18px 0 14px"><p class="ttl" style="font-size:28px">Week 47</p><p class="muted" style="font-size:15px">16 t/m 22 november</p></div>
      <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;letter-spacing:.1em"><span>DEZE WEEK GEWERKT</span><span style="letter-spacing:0;font-weight:500">22,5 / 38 u</span></div>
      <div style="height:6px;background:var(--rule);margin-top:8px"><div style="width:59%;height:100%;background:var(--ink)"></div></div>
    </div>`;
};

const phoneHtml = ({ x, y, h }, S) => `
<div class="phone" style="left:${x}px;top:${y}px;transform:scale(${h / 844})">
  <div class="scr" id="scr">
    <div class="bar">
      <span class="barA"><span class="wm">Gedekt</span><span class="venue">${S.venue}</span></span>
      ${S.mono ? `<span class="barB"><span class="mono">${S.mono}</span><span class="wm">${S.venue}</span></span>` : ""}
      <svg class="bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
    </div>
    ${S.fromDashboard ? `<div class="layer" id="dash">${dashboard(S.weather)}</div>` : ""}
    <div class="layer" id="form">
      <div class="body">
        <p class="ttl" style="font-size:30px;margin-bottom:6px">Hulp</p>
        <div class="seg" style="margin:10px 0 16px"><span>Vraag</span><span>Probleem</span><span class="sel">Eigen functie</span></div>
        <p class="muted" style="font-size:14.5px;line-height:1.45">Een eigen functie, pagina of look. Beschrijf wat jullie nodig hebben en we bouwen het voor jullie zaak.</p>
        <p class="lbl" style="color:var(--ink);margin-top:22px">Wat wil je in de app?</p>
        <div class="field" style="min-height:92px;position:relative">
          <span id="ph1" class="muted" style="position:absolute;inset:8px 0 0 0;color:var(--rule2)">Bijv. een overzicht van wie de meeste sluitdiensten draait, een extra vraag bij het uitklokken of jullie eigen kleuren</span>
          <span id="f1"></span><i class="caret" id="c1"></i>
        </div>
        <p class="lbl" style="color:var(--ink);margin-top:20px">Zodat ik kan… <span style="font-weight:500;letter-spacing:.06em">(optioneel)</span></p>
        <div class="field" style="min-height:44px"><span id="f2"></span><i class="caret" id="c2"></i></div>
        <div id="send" style="margin-top:24px;background:var(--bar);color:var(--barInk);text-align:center;padding:14px;font-weight:600;font-size:16px;position:relative">Versturen<i id="tap"></i></div>
      </div>
    </div>
    <div class="layer" id="loading" style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 40px 120px;text-align:center">
      <div id="spin"></div>
      <p class="ttl" style="font-size:26px;margin-top:28px;line-height:1.15">${S.building}</p>
      <div style="width:100%;height:6px;background:var(--rule);margin-top:26px"><div id="prog" style="height:100%;width:0;background:var(--accent)"></div></div>
      <div style="margin-top:18px;font-size:14.5px;line-height:1.9;text-align:left;align-self:stretch">
        <p class="st" data-d="0"><b>✓</b> Verzoek ontvangen</p>
        <p class="st" data-d="0.9"><b>✓</b> ${S.built}</p>
        <p class="st" data-d="2.0"><b>✓</b> Klaar voor ${S.venue}</p>
      </div>
    </div>
    ${S.result === "page" ? `<div class="layer" id="page">
      <div class="body">
        <span style="display:inline-block;background:${C.yellow};color:#1b2430;font-size:12px;font-weight:700;padding:3px 8px">Nieuw, door jullie gevraagd</span>
        <p class="ttl" style="font-size:32px;margin-top:10px">Sluitdiensten</p>
        <p class="muted" style="font-size:14.5px;margin:4px 0 14px">Wie sloot het vaakst, laatste 8 weken.</p>
        ${ROWS.map(([n, f, c], i) => `<div class="row" style="display:block"><div style="display:flex;justify-content:space-between;align-items:baseline"><p style="font-weight:600;font-size:15.5px">${n} <span class="muted" style="font-weight:400;font-size:13px">${f}</span></p><p class="ttl num" style="font-size:20px" data-n="${c}" data-i="${i}">0</p></div><div style="height:6px;background:var(--rule);margin-top:7px"><div class="fill" data-w="${c * 11}" data-i="${i}" style="width:0;height:100%;background:var(--accent)"></div></div></div>`).join("")}
        <p class="muted" style="font-size:13px;margin-top:14px">Gemiddeld 4,8 per persoon. Thomas en Mila sluiten het vaakst.</p>
      </div>
    </div>` : ""}
    <div id="notif"><b>Gedekt</b><span>nu</span><p>${S.notif}</p></div>
    ${navHtml(S.fromDashboard ? 0 : 4, S.lang === "en" ? NAV_EN : undefined)}
  </div>
</div>`;

const css = `<style>
  .layer { position: absolute; top: 104px; left: 0; right: 0; bottom: 86px; opacity: 0; }
  .bar { position: relative; } .barA, .barB { display: flex; align-items: center; gap: 10px; } .barB { position: absolute; left: 22px; bottom: 18px; opacity: 0; }
  .caret { display: inline-block; width: 2px; height: 1.15em; background: var(--ink); vertical-align: -0.2em; margin-left: 1px; opacity: 0; }
  #tap { position: absolute; left: 50%; top: 50%; width: 70px; height: 70px; margin: -35px 0 0 -35px; border-radius: 50%; background: rgba(255,255,255,.45); opacity: 0; }
  #spin { width: 54px; height: 54px; border-radius: 50%; border: 5px solid var(--rule); border-top-color: var(--accent); }
  .st { opacity: 0; } .st b { color: var(--accent); margin-right: 6px; }
  #notif { position: absolute; left: 12px; right: 12px; top: 52px; background: #fffdf6; color: #1b2430; border-radius: 18px; padding: 12px 16px;
    box-shadow: 0 12px 30px rgba(0,0,0,.25); font-size: 14px; display: grid; grid-template-columns: 1fr auto; row-gap: 3px; transform: translateY(-160px); z-index: 3; }
  #notif span { color: #6b7280; font-size: 13px; } #notif p { grid-column: 1 / 3; font-size: 15px; }
  .wx { display: flex; align-items: center; justify-content: flex-end; gap: 5px; font-size: 13px; color: var(--ink); margin-top: 4px; opacity: 0; }
  .wx svg { width: 18px; height: 18px; }
  #wxtag { display: inline-block; background: ${C.yellow}; color: #1b2430; font-size: 12px; font-weight: 700; padding: 3px 8px; opacity: 0; display: none; position: relative; top: -2px; }
  #lbl { display: inline-block; }
  .say { position: absolute; opacity: 0; }
  .say-sub { display: block; font-family: Franklin, sans-serif; font-weight: 500; font-size: .4em; letter-spacing: 0; line-height: 1.25; margin-top: .3em; }
</style>`;

// ---------- the three formats ----------
const formats = {
  v: { w: 1080, h: 1920, brand: [64, 70, 46], say: [64, 180, 108, 980], endFs: 112, phone: { x: 214, y: 470, h: 1420 }, cta: [64, 1770, 42] },
  h: { w: 1920, h: 1080, brand: [100, 80, 48], say: [100, 370, 128, 1160], endFs: 126, phone: { x: 1350, y: 36, h: 1010 }, cta: [100, 650, 44] },
  s: { w: 1080, h: 1080, brand: [56, 50, 40], say: [56, 128, 94, 970], endFs: 100, phone: { x: 296, y: 350, h: 1060 }, cta: null },
};

const pageHtml = (f, S) => {
  const [sx, sy, sfs, sw] = f.say;
  const say = (id, text, fs = sfs) => `<h1 class="h say" id="${id}" style="left:${sx}px;top:${sy}px;width:${sw}px;font-size:${fs}px;color:${C.greenInk}">${text}</h1>`;
  return `<!doctype html><html lang="nl"><head><meta charset="utf-8">${base}${css}</head>
  <body style="background:${C.green};color:${C.greenInk}">
    <div class="abs" style="left:${f.brand[0]}px;top:${f.brand[1]}px">${brand(f.brand[2], true)}</div>
    ${S.says.map((s, i) => say(`say${i + 1}`, s, i === 2 ? f.endFs : sfs)).join("")}
    ${f.cta ? `<div class="abs say" id="cta" style="left:${f.cta[0]}px;top:${f.cta[1]}px;z-index:5"><span class="btn" style="font-size:${f.cta[2]}px;background:${C.yellow};color:${C.ink}">Probeer een maand gratis · gedekt.com</span></div>` : ""}
    ${phoneHtml(f.phone, S)}
  </body></html>`;
};

// Site clips: just the phone screen, edge to edge (the site draws its own bezel). 390x844, 2x.
const sitePageHtml = (S) => {
  const [sx, sy, sfs, sw] = [0, 0, 1, 1];
  const html = pageHtml({ w: 390, h: 844, brand: [0, 0, 1], say: [sx, sy, sfs, sw], phone: { x: 0, y: 0, h: 844 }, cta: null, endFs: 1 }, S);
  return html
    .replace(/<div class="abs" style="left:0px;top:0px">.*?<\/div>(?=\s*<h1)/s, "")
    .replace(/<h1 class="h say".*?<\/h1>/gs, "")
    .replace("</style>", ".phone{padding:0!important;border-radius:0!important;background:none!important} .scr{border-radius:0!important}</style>");
};

// Runs in the page: puts every element in its state at time t.
function seek(t, T, S, themeA, themeB) {
  const $ = (s) => document.querySelector(s);
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const ease = (x) => 1 - Math.pow(1 - x, 3);
  const seg = (a, b) => clamp((t - a) / (b - a));
  const show = (el, a, b, rise = 24, d = 0.45) => {
    if (!el) return;
    const i = ease(seg(a, a + d)), o = 1 - ease(seg(b - d, b));
    el.style.opacity = Math.min(i, o);
    el.style.transform = `translateY(${(1 - i) * rise}px)`;
  };
  const typed = (times) => times.filter((x) => x <= t).length;
  const blink = () => (t % 1 < 0.55 ? 1 : 0);

  // Theme: a blend of the start and end look (the look story fades from one to the other).
  const mix = (a, b, k) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.substr(i, 2), 16) * (1 - k) + parseInt(b.substr(i, 2), 16) * k).toString(16).padStart(2, "0")).join("");
  const k = themeB ? ease(seg(T.effect, T.effect + 1.4)) : 0;
  const scr = $("#scr");
  for (const key in themeA) scr.style.setProperty(`--${key}`, themeB ? mix(themeA[key], themeB[key], k) : themeA[key]);
  if (themeB) {
    const swap = ease(seg(T.effect + 0.5, T.effect + 1.0));
    $(".barA").style.opacity = 1 - swap;
    $(".barB").style.opacity = swap;
    $(".barB").style.transform = `scale(${0.9 + swap * 0.1})`;
  }

  // Words next to the phone
  show($("#say1"), 0.2, T.tap + 0.2);
  show($("#say2"), T.tap + 0.3, T.endIn - 0.1);
  show($("#say3"), T.endIn, 99);
  show($("#cta"), T.endIn + 0.4, 99);

  // Dashboard before the request, and again as the result
  if (S.fromDashboard) {
    const before = 1 - ease(seg(T.formIn - 0.05, T.formIn + 0.3));
    const after = ease(seg(T.resultIn, T.resultIn + 0.5));
    $("#dash").style.opacity = Math.max(before, after);
    $("#dash").style.transform = `translateY(${t > T.formIn ? (1 - after) * 30 : 0}px)`;
  }

  // Form: typing, then the tap on Versturen
  const formIn = S.fromDashboard ? ease(seg(T.formIn, T.formIn + 0.35)) : 1;
  const formOut = 1 - ease(seg(T.loadIn - 0.35, T.loadIn));
  $("#form").style.opacity = Math.min(formIn, formOut);
  const n1 = typed(T.f1), n2 = typed(T.f2);
  $("#f1").textContent = S.request.slice(0, n1);
  $("#f2").textContent = S.value.slice(0, n2);
  $("#ph1").style.opacity = n1 ? 0 : 1;
  const inF2 = t >= T.f2[0] - 0.3;
  $("#c1").style.opacity = !inF2 ? (t < T.f1[0] || t > T.f1.at(-1) ? blink() : 1) : 0;
  $("#c2").style.opacity = inF2 && t < T.tap ? (t > T.f2.at(-1) ? blink() : 1) : 0;
  const press = seg(T.tap - 0.05, T.tap + 0.1) * (1 - seg(T.tap + 0.25, T.tap + 0.4));
  $("#send").style.transform = `scale(${1 - press * 0.03})`;
  $("#tap").style.opacity = t >= T.tap - 0.05 && t <= T.tap + 0.5 ? 1 - seg(T.tap, T.tap + 0.5) : 0;
  $("#tap").style.transform = `scale(${0.4 + seg(T.tap - 0.05, T.tap + 0.5) * 1.6})`;

  // Building
  show($("#loading"), T.loadIn, T.resultIn + 0.2, 16, 0.35);
  $("#spin").style.transform = `rotate(${(t - T.loadIn) * 420}deg)`;
  $("#prog").style.width = `${ease(seg(T.loadIn, T.loadDone)) * 100}%`;
  document.querySelectorAll(".st").forEach((el) => show(el, T.loadIn + +el.dataset.d + 0.3, 99, 8, 0.3));

  // Notification
  const nIn = ease(seg(T.notifIn, T.notifIn + 0.4)), nOut = ease(seg(T.notifOut, T.notifOut + 0.35));
  $("#notif").style.transform = `translateY(${-160 + nIn * 160 - nOut * 160}px)`;

  // Result: the new page with its bars, or the weather lines on the dashboard
  if (S.result === "page") {
    show($("#page"), T.resultIn, 99, 30, 0.5);
    const grow = (el) => ease(seg(T.effect + el.dataset.i * 0.12, T.effect + el.dataset.i * 0.12 + 0.8));
    document.querySelectorAll(".fill").forEach((el) => (el.style.width = `${grow(el) * el.dataset.w}%`));
    document.querySelectorAll(".num").forEach((el) => (el.textContent = Math.round(grow(el) * el.dataset.n)));
  }
  if (S.weather) {
    document.querySelectorAll(".wx").forEach((el) => show(el, T.effect + 0.2 + el.dataset.i * 0.25, 99, 10, 0.35));
    const tag = ease(seg(T.effect, T.effect + 0.35));
    $("#wxtag").style.opacity = tag;
    $("#wxtag").style.display = tag > 0.01 ? "inline-block" : "none";
    $("#lbl").style.display = tag > 0.01 ? "none" : "inline-block";
  }
}

// ---------- render ----------
const args = process.argv.slice(2);
const stories = args.filter((a) => STORIES[a]);
const siteMode = args.includes("p");
const langs = args.filter((a) => a === "nl" || a === "en");
const sizes = args.filter((a) => formats[a]);
const browser = await chromium.launch();
if (siteMode) {
  // Phone-only clips for the website, per story and language.
  const SITE_DURATION = 13.5;
  const file = (name, lang) => path.join(root, "public/videos", `build-${name}-${lang}`);
  for (const name of stories.length ? stories : Object.keys(STORIES)) {
    for (const lang of langs.length ? langs : ["nl", "en"]) {
      const S0 = STORIES[name];
      const S = { ...S0, lang, request: tr(S0.request, lang), value: tr(S0.value, lang) };
      const T = timeline(S0.request, S0.value, S0.fromDashboard);
      const themeA = themes[S0.startTheme], themeB = S0.endTheme ? themes[S0.endTheme] : null;
      const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
      await page.setContent(tr(sitePageHtml(S), lang), { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(`window.seek = ${seek.toString()}`);
      const step = (t) => page.evaluate(([t, T, S, a, b]) => window.seek(t, T, S, a, b), [t, T, S, themeA, themeB]);
      if (process.env.STILLS) {
        for (const t of process.env.STILLS.split(",").map(Number)) {
          await step(t);
          await page.screenshot({ path: path.join(out, `still-site-${name}-${lang}-${t}s.png`) });
        }
        await page.close();
        continue;
      }
      const frames = path.join(os.homedir(), ".cache/gedekt-ad-frames", `site-${name}-${lang}`);
      rmSync(frames, { recursive: true, force: true });
      mkdirSync(frames, { recursive: true });
      for (let i = 0; i < SITE_DURATION * FPS; i++) {
        await step(i / FPS);
        await page.screenshot({ path: path.join(frames, `f${String(i).padStart(4, "0")}.jpg`), type: "jpeg", quality: 92 });
      }
      await page.close();
      const input = ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(frames, "f%04d.jpg")];
      const base = file(name, lang);
      const run = (a) => { const r = spawnSync(ffmpeg, a, { stdio: "inherit" }); if (r.status !== 0) throw new Error("ffmpeg failed"); };
      const vf = "fps=30,scale='trunc(min(iw,780)/2)*2':-2:flags=lanczos,format=yuv420p";
      run([...input, "-vf", vf, "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-movflags", "+faststart", "-an", `${base}.mp4`]);
      run([...input, "-vf", vf, "-c:v", "libvpx-vp9", "-crf", "36", "-b:v", "0", "-row-mt", "1", "-deadline", "good", "-cpu-used", "4", "-an", `${base}.webm`]);
      // Poster: the finished state, so the page looks like the result before play.
      run(["-y", "-loglevel", "error", "-i", `${base}.mp4`, "-ss", String(T.effect + 1.6), "-frames:v", "1", "-q:v", "3", `${base}.jpg`]);
      rmSync(frames, { recursive: true, force: true });
      console.log(path.relative(root, base));
    }
  }
  await browser.close();
  process.exit(0);
}
for (const name of stories.length ? stories : Object.keys(STORIES)) {
  const S = STORIES[name];
  const T = timeline(S.request, S.value, S.fromDashboard);
  const themeA = themes[S.startTheme], themeB = S.endTheme ? themes[S.endTheme] : null;
  for (const key of sizes.length ? sizes : Object.keys(formats)) {
    const f = formats[key];
    const page = await browser.newPage({ viewport: { width: f.w, height: f.h }, deviceScaleFactor: 1 });
    await page.setContent(pageHtml(f, S), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(`window.seek = ${seek.toString()}`);
    const step = (t) => page.evaluate(([t, T, S, a, b]) => window.seek(t, T, S, a, b), [t, T, S, themeA, themeB]);

    // STILLS=2,7,11 renders only those moments as PNGs, to check a layout without encoding.
    if (process.env.STILLS) {
      for (const t of process.env.STILLS.split(",").map(Number)) {
        await step(t);
        await page.screenshot({ path: path.join(out, `still-${name}-${key}-${t}s.png`) });
      }
      await page.close();
      continue;
    }
    const frames = path.join(os.homedir(), ".cache/gedekt-ad-frames", `${name}-${key}`);
    rmSync(frames, { recursive: true, force: true });
    mkdirSync(frames, { recursive: true });
    for (let i = 0; i < DURATION * FPS; i++) {
      await step(i / FPS);
      await page.screenshot({ path: path.join(frames, `f${String(i).padStart(4, "0")}.jpg`), type: "jpeg", quality: 92 });
    }
    await page.close();
    const label = name === "sluitdiensten" ? "beschrijf" : name;
    const file = path.join(out, `gedekt-${label}-${key === "v" ? "9x16" : key === "h" ? "16x9" : "1x1"}-${f.w}x${f.h}.mp4`);
    const r = spawnSync(ffmpeg, ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(frames, "f%04d.jpg"),
      "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", file], { stdio: "inherit" });
    if (r.status !== 0) throw new Error("ffmpeg failed");
    rmSync(frames, { recursive: true, force: true });
    console.log(path.relative(root, file));
  }
}
await browser.close();

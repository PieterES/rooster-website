// Second set of Google Ads (Performance Max) image assets: price and customisation.
// Usage: node scripts/ad-assets/render-v2.mjs [filter]  → writes PNGs at 2x to scripts/ad-assets/out/v2/
// The optional filter renders only assets whose name contains it (e.g. "bon").
//
// Fonts come from the app repo (../HorecaRooster: Newsreader, Libre Franklin, Courier Prime) so the
// ads match the product. The app screens are the website's live screens (app-screens.mjs).
//
// Three styles: "papier" (the app's cream), "veld" (the app's green, amber only as an accent) and "bon" (a till
// receipt). No shadows, no eyebrows.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { root, C, PRICE, greenField, base, brand, phone, desk, receipt } from "./kit.mjs";
import { mountApps } from "./app-screens.mjs";

const out = path.join(root, "scripts/ad-assets/out/v2");
mkdirSync(out, { recursive: true });

// ---------- the ads ----------

const L = { w: 1200, h: 628 };
const S = { w: 1200, h: 1200 };
const P = { w: 960, h: 1200 };
const dim = "rgba(243,239,228,.86)";
const cta = (fs, onDark) => `<span class="btn" style="font-size:${fs}px;${onDark ? `background:${C.yellow};color:${C.ink}` : ""}">Probeer een maand gratis</span>`;
// The closing tagline, two lines. Placed where an ad has room above its button.
const tagline = (fs) => `<p class="h" style="font-size:${fs}px;line-height:1.05">Simpel roosteren.</p>
  <p style="font-size:${Math.round(fs * 0.6)}px;font-weight:500;line-height:1.25;margin-top:${Math.round(fs * 0.2)}px">Precies zoals jij dat wilt.</p>`;
const closer = (x, y, fs, w, color = "inherit") =>
  `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;color:${color}">${tagline(fs)}</div>`;
// Ads whose bottom is filled by phones or screenshots get the tagline in a band across the bottom.
const band = (f, onDark) => {
  const land = f.h === 628, m = f.w === 960 ? 60 : land ? 56 : 72, fs = land ? 28 : 46;
  return `<div class="abs" style="left:0;right:0;bottom:0;height:${land ? 104 : 176}px;padding:0 ${m}px;z-index:4;display:flex;align-items:center;justify-content:space-between;background:${onDark ? C.paper : C.green};color:${onDark ? C.ink : C.greenInk}">
    <div>${tagline(fs)}</div><p style="font-size:${Math.round(fs * 0.6)}px;font-weight:600">gedekt.com</p></div>`;
};
// The three steps of a request, as on the home page. Plain sentences, no numbers.
const steps = (fs, color) => `<div style="font-size:${fs}px;line-height:1.4;color:${color};display:flex;flex-direction:column;gap:.7em">
  <p><b>Jullie beschrijven</b> wat je wilt: een functie, een pagina of een andere look.</p>
  <p><b>AI-agents bouwen het</b> meteen voor jullie zaak.</p>
  <p><b>Even later</b> staat het in jullie app.</p></div>`;

// The standard look and a requested one side by side, each w wide, centred in the room they are given.
const duo = ({ x0, y, width, w, gap, cap }) => {
  const h = (w * 870) / 416;
  const list = [["standaard", "Standaard"], ["bordeaux", "Eigen look, op aanvraag"]];
  const left = x0 + (width - 2 * w - gap) / 2;
  return list.map(([screen, label], i) => {
    const x = left + i * (w + gap);
    return phone({ x, y, h, screen }) +
      `<p class="abs" style="left:${x}px;top:${y - cap * 1.9}px;width:${w}px;text-align:center;font-size:${cap}px;font-weight:600">${label}</p>`;
  }).join("");
};

const assets = [
  // ===== 2. Eigen functie aanvragen =====
  {
    name: "verzoek-papier-square", ...S,
    html: `<body>
      <div class="abs" style="left:72px;top:72px">${brand(44)}</div>
      <h1 class="h abs" style="left:72px;top:180px;font-size:84px">Mis je iets?<br>Wij bouwen het.</h1>
      <p class="sub abs" style="left:72px;top:400px;width:560px;font-size:30px">Vraag in de app een eigen functie, pagina of look aan.</p>
      <div class="abs" style="left:72px;top:540px;width:520px">${steps(25, C.ink)}</div>
      <div class="abs" style="left:72px;top:1040px">${cta(30)}</div>
      ${phone({ x: 690, y: 250, h: 1180, screen: "verzoek" })}
    ${closer(72, 890, 42, 600)}
    </body>`,
  },
  {
    name: "verzoek-veld-landscape", ...L,
    html: `<body style="${greenField};color:${C.greenInk}">
      <div class="abs" style="left:56px;top:52px">${brand(32, true)}</div>
      <h1 class="h abs" style="left:56px;top:150px;font-size:64px">Mis je iets?<br>Wij bouwen het.</h1>
      <p class="sub abs" style="left:56px;top:310px;width:460px;font-size:24px;color:${dim}">Een eigen functie, pagina of look. Vraag het aan in de app.</p>
      <div class="abs" style="left:56px;top:510px">${cta(22, true)}</div>
      ${phone({ x: 900, y: 70, h: 860, screen: "rooster", rot: 4 })}
      ${phone({ x: 620, y: 90, h: 860, screen: "verzoek", rot: -3 })}
    ${closer(56, 410, 28, 470)}
    </body>`,
  },
  {
    name: "verzoek-veld-portrait", ...P,
    html: `<body style="${greenField};color:${C.greenInk}">
      <div class="abs" style="left:60px;top:60px">${brand(38, true)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:92px">Mis je iets?<br>Wij bouwen het.</h1>
      <p class="sub abs" style="left:60px;top:360px;width:760px;font-size:30px;color:${dim}">Vraag in de app een eigen functie, pagina of look aan.</p>
      ${phone({ x: 250, y: 500, h: 1120, screen: "verzoek" })}
    ${band(P, true)}
    </body>`,
  },
  {
    name: "verzoek-papier-landscape", ...L,
    html: `<body>
      <div class="abs" style="left:56px;top:52px">${brand(32)}</div>
      <h1 class="h abs" style="left:56px;top:150px;font-size:66px">Mis je iets?<br>Wij bouwen het.</h1>
      <p class="sub abs" style="left:56px;top:300px;width:600px;font-size:24px">Vraag in de app een eigen functie, pagina of look aan.</p>
      <div class="abs" style="left:56px;top:360px;width:620px">${steps(19, C.ink)}</div>
      ${phone({ x: 790, y: 60, h: 900, screen: "verzoek" })}
    ${band(L, false)}
    </body>`,
  },

  // ===== 3. Jullie eigen look =====
  {
    name: "look-papier-landscape", ...L,
    html: `<body>
      <div class="abs" style="left:56px;top:52px">${brand(32)}</div>
      <h1 class="h abs" style="left:56px;top:150px;font-size:50px">Jullie kleuren.<br>Jullie logo.</h1>
      <p class="sub abs" style="left:56px;top:275px;width:330px;font-size:22px">Dezelfde complete roosterapp, in de look van jullie zaak.</p>
      <div class="abs" style="left:56px;top:510px">${cta(20)}</div>
      ${duo({ x0: 430, y: 130, width: 724, w: 240, gap: 48, cap: 16 })}
    ${closer(56, 400, 28, 360)}
    </body>`,
  },
  {
    name: "look-papier-square", ...S,
    html: `<body>
      <div class="abs" style="left:72px;top:72px">${brand(44)}</div>
      <h1 class="h abs" style="left:72px;top:170px;font-size:96px">Jullie kleuren. Jullie logo.</h1>
      <p class="sub abs" style="left:72px;top:300px;width:1000px;font-size:32px">Dezelfde complete roosterapp, in de look van jullie zaak.</p>
      ${duo({ x0: 72, y: 470, width: 1056, w: 400, gap: 64, cap: 26 })}
    ${band(S, false)}
    </body>`,
  },
  {
    name: "look-veld-portrait", ...P,
    html: `<body style="${greenField};color:${C.greenInk}">
      <div class="abs" style="left:60px;top:60px">${brand(38, true)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:92px">Jullie kleuren.<br>Jullie logo.</h1>
      <p class="sub abs" style="left:60px;top:360px;width:760px;font-size:30px;color:${dim}">Dezelfde roosterapp, in de look van jullie zaak.</p>
      ${duo({ x0: 60, y: 540, width: 840, w: 316, gap: 48, cap: 22 })}
    ${closer(60, 425, 30, 840)}
    </body>`,
  },

  // ===== 4. €2 per medewerker =====
  {
    name: "prijs-bon-square", ...S,
    html: `<body style="${greenField};color:${C.greenInk}">
      <div class="abs" style="left:72px;top:72px">${brand(44, true)}</div>
      <h1 class="h abs" style="left:72px;top:190px;font-size:68px">De hele bon.<br>Roosteren zonder<br>kleine lettertjes.</h1>
      <p class="sub abs" style="left:72px;top:440px;width:470px;font-size:30px;color:${dim}">${PRICE.base} per medewerker per maand. Geen jaarcontract.</p>
      <div class="abs" style="left:72px;top:1040px">${cta(30, true)}</div>
      ${receipt({ x: 630, y: 170, w: 530, fs: 25, rot: 3 })}
    </body>`,
  },
  {
    name: "prijs-bon-landscape", ...L,
    html: `<body>
      <div class="abs" style="left:56px;top:52px">${brand(32)}</div>
      <h1 class="h abs" style="left:56px;top:140px;font-size:56px">De hele bon.<br>Roosteren zonder<br>kleine lettertjes.</h1>
      <p class="sub abs" style="left:56px;top:330px;width:520px;font-size:24px">${PRICE.base} per medewerker per maand. Geen jaarcontract.</p>
      <div class="abs" style="left:56px;top:510px">${cta(22)}</div>
      ${receipt({ x: 710, y: 22, w: 430, fs: 19, rot: -3 })}
    </body>`,
  },
  {
    name: "prijs-bon-portrait", ...P,
    html: `<body style="${greenField};color:${C.greenInk}">
      <div class="abs" style="left:60px;top:60px">${brand(38, true)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:76px">De hele bon.<br>Roosteren zonder<br>kleine lettertjes.</h1>
      ${receipt({ x: 170, y: 400, w: 620, fs: 28, rot: -2 })}
    </body>`,
  },
  {
    name: "prijs-groot-square", ...S,
    html: `<body>
      <div class="abs" style="left:72px;top:72px">${brand(44)}</div>
      <p class="h abs" style="left:56px;top:150px;font-size:600px;letter-spacing:-0.05em;line-height:1;color:${C.green}">${PRICE.base}</p>
      <h1 class="h abs" style="left:72px;top:720px;font-size:80px">per medewerker, per maand.</h1>
      <p class="abs" style="left:72px;top:850px;font-size:34px;line-height:1.5;font-weight:500">Alles wat je nodig hebt om te roosteren,<br>voor een eerlijke prijs.</p>
    ${band(S, false)}
    </body>`,
  },
  {
    name: "prijs-groot-landscape", ...L,
    html: `<body style="${greenField};color:${C.greenInk}">
      <p class="h abs" style="left:56px;top:40px;font-size:420px;letter-spacing:-0.05em;line-height:1;color:${C.yellow}">${PRICE.base}</p>
      <div class="abs" style="left:700px;top:52px">${brand(32, true)}</div>
      <h1 class="h abs" style="left:700px;top:140px;font-size:54px">per medewerker,<br>per maand.</h1>
      <p class="abs" style="left:700px;top:285px;width:450px;font-size:22px;line-height:1.5;font-weight:500">Alles wat je nodig hebt om te roosteren,<br>voor een eerlijke prijs.</p>
      <p class="abs" style="left:56px;bottom:52px;font-size:24px;font-weight:600">Roosterapp voor de horeca</p>
      <div class="abs" style="left:700px;top:510px">${cta(22, true)}</div>
    ${closer(700, 420, 26, 450)}
    </body>`,
  },
  {
    name: "prijs-groot-portrait", ...P,
    html: `<body style="${greenField};color:${C.greenInk}">
      <div class="abs" style="left:60px;top:60px">${brand(38, true)}</div>
      <p class="h abs" style="left:48px;top:150px;font-size:470px;letter-spacing:-0.05em;line-height:1;color:${C.yellow}">${PRICE.base}</p>
      <h1 class="h abs" style="left:60px;top:610px;font-size:78px">per medewerker,<br>per maand.</h1>
      <p class="abs" style="left:60px;top:820px;font-size:32px;line-height:1.5;font-weight:500">Alles wat je nodig hebt om te roosteren,<br>voor een eerlijke prijs.</p>
    ${band(P, true)}
    </body>`,
  },

  // ===== 5. Instellingen en eigen functies =====
  {
    name: "aanpasbaar-rooster-landscape", ...L,
    html: `<body>
      <div class="abs" style="left:56px;top:52px">${brand(32)}</div>
      <h1 class="h abs" style="left:56px;top:150px;font-size:50px">Begin compleet.<br>Maak hem van jullie.</h1>
      <p class="sub abs" style="left:56px;top:290px;width:420px;font-size:22px">Zet onderdelen aan of uit in de instellingen. Mis je iets, dan bouwen wij het.</p>
      <div class="abs" style="left:56px;top:510px">${cta(20)}</div>
      ${desk({ scene: "a-rooster", at: 13, x: 560, y: 70, w: 700, h: 620, sw: 900 })}
    ${closer(56, 410, 26, 440)}
    </body>`,
  },
  {
    name: "aanpasbaar-instellingen-square", ...S,
    html: `<body style="${greenField};color:${C.greenInk}">
      <div class="abs" style="left:72px;top:72px">${brand(44, true)}</div>
      <h1 class="h abs" style="left:72px;top:170px;font-size:92px">Begin compleet.<br>Maak hem van jullie.</h1>
      <p class="sub abs" style="left:72px;top:390px;width:900px;font-size:32px;color:${dim}">Zet onderdelen aan of uit. Mis je iets, dan bouwen wij het.</p>
      ${desk({ scene: "a-instellingen", at: 0, x: 72, y: 540, w: 1200, h: 700, sw: 1060 })}
    ${band(S, true)}
    </body>`,
  },
  {
    name: "aanpasbaar-instellingen-portrait", ...P,
    html: `<body>
      <div class="abs" style="left:60px;top:60px">${brand(38)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:76px">Begin compleet.<br>Maak hem van jullie.</h1>
      <p class="sub abs" style="left:60px;top:340px;width:780px;font-size:30px">Zet onderdelen aan of uit. Mis je iets, dan bouwen wij het.</p>
      ${desk({ scene: "a-instellingen", at: 0, x: 60, y: 500, w: 1000, h: 700, sw: 1060 })}
    ${band(P, false)}
    </body>`,
  },
  {
    name: "aanpasbaar-telefoons-landscape", ...L,
    html: `<body style="${greenField};color:${C.greenInk}">
      <div class="abs" style="left:56px;top:52px">${brand(32, true)}</div>
      <h1 class="h abs" style="left:56px;top:150px;font-size:50px">Begin compleet.<br>Maak hem van jullie.</h1>
      <p class="sub abs" style="left:56px;top:290px;width:430px;font-size:22px;color:${dim}">Zet onderdelen aan of uit in de instellingen. Mis je iets, dan bouwen wij het.</p>
      <div class="abs" style="left:56px;top:510px">${cta(22, true)}</div>
      ${phone({ x: 600, y: 60, h: 880, screen: "rooster", rot: -3 })}
      ${phone({ x: 880, y: 120, h: 880, screen: "verzoek", rot: 3 })}
    ${closer(56, 410, 26, 440)}
    </body>`,
  },
  // ===== 6. Beschrijf wat je wilt. De app past zich aan. (request → result) =====
  ...(() => {
    const pair = ({ x0, y, h, gap, cap, color = "inherit" }) => {
      const w = (h * 416) / 870;
      const caps = ["Jullie vragen", "Even later in de app"];
      return [["verzoek", -2], ["sluitdiensten", 2]].map(([screen, rot], i) => {
        const x = x0 + i * (w + gap);
        return `<p class="abs" style="left:${x}px;top:${y - cap * 2}px;width:${w}px;text-align:center;font-size:${cap}px;font-weight:600;color:${color}">${caps[i]}</p>` +
          phone({ x, y, h, screen, rot });
      }).join("");
    };
    return [
      {
        name: "beschrijf-voorna-landscape", ...L,
        html: `<body>
          <div class="abs" style="left:56px;top:52px">${brand(32)}</div>
          <h1 class="h abs" style="left:56px;top:150px;font-size:48px">Beschrijf wat je wilt.<br>De app past zich aan.</h1>
          <p class="sub abs" style="left:56px;top:280px;width:420px;font-size:22px">Een functie, een pagina of een eigen look. Vraag het in de app, en even later staat het erin.</p>
          <div class="abs" style="left:56px;top:510px">${cta(20)}</div>
          ${pair({ x0: 540, y: 130, h: 640, gap: 24, cap: 16 })}
        ${closer(56, 410, 26, 440)}
    </body>`,
      },
      {
        name: "beschrijf-voorna-square", ...S,
        html: `<body style="${greenField};color:${C.greenInk}">
          <div class="abs" style="left:72px;top:72px">${brand(44, true)}</div>
          <h1 class="h abs" style="left:72px;top:170px;font-size:88px">Beschrijf wat je wilt.<br>De app past zich aan.</h1>
          <p class="sub abs" style="left:72px;top:390px;width:1000px;font-size:30px;color:${dim}">Vraag het in de app, en even later staat het erin.</p>
          ${pair({ x0: 150, y: 560, h: 900, gap: 40, cap: 24 })}
        ${band(S, true)}
    </body>`,
      },
      {
        name: "beschrijf-voorna-portrait", ...P,
        html: `<body>
          <div class="abs" style="left:60px;top:60px">${brand(38)}</div>
          <h1 class="h abs" style="left:60px;top:150px;font-size:72px">Beschrijf wat je wilt.<br>De app past zich aan.</h1>
          <p class="sub abs" style="left:60px;top:330px;width:780px;font-size:28px">Vraag het in de app, en even later staat het erin.</p>
          ${pair({ x0: 93, y: 500, h: 760, gap: 40, cap: 22 })}
        ${band(P, false)}
    </body>`,
      },
    ];
  })(),

  // ===== 7. Beschrijf wat je wilt, en even later staat het in je app (type poster with the input field) =====
  ...(() => {
    const field = ({ x, y, w, h, fs, dark }) => `
      <div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#fffdf6;color:${C.ink};padding:${fs * 0.7}px ${fs * 0.8}px;border:3px solid ${dark ? "#fffdf6" : C.ink}">
        <p style="font-size:${fs * 0.42}px;font-weight:700;letter-spacing:.14em;text-transform:uppercase">Wat wil je in de app?</p>
        <p style="font-size:${fs}px;line-height:1.25;margin-top:${fs * 0.35}px;color:#3d4a1d">Een extra vraag bij het uitklokken: hoe druk was het vandaag?<span style="display:inline-block;width:${fs * 0.07}px;height:${fs * 1.05}px;background:${C.ink};vertical-align:-0.2em;margin-left:4px"></span></p>
      </div>`;
    return [
      {
        name: "beschrijf-type-papier-square", ...S,
        html: `<body>
          <div class="abs" style="left:72px;top:72px">${brand(44)}</div>
          <h1 class="h abs" style="left:72px;top:180px;font-size:104px">Beschrijf wat je wilt.</h1>
          ${field({ x: 72, y: 360, w: 1056, h: 280, fs: 50 })}
          <p class="h abs" style="left:72px;top:700px;font-size:72px">Even later staat het in je app.</p>
          <p class="sub abs" style="left:72px;top:820px;width:1000px;font-size:32px">Een functie, een pagina of een eigen look. ${PRICE.line}.</p>
        ${band(S, false)}
    </body>`,
      },
      {
        name: "beschrijf-type-veld-landscape", ...L,
        html: `<body style="${greenField};color:${C.greenInk}">
          <div class="abs" style="left:56px;top:48px">${brand(30, true)}</div>
          <h1 class="h abs" style="left:56px;top:118px;font-size:62px">Beschrijf wat je wilt.</h1>
          ${field({ x: 56, y: 210, w: 1088, h: 150, fs: 34, dark: true })}
          <p class="h abs" style="left:56px;top:400px;font-size:48px">Even later staat het in je app.</p>
        ${band(L, true)}
    </body>`,
      },
      {
        name: "beschrijf-type-veld-portrait", ...P,
        html: `<body style="${greenField};color:${C.greenInk}">
          <div class="abs" style="left:60px;top:60px">${brand(38, true)}</div>
          <h1 class="h abs" style="left:60px;top:160px;font-size:80px">Beschrijf wat je wilt.</h1>
          ${field({ x: 60, y: 320, w: 840, h: 330, fs: 52, dark: true })}
          <p class="h abs" style="left:60px;top:710px;font-size:60px;width:840px">Even later staat het in je app.</p>
          <p class="sub abs" style="left:60px;top:820px;width:820px;font-size:30px;color:${dim}">Een functie, een pagina of een eigen look. ${PRICE.line}.</p>
        ${band(P, true)}
    </body>`,
      },
    ];
  })(),

  // ===== 8. Begin met een complete roosterapp. Pas hem aan zoals jullie willen. (the home page headline) =====
  {
    name: "begin-landscape", ...L,
    html: `<body>
      <div class="abs" style="left:56px;top:48px">${brand(30)}</div>
      <h1 class="h abs" style="left:56px;top:118px;font-size:46px">Begin met een complete roosterapp.<br>Pas hem aan zoals jullie willen.</h1>
      <p class="sub abs" style="left:56px;top:250px;width:420px;font-size:22px">Beschrijf in de app wat je wilt: een functie, een pagina of een eigen look. Even later staat het erin.</p>
      ${desk({ scene: "a-rooster", at: 13, x: 540, y: 250, w: 720, h: 420, sw: 1100 })}
      ${phone({ x: 930, y: 190, h: 540, screen: "sluitdiensten" })}
    ${band(L, false)}
    </body>`,
  },
  {
    name: "begin-square", ...S,
    html: `<body style="${greenField};color:${C.greenInk}">
      <div class="abs" style="left:72px;top:72px">${brand(44, true)}</div>
      <h1 class="h abs" style="left:72px;top:170px;font-size:60px">Begin met een complete roosterapp.<br>Pas hem aan zoals jullie willen.</h1>
      <p class="sub abs" style="left:72px;top:320px;width:1000px;font-size:30px;color:${dim}">Beschrijf in de app wat je wilt: een functie, een pagina of een eigen look. Even later staat het erin.</p>
      ${phone({ x: 183, y: 490, h: 860, screen: "rooster", rot: -2 })}
      ${phone({ x: 620, y: 490, h: 860, screen: "sluitdiensten", rot: 2 })}
    ${band(S, true)}
    </body>`,
  },
  {
    name: "begin-portrait", ...P,
    html: `<body>
      <div class="abs" style="left:60px;top:60px">${brand(38)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:50px">Begin met een complete roosterapp.<br>Pas hem aan zoals jullie willen.</h1>
      <p class="sub abs" style="left:60px;top:290px;width:800px;font-size:28px">Beschrijf in de app wat je wilt, en even later staat het erin.</p>
      ${phone({ x: 250, y: 440, h: 1060, screen: "sluitdiensten" })}
    ${band(P, false)}
    </body>`,
  },

];

const filter = process.argv[2];
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2 });
for (const a of assets.filter((a) => !filter || a.name.includes(filter))) {
  await page.setViewportSize({ width: a.w, height: a.h });
  await page.setContent(`<!doctype html><html lang="nl"><head><meta charset="utf-8">${base}</head>${a.html}</html>`, { waitUntil: "load" });
  await mountApps(page);
  const file = `gedekt-${a.name}-${a.w * 2}x${a.h * 2}.png`;
  await page.screenshot({ path: path.join(out, file) });
  console.log(file);
}
await browser.close();

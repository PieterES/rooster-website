// Second set of Google Ads (Performance Max) image assets: price and customisation.
// Usage: node scripts/ad-assets/render-v2.mjs [filter]  → writes PNGs at 2x to scripts/ad-assets/out/v2/
// The optional filter renders only assets whose name contains it (e.g. "bon").
//
// Fonts come from the app repo (../HorecaRooster: Newsreader, Libre Franklin, Courier Prime) so the
// ads match the product. Phone screens are built in HTML from the app's own labels; the desktop crops
// are the real screenshots in src/assets/screenshots and public/videos.
//
// Three styles: "papier" (the app's warm paper), "veld" (a whole flat field of green or the app's
// yellow highlighter) and "bon" (a till receipt). No gradients, no shadows, no eyebrows.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { root, img, C, base, brand, screens, phone, crop, receipt } from "./kit.mjs";

const out = path.join(root, "scripts/ad-assets/out/v2");
mkdirSync(out, { recursive: true });

// ---------- the ads ----------

const L = { w: 1200, h: 628 };
const S = { w: 1200, h: 1200 };
const P = { w: 960, h: 1200 };
const dim = "rgba(243,239,228,.86)";
const cta = (fs, onDark) => `<span class="btn" style="font-size:${fs}px;${onDark ? `background:${C.yellow};color:${C.ink}` : ""}">Probeer een maand gratis</span>`;
// The closing tagline, two lines. Placed where an ad has room above its button.
const tagline = (fs) => `<p class="h" style="font-size:${fs}px;line-height:1.05">Jouw zaak, jouw app.</p>
  <p style="font-size:${Math.round(fs * 0.6)}px;font-weight:500;line-height:1.25;margin-top:${Math.round(fs * 0.2)}px">Roosteren, precies zoals jij dat wil.</p>`;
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

// Three phones side by side, sized to fit the width they are given.
const trio = ({ x0, y, width, gap, cap }) => {
  const w = (width - 2 * gap) / 3;
  const h = (w * 844) / 390;
  const list = [
    ["standaard", undefined, "De Gouden Lepel", "Standaard"],
    ["donker", undefined, "Café Kade", "Donkere modus"],
    ["bordeaux", "BN", "Bistro Noord", "Eigen look, op aanvraag"],
  ];
  return list.map(([t, mono, venue, label], i) => {
    const x = x0 + i * (w + gap);
    return phone({ x, y, h, theme: t, mono, venue }) +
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
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:56px;top:52px">${brand(32, true)}</div>
      <h1 class="h abs" style="left:56px;top:150px;font-size:64px">Mis je iets?<br>Wij bouwen het.</h1>
      <p class="sub abs" style="left:56px;top:310px;width:460px;font-size:24px;color:${dim}">Een eigen functie, pagina of look. Vraag het aan in de app.</p>
      <div class="abs" style="left:56px;top:510px">${cta(22, true)}</div>
      ${phone({ x: 900, y: 70, h: 860, screen: "dashboard", rot: 4 })}
      ${phone({ x: 620, y: 90, h: 860, screen: "verzoek", rot: -3 })}
    ${closer(56, 410, 28, 470)}
    </body>`,
  },
  {
    name: "verzoek-geel-portrait", ...P,
    html: `<body style="background:${C.yellow}">
      <div class="abs" style="left:60px;top:60px">${brand(38)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:92px">Mis je iets?<br>Wij bouwen het.</h1>
      <p class="sub abs" style="left:60px;top:360px;width:760px;font-size:30px">Vraag in de app een eigen functie, pagina of look aan.</p>
      ${phone({ x: 250, y: 500, h: 1120, screen: "verzoek" })}
    ${band(P, false)}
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
      ${trio({ x0: 430, y: 130, width: 724, gap: 18, cap: 15 })}
    ${closer(56, 400, 28, 360)}
    </body>`,
  },
  {
    name: "look-papier-square", ...S,
    html: `<body>
      <div class="abs" style="left:72px;top:72px">${brand(44)}</div>
      <h1 class="h abs" style="left:72px;top:170px;font-size:96px">Jullie kleuren. Jullie logo.</h1>
      <p class="sub abs" style="left:72px;top:300px;width:1000px;font-size:32px">Dezelfde complete roosterapp, in de look van jullie zaak.</p>
      ${trio({ x0: 72, y: 470, width: 1056, gap: 28, cap: 24 })}
    ${band(S, false)}
    </body>`,
  },
  {
    name: "look-veld-portrait", ...P,
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:60px;top:60px">${brand(38, true)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:92px">Jullie kleuren.<br>Jullie logo.</h1>
      <p class="sub abs" style="left:60px;top:360px;width:760px;font-size:30px;color:${dim}">Dezelfde roosterapp, in de look van jullie zaak.</p>
      ${trio({ x0: 60, y: 540, width: 840, gap: 20, cap: 20 })}
    ${closer(60, 425, 30, 840)}
    </body>`,
  },

  // ===== 4. €10 per maand =====
  {
    name: "prijs-bon-square", ...S,
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:72px;top:72px">${brand(44, true)}</div>
      <h1 class="h abs" style="left:72px;top:190px;font-size:68px">De hele bon.<br>Roosteren zonder<br>kleine lettertjes.</h1>
      <p class="sub abs" style="left:72px;top:440px;width:470px;font-size:30px;color:${dim}">Vaste prijs per maand. Geen kosten per medewerker, geen jaarcontract.</p>
      <div class="abs" style="left:72px;top:1040px">${cta(30, true)}</div>
      ${receipt({ x: 630, y: 170, w: 530, fs: 25, rot: 3 })}
    </body>`,
  },
  {
    name: "prijs-bon-landscape", ...L,
    html: `<body>
      <div class="abs" style="left:56px;top:52px">${brand(32)}</div>
      <h1 class="h abs" style="left:56px;top:140px;font-size:56px">De hele bon.<br>Roosteren zonder<br>kleine lettertjes.</h1>
      <p class="sub abs" style="left:56px;top:330px;width:520px;font-size:24px">Een vaste prijs per maand. Geen kosten per medewerker, geen jaarcontract.</p>
      <div class="abs" style="left:56px;top:510px">${cta(22)}</div>
      ${receipt({ x: 720, y: 40, w: 420, fs: 20, rot: -3, compact: true })}
    </body>`,
  },
  {
    name: "prijs-bon-portrait", ...P,
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:60px;top:60px">${brand(38, true)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:76px">De hele bon.<br>Roosteren zonder<br>kleine lettertjes.</h1>
      ${receipt({ x: 170, y: 420, w: 620, fs: 29, rot: -2 })}
    </body>`,
  },
  {
    name: "prijs-geel-square", ...S,
    html: `<body style="background:${C.yellow}">
      <div class="abs" style="left:72px;top:72px">${brand(44)}</div>
      <p class="h abs" style="left:50px;top:150px;font-size:600px;letter-spacing:-0.05em;line-height:1">€10</p>
      <h1 class="h abs" style="left:72px;top:690px;font-size:80px">per maand, voor je hele team.</h1>
      <p class="abs" style="left:72px;top:840px;font-size:34px;line-height:1.5;font-weight:500">Geen kosten per medewerker.<br>Geen jaarcontract.<br>Eerste maand gratis.</p>
    ${band(S, false)}
    </body>`,
  },
  {
    name: "prijs-geel-landscape", ...L,
    html: `<body style="background:${C.yellow}">
      <p class="h abs" style="left:40px;top:40px;font-size:420px;letter-spacing:-0.05em;line-height:1">€10</p>
      <div class="abs" style="left:780px;top:52px">${brand(32)}</div>
      <h1 class="h abs" style="left:780px;top:150px;font-size:54px">per maand, voor<br>je hele team.</h1>
      <p class="abs" style="left:780px;top:300px;width:380px;font-size:22px;line-height:1.5;font-weight:500">Geen kosten per medewerker.<br>Geen jaarcontract.<br>Eerste maand gratis.</p>
      <p class="abs" style="left:56px;bottom:52px;font-size:24px;font-weight:600">Roosterapp voor de horeca</p>
      <div class="abs" style="left:780px;top:510px">${cta(22)}</div>
    ${closer(780, 425, 24, 380)}
    </body>`,
  },
  {
    name: "prijs-geel-portrait", ...P,
    html: `<body style="background:${C.yellow}">
      <div class="abs" style="left:60px;top:60px">${brand(38)}</div>
      <p class="h abs" style="left:36px;top:160px;font-size:470px;letter-spacing:-0.05em;line-height:1">€10</p>
      <h1 class="h abs" style="left:60px;top:590px;font-size:78px">per maand, voor<br>je hele team.</h1>
      <p class="abs" style="left:60px;top:810px;font-size:32px;line-height:1.5;font-weight:500">Geen kosten per medewerker.<br>Geen jaarcontract.<br>Eerste maand gratis.</p>
    ${band(P, false)}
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
      ${crop({ src: img.schedule, srcW: 2520, x: 560, y: 70, w: 700, h: 620, sx: 60, sy: 130, sw: 1200 })}
    ${closer(56, 410, 26, 440)}
    </body>`,
  },
  {
    name: "aanpasbaar-instellingen-square", ...S,
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:72px;top:72px">${brand(44, true)}</div>
      <h1 class="h abs" style="left:72px;top:170px;font-size:92px">Begin compleet.<br>Maak hem van jullie.</h1>
      <p class="sub abs" style="left:72px;top:390px;width:900px;font-size:32px;color:${dim}">Zet onderdelen aan of uit. Mis je iets, dan bouwen wij het.</p>
      ${crop({ src: img.settings, srcW: 2560, x: 72, y: 540, w: 1200, h: 700, sx: 440, sy: 540, sw: 1380 })}
    ${band(S, true)}
    </body>`,
  },
  {
    name: "aanpasbaar-instellingen-portrait", ...P,
    html: `<body>
      <div class="abs" style="left:60px;top:60px">${brand(38)}</div>
      <h1 class="h abs" style="left:60px;top:150px;font-size:76px">Begin compleet.<br>Maak hem van jullie.</h1>
      <p class="sub abs" style="left:60px;top:340px;width:780px;font-size:30px">Zet onderdelen aan of uit. Mis je iets, dan bouwen wij het.</p>
      ${crop({ src: img.settings, srcW: 2560, x: 60, y: 500, w: 1000, h: 700, sx: 440, sy: 540, sw: 1150 })}
    ${band(P, false)}
    </body>`,
  },
  {
    name: "aanpasbaar-telefoons-landscape", ...L,
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:56px;top:52px">${brand(32, true)}</div>
      <h1 class="h abs" style="left:56px;top:150px;font-size:50px">Begin compleet.<br>Maak hem van jullie.</h1>
      <p class="sub abs" style="left:56px;top:290px;width:430px;font-size:22px;color:${dim}">Zet onderdelen aan of uit in de instellingen. Mis je iets, dan bouwen wij het.</p>
      <div class="abs" style="left:56px;top:510px">${cta(22, true)}</div>
      ${phone({ x: 600, y: 60, h: 880, screen: "instellingen", rot: -3 })}
      ${phone({ x: 880, y: 120, h: 880, screen: "verzoek", rot: 3 })}
    ${closer(56, 410, 26, 440)}
    </body>`,
  },
  // ===== 6. Beschrijf wat je wilt. De app past zich aan. (request → result) =====
  ...(() => {
    const pair = ({ x0, y, h, gap, cap, color = "inherit" }) => {
      const w = (h * 390) / 844;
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
        html: `<body style="background:${C.green};color:${C.greenInk}">
          <div class="abs" style="left:72px;top:72px">${brand(44, true)}</div>
          <h1 class="h abs" style="left:72px;top:170px;font-size:88px">Beschrijf wat je wilt.<br>De app past zich aan.</h1>
          <p class="sub abs" style="left:72px;top:390px;width:1000px;font-size:30px;color:${dim}">Vraag het in de app, en even later staat het erin.</p>
          ${pair({ x0: 164, y: 560, h: 900, gap: 40, cap: 24 })}
        ${band(S, true)}
    </body>`,
      },
      {
        name: "beschrijf-voorna-portrait", ...P,
        html: `<body>
          <div class="abs" style="left:60px;top:60px">${brand(38)}</div>
          <h1 class="h abs" style="left:60px;top:150px;font-size:72px">Beschrijf wat je wilt.<br>De app past zich aan.</h1>
          <p class="sub abs" style="left:60px;top:330px;width:780px;font-size:28px">Vraag het in de app, en even later staat het erin.</p>
          ${pair({ x0: 109, y: 500, h: 760, gap: 40, cap: 22 })}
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
        name: "beschrijf-type-geel-square", ...S,
        html: `<body style="background:${C.yellow}">
          <div class="abs" style="left:72px;top:72px">${brand(44)}</div>
          <h1 class="h abs" style="left:72px;top:180px;font-size:104px">Beschrijf wat je wilt.</h1>
          ${field({ x: 72, y: 360, w: 1056, h: 280, fs: 50 })}
          <p class="h abs" style="left:72px;top:700px;font-size:72px">Even later staat het in je app.</p>
          <p class="sub abs" style="left:72px;top:820px;width:1000px;font-size:32px">Een functie, een pagina of een eigen look. Vanaf €10 per maand.</p>
        ${band(S, false)}
    </body>`,
      },
      {
        name: "beschrijf-type-geel-landscape", ...L,
        html: `<body style="background:${C.yellow}">
          <div class="abs" style="left:56px;top:48px">${brand(30)}</div>
          <h1 class="h abs" style="left:56px;top:118px;font-size:62px">Beschrijf wat je wilt.</h1>
          ${field({ x: 56, y: 210, w: 1088, h: 150, fs: 34 })}
          <p class="h abs" style="left:56px;top:400px;font-size:48px">Even later staat het in je app.</p>
        ${band(L, false)}
    </body>`,
      },
      {
        name: "beschrijf-type-veld-portrait", ...P,
        html: `<body style="background:${C.green};color:${C.greenInk}">
          <div class="abs" style="left:60px;top:60px">${brand(38, true)}</div>
          <h1 class="h abs" style="left:60px;top:160px;font-size:80px">Beschrijf wat je wilt.</h1>
          ${field({ x: 60, y: 320, w: 840, h: 330, fs: 52, dark: true })}
          <p class="h abs" style="left:60px;top:710px;font-size:60px;width:840px">Even later staat het in je app.</p>
          <p class="sub abs" style="left:60px;top:820px;width:820px;font-size:30px;color:${dim}">Een functie, een pagina of een eigen look. Vanaf €10 per maand.</p>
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
      ${crop({ src: img.schedule, srcW: 2520, x: 540, y: 250, w: 720, h: 420, sx: 60, sy: 130, sw: 1200 })}
      ${phone({ x: 930, y: 190, h: 540, screen: "sluitdiensten" })}
    ${band(L, false)}
    </body>`,
  },
  {
    name: "begin-square", ...S,
    html: `<body style="background:${C.green};color:${C.greenInk}">
      <div class="abs" style="left:72px;top:72px">${brand(44, true)}</div>
      <h1 class="h abs" style="left:72px;top:170px;font-size:60px">Begin met een complete roosterapp.<br>Pas hem aan zoals jullie willen.</h1>
      <p class="sub abs" style="left:72px;top:320px;width:1000px;font-size:30px;color:${dim}">Beschrijf in de app wat je wilt: een functie, een pagina of een eigen look. Even later staat het erin.</p>
      ${phone({ x: 183, y: 490, h: 860, screen: "dashboard", rot: -2 })}
      ${phone({ x: 620, y: 490, h: 860, screen: "sluitdiensten", rot: 2 })}
    ${band(S, true)}
    </body>`,
  },
  {
    name: "begin-portrait", ...P,
    html: `<body style="background:${C.yellow}">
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
  await page.evaluate(() => document.fonts.ready);
  const file = `gedekt-${a.name}-${a.w * 2}x${a.h * 2}.png`;
  await page.screenshot({ path: path.join(out, file) });
  console.log(file);
}
await browser.close();

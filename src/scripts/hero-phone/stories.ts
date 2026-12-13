// The three "describe what you want" stories of the homepage hero phone (ported from scripts/ad-assets/video.mjs, which
// still renders the same stories to video for the ads and the demo page). Every story is a pure function of time.
export type Lang = "nl" | "en";

// The app's green-and-cream look (soul.css), and the burgundy-and-gold one the third story turns it into. deep is the
// page behind the sheet, glow1 / glow2 the two lights on it, accent the buttons, lines and diamonds.
export const THEMES = {
  standaard: { deep: "#1b4332", glow1: "#fbbf24", glow2: "#52b788", sheet: "#faf6ec", ink: "#18201b", ink2: "#58645b", rule: "#dfe3d6", rule2: "#a7af9b", accent: "#2d6a4f", accent2: "#c9a227", tint: "#e1ebd9" },
  bordeaux: { deep: "#561521", glow1: "#e9b44c", glow2: "#c4566a", sheet: "#fff8f2", ink: "#2a1a1c", ink2: "#6f5d5f", rule: "#eadbd2", rule2: "#bba8a2", accent: "#8c2f39", accent2: "#e9b44c", tint: "#f8e6e2" },
} as const;
export type Theme = Record<keyof (typeof THEMES)["standaard"], string>;

// English for the phone texts: every Dutch phrase, with enough context to be unique.
const EN: [string, string][] = [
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
  ["Zoek in de handleiding, stel een vraag, meld een probleem of vraag een eigen functie aan.", "Search the manual, ask a question, report a problem or request your own feature."],
  ["Waar heb je hulp bij? Bijv. ruil goedkeuren", "What do you need help with? E.g. approve a swap"],
  [">Vraag of eigen functie<", ">Question or own feature<"],
  ['<span class="chip">Vraag</span><span class="chip">Probleem</span><span class="chip sel">Eigen functie</span>', '<span class="chip">Question</span><span class="chip">Problem</span><span class="chip sel">Own feature</span>'],
  ["Nieuw, door jullie gevraagd", "New, requested by you"],
  [">Sluitdiensten<", ">Closing shifts<"],
  ["Wie sloot het vaakst, laatste 8 weken.", "Who closed most often, last 8 weeks."],
  ["Gemiddeld 4,8 per persoon. Thomas en Mila sluiten het vaakst.", "On average 4.8 per person. Thomas and Mila close most often."],
  ["Nieuw: weer bij elke dienst", "New: weather on every shift"],
  ["Donderdag 19 november", "Thursday 19 November"],
  [">Deze week<", ">This week<"], [">Komende diensten<", ">Upcoming shifts<"],
  [">DI<", ">TUE<"], [">WO<", ">WED<"], [">DO<", ">THU<"], [">ZO<", ">SUN<"],
  ["Week 47", "Week 47"], ["16 t/m 22 november", "16 to 22 November"], ["DEZE WEEK GEWERKT", "WORKED THIS WEEK"], ["22,5 / 38 u", "22.5 / 38 h"],
  ["21°, zon", "21°, sun"], ["24°, zon", "24°, sun"], ["17°, bewolkt", "17°, cloudy"], ["13°, regen", "13°, rain"],
  [">NU<", ">NOW<"], [">VR<", ">FRI<"], [">ZA<", ">SAT<"], [">MA<", ">MON<"], [">bezig<", ">on<"],
  ["Bediening</span>", "Floor</span>"], ["Bediening<span>", "Floor<span>"], ["Diner<", "Dinner<"], ["Avond<", "Evening<"], ["Terras<", "Terrace<"],
  ["Barchef", "Head bartender"], ["Barista", "Barista"],
];
export const NAV_EN = ["Schedule", "Availability", "Swap", "Clock", "More"];
export const tr = (html: string, lang: Lang) => (lang === "en" ? EN.reduce((h, [nl, en]) => h.split(nl).join(en), html) : html);

// Typing times with a little human unevenness, the same on every run.
const typeTimes = (text: string, start: number, perChar: number) => {
  let t = start, seed = 7;
  return [...text].map((ch) => {
    seed = (seed * 9301 + 49297) % 233280;
    t += perChar * (0.6 + (seed / 233280) * 0.8) + (ch === " " ? perChar * 0.4 : 0);
    return +t.toFixed(3);
  });
};

export interface Timeline {
  formIn: number; f1: number[]; f2: number[]; tap: number;
  loadIn: number; loadDone: number; notifIn: number; notifOut: number; resultIn: number; effect: number;
}
// Two timelines: straight into the form (sluitdiensten), or first the dashboard, then the form.
export const timeline = (request: string, value: string, fromDashboard: boolean): Timeline => {
  const d = fromDashboard ? 0.5 : 0;
  const f1 = typeTimes(request, 1.0 + d, 0.05);
  const f2 = typeTimes(value, f1[f1.length - 1] + 0.35, 0.042);
  const tap = f2[f2.length - 1] + 0.4;
  return { formIn: fromDashboard ? 1.0 : -1, f1, f2, tap, loadIn: tap + 0.6, loadDone: tap + 3.5, notifIn: tap + 3.6, notifOut: tap + 5.1, resultIn: tap + 3.9, effect: tap + 4.3 };
};

export interface Story {
  key: string; venue: string; startTheme: keyof typeof THEMES; endTheme?: keyof typeof THEMES; mono?: string;
  request: string; value: string; building: string; built: string; notif: string;
  fromDashboard: boolean; result: "page" | "dash"; weather?: boolean;
}
export const STORIES: Story[] = [
  {
    key: "sluitdiensten", venue: "De Gouden Lepel", startTheme: "standaard",
    request: "Een overzicht van wie de meeste sluitdiensten draait.", value: "de sluitdiensten eerlijk verdelen.",
    building: "Jullie pagina<br>wordt gebouwd", built: "Pagina gebouwd", notif: "Nieuw in jullie app: Sluitdiensten",
    fromDashboard: false, result: "page",
  },
  {
    key: "weer", venue: "De Gouden Lepel", startTheme: "standaard",
    request: "Laat bij elke dienst zien wat voor weer het wordt.", value: "op tijd extra mensen op het terras zetten.",
    building: "Jullie functie<br>wordt gebouwd", built: "Functie gebouwd", notif: "Nieuw in jullie app: het weer bij elke dienst",
    fromDashboard: true, result: "dash", weather: true,
  },
  {
    key: "look", venue: "Bistro Noord", startTheme: "standaard", endTheme: "bordeaux", mono: "BN",
    request: "Onze eigen kleuren en ons logo: bordeauxrood met goud.", value: "dat het voelt als onze eigen app.",
    building: "Jullie nieuwe look<br>wordt gebouwd", built: "Look gebouwd", notif: "Jullie nieuwe look staat klaar",
    fromDashboard: true, result: "dash",
  },
];

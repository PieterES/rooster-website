// Shared pieces of the scenes in the app's "sky" look (HorecaRooster: DESIGN.md, soul.css): icons, the menu on the left,
// the staged week and the parts that stand on more than one page. Stage 1440x900 (laptop) or 390x844 (phone), the sizes
// the app itself was photographed at. Classes are sk-*, in sky-scenes.css. Names and shifts are demo data.
import "../../styles/sky-scenes.css";
import { ease, prog, type Lang } from "./kit";

export const W = 1440;
export const H = 900;

const PATHS = {
  cloche: '<path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 8V6M2 21.5h20"/>',
  calendar: '<path d="M8 2v4M16 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/><rect width="18" height="18" x="3" y="4" rx="2"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  settings: '<path d="M14 17H5M19 7h-9"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
  search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  note: '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4M2 6h4M2 10h4M2 14h4M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',
  arrange: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  gripV: '<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>',
  gripH: '<circle cx="12" cy="9" r="1"/><circle cx="19" cy="9" r="1"/><circle cx="5" cy="9" r="1"/><circle cx="12" cy="15" r="1"/><circle cx="19" cy="15" r="1"/><circle cx="5" cy="15" r="1"/>',
  trash: '<path d="M10 11v6M14 11v6M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  up: '<path d="m5 12 7-7 7 7M12 19V5"/>',
  down: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
  left: '<path d="m12 19-7-7 7-7M19 12H5"/>',
  right: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  range: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M3 10h18M8 2v4M17 14h-6M13 18H7M7 14h.01M17 18h.01"/>',
  calCheck: '<path d="M8 2v4M16 2v4M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8M3 10h18M16 20l2 2 4-4"/>',
  send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  chevL: '<path d="m15 18-6-6 6-6"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>',
  chevD: '<path d="m6 9 6 6 6-6"/>',
  bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  swap: '<path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4"/>',
  menu: '<path d="M4 5h16M4 12h16M4 19h16"/>',
  chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3"/>',
  timer: '<path d="M10 2h4M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
  sliders: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
  help: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 4.24 4.24M14.83 9.17l4.24-4.24M14.83 14.83l4.24 4.24M9.17 14.83l-4.24 4.24"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  megaphone: '<path d="m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  list: '<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-9 5.7a2 2 0 0 1-2 0L2 7"/>',
  claim: '<rect x="4" y="5" width="16" height="15" rx="1"/><path d="M8 3v4M16 3v4M4 10h16M12 12.5v5M9.5 15h5"/>',
  sun: '<circle cx="12" cy="12" r="3.6"/><path d="M12 5.5v-3M16.6 7.4l2.1-2.1M18.5 12h3M16.6 16.6l2.1 2.1M12 18.5v3M7.4 16.6l-2.1 2.1M5.5 12h-3M7.4 7.4 5.3 5.3"/>',
  give: '<path d="M4 5v14M4 12h14M13 6l6 6-6 6"/>',
  turn: '<path d="M4.6 10.7a7.5 7.5 0 0 1 13.2-3.5M19.4 13.3a7.5 7.5 0 0 1-13.2 3.5M18.6 3.4l-.6 4.2-4.2-.6M5.4 20.6l.6-4.2 4.2.6"/>',
  checks: '<path d="M18 6 7 17l-5-5M22 10l-7.5 7.5L13 16"/>',
  pencil: '<path d="M21.2 6.8a1 1 0 0 0-4-4L3.8 16.2a2 2 0 0 0-.5.8l-1.3 4.4a.5.5 0 0 0 .6.6l4.4-1.3a2 2 0 0 0 .8-.5zM15 5l4 4"/>',
  pin: '<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.500 15.500 18 18M6 18l2.500-2.500M15.500 8.500 18 6"/>',
  wsun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  wcloud: '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.800a4.500 4.500 0 1 1 0 9z"/>',
  wrain: '<path d="M4 14.900A7 7 0 1 1 15.700 8h1.800a4.500 4.500 0 0 1 2.500 8.200M16 14v6M8 14v6M12 16v6"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
} as const;
export type IconName = keyof typeof PATHS;
export const ic = (name: IconName, size = 18, width = 1.7) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${PATHS[name]}</svg>`;

const G = "M717 737.1H760.8V747.7Q721.6 760.8 685 768.8Q648.4 776.8 615.2 780.4Q582.1 784 552.8 784Q490.3 784 436.8 767.1Q383.3 750.2 343.7 716.3Q304 682.3 281.9 631.6Q259.8 581 259.8 513.7Q259.8 436.2 296.2 377.6Q332.6 319.1 397.4 286.2Q462.2 253.4 546.8 253.4Q588.2 253.4 621.8 259.1Q655.4 264.9 682.8 273.5L637.9 277.6L683.2 240H688.4L722.6 422.1L712.7 423.9L626.1 282.8L685 343.5Q651.5 310.8 614 291.9Q576.4 272.9 533.2 272.9Q498.3 272.9 467 284.7Q435.6 296.4 411.3 322.9Q387.1 349.4 373.2 393.3Q359.4 437.3 359.4 502.1Q359.4 591.6 386.8 650.4Q414.2 709.2 459.5 738.3Q504.8 767.4 557.9 767.4Q575.2 767.4 591.2 764.7Q607.1 762.1 620.6 756.7Q634.2 751.3 644.3 743.8L627.2 769V574L553.1 557.6V545.8H764.2V557.6L717 571.8Z";

// ---------- the menu on the left ----------
const RAIL_TOP = 94;
const RAIL_ITEM = 72;
export type RailPage = "today" | "schedule" | "team" | "hours" | "requests" | "business" | "search" | "notes";
const RAIL: { id: RailPage; icon: IconName; nl: string; en: string }[] = [
  { id: "today", icon: "cloche", nl: "Vandaag", en: "Today" },
  { id: "schedule", icon: "calendar", nl: "Rooster", en: "Schedule" },
  { id: "team", icon: "users", nl: "Team", en: "Team" },
  { id: "hours", icon: "clock", nl: "Uren", en: "Hours" },
  { id: "requests", icon: "inbox", nl: "Verzoeken", en: "Requests" },
  { id: "business", icon: "settings", nl: "Zaak", en: "Business" },
  { id: "search", icon: "search", nl: "Zoeken", en: "Search" },
  { id: "notes", icon: "note", nl: "Notities", en: "Notes" },
];
export const railY = (id: RailPage) => 12 + RAIL_TOP + (RAIL.findIndex((r) => r.id === id) + 0.5) * RAIL_ITEM;

export function rail(lang: Lang) {
  return `<div class="sk-rail" data-rail><div class="sk-rail-bg"></div>
    <div class="sk-rail-logo"><svg viewBox="200 180 620 660" width="44" height="44"><path fill="currentColor" d="${G}"/></svg></div>
    ${RAIL.map((r) => `<div class="sk-ri" data-ri="${r.id}">${ic(r.icon, 24)}${r[lang]}${r.id === "requests" || r.id === "notes" ? `<b class="sk-rc${r.id === "notes" ? " k-soft" : ""}" data-count="${r.id}"></b>` : ""}</div>`).join("")}
    <div class="sk-me">PB</div></div>`;
}

/** Moves the bite in the menu to a page (k = 0..1 on the way from one page to the next). */
export function setRail(stage: HTMLElement, from: RailPage, to: RailPage = from, k = 0) {
  const at = (id: RailPage) => RAIL.findIndex((r) => r.id === id);
  stage.querySelector<HTMLElement>("[data-rail]")!.style.setProperty("--i", String(at(from) + (at(to) - at(from)) * k));
  stage.querySelectorAll<HTMLElement>("[data-ri]").forEach((e) => e.classList.toggle("k-on", e.dataset.ri === (k > 0.5 ? to : from)));
}
export const setCount = (stage: HTMLElement, id: "requests" | "notes", n: number) => {
  const el = stage.querySelector<HTMLElement>(`[data-count="${id}"]`)!;
  if (el.textContent !== String(n)) el.textContent = String(n);
  el.style.display = n ? "" : "none";
};

// ---------- the staged week: 14 to 20 December, today is Thursday 17, 17:40 ----------
export const NOW = 17 * 60 + 40;
export const TODAY = 3;
export const DAYS = { nl: ["ma", "di", "wo", "do", "vr", "za", "zo"], en: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] };
export const DEPTS = [
  { name: "Bar", color: "#8c2f39" },
  { name: "Bediening", color: "#1f5a4a" },
  { name: "Keuken", color: "#35485c" },
];
/** "" = nobody yet, null = not that day */
export interface WeekShift { dept: number; name: string; start: string; end: string; rank: string; cells: (string | null)[] }
export const WEEK: WeekShift[] = [
  { dept: 0, name: "Middag", start: "12:00", end: "18:00", rank: "Bartender", cells: ["Lisa Kuiper", "Mila Pietersen", "Lisa Kuiper", "Lisa Kuiper", "Jesse Bos", "Mila Pietersen", "Mila Pietersen"] },
  { dept: 0, name: "Avond", start: "17:00", end: "23:30", rank: "Barchef", cells: ["Thomas Bakker", "Thomas Bakker", "Thomas Bakker", "Thomas Bakker", "Mila Pietersen", "Thomas Bakker", "Thomas Bakker"] },
  { dept: 0, name: "Sluit", start: "21:30", end: "01:00", rank: "Bartender", cells: [null, null, null, "", "Milan Peters", "", "Milan Peters"] },
  { dept: 1, name: "Lunch", start: "11:00", end: "15:30", rank: "Ober", cells: ["Sophie Janssen", "Roos Vermeer", "Vera Hoekstra", "Sophie Janssen", "Lars Brouwer", "Sophie Janssen", "Anna Visser"] },
  { dept: 1, name: "Middag", start: "14:30", end: "20:00", rank: "Ober", cells: ["Lars Brouwer", "Lars Brouwer", "Roos Vermeer", "Roos Vermeer", "Roos Vermeer", "Lars Brouwer", "Roos Vermeer"] },
  { dept: 1, name: "Diner", start: "17:00", end: "23:00", rank: "Hoofdober", cells: ["Vera Hoekstra", "Sophie Janssen", "Sophie Janssen", "Vera Hoekstra", "Sophie Janssen", "Vera Hoekstra", "Vera Hoekstra"] },
  { dept: 1, name: "Diner 2", start: "18:00", end: "22:30", rank: "Ober", cells: [null, null, null, "Anna Visser", "Vera Hoekstra", "Roos Vermeer", null] },
  { dept: 2, name: "Prep", start: "08:00", end: "14:00", rank: "Kok", cells: ["Joost Hendriks", "Joost Hendriks", "Joost Hendriks", "Joost Hendriks", "Iris Mulder", "Emma de Wit", null] },
  { dept: 2, name: "Lunch", start: "10:30", end: "16:00", rank: "Sous-Chef", cells: ["Bram Willems", "Daan Smits", "Daan Smits", "Daan Smits", "Bram Willems", "Joost Hendriks", null] },
  { dept: 2, name: "Diner", start: "15:00", end: "23:00", rank: "Chef de Cuisine", cells: ["Emma de Wit", "Emma de Wit", "Emma de Wit", "Emma de Wit", "Emma de Wit", "Daan Smits", "Finn de Jong"] },
];
export const dayTotal = (d: number) => WEEK.filter((s) => s.cells[d] !== null).length;
export const dayOpen = (d: number) => WEEK.filter((s) => s.cells[d] === "").length;

export const initials = (n: string) => { const p = n.split(" "); return (p[0][0] + p[p.length - 1][0]).toUpperCase(); };
export const shortName = (n: string) => { const p = n.split(" "); return `${p[0]} ${p[p.length - 1][0].toUpperCase()}.`; };
export const toMin = (s: string) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
export const hhmm = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(Math.floor(m) % 60).padStart(2, "0")}`;
export const av = (n: string, cls = "") => `<span class="sk-av ${cls}">${initials(n)}</span>`;

/** A value that goes through a list of targets: each starts at `at` and takes `dur` seconds. */
export function chain(t: number, start: number, steps: { at: number; to: number; dur?: number }[]) {
  let v = start;
  for (const s of steps) {
    const k = ease(prog(t, s.at, s.at + (s.dur ?? 0.35)));
    v += (s.to - v) * k;
  }
  return v;
}

/** The middle of an element, counted in stage pixels (a scene is scaled, so no getBoundingClientRect). */
export function posOf(el: HTMLElement, root: HTMLElement) {
  let x = 0, y = 0;
  for (let e: HTMLElement | null = el; e && e !== root; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; }
  return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2, left: x, top: y };
}

/** The pages of this part of the menu, in the pill at the bottom. */
export const dock = (items: [IconName, string][], on = 0) =>
  `<div class="sk-dock">${items.map(([i, label], n) => `<span class="${n === on ? "k-on" : ""}" data-dock="${n}">${ic(i, 21)}${n === on ? label : ""}</span>`).join("")}</div>`;

/** A circle of dots; `kinds` gives each dot its class. */
export const ring = (c: number, radius: number, kinds: string[], r: number) =>
  kinds.map((k, i) => { const a = ((i / kinds.length) * 360 - 90) * (Math.PI / 180); return `<circle class="k-dot-${k}" data-dot-i="${i}" cx="${(c + radius * Math.cos(a)).toFixed(1)}" cy="${(c + radius * Math.sin(a)).toFixed(1)}" r="${r}"/>`; }).join("");

/** The message above the dock after a save. */
export const toast = (text: string) => `<div class="sk-toast" data-toast>${`<span>${ic("check", 18, 2.2)}</span>`}<b>${text}</b><i>${ic("x", 16, 2)}</i></div>`;
export function showToast(el: HTMLElement, t: number, at: number, stay = 1.7) {
  const k = ease(prog(t, at, at + 0.3)) * (1 - ease(prog(t, at + stay, at + stay + 0.3)));
  el.style.opacity = String(k);
  el.style.transform = `translate(-50%, ${(1 - k) * 8}px)`;
}
export const hm = (min: number) => `${Math.floor(Math.round(min) / 60)}:${String(Math.round(min) % 60).padStart(2, "0")}`;

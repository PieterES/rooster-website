// The app's employee page in its green-and-cream look, shared by the employee ring scenes: the header, the white
// title on the green, the cream sheet with rounded corners that sticks under the header while its page scrolls,
// and the green bottom menu. Colours and sizes are copied from the app (soul.css, .soul-me).
import "../../styles/employee-scenes.css";
import { ease, prog, type Lang } from "./kit";

export const STAGE_W = 390;
export const STAGE_H = 843;
const HEAD = 56; // app header
const NAV = 57; // bottom menu
const SHEET0 = 125; // where the sheet starts before scrolling
const TITLE = SHEET0 - HEAD;

export const icon = (d: string, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const ICON = {
  calendar: '<path d="M8 2v4M16 2v4M3 10h18"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  swap: '<path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  cross: '<path d="M7 7l10 10M17 7 7 17"/>',
  calPlus: '<path d="M8 2v4M16 2v4M3 10h18M10 16h4M12 14v4"/><rect x="3" y="4" width="18" height="18" rx="2"/>',
};

const NAV_ITEMS = [ICON.calendar, ICON.check, ICON.swap, ICON.clock, ICON.menu];

/** The whole app screen. `content` is the sheet's page, `over` goes on top of everything (sheets, bars). */
export function shell(lang: Lang, opts: { title: string; on: number; content: string; over?: string }) {
  const nl = lang === "nl";
  const labels = nl ? ["Rooster", "Beschikbaar", "Ruilen", "Klokken", "Meer"] : ["Schedule", "Availability", "Swap", "Clock", "More"];
  return `<div class="pa-app">
    <div class="abs pa-green"></div>
    <div class="abs pa-titles"><h1 class="rs-disp" data-title>${opts.title}</h1></div>
    <div class="abs pa-sheet" data-msheet><div class="pa-page" data-page>${opts.content}</div><i class="pa-cap top"></i><i class="pa-cap bottom"></i></div>
    <div class="abs pa-head"><span class="logo">Gedekt</span><span class="venue">De Gouden Lepel</span><span class="bell">${icon(ICON.bell)}<i></i></span></div>
    <div class="abs pa-nav">${NAV_ITEMS.map((d, i) => `<div class="${i === opts.on ? "on" : ""}">${icon(d)}<span>${labels[i]}</span></div>`).join("")}</div>
    ${opts.over ?? ""}
  </div>`;
}

export interface Frame {
  page: HTMLElement;
  /** How much of the page is visible once the title has scrolled away: pass this to scrollTable as the view. */
  view: number;
  /** Position of an element inside the page. */
  top(el: HTMLElement): number;
  left(el: HTMLElement): number;
  /** Where the middle of a page element is on screen at scroll s. */
  screenY(el: HTMLElement, s: number): number;
  screenX(el: HTMLElement): number;
  /** The title scrolls away first (the sheet rises to the header), then the page moves inside the sheet. */
  scroll(s: number): void;
}

export function frame(stage: HTMLElement): Frame {
  const page = stage.querySelector<HTMLElement>("[data-page]")!;
  const sheet = stage.querySelector<HTMLElement>("[data-msheet]")!;
  const title = stage.querySelector<HTMLElement>("[data-title]")!;
  const pos = (el: HTMLElement) => {
    let x = 0, y = 0;
    for (let e: HTMLElement | null = el; e && e !== page; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; }
    return { x, y };
  };
  return {
    page,
    view: STAGE_H - NAV - SHEET0,
    top: (el) => pos(el).y,
    left: (el) => pos(el).x,
    screenY: (el, s) => SHEET0 + pos(el).y + el.offsetHeight / 2 - s,
    screenX: (el) => 10 + pos(el).x + el.offsetWidth / 2,
    scroll(s) {
      const up = Math.min(s, TITLE);
      sheet.style.top = `${SHEET0 - up}px`;
      title.style.transform = `translate3d(0,${-up}px,0)`;
      page.style.transform = `translate3d(0,${-(s - up)}px,0)`;
    },
  };
}

/** Position of an element on the stage (for things in bottom sheets, which don't scroll). */
export function onStage(el: HTMLElement, stage: HTMLElement) {
  let x = 0, y = 0;
  for (let e: HTMLElement | null = el; e && e !== stage; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; }
  return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 };
}

/** A shift row: date, coloured line, name and time, and whatever goes on the right. */
export function shiftRow(o: { day: string; num: number; name: string; lines: string[]; right?: string; dept?: string; attr?: string }) {
  return `<div class="pa-row" ${o.attr ?? ""}><div class="dy">${o.day}<b>${o.num}</b></div><div class="sl" style="border-color:${o.dept ?? "#2d6a4f"}"><b>${o.name}</b>${o.lines.map((l) => `<span>${l}</span>`).join("")}</div><div class="rt">${o.right ?? icon(ICON.right, "ch")}</div></div>`;
}

export const mark = (d: string) => `<span class="pa-mark"><i></i>${icon(d)}</span>`;

/** The week switcher: arrows, the week between two hairlines, and the strip of weeks under it. */
export function weekCycle(title: string, sub: string, hint: string, strip = ["far", "far", "far", "on", "", "", "far"]) {
  return `<div class="pa-cyc"><div class="arr">${icon(ICON.left)}</div><div class="mid"><b class="rs-disp">${title}</b><p>${sub}</p>${hint ? `<u>${hint}</u>` : ""}</div><div class="arr">${icon(ICON.right)}</div></div>
    <div class="pa-strip">${strip.map((c) => `<i class="${c}"></i>`).join("")}</div>`;
}

/** The app's confirmation after an action (request-sent.tsx): the icon, what happened and the steps still to take. */
export function banner(kind: string, title: string, steps: string[] = [], done = 1) {
  const list = steps.map((l, i) => `<div class="${i < done ? "done" : i === done ? "now" : ""}"><i></i><span>${l}</span></div>`).join("");
  return `<div class="abs pa-banner" data-banner>${mark(kind)}<div><p>${title}</p>${steps.length ? `<div class="pa-bsteps">${list}</div>` : ""}</div><span></span></div>`;
}

/** Slides up at `at`, stays two seconds, slides away again (the app's timing). `slide: false` takes the place of a bar. */
export function showBanner(el: HTMLElement, t: number, at: number, slide = true) {
  const inn = ease(prog(t, at, at + 0.3)), out = ease(prog(t, at + 2.3, at + 2.6));
  el.style.opacity = String(inn * (1 - out));
  el.style.transform = `translate3d(0,${(slide ? (1 - inn) * 12 : 0) + out * 12}px,0)`;
  const icon = el.firstElementChild as HTMLElement;
  icon.style.transform = `scale(${0.6 + 0.4 * ease(prog(t, at + 0.2, at + 0.55))})`;
}

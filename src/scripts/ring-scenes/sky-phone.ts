// Shared by the employee scenes in the sky look (390x844): the header, the bar at the bottom, a fold, the messages above
// the bar, and where things are on a page that scrolls. Layout from the app (soul.css, .soul-me and .rq-banner).
import { ease, prog, type Lang } from "./kit";
import { ic, type IconName } from "./sky-kit";

export const PH = { w: 390, h: 844 };
const BAR: [IconName, string, string][] = [["calendar", "Rooster", "Schedule"], ["check", "Beschikbaar", "Available"], ["swap", "Ruilen", "Swap"], ["clock", "Klokken", "Clock"], ["menu", "Meer", "More"]];

export const phone = (lang: Lang, on: number, page: string, over = "") => `<div class="sk sk-ph"><div class="sk-sky"></div><div class="sk-ph-page" data-page>${page}</div>
  <div class="sk-ph-bar"></div><div class="sk-ph-top"><b>Gedekt<i>.</i></b>De Gouden Lepel<span>${ic("bell", 20)}</span></div>
  <div class="sk-ph-nav">${BAR.map(([i, nl, en], n) => `<span class="${n === on ? "k-on" : ""}">${ic(i, 23)}${n === on ? (lang === "nl" ? nl : en) : ""}</span>`).join("")}</div>${over}</div>`;

/** The message after an action: what happened and the steps it still has to take. */
export const banner = (icon: IconName, title: string, steps: string[] = [], done = 0) =>
  `<div class="sk-ban k-ok" data-ban><div><span class="k-mark">${ic(icon, 20, 2)}</span><p>${title}</p><i></i></div>${steps.length ? `<div class="sk-steps" style="display:flex">${steps.map((s, i) => `<span class="${i < done ? "k-done" : i === done ? "k-cur" : ""}"><i></i>${s}</span>`).join("")}</div>` : ""}</div>`;
export function showBanner(el: HTMLElement, t: number, at: number, stay = 2) {
  const inn = ease(prog(t, at, at + 0.3)), out = ease(prog(t, at + stay, at + stay + 0.3));
  el.style.opacity = String(inn * (1 - out));
  el.style.transform = `translateY(${(1 - inn + out) * 12}px)`;
}

/** Where an element is inside the page (the page itself moves when it scrolls). */
export function inPage(el: HTMLElement, page: HTMLElement) {
  let x = 0, y = 0;
  for (let e: HTMLElement | null = el; e && e !== page; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; }
  return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2, top: y };
}
export const shiftRow = (day: string, num: number, name: string, lines: string[], right: string, attr = "", fold = "") =>
  `<div class="sk-rr" ${attr}><div><div class="sk-dy">${day}<b>${num}</b></div><span><b>${name}</b>${lines.map((l) => `<small>${l}</small>`).join("")}</span>${right}</div>${fold}</div>`;

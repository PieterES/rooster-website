// The page Rooster in the sky look: the title line and the grid of the week. Used by the scenes "Notities" and
// "Automatisch roosteren". Layout from the app (admin/schedule/week-grid.tsx).
import type { Lang } from "./kit";
import { av, DAYS, dayOpen, dayTotal, DEPTS, dock, ic, shortName, TODAY, WEEK } from "./sky-kit";

export interface WeekOptions { week: number; period: string; from: number; today: number; open: number }
const CURRENT = (lang: Lang): WeekOptions => ({ week: 51, period: lang === "nl" ? "14 t/m 20 december" : "14 to 20 December", from: 14, today: TODAY, open: DAYS.nl.reduce((n, _, i) => n + dayOpen(i), 0) });
export const shiftsWord = (n: number, lang: Lang) => `${n} ${lang === "nl" ? "diensten" : "shifts"}`;

export function weekTitle(lang: Lang, o = CURRENT(lang)) {
  const nl = lang === "nl";
  return `<div class="sk-rt"><h1>Week ${o.week}</h1><span class="k-rnd">${ic("chevL", 18, 1.8)}</span><span>${ic("calendar")}${o.period}</span><span class="k-rnd">${ic("chevR", 18, 1.8)}</span>
    <span class="k-seg"><b>${nl ? "Per dienst" : "By shift"}</b><i>${nl ? "Op tijd" : "By time"}</i></span><span class="k-sun" data-wopen>${o.open} open</span>
    <span class="k-rnd" style="margin-left:auto">${ic("note")}</span><span class="k-act" data-actions>${nl ? "Acties" : "Actions"}${ic("chevD", 16)}</span><span class="k-pub" data-publish>${nl ? "Publiceren" : "Publish"}</span></div>`;
}

export const pil = (who: string | null, cls = "", extra = "") =>
  who === null ? '<span class="sk-pil k-shut"></span>' : who === "" ? '<span class="sk-pil k-open">Open</span>' : `<span class="sk-pil ${cls}">${av(who)}${shortName(who)}${extra}</span>`;

/** `cell` draws one slot; the default is the staged week as it stands. */
export function weekGrid(lang: Lang, o = CURRENT(lang), cell?: (row: number, day: number) => string) {
  const nl = lang === "nl";
  const draw = cell ?? ((r: number, d: number) => pil(WEEK[r].cells[d], d < o.today ? "k-past" : d === o.today ? "k-now" : ""));
  const all = DAYS.nl.reduce((n, _, i) => n + dayTotal(i), 0);
  return `<div class="sk-grid"><div data-gen></div><div class="sk-row k-top"><div>${shiftsWord(all, lang)}</div>${DAYS[lang].map((d, i) => `<div class="${i === o.today ? "k-tod" : ""}"><b>${d} ${o.from + i}</b><span data-dayopen="${i}">${!cell && dayOpen(i) ? `<em>${dayOpen(i)} open</em>` : shiftsWord(dayTotal(i), lang)}</span></div>`).join("")}</div>
      ${DEPTS.map((dep, n) => {
        const rows = WEEK.map((s, i) => ({ s, i })).filter(({ s }) => s.dept === n), cells = rows.flatMap((r) => r.s.cells);
        const gaps = cells.filter((c) => c === "").length;
        return `<div class="sk-dept">${ic("chevD", 17, 1.8)}<i style="background:${dep.color}"></i><b>${dep.name}</b><small>${shiftsWord(cells.filter((c) => c !== null).length, lang)}<span data-deptopen="${n}">${!cell && gaps ? `, <b>${gaps} open</b>` : ""}</span></small><span>${ic("plus", 16, 1.9)}${nl ? "Dienst toevoegen" : "Add shift"}</span></div>
          ${rows.map(({ s, i }) => `<div class="sk-row k-sh"><div><b>${s.name}</b><small>${s.start}–${s.end}, ${s.rank}</small></div>${s.cells.map((_, d) => `<div class="${d === o.today ? "k-tod" : ""}" data-cell="${i}-${d}">${draw(i, d)}</div>`).join("")}</div>`).join("")}`;
      }).join("")}</div>
    <div class="sk-sum"><span>${nl ? "Versie" : "Version"} <b data-version>${nl ? "gepubliceerd" : "published"}</b></span><span>${nl ? "Diensten" : "Shifts"} <b>${all}<span data-sumopen>, ${nl ? "waarvan" : "of which"} <i>${o.open} open</i></span></b></span></div>
    ${dock([["range", "Week"], ["calCheck", ""], ["send", ""]])}`;
}

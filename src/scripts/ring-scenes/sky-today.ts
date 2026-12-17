// The page Vandaag in the sky look, shared by the scenes "Vandaag", "Indelen" and "Notities": the sentence and the dial on
// the sky, and the cards (timeline, open shift, requests, notes, week, month, news), each with its own place so a scene can
// move them. Layout and texts come from the app (components/overview/*, lib/today-hero.ts).
import { setText, type Lang } from "./kit";
import { av, dayOpen, DAYS, DEPTS, hhmm, ic, TODAY, toMin, WEEK, dayTotal, type IconName } from "./sky-kit";

export type Widget = "timeline" | "news" | "open" | "waiting" | "notes" | "week" | "month";
export type Column = "wide" | "narrow";
export type Layout = Record<Column, Widget[]>;
export const DEFAULT_LAYOUT: Layout = { wide: ["timeline", "news"], narrow: ["open", "waiting", "notes", "week", "month"] };
export const COL = { wide: { x: 112, w: 916, top: 325 }, narrow: { x: 1040, w: 384, top: 20 } };
export const GAP = 12;
export const EDIT_H = 190;
export const WIDGET_NAME: Record<Widget, Record<Lang, string>> = {
  timeline: { nl: "Vandaag", en: "Today" },
  news: { nl: "Mededeling en jarigen", en: "Announcement and birthdays" },
  open: { nl: "Open dienst", en: "Open shift" },
  waiting: { nl: "Wacht op jou", en: "Waiting on you" },
  notes: { nl: "Notities", en: "Notes" },
  week: { nl: "Deze week", en: "This week" },
  month: { nl: "Maand", en: "Month" },
};
export const NOTES: Record<Lang, [string, string][]> = {
  nl: [["Zaterdag groep van 20", "Vanaf 19:00, achterin"], ["Bestelling drank", "Voor vrijdag 12:00 doorgeven"], ["Iris draait vrijdag mee", "In de keuken, met Bram"]],
  en: [["Saturday group of 20", "From 19:00, at the back"], ["Drinks order", "Send before Friday 12:00"], ["Iris joins on Friday", "In the kitchen, with Bram"]],
};

const A0 = 8 * 60, A1 = 25 * 60;
const AXIS_X = 290, AXIS_W = 598, LANE = 34;
const LANES = DEPTS.flatMap((_, d) => WEEK.filter((s) => s.dept === d && s.cells[TODAY] !== null).map((s, i) => ({ s, first: i === 0, dept: d })))
  .map((l) => { const a = toMin(l.s.start), b = toMin(l.s.end); return { ...l, a, b: b <= a ? b + 1440 : b, who: l.s.cells[TODAY] as string }; });
const laneTop = (i: number) => 88 + i * LANE + LANES[i].dept * 10;
const px = (m: number) => ((m - A0) / (A1 - A0)) * AXIS_W;

// ---------- the dial: half a plate, a dash is a person for a quarter of an hour ----------
const INNER = 141, STEP = 20, LEN = 14;
const ang = (m: number) => (((m - A0) / (A1 - A0)) * 172 + 4) * (Math.PI / 180);
const pt = (r: number, a: number) => [-Math.cos(a) * r, -Math.sin(a) * r].map((v) => v.toFixed(1));
const COLS = Array.from({ length: (A1 - A0) / 15 }, (_, i) => {
  const mid = A0 + i * 15 + 7.5;
  const on = LANES.filter((l) => mid >= l.a && mid < l.b);
  return { mid, sure: on.filter((l) => l.who).length, open: on.filter((l) => !l.who).length };
});
const height = (m: number) => Math.max(0, ...COLS.filter((c) => Math.abs(c.mid - m) < 8).map((c) => c.sure + c.open));
const hourLabels = [8, 11, 14, 17, 20, 23, 25];

function dial(lang: Lang) {
  return `<svg class="sk-dial" viewBox="-300 -290 600 294"><path class="k-plate" d="M-124 0A124 124 0 0 1 124 0V6H-124Z"/>
    ${COLS.map((c, i) => Array.from({ length: c.sure + c.open }, (_, n) => {
      const a = ang(c.mid), r = INNER + n * STEP, [x, y] = pt(r, a), [X, Y] = pt(r + LEN, a);
      return `<path data-dash="${i}" data-n="${n}" d="M${x} ${y}L${X} ${Y}" stroke-width="${(3.7 + n * 0.32).toFixed(2)}"/>`;
    }).join("")).join("")}
    ${hourLabels.map((h) => { const [x, y] = pt(INNER + height(h * 60) * STEP + 18, ang(h * 60)); return `<text data-hour="${h * 60}" x="${x}" y="${Number(y) + (h === 8 || h === 25 ? -2 : 5)}" text-anchor="middle">${String(h % 24).padStart(2, "0")}</text>`; }).join("")}
    <path class="k-hand" data-hand/><g data-flag><rect class="k-flag" x="-36" y="-17.5" width="72" height="35" rx="17.5"/><text class="k-flag-t" data-flagt y="6" text-anchor="middle"></text></g>
    <text class="k-big" y="-32" text-anchor="middle"><tspan data-cov></tspan><tspan class="k-of" data-of dx="5">/${LANES.length}</tspan></text>
    <text class="k-cap" y="3" text-anchor="middle">${lang === "nl" ? "diensten gedekt" : "shifts covered"}</text></svg>`;
}

// ---------- the cards ----------
const btn = (name: IconName) => `<i>${ic(name)}</i>`;
const bar = (name: string, wide: boolean) => `<div class="sk-ebar" data-ebar>${ic("gripV")}<b>${name}</b>${btn("up")}${btn("down")}<i data-across>${ic(wide ? "right" : "left")}</i></div>`;

function timeline(nl: boolean) {
  const leg = (key: string, dot: string, label: string) => `<span data-leg="${key}"><i class="${dot}"></i><b></b> ${label}</span>`;
  const hours = Array.from({ length: 18 }, (_, i) => 8 + i);
  return `<div class="sk-tl"><h2 class="sk-h2">${nl ? "Vandaag" : "Today"}</h2>
    <div class="sk-leg" style="left:130px">${leg("active", "k-on", nl ? "aan het werk" : "working")}</div>
    <div class="sk-leg" style="right:28px">${leg("coming", "k-pale", nl ? "onderweg" : "to come")}${leg("open", "k-dash", "open")}</div>
    ${hours.map((h) => `<u data-tick="${h * 60}" style="left:${AXIS_X + px(h * 60)}px">${String(h % 24).padStart(2, "0")}</u><em style="left:${AXIS_X + px(h * 60)}px;height:${LANES.length * LANE + 28}px"></em>`).join("")}
    ${LANES.map((l, i) => `<div class="sk-lane" data-lane="${i}" style="top:${laneTop(i)}px">
      <small>${l.first ? DEPTS[l.dept].name : ""}</small><span class="k-who" data-who></span>
      <span class="k-bar" data-bar style="left:${AXIS_X + px(l.a) + 1.5}px;width:${px(l.b) - px(l.a) - 3}px"><i data-fill></i><b data-txt></b></span></div>`).join("")}
    <div class="sk-nowl" data-nowl style="height:${LANES.length * LANE + 30}px"></div><div class="sk-nowt" data-nowt></div></div>`;
}

export const REQ: Record<Lang, [string, string, string][]> = {
  nl: [["Sanne de Graaf", "Sanne wil Sluit", "Claim, do 17 dec"], ["Emma de Wit", "Emma en Daan ruilen", "Ruil, za 19 dec"], ["Anna Visser", "Anna wil vrij", "Verlof, ma 28 dec t/m zo 3 jan"], ["Roos Vermeer", "Roos corrigeert uren", "wo 16 dec, 14:45–20:30"]],
  en: [["Sanne de Graaf", "Sanne wants Sluit", "Claim, Thu 17 Dec"], ["Emma de Wit", "Emma and Daan swap", "Swap, Sat 19 Dec"], ["Anna Visser", "Anna wants time off", "Leave, Mon 28 Dec to Sun 3 Jan"], ["Roos Vermeer", "Roos corrects hours", "Wed 16 Dec, 14:45–20:30"]],
};

function open(nl: boolean) {
  const p = (n: string, h: string, first: boolean) => `<li>${av(n)}<span><b>${n}</b><small>${h} ${nl ? "uur deze week" : "hours this week"}</small></span><em class="${first ? "k-on" : ""}">${nl ? "Zet in" : "Put on"}</em></li>`;
  return `<div class="sk-ticket k-sun"><div class="k-head"><span>${nl ? "Open dienst, vanavond" : "Open shift, tonight"}</span><span>Bar</span></div>
    <div class="k-top"><div class="k-times"><span>21:30</span><span class="k-way"><b>${nl ? "3,5 uur" : "3.5 hours"}</b></span><span>01:00</span></div><p><b>Sluit</b><span>Bartender</span></p></div>
    <div class="k-rest"><ul>${p("Sanne de Graaf", nl ? "9,5" : "9.5", true)}${p("Jesse Bos", "6", false)}</ul></div></div>`;
}

function waiting(lang: Lang) {
  const nl = lang === "nl";
  return `<div class="sk-pad sk-wait"><div class="sk-wait-green" data-green></div><div class="sk-hd"><h2 class="sk-h2">${WIDGET_NAME.waiting[lang]}</h2><span data-reqn></span></div>
    <ul>${REQ[lang].map(([who, a, b], i) => `<li data-req="${i}">${av(who, "k-md")}<span><b>${a}</b><small>${b}</small></span><i class="k-no">${ic("x", 16, 2.2)}</i><i class="k-yes" data-yes="${i}">${ic("check", 17, 2.2)}</i><em data-stamp="${i}">${nl ? "Goedgekeurd" : "Approved"}</em></li>`).join("")}</ul></div>`;
}

const notes = (lang: Lang) => `<div class="sk-pad sk-notes"><div class="sk-hd"><h2 class="sk-h2">${WIDGET_NAME.notes[lang]}</h2><span>${ic("plus", 20, 1.8)}</span></div>
  <ul>${NOTES[lang].map(([a, b], i) => `<li><b>${a}</b><small data-noterow="${i}" data-sub="${b}">${b}</small></li>`).join("")}</ul></div>`;

function week(lang: Lang) {
  const nl = lang === "nl";
  return `<div class="sk-pad"><div class="sk-hd"><h2 class="sk-h2">${WIDGET_NAME.week[lang]}</h2><span class="k-amber" data-weekopen></span></div>
    <div class="sk-bars">${DAYS[lang].map((d, i) => `<div class="${i < TODAY ? "k-past" : i === TODAY ? "k-now" : ""}"><span class="${dayOpen(i) ? "k-hatch" : ""}"><i data-wk="${i}"><b></b><small>${nl ? "van" : "of"} ${dayTotal(i)}</small></i></span>${d} ${14 + i}</div>`).join("")}</div>
    <div class="sk-next"><b>Week 52</b><span>${nl ? "nog maken" : "still to make"}</span></div></div>`;
}

function month(lang: Lang) {
  const nl = lang === "nl";
  const cells = Array.from({ length: 35 }, (_, i) => {
    const d = i; // 1 December 2026 is a Tuesday: cell 1
    if (d < 1 || d > 31) return "<i></i>";
    if (d === 17 || d === 19) return `<i class="k-need${d === 17 ? " k-tod" : ""}" ${d === 17 ? "data-m17" : ""}><small>${d}</small><b>1</b></i>`;
    return `<i class="${d < 17 ? "k-past" : d <= 20 ? "k-ok" : ""}">${d}</i>`;
  });
  return `<div class="sk-pad"><div class="sk-hd"><h2 class="sk-h2">${nl ? "December" : "December"}</h2><span class="k-amber" data-monthopen></span></div>
    <div class="sk-month">${DAYS[lang].map((d) => `<small>${d.slice(0, 2)}</small>`).join("")}${cells.join("")}</div></div>`;
}

const news = (nl: boolean) => `<div class="sk-pad sk-news"><div class="sk-hd"><h2 class="sk-h2">${nl ? "Personeelsfeest" : "Staff party"}</h2><span>${nl ? "Nieuwe mededeling" : "New announcement"}</span></div>
  <p>${nl ? "Maandag 11 januari zijn we dicht en gaan we met z'n allen uit eten." : "Monday 11 January we are closed and all go out for dinner together."}</p></div>`;

// ---------- the page ----------
export function todayHtml(lang: Lang) {
  const nl = lang === "nl";
  const inner: Record<Widget, string> = { timeline: timeline(nl), news: news(nl), open: open(nl), waiting: waiting(lang), notes: notes(lang), week: week(lang), month: month(lang) };
  const card = (w: Widget) => `<section class="sk-card" data-w="${w}"><div data-in>${inner[w]}</div>${bar(WIDGET_NAME[w][lang], DEFAULT_LAYOUT.wide.includes(w))}</section>`;
  return `<div class="sk-id"><b class="k-word">Gedekt<i>.</i></b><b>De Gouden Lepel</b><span>${nl ? "Donderdag 17 december" : "Thursday 17 December"}</span></div>
    <div class="sk-tools"><span data-arr>${ic("arrange", 17)}${nl ? "Indelen" : "Arrange"}</span><span class="k-edit" data-std>${nl ? "Standaard indeling" : "Standard layout"}</span><span class="k-edit k-on" data-done>${nl ? "Klaar" : "Done"}</span></div>
    <h1 class="sk-head" data-h="0">${nl ? "Nog één plek<br>en je bent gedekt" : "One more spot<br>and you're covered"}<i>.</i></h1>
    <h1 class="sk-head" data-h="1">${nl ? "Vanavond<br>ben je gedekt" : "Tonight<br>you're covered"}<i>.</i></h1>
    <p class="sk-say" data-say="0">${nl ? "Negen van de tien diensten staan. Alleen Sluit (Bar) is nog leeg, vanaf 21:30." : "Nine of ten shifts are filled. Only Sluit (Bar) is still empty, from 21:30."}</p>
    <p class="sk-say" data-say="1"></p>
    ${(Object.keys(inner) as Widget[]).map(card).join("")}
    ${dial(lang)}`;
}

const NL = ["nul", "één", "twee", "drie", "vier", "vijf", "zes", "zeven", "acht", "negen", "tien"];
const EN = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

export function todayView(root: HTMLElement, lang: Lang) {
  const nl = lang === "nl";
  const q = <E extends Element = HTMLElement>(s: string, el: Element = root) => el.querySelector<E>(s)!;
  const qa = <E extends Element = HTMLElement>(s: string) => [...root.querySelectorAll<E>(s)];
  const cards = Object.fromEntries(qa("[data-w]").map((e) => [e.dataset.w, e])) as Record<Widget, HTMLElement>;
  const dashes = qa<SVGPathElement>("[data-dash]").map((e) => ({ e, i: Number(e.dataset.dash), n: Number(e.dataset.n), k: "" }));
  const hours = qa<SVGTextElement>("[data-hour]"), ticks = qa("[data-tick]");
  const hand = q<SVGPathElement>("[data-hand]"), flag = q<SVGGElement>("[data-flag]"), flagT = q<SVGTextElement>("[data-flagt]");
  const cov = q<SVGTSpanElement>("[data-cov]"), of = q<SVGTSpanElement>("[data-of]");
  const lanes = qa("[data-lane]").map((e, i) => ({ l: LANES[i], who: q("[data-who]", e), bar: q("[data-bar]", e), fill: q("[data-fill]", e), txt: q("[data-txt]", e), k: "" }));
  const nowl = q("[data-nowl]"), nowt = q("[data-nowt]"), say1 = q('[data-say="1"]');
  const legs = Object.fromEntries(qa("[data-leg]").map((e) => [e.dataset.leg, e]));
  const wk = qa("[data-wk]"), weekOpen = q("[data-weekopen]"), monthOpen = q("[data-monthopen]"), m17 = q("[data-m17]");

  /** The height a card has by itself at a width. */
  const natural = (w: Widget, width: number) => {
    cards[w].style.width = `${width}px`;
    return (cards[w].firstElementChild as HTMLElement).offsetHeight;
  };
  const heights = Object.fromEntries((Object.keys(cards) as Widget[]).map((w) => [w, { wide: natural(w, COL.wide.w), narrow: natural(w, COL.narrow.w) }])) as Record<Widget, Record<Column, number>>;

  let shown = "";
  return {
    q, cards, heights,
    /** Where every card stands in a layout; `edit` = the equal blocks while arranging. */
    places(layout: Layout, edit = false, skip: Widget[] = []) {
      const out = {} as Record<Widget, { x: number; y: number; w: number; h: number }>;
      (["wide", "narrow"] as Column[]).forEach((c) => {
        let y = COL[c].top;
        layout[c].forEach((w) => {
          const h = skip.includes(w) ? 0 : edit ? EDIT_H : heights[w][c];
          out[w] = { x: COL[c].x, y, w: COL[c].w, h };
          if (h) y += h + GAP;
        });
      });
      return out;
    },
    put(w: Widget, p: { x: number; y: number; w: number; h: number }) {
      const s = cards[w].style;
      s.transform = `translate3d(${p.x}px,${p.y}px,0)`;
      s.width = `${p.w}px`;
      s.height = `${p.h}px`;
    },
    /** The day at a time; `who` = who has the closing shift ("" = nobody yet). */
    day(now: number, who: string) {
      const key = `${now.toFixed(1)}|${who}`;
      if (key === shown) return;
      shown = key;
      const filled = LANES.length - (who ? 0 : 1);
      setText(cov as unknown as HTMLElement, String(filled));
      of.setAttribute("dy", filled > 9 ? "-20" : "-34");
      // the dial
      for (const d of dashes) {
        const c = COLS[d.i];
        const k = d.n < c.sure || who ? (c.mid < now ? "d" : "f") : "o";
        if (k !== d.k) { d.k = k; d.e.setAttribute("class", `k-${k}`); }
      }
      const a = ang(now), [x, y] = pt(132, a), [X, Y] = pt(268, a);
      hand.setAttribute("d", `M${x} ${y}L${X} ${Y}`);
      flag.setAttribute("transform", `translate(${Math.min(262, Number(X))} ${Number(Y) - 4})`);
      setText(flagT as unknown as HTMLElement, hhmm(now));
      hours.forEach((e) => (e.style.opacity = Math.abs(Number(e.dataset.hour) - now) < 55 ? "0" : "1"));
      // the timeline
      const nx = AXIS_X + px(now);
      nowl.style.left = nowt.style.left = `${nx}px`;
      setText(nowt, hhmm(now));
      ticks.forEach((e) => (e.style.opacity = Math.abs(Number(e.dataset.tick) - now) < 56 ? "0" : "1"));
      let active = 0, coming = 0;
      for (const r of lanes) {
        const name = r.l.who || who;
        const kind = !name ? "open" : now >= r.l.b ? "done" : now >= r.l.a ? "active" : "coming";
        if (kind === "active") active++;
        if (kind === "coming") coming++;
        if (r.k !== kind + name) {
          r.k = kind + name;
          r.who.innerHTML = name ? `${av(name, kind === "coming" ? "k-xs" : "k-xs k-on")}${name}` : `<span class="sk-av k-xs k-none">${ic("plus", 13, 2.4)}</span><b>${nl ? "Nog niemand" : "Nobody yet"}</b>`;
          r.bar.className = `k-bar k-${kind}`;
          setText(r.txt, kind === "done" ? `${r.l.s.name}, ${nl ? "klaar" : "done"} ${r.l.s.end}` : `${r.l.s.name}, ${r.l.s.start}–${r.l.s.end}`);
        }
        const width = px(r.l.b) - px(r.l.a) - 3, need = (r.txt.textContent!.length) * 5.9 + 16;
        const f = kind === "done" ? 1 : kind === "active" ? (now - r.l.a) / (r.l.b - r.l.a) : 0;
        r.fill.style.width = `${f * 100}%`;
        // the words stand on the green part, after it, or next to the bar when neither has room
        const inside = f > 0 && width * f >= need, beside = !inside && width * (1 - f) < need;
        r.txt.className = beside ? "k-out" : inside ? "k-in" : "";
        r.txt.style.left = beside || inside ? "0" : `${f * 100}%`;
      }
      const leg = (k: string, n: number) => { legs[k].style.display = n ? "" : "none"; setText(legs[k].querySelector("b")!, String(n)); };
      leg("active", active);
      leg("coming", coming);
      leg("open", who ? 0 : 1);
      const word = (n: number) => (nl ? NL : EN)[n];
      const here = [active && `${word(active)} ${nl ? "aan het werk" : "working"}`, coming && `${word(coming)} ${nl ? "onderweg" : "on the way"}`].filter(Boolean).join(", ");
      setText(say1, `${nl ? "Alle tien diensten staan." : "All ten shifts are filled."} ${here.replace("één", "een").replace(/^./, (c) => c.toUpperCase())}.`);
      // the week
      const left = (who ? 0 : 1) + 1;
      setText(weekOpen, nl ? `nog ${left} open` : `${left} still open`);
      setText(monthOpen, weekOpen.textContent!);
      m17.className = who ? "k-ok k-tod" : "k-need k-tod";
      m17.lastElementChild!.textContent = who ? "" : "1";
      wk.forEach((e, i) => {
        const total = dayTotal(i), gap = i === TODAY && who ? 0 : dayOpen(i);
        e.style.top = gap ? "17%" : "0";
        setText(e.firstElementChild as HTMLElement, String(total - gap));
      });
    },
  };
}

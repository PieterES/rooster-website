// Live scene "Uren" (sky look): yesterday's hours next to a correction somebody asks for. One press and the day is right;
// then Rapporten shows what the month costs, per day and per person (admin/hours and admin/reports).
import { ease, easeOut, lerp, pointerLayer, prog, setText, type SceneDef } from "./kit";
import { dock, H, hm, ic, posOf, rail, ring, setCount, setRail, showToast, toast, W } from "./sky-kit";

const T = { yes: 3.2, report: 6.4 };
const DUR = 13.6;
const A = 8 * 60, B = 24 * 60;
const X0 = 244, XW = 522; // the hour axis inside the card
const px = (m: number) => X0 + ((m - A) / (B - A)) * XW;
const ROWS: [string, string, string, number, number, string, string][] = [
  ["Joost Hendriks", "Prep", "Kok", 480, 855, "0:15 langer", "0:15 longer"], ["Daan Smits", "Lunch", "Sous-Chef", 630, 960, "klaar", "done"], ["Vera Hoekstra", "Lunch", "Ober", 660, 930, "klaar", "done"], ["Lisa Kuiper", "Middag", "Bartender", 720, 1080, "klaar", "done"],
  ["Roos Vermeer", "Middag", "Ober", 870, 1200, "klaar", "done"], ["Emma de Wit", "Diner", "Chef de Cuisine", 900, 1380, "klaar", "done"], ["Sophie Janssen", "Diner", "Hoofdober", 1035, 1380, "15 min te laat", "15 min late"], ["Thomas Bakker", "Avond", "Barchef", 1020, 1410, "klaar", "done"],
];
const ROOS = 4;
const SUM = ROWS.reduce((n, r) => n + r[4] - r[3], 0);
const BARS = [78, 79, 77, 86, 88, 58, 60, 58, 62, 51, 60, 61, 52, 77, 78, 78, 46];
const PLAN = [0, 0, 0, 89, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 78, 89, 84, 58];
const PEOPLE: [string, string, number, number, string][] = [["Emma de Wit", "Chef de Cuisine", 116, 89, "1.598"], ["Thomas Bakker", "Barchef", 111, 86, "1.290"], ["Joost Hendriks", "Kok", 83, 72, "964"], ["Sophie Janssen", "Hoofdober", 81, 66, "953"], ["Vera Hoekstra", "Hoofdober", 82, 58, "812"], ["Mila Pietersen", "Bartender", 74, 51, "612"], ["Daan Smits", "Sous-Chef", 68, 56, "868"], ["Roos Vermeer", "Ober", 62, 47, "588"], ["Lars Brouwer", "Ober", 59, 41, "513"], ["Lisa Kuiper", "Barista", 48, 45, "492"]];

const def: SceneDef = {
  w: W, h: H, duration: DUR, zoomTarget: 0.42, maxZoom: 2.2,
  camera: [[0, 720, 450, 0], [0.5, 720, 450, 0], [1.8, 1020, 340, 1], [3.6, 1020, 340, 1], [4.8, 760, 380, 0.5], [6.2, 720, 600, 0.6], [7.4, 520, 300, 0.9], [9.4, 520, 420, 0.9], [11.6, 1010, 380, 0.9], [12.9, 720, 450, 0], [DUR, 720, 450, 0]],
  create(stage, lang) {
    const nl = lang === "nl";
    const t = (a: string, b: string) => (nl ? a : b);
    const eur = (n: number) => `€ ${Math.round(n).toLocaleString(nl ? "nl-NL" : "en-GB")}`;
    const day = `<div class="sk-ttl" style="height:46px"><h1>${t("Uren", "Hours")}</h1><span class="k-rnd">${ic("chevL", 19, 1.8)}</span><span class="k-glass">${ic("calendar")}${t("Woensdag 16 december", "Wednesday 16 December")}</span><span class="k-rnd">${ic("chevR", 19, 1.8)}</span></div><div class="sk-tools2" style="top:21px"><span class="k-on">${t("Uren toevoegen", "Add hours")}</span></div>
      <div class="sk-hours"><div class="k-hd">${[8, 10, 12, 14, 16, 18, 20, 22, 24].map((h) => `<span style="left:${px(h * 60)}px">${h % 24}</span>`).join("")}<b>${t("geklokt", "clocked")}</b></div>${[8, 10, 12, 14, 16, 18, 20, 22, 24].map((h) => `<u style="left:${px(h * 60)}px"></u>`).join("")}
        ${ROWS.map((r, i) => `<div class="k-hr"><p><b>${r[0]}</b><small>${r[1]}, ${r[2]}</small></p><i data-hb="${i}" style="left:${px(r[3])}px;width:${px(r[4]) - px(r[3])}px"></i><p><b data-hf="${i}">${hm(r[4] - r[3])}</b><small data-hs="${i}" class="${i === 6 ? "k-late" : ""}">${nl ? r[5] : r[6]}</small></p></div>`).join("")}</div>
      <div class="sk-hgreen"><div><p>${t("Geklokt", "Clocked")}</p><b data-sum></b></div><div><p>${t("Gepland", "Scheduled")}</p><b>48:00</b></div><p>${t("8 van 8 geklokt", "8 of 8 clocked in")}, <i>${t("bij 1 klopt iets niet", "1 off")}</i></p></div>
      <div class="sk-corr" data-corr><h2>${t("Roos corrigeert uren", "Roos corrects hours")}</h2><p>${t("wo 16 dec, Middag", "Wed 16 Dec, Middag")}</p><p class="k-q">“${t("Tafel 9 wilde nog afrekenen", "Table 9 still had to pay")}”</p><div class="k-ba"><div><p>${t("De klok zegt", "The clock says")}</p><span>14:30–<s>20:00</s></span></div>${ic("right", 18, 1.5)}<div><p>${t("Roos zegt", "Roos says")}</p><span class="k-new">14:30–<em>20:30</em></span></div></div><p class="k-line">${t("0:30 langer", "0:30 longer")}</p><div class="k-btns"><span class="k-on" data-yes>${t("Klopt", "Right")}</span><span>${t("Klopt niet", "Wrong")}</span></div></div>
      <div class="sk-rule" data-rule><p>${t("Klokken met de telefoon: aan. Afronden op het kwartier: inklokken naar boven, uitklokken naar beneden.", "Clocking with the phone: on. Rounding to the quarter: clocking in up, clocking out down.")}</p><b>${t("Wijzigen", "Change")}</b></div>`;
    const report = `<div class="sk-ttl" style="height:46px"><h1>${t("Rapporten", "Reports")}</h1><span class="k-rnd">${ic("chevL", 19, 1.8)}</span><span class="k-glass">${ic("calendar")}December 2026</span><span class="k-rnd">${ic("chevR", 19, 1.8)}</span></div><div class="sk-tools2 k-wide" style="top:21px"><span class="k-glass">PDF</span><span class="k-glass">Excel</span><span class="k-on">${t("Loonexport", "Payroll export")}</span></div>
      <div class="sk-cost"><p>${t("December kost tot nu toe", "December costs so far")}</p><b data-cost></b><p>${t("651 uur gewerkt, 869 gepland.<br>Bruto, zonder werkgeverslasten.", "651 hours worked, 869 planned.<br>Gross, excluding employer costs.")}</p><svg viewBox="0 0 200 200" width="190" height="190" data-days>${ring(100, 92, Array.from({ length: 31 }, (_, i) => (i < 17 ? "d" : "e")), 4.4)}<text x="100" y="106" text-anchor="middle">17</text><text class="k-sub" x="100" y="130" text-anchor="middle">${t("van 31 dagen", "of 31 days")}</text></svg></div>
      <div class="sk-perday"><h2 class="sk-h2">${t("Uren per dag", "Hours per day")}</h2><small>${t("dicht is gewerkt, gestreept is gepland", "solid is worked, hatched is planned")}</small><div>${PLAN.map((p, i) => `<span style="left:${i * 18.4}px">${p ? `<u style="height:${p * 2.2}px"></u>` : ""}${BARS[i] ? `<i data-day="${i}" style="height:${BARS[i] * 2.2}px"></i>` : ""}</span>`).join("")}${[7, 14, 17, 21, 28].map((d) => `<small style="left:${(d - 1) * 18.4 + 6}px" class="${d === 17 ? "k-now" : ""}">${d}</small>`).join("")}</div></div>
      <div class="sk-table"><h2 class="sk-h2">${t("Per medewerker", "Per employee")}</h2><div class="k-seg"><b>${t("Meeste uren", "Most hours")}</b><span>${t("Verschil", "Difference")}</span><span>${t("Naam", "Name")}</span></div><div class="k-tr k-th"><span>${t("Naam", "Name")}</span><span>${t("Gewerkt, tegen gepland", "Worked, against planned")}</span><span>${t("Gepland", "Planned")}</span><span>${t("Gewerkt", "Worked")}</span><span>${t("Kosten", "Costs")}</span></div>
        ${PEOPLE.map((p, i) => `<div class="k-tr" data-tr="${i}"><span><b>${p[0]}</b><small>${p[1]}</small></span><span><u style="width:${p[2] * 1.35}px"></u><i data-tb="${i}" style="width:${p[3] * 1.35}px"></i></span><span>${p[2]}</span><span><b>${p[3]}</b></span><span>€ ${nl ? p[4] : p[4].replace(".", ",")}</span></div>`).join("")}</div>`;
    stage.innerHTML = `<div class="sk"><div class="sk-sky"></div><div class="sk-page" data-p1>${day}${dock([["clock", t("Uren", "Hours")], ["chart", ""], ["timer", ""]])}</div><div class="sk-page" data-p2>${report}${dock([["clock", ""], ["chart", t("Rapporten", "Reports")], ["timer", ""]], 1)}</div>${rail(lang)}${toast(t("Correctie goedgekeurd", "Correction approved"))}</div>`;
    const root = stage.firstElementChild as HTMLElement;
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const all = <E extends Element = HTMLElement>(s: string) => [...stage.querySelectorAll<E>(s)];
    const p1 = q("[data-p1]"), p2 = q("[data-p2]"), sum = q("[data-sum]"), corr = q("[data-corr]"), rule = q("[data-rule]"), cost = q("[data-cost]"), tst = q("[data-toast]");
    const hb = q(`[data-hb="${ROOS}"]`), hf = q(`[data-hf="${ROOS}"]`), hs = q(`[data-hs="${ROOS}"]`);
    const days = all("[data-day]"), tbs = all("[data-tb]"), trs = all("[data-tr]"), dotsEls = all<SVGElement>("[data-days] [data-dot-i]");
    const yes = posOf(q("[data-yes]"), root), CH = corr.offsetHeight + 16;
    const d1 = q('[data-p1] [data-dock="1"]');
    // the pill is centred with a transform, which the offsets don't know about
    const dk = posOf(d1, root), dockX = dk.x - (d1.parentElement as HTMLElement).offsetWidth / 2;
    setRail(stage, "hours");
    setCount(stage, "notes", 3);
    const pointer = pointerLayer(stage, [820, 700], [
      { t0: 1.6, t1: 3.1, x: yes.x, y: yes.y + 4 }, { t0: 5.0, t1: 6.3, x: dockX, y: dk.y + 4 }, { t0: 7.2, t1: 8.4, x: 700, y: 700 }, { t0: 10.4, t1: 11.6, x: 1180, y: 60 },
    ], [T.yes, T.report]);
    return {
      update(s) {
        const k = ease(prog(s, T.yes + 0.2, T.yes + 0.9));
        hb.style.width = `${px(lerp(1200, 1230, k)) - px(870)}px`;
        hb.classList.toggle("k-lit", s > T.yes + 0.2 && s < T.yes + 1.6);
        setText(hf, hm(lerp(330, 360, k)));
        setText(hs, k > 0.5 ? t("0:30 langer", "0:30 longer") : t("klaar", "done"));
        setText(sum, hm(SUM + 30 * k));
        corr.style.opacity = String(1 - ease(prog(s, T.yes + 0.1, T.yes + 0.4)));
        rule.style.transform = `translateY(${CH * (1 - ease(prog(s, T.yes + 0.3, T.yes + 0.8)))}px)`;
        setCount(stage, "requests", s >= T.yes + 0.2 ? 3 : 4);
        showToast(tst, s, T.yes + 0.2);
        const r = ease(prog(s, T.report, T.report + 0.35)), g = (a: number, b: number) => easeOut(prog(s, T.report + a, T.report + b));
        p1.style.opacity = String(1 - r);
        p2.style.opacity = String(r);
        p1.style.visibility = r >= 1 ? "hidden" : "";
        setText(cost, eur(9184 * g(0.2, 1.8)));
        dotsEls.forEach((d, i) => (d.style.opacity = String(prog(s, T.report + 0.2 + i * 0.04, T.report + 0.4 + i * 0.04))));
        days.forEach((d, i) => (d.style.transform = `scaleY(${g(0.3 + i * 0.05, 1.0 + i * 0.05)})`));
        tbs.forEach((d, i) => (d.style.transform = `scaleX(${g(0.5 + i * 0.08, 1.2 + i * 0.08)})`));
        trs.forEach((d, i) => (d.style.opacity = String(g(0.3 + i * 0.07, 0.7 + i * 0.07))));
        pointer(s);
      },
    };
  },
};
export default def;

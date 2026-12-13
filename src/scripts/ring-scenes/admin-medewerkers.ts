// Live scene "Medewerkers": the team list per department with each person's week against their contract (labels and
// layout from the app). Click someone and the panel beside the list shows their details: function, contract, when they
// usually can and this week's shifts.
import { adminNav, camKeys } from "./admin-kit";
import { ease, pointerLayer, prog, type Lang, type SceneDef, type SceneRuntime } from "./kit";

const DUR = 13.4;
const S = 1.4;
const K = 1.15;
const T = { meters0: 0.6, scroll0: 1.8, scroll1: 2.9, pick1: 4.4, pick2: 8.0 };

const DC = ["#8c2f39", "#1f5a4a", "#35485c"];
interface P { name: string; fn: string; contract: string; val: number; lim: number; unit: "u" | "d"; }
const TEAM: { dept: string; people: P[] }[] = [
  { dept: "Bar", people: [
    { name: "Jesse Bos", fn: "Barchef", contract: "flex", val: 0, lim: 3, unit: "d" },
    { name: "Thomas Bakker", fn: "Barchef", contract: "26 u", val: 39, lim: 26, unit: "u" },
    { name: "Mila Pietersen", fn: "Bartender", contract: "20 u", val: 18, lim: 20, unit: "u" },
    { name: "Milan Peters", fn: "Bartender", contract: "flex", val: 0, lim: 2, unit: "d" },
    { name: "Sanne de Graaf", fn: "Bartender", contract: "flex", val: 2, lim: 3, unit: "d" },
    { name: "Lisa Kuiper", fn: "Barista", contract: "12 u", val: 9.5, lim: 12, unit: "u" },
  ] },
  { dept: "Bediening", people: [
    { name: "Anna Visser", fn: "Stagiair", contract: "16 u", val: 17.5, lim: 16, unit: "u" },
    { name: "Lars van den Berg", fn: "Ober", contract: "16 u", val: 20, lim: 16, unit: "u" },
    { name: "Roos Vermeer", fn: "Ober", contract: "24 u", val: 16.5, lim: 24, unit: "u" },
    { name: "Sophie Janssen", fn: "Hoofdober", contract: "38 u", val: 38, lim: 38, unit: "u" },
    { name: "Vera Hoekstra", fn: "Hoofdober", contract: "32 u", val: 24, lim: 32, unit: "u" },
  ] },
  { dept: "Keuken", people: [
    { name: "Bram Willems", fn: "Chef de Cuisine", contract: "flex", val: 0, lim: 3, unit: "d" },
    { name: "Daan Smits", fn: "Sous-Chef", contract: "20 u", val: 36, lim: 20, unit: "u" },
    { name: "Emma de Wit", fn: "Chef de Cuisine", contract: "30 u", val: 40, lim: 30, unit: "u" },
    { name: "Finn de Jong", fn: "Keukenhulp", contract: "10 u", val: 8, lim: 10, unit: "u" },
  ] },
];
const DETAIL = [
  { dept: 1, name: "Roos Vermeer", fn: "Ober", contract: [24, "24 uur per week", "24 hours per week"], maxDays: "geen", email: "roos@degoudenlepel.nl", usual: [1, 1, 0, 1, 1, 1, 0], hours: "16,5 / 24 u", hoursEn: "16.5 / 24 h",
    shifts: [["ma 16 Lunch", "11:00–15:30"], ["di 17 Middag", "14:30–20:00"], ["do 19 Middag", "14:30–20:00"], ["vr 20 Lunch", "11:00–15:30"]] },
  { dept: 1, name: "Sophie Janssen", fn: "Hoofdober", contract: [38, "38 uur per week", "38 hours per week"], maxDays: "geen", email: "sophie@degoudenlepel.nl", usual: [1, 1, 1, 1, 1, 0, 0], hours: "38 / 38 u", hoursEn: "38 / 38 h",
    shifts: [["di 17 Diner", "17:00–23:00"], ["wo 18 Lunch", "11:00–15:30"], ["do 19 Diner", "17:00–23:00"], ["vr 20 Diner", "17:00–23:00"]] },
];
const ROW_H = 42;

const fmt = (v: number, lang: Lang) => String(v).replace(".", lang === "nl" ? "," : ".");

function html(lang: Lang) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const days = nl ? ["ma", "di", "wo", "do", "vr", "za", "zo"] : ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  let col = `<div class="abs p-card a-head bare" style="left:0;top:0;width:1030px;height:90px">
    <div class="abs p-kick" style="left:26px;top:22px">◆ ${t("Het team", "The team")}</div>
    <div class="abs p-h1 rs-disp" style="left:26px;top:34px;font-size:36px">${t("Medewerkers", "Employees")}</div>
    <div class="abs o-stat" style="left:330px;top:40px;width:96px"><b>${t("Actief", "Active")}</b><span>16</span></div>
    <div class="abs o-stat" style="left:450px;top:40px;width:130px"><b>Contract / flex</b><span>9 / 7</span></div>
    <div class="abs m-search" style="left:760px;top:42px">🔍︎ ${t("Zoek op naam", "Search by name")}</div>
    <div class="abs p-dbl" style="left:26px;top:86px;width:978px"><i></i></div>
    <p class="abs" style="left:26px;top:104px;font-size:13.5px;color:var(--ink2)">${t("Iedereen die je kunt inroosteren, per afdeling. Klik op iemand voor de details.", "Everyone you can schedule, per department. Click someone for the details.")}</p></div>`;
  let y = 104;
  const tops: number[][] = [];
  TEAM.forEach((d, di) => {
    const h = 18 + 40 + 32 + d.people.length * ROW_H + 14;
    col += `<div class="abs p-card" style="left:0;top:${y}px;width:1030px;height:${h}px;--dc:${DC[di]}">
      <div class="abs o-dept" style="left:26px;top:16px"><i></i>${d.dept}</div><div class="abs" style="right:26px;top:24px;font-size:12px;color:var(--ink2)">${d.people.length} ${t("mensen", "people")}</div>
      ${[[t("Naam", "Name"), 26], [t("Functie", "Function"), 270], ["Contract", 470], [t("Deze week", "This week"), 590], ["Account", 930]].map(([l, x]) => `<span class="abs m-th" style="left:${x}px;top:62px">${l}</span>`).join("")}
      <div class="abs" style="left:26px;top:80px;width:978px;height:1.5px;background:var(--ink)"></div>`;
    tops[di] = [];
    d.people.forEach((p, i) => {
      const top = 82 + i * ROW_H;
      tops[di][i] = y + top;
      const unit = p.unit === "u" ? t("u", "h") : t("dagen", "days");
      col += `<div class="abs m-row" data-p="${di}-${i}" style="left:26px;top:${top}px;width:978px;height:${ROW_H}px;--dc:${DC[di]}">
        <b class="m-n">${p.name}</b><span class="m-f">${p.fn}</span><span class="m-c">${p.contract}</span>
        <div class="m-m"><div class="m-tr"><i data-meter="${di}-${i}" data-r="${Math.min(1, p.val / p.lim)}"></i></div><em>${fmt(p.val, lang)} / ${p.lim} ${unit}</em></div><span class="m-a">${t("actief", "active")}</span></div>`;
    });
    col += `</div>`;
    y += h + 16;
  });
  let h = adminNav(lang, "employees", 6);
  h += `<div class="abs" style="left:24px;top:74px;width:1030px;height:801px;overflow:hidden"><div class="abs" data-col style="left:0;top:0;width:1030px;height:${y}px">${col}</div></div>`;

  // the panel on the right
  const det = (d: (typeof DETAIL)[number], k: number) => `<div class="abs a-layer" data-det="${k}" style="padding:20px;opacity:0;--dc:${DC[d.dept]}">
    <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><span class="p-caps" style="color:var(--dc)">${DEPT_NAME(d.dept)}</span><h2 class="rs-disp" style="font-size:26px;line-height:1.1;margin-top:2px">${d.name}</h2></div><span class="m-edit">${t("Bewerken", "Edit")}</span></div>
    <div style="margin-top:16px">${[[t("Functie", "Function"), d.fn], ["Contract", nl ? d.contract[1] : d.contract[2]], [t("Max dagen", "Max days"), nl ? d.maxDays : "none"], ["E-mail", d.email]].map(([l, v], i) => `<div class="v-line${i > 1 ? " opt" : ""}"><span>${l}</span><b style="font-weight:500">${v}</b></div>`).join("")}</div>
    <div class="o-sec" style="margin-top:22px;padding-bottom:5px">${t("Kan meestal", "Usually can")}<u style="font-weight:400">${t("vaste week", "usual week")}</u></div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:10px">${d.usual.map((c, i) => `<div class="m-day ${c ? "ok" : "no"}">${days[i]}</div>`).join("")}</div>
    <div class="opt"><div class="o-sec" style="margin-top:22px;padding-bottom:5px">${t("Deze week", "This week")}<u style="font-weight:400">${nl ? d.hours : d.hoursEn}</u></div>
    ${d.shifts.map(([a, b]) => `<div class="v-line" style="border-bottom-width:2px"><b style="font-weight:500">${a}</b><span style="color:var(--ink)">${b}</span></div>`).join("")}</div>
  </div>`;
  h += `<div class="abs p-card pn-m" data-pn style="left:1069px;top:74px;width:307px;height:700px"><p class="abs" data-none style="left:20px;top:20px;font-size:13px;color:var(--ink2)">${t("Geen medewerker gekozen.", "No employee selected.")}</p>${DETAIL.map(det).join("")}</div>`;
  return { html: h, tops };
}
const DEPT_NAME = (i: number) => TEAM[i].dept;

const def: SceneDef = {
  w: 1400,
  h: 875,
  duration: S + DUR * K,
  zoomTarget: 0.45,
  maxZoom: 3,
  // The camera stays on the list: on a narrow card the details pop up over it (see the .pn-m rule).
  camera: camKeys(S, K, [
    [-9, 700, 437, 0],
    [-1.0, 700, 437, 0], // the start is the still: the whole screen
    [1.0, 360, 390, 1],
    [DUR - 1.8, 360, 390, 1],
    [DUR, 700, 437, 0],
  ]),
  create(stage, lang): SceneRuntime {
    const { html: markup, tops } = html(lang);
    stage.innerHTML = markup;
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const qa = <E extends HTMLElement>(s: string) => [...stage.querySelectorAll<E>(s)];
    const cam = stage.dataset.cam === "1";
    const pn = q("[data-pn]");
    const col = q("[data-col]"), none = q("[data-none]");
    const dets = qa("[data-det]");
    const meters = qa("[data-meter]");
    const rows = qa("[data-p]");
    const S1 = 400; // scrolls the list to the Bediening department (content height is 1.27k, view 0.8k: stays filled)
    const rowY = (di: number, i: number) => 74 + tops[di][i] - S1 + ROW_H / 2;

    const pointer = pointerLayer(stage, [760, 300], [
      { t0: 3.2, t1: 4.2, x: 24 + 200, y: rowY(1, 2) }, // Roos Vermeer
      { t0: 7.0, t1: 7.9, x: 24 + 200, y: rowY(1, 3) }, // Sophie Janssen
    ], [T.pick1, T.pick2]);

    return {
      update(rt) {
        const t = Math.max(0, (rt - S) / K);
        col.style.transform = `translate3d(0,${-S1 * ease(prog(t, T.scroll0, T.scroll1))}px,0)`;
        meters.forEach((m, i) => (m.style.width = `${ease(prog(t, T.meters0 + i * 0.03, T.meters0 + 0.9 + i * 0.03)) * Number(m.dataset.r) * 100}%`));
        const sel = t >= T.pick2 ? 1 : t >= T.pick1 ? 0 : -1;
        rows.forEach((r) => r.classList.toggle("sel", r.dataset.p === (sel === 0 ? "1-2" : sel === 1 ? "1-3" : "")));
        dets.forEach((d, k) => {
          const on = sel === k;
          const at = k === 0 ? T.pick1 : T.pick2;
          d.style.opacity = String(on ? ease(prog(t, at, at + 0.35)) : 0);
        });
        none.style.opacity = String(sel < 0 && !cam ? 1 : 0);
        if (cam) { const pp = sel >= 0 ? ease(prog(t, sel === 0 ? T.pick1 : T.pick2, (sel === 0 ? T.pick1 : T.pick2) + 0.35)) : 0; pn.style.opacity = String(pp); pn.style.transform = `translateY(${(1 - pp) * 10}px) scale(${0.97 + 0.03 * pp})`; }
        pointer(t);
      },
    };
  },
};

export default def;

// Live scene "Overzicht": the admin's today page (labels and layout from the app). The day runs as a time-lapse: shifts
// go from scheduled to clocked in to done, the counters follow, then the week's cover and what waits for the manager.
import { adminNav, camKeys } from "./admin-kit";
import { ease, pointerLayer, prog, setText, type Lang, type SceneDef, type SceneRuntime } from "./kit";

const DUR = 14.0; // scene time
const S = 1.4;
const K = 1.15;
const T = { lapse0: 1.0, lapse1: 6.0, panel: 5.0, week: 6.4, clickDay: 8.4, scroll0: 8.7, scroll1: 9.7, detail0: 8.7 };
const SCROLL = 300; // the page scrolls down so the day under the week is in view
const START = 10 * 60; // the time-lapse runs from 10:00 ...
const END = 21 * 60 + 30; // ... to 21:30

const DC = ["#8c2f39", "#1f5a4a", "#35485c"];
const DEPT = ["Bar", "Bediening", "Keuken"];
interface Sh { dept: number; name: string; sub: string; start: number; end: number; inAt: number; outAt?: number }
const m = (h: number, mm = 0) => h * 60 + mm;
const SHIFTS: Sh[] = [
  { dept: 0, name: "Thomas Bakker", sub: "Avond, Barchef", start: m(17), end: m(23, 30), inAt: m(17, 15) },
  { dept: 1, name: "Roos Vermeer", sub: "Middag, Ober", start: m(14, 30), end: m(20), inAt: m(14, 45), outAt: m(20) },
  { dept: 1, name: "Sophie Janssen", sub: "Diner, Hoofdober", start: m(17), end: m(23), inAt: m(17, 15) },
  { dept: 2, name: "Daan Smits", sub: "Lunch, Sous-Chef", start: m(10, 30), end: m(16), inAt: m(10, 45), outAt: m(15, 45) },
  { dept: 2, name: "Emma de Wit", sub: "Diner, Chef de Cuisine", start: m(15), end: m(23), inAt: m(15, 15) },
];
// rows: top of each row inside the main card
const ROW_TOP = [204, 289, 328, 413, 452];
const HEAD = [{ top: 170, rule: 201 }, { top: 254, rule: 286 }, { top: 377, rule: 410 }];
const X0 = 146, AXW = 863;
const xOf = (min: number) => X0 + ((min - 480) / 1020) * AXW;
const hhmm = (min: number) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(Math.floor(min) % 60).padStart(2, "0")}`;

// the week: segments per day (Mon..Sun) per department, and the open ones
const WEEK = [
  [[2, 0], [2, 0], [2, 0], [1, 0], [2, 0], [3, 0], [2, 0]],
  [[2, 0], [2, 0], [2, 0], [1, 0], [3, 1], [4, 0], [2, 1]],
  [[2, 0], [2, 0], [2, 0], [1, 0], [2, 0], [2, 0], [2, 0]],
];

function html(lang: Lang) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const days = nl ? ["ma", "di", "wo", "do", "vr", "za", "zo"] : ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  let h = adminNav(lang, "today", 10);
  let cards = "";

  // main card
  let c = `<div class="abs p-kick" style="left:22px;top:19px">◆ ${t("Op de vloer", "On the floor")}</div>
    <div class="abs p-h1 rs-disp" style="left:22px;top:30px">${t("Donderdag 19 november", "Thursday 19 November")}<span data-time>10:00</span></div>
    <div class="abs o-stat" style="left:432px;top:36px"><b>${t("Nu aan het werk", "Working now")}</b><span data-n0>0</span></div>
    <div class="abs o-stat" style="left:560px;top:36px"><b>${t("Komt nog", "Still to come")}</b><span data-n1>5</span></div>
    <div class="abs o-stat" style="left:688px;top:36px"><b>${t("Open vandaag", "Open today")}</b><span>0</span></div>
    <div class="abs p-dbl" style="left:22px;top:81px;width:988px"><i></i></div>
    <p class="abs" style="left:22px;top:99px;font-size:13px;color:var(--ink2)">${t("Wie er vandaag werkt, wie nog moet komen en welke diensten nog open staan.", "Who is working today, who is still to come and which shifts are still open.")}</p>
    <div class="abs" style="left:${X0}px;top:134px;width:${AXW}px">${Array.from({ length: 17 }, (_, i) => `<span class="o-hour" style="left:${i * (AXW / 17)}px">${String((8 + i) % 24).padStart(2, "0")}</span>`).join("")}</div>
    <div class="abs" style="left:22px;top:155px;width:988px;height:2px;background:var(--ink)"></div>`;
  DEPT.forEach((d, i) => {
    const rows = SHIFTS.map((s, k) => ({ s, k })).filter(({ s }) => s.dept === i);
    const top = ROW_TOP[rows[0].k];
    const hgt = rows.length * 38;
    c += `<div class="abs o-dept" style="left:22px;top:${HEAD[i].top}px;--dc:${DC[i]}"><i></i>${d}</div>
      <div class="abs" style="left:22px;top:${HEAD[i].rule}px;width:988px;height:1.5px;background:${DC[i]}"></div>
      <div class="abs o-grid" style="left:${X0}px;top:${top}px;width:${AXW}px;height:${hgt}px"></div>
      <div class="abs" style="left:${X0}px;top:${top}px;width:2px;height:${hgt}px;background:${DC[i]}"></div>`;
    rows.forEach(({ s, k }) => {
      c += `<div class="abs o-who" style="left:22px;top:${ROW_TOP[k] + 6}px;--dc:${DC[i]}">${s.name}<span>${s.sub}</span></div>
        <div class="abs o-bar" data-bar="${k}" style="left:${xOf(s.start).toFixed(1)}px;top:${ROW_TOP[k] + 8}px;width:${(xOf(s.end) - xOf(s.start)).toFixed(1)}px;--dc:${DC[i]}"></div>`;
    });
  });
  c += `<div class="abs o-now" data-nowline style="left:${xOf(START)}px;top:125px;height:365px"></div><div class="abs o-nowlab" data-nowlab style="left:${xOf(START)}px;top:126px">${t("nu", "now")} 10:00</div>`;
  cards += `<div class="abs p-card a-head" style="left:24px;top:74px;width:1030px;height:512px">${c}</div>`;

  // the week
  let w = `<div class="abs p-caps" style="left:22px;top:24px">${t("Deze week", "This week")}</div>
    <div class="abs" style="right:22px;top:23px;font-size:12.5px;color:var(--ink2)">${t("week 47, 16 t/m 22 november", "week 47, 16 to 22 November")}</div>
    <div class="abs" style="left:22px;top:43px;width:988px;height:2px;background:var(--ink)"></div>`;
  days.forEach((d, i) => {
    w += `<div class="abs o-day o-dcol" data-dcol="${i}" style="left:${22 + i * 141}px;top:52px;width:141px;height:100px"><b>${i === 3 ? '<i style="display:inline-block;width:7px;height:7px;background:#c9a227;transform:rotate(45deg);margin-right:7px;vertical-align:2px"></i>' : ""}${d} <span>${16 + i}</span></b>
      ${[0, 1, 2].map((dp) => `<div class="o-seg" style="--dc:${DC[dp]};margin-top:${dp === 0 ? 9 : 0}px"><i></i><div>${Array.from({ length: WEEK[dp][i][0] }, (_, sgi) => `<u data-seg="${i}-${dp}-${sgi}"></u>`).join("")}${WEEK[dp][i][1] ? `<u class="open" data-seg="${i}-${dp}-o" style="transform:none;opacity:0"></u>` : ""}</div></div>`).join("")}
      <div class="o-cov${i === 4 || i === 6 ? " r" : ""}" data-cov="${i}" style="margin-top:14px;opacity:0">${i === 4 || i === 6 ? t("1 open", "1 open") : t("gedekt", "covered")}</div></div>`;
  });
  // the day that opens under the week: the shifts per department with who is on them, and who is free or cannot
  const F: [string, string, string, string][][] = [
    [["12:00–18:00", "Middag", "Bartender", "Mila Pietersen"], ["17:00–23:30", "Avond", "Barchef", "Thomas Bakker"], ["21:30–01:00", "Sluit", "Bartender", "Lisa Kuiper"]],
    [["11:00–15:30", "Lunch", "Ober", "Anna Visser"], ["14:30–20:00", "Middag", "Ober", ""], ["17:00–23:00", "Diner", "Hoofdober", "Sophie Janssen"]],
    [["08:00–14:00", "Prep", "Kok", "Joost Hendriks"], ["10:30–16:00", "Lunch", "Sous-Chef", "Daan Smits"], ["17:00–22:30", "Diner", "Chef de Cuisine", "Emma de Wit"]],
  ];
  const det = `<div class="abs" data-detail style="left:22px;top:186px;width:988px;opacity:0">
    <div style="display:flex;align-items:baseline;gap:16px"><span class="o-det-h">${t("Vrijdag 20 november", "Friday 20 November")}</span><span style="font-size:14.5px">${t("8 mensen werken. 1 dienst is nog open.", "8 people work. 1 shift is still open.")}</span><span style="margin-left:auto;font-size:13px;font-weight:600;text-decoration:underline;text-underline-offset:2px">${t("Naar het rooster", "To schedule")}</span></div>
    <div class="o-det-grid">${F.map((g, gi) => `<div style="--dc:${DC[gi]}"><div class="o-det-dept"><i></i>${DEPT[gi]}<em>${g.filter((r) => r[3]).length} ${t("van", "of")} ${g.length}</em></div>${g.map((r, ri) => `<div class="o-det-row" data-drow="${gi * 3 + ri}"><div><small>${r[0]}</small><span>${r[1]}, ${r[2]}</span></div>${r[3] ? `<b>${r[3]}</b>` : `<b class="open">open</b>`}</div>`).join("")}</div>`).join("")}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;margin-top:14px;border-top:1px solid var(--ink2);padding-top:10px">
      <div><div class="p-caps" style="color:var(--ink2)">${t("Vrij en beschikbaar", "Free and available")}</div><p style="font-size:14.5px;margin-top:4px">Vera Hoekstra, Milan Peters</p></div>
      <div><div class="p-caps" style="color:var(--ink2)">${t("Kan niet deze dag", "Cannot this day")}</div><p style="font-size:14.5px;margin-top:4px">Jesse Bos, Roos Vermeer</p></div></div></div>`;
  cards += `<div class="abs p-card" data-weekcard style="left:24px;top:607px;width:1030px;height:181px">${w}${det}</div>`;

  // the panel on the right
  const q = (label: string, sub: string, n: number, i: number) => `<div class="o-q">${sub ? `<div>${label}<span>${sub}</span></div>` : label}<i data-q="${i}" data-n="${n}">0</i></div>`;
  cards += `<div class="abs p-card" style="left:1069px;top:74px;width:307px;height:760px;padding:19px 20px"><div data-panel>
    <div class="o-sec" style="padding-top:0">${t("Wacht op jou", "Waiting on you")}<u>${t("Alle 10", "All 10")}</u></div>
    ${q(t("Claims op open diensten", "Claims on open shifts"), t("wachten op je goedkeuring", "waiting for your approval"), 4, 0)}${q(t("Ruilverzoeken", "Swap requests"), t("collega's zijn het eens, jij beslist", "colleagues agreed, you decide"), 4, 1)}${q(t("Vakantieverzoeken", "Leave requests"), "", 1, 2)}${q(t("Urencorrecties", "Hours corrections"), "", 1, 3)}
    <div class="o-sec" style="margin-top:34px">${t("Open deze week", "Open this week")}<u>${t("Naar rooster", "To schedule")}</u></div>
    <div class="o-open"><small>${t("VR 20", "FRI 20")}</small><b>Bediening, Lunch</b><span>11:00–15:30</span></div><div class="o-open"><small>${t("ZO 22", "SUN 22")}</small><b>Bediening, Middag</b><span>14:30–20:00</span></div>
    <div class="o-sec" style="margin-top:34px">${t("Mededeling", "Announcement")}<u>${t("Nieuwe", "New")}</u></div>
    <p style="font-weight:700;font-size:13.5px;margin-top:12px">Personeelsvergadering mei</p>
    <p style="font-size:13px;line-height:1.5;margin-top:4px">${t("Beste collega's,<br><br>Volgende week maandag 4 mei houden we onze maandelijkse personeelsvergadering. Aanwezigheid voor iedereen verplicht.<br>...", "Dear colleagues,<br><br>Next week on Monday 4 May we hold our monthly staff meeting. Attendance is mandatory for everyone.<br>...")}</p>
    <p style="font-size:12.5px;color:var(--ink2);margin-top:6px">${t("4 mei 14:00", "4 May 14:00")}</p>
    <div class="o-sec" style="margin-top:34px">${t("Jarig", "Birthday")}</div>
    <div class="o-open" style="border-bottom:0"><b style="font-weight:600">Bram Willems</b><span>${t("za 21 nov", "Sat 21 Nov")}</span></div>
  </div></div>`;
  h += `<div class="abs" style="left:0;top:62px;width:1400px;height:813px;overflow:hidden"><div class="abs" data-page style="left:0;top:-62px;width:1400px;height:1300px">${cards}</div></div>`;
  return h;
}

const def: SceneDef = {
  w: 1400,
  h: 875,
  duration: S + DUR * K,
  zoomTarget: 0.45,
  maxZoom: 3,
  camera: camKeys(S, K, [
    [-9, 700, 437, 0],
    [-1.0, 700, 437, 0], // the start is the still: the whole screen
    [1.0, 640, 330, 1], // the timeline
    [6.0, 640, 330, 1],
    [7.2, 540, 690, 1], // this week's cover
    [8.5, 540, 690, 1],
    [9.7, 330, 560, 1], // the day that opens under the week: Bar, then Bediening, then Keuken
    [10.9, 700, 560, 1],
    [12.0, 880, 560, 1],
    [DUR - 0.2, 880, 560, 1],
    [DUR, 700, 437, 0],
  ]),
  create(stage, lang): SceneRuntime {
    stage.innerHTML = html(lang);
    const nl = lang === "nl";
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const qa = <E extends HTMLElement>(s: string) => [...stage.querySelectorAll<E>(s)];
    const time = q("[data-time]"), n0 = q("[data-n0]"), n1 = q("[data-n1]"), nowLine = q("[data-nowline]"), nowLab = q("[data-nowlab]");
    const bars = SHIFTS.map((_, k) => q(`[data-bar="${k}"]`));
    const segs = qa("[data-seg]"), covs = qa("[data-cov]"), badges = qa("[data-q]"), panel = q("[data-panel]");
    const page = q("[data-page]"), weekCard = q("[data-weekcard]"), detail = q("[data-detail]"), dcols = qa("[data-dcol]"), drows = qa("[data-drow]");
    const detH = detail.offsetHeight;

    const pointer = pointerLayer(stage, [760, 300], [
      { t0: 0.6, t1: 1.4, x: 700, y: 262 },
      { t0: 7.0, t1: 8.3, x: 24 + 22 + 4 * 141 + 60, y: 607 + 52 + 40 }, // Friday in the week
    ], [T.clickDay]);
    // a bar's text: scheduled, clocked in, or done
    const barState = (s: Sh, now: number) => (s.outAt !== undefined && now >= s.outAt ? "done" : now >= s.inAt ? "act" : "plan");

    return {
      update(rt) {
        const t = Math.max(0, (rt - S) / K);
        const now = START + ease(prog(t, T.lapse0, T.lapse1)) * (END - START);
        setText(time, hhmm(now));
        let active = 0, coming = 0;
        SHIFTS.forEach((s, k) => {
          const st = barState(s, now);
          if (st === "act") active++;
          if (st === "plan") coming++;
          const el = bars[k];
          if (el.dataset.s !== st) {
            el.dataset.s = st;
            el.className = `abs o-bar ${st === "act" ? "" : st}`;
            const range = `${hhmm(s.start)}–${hhmm(s.end)}`;
            el.innerHTML = `<b>${range}</b>${st === "act" ? `${nl ? "sinds" : "since"} ${hhmm(s.inAt)}` : st === "done" ? `${nl ? "klaar, uit" : "done, out"} ${hhmm(s.outAt!)}` : nl ? "ingepland" : "scheduled"}`;
          }
        });
        setText(n0, String(active));
        setText(n1, String(coming));
        const x = xOf(now);
        nowLine.style.left = `${x}px`;
        nowLab.style.left = `${x}px`;
        setText(nowLab, `${nl ? "nu" : "now"} ${hhmm(now)}`);

        // the week's cover fills in, day by day
        segs.forEach((u) => {
          const [d, dp, sg] = u.dataset.seg!.split("-");
          const k = ease(prog(t, T.week + Number(d) * 0.14 + Number(dp) * 0.05 + (sg === "o" ? 0.3 : Number(sg) * 0.03), T.week + Number(d) * 0.14 + Number(dp) * 0.05 + (sg === "o" ? 0.3 : Number(sg) * 0.03) + 0.4));
          if (sg === "o") u.style.opacity = String(k);
          else u.style.transform = `scaleX(${k})`;
        });
        covs.forEach((e) => (e.style.opacity = String(ease(prog(t, T.week + Number(e.dataset.cov) * 0.14 + 0.35, T.week + Number(e.dataset.cov) * 0.14 + 0.7)))));

        // a click on a day: the page scrolls down and the day opens under the week, the shifts per department with who is on them
        page.style.transform = `translate3d(0,${-SCROLL * ease(prog(t, T.scroll0, T.scroll1))}px,0)`;
        const dk = ease(prog(t, T.detail0, T.detail0 + 0.7));
        weekCard.style.height = `${181 + (detH + 36) * dk}px`;
        detail.style.opacity = String(ease(prog(t, T.detail0 + 0.2, T.detail0 + 0.7)));
        dcols.forEach((e) => e.classList.toggle("sel", e.dataset.dcol === "4" && t >= T.clickDay));
        drows.forEach((e, i) => { const k = ease(prog(t, T.detail0 + 0.5 + i * 0.1, T.detail0 + 1.0 + i * 0.1)); e.style.opacity = String(k); e.style.transform = `translateY(${(1 - k) * 8}px)`; });

        // what waits for the manager
        const pk = ease(prog(t, T.panel, T.panel + 0.6));
        void panel;
        badges.forEach((b) => (b.style.opacity = String(pk)));
        badges.forEach((b, i) => setText(b, String(Math.round(Number(b.dataset.n) * ease(prog(t, T.panel + i * 0.1, T.panel + 0.9 + i * 0.1))))));
        pointer(t);
      },
    };
  },
};

export default def;

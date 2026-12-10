// Live scene "Overzicht": the admin's today page (labels and layout from the app). The day runs as a time-lapse: shifts
// go from scheduled to clocked in to done, the counters follow, then the week's cover and what waits for the manager.
import { adminNav, camKeys } from "./admin-kit";
import { ease, pointerLayer, prog, setText, type Lang, type SceneDef, type SceneRuntime } from "./kit";

const DUR = 12.6; // scene time
const S = 1.4;
const K = 1.15;
const T = { lapse0: 1.0, lapse1: 6.0, week: 7.0, panel: 8.8, clickWeek: 7.6, clickPanel: 10.4 };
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
  h += `<div class="abs p-card" style="left:24px;top:74px;width:1030px;height:512px">${c}</div>`;

  // the week
  let w = `<div class="abs p-caps" style="left:22px;top:24px">${t("Deze week", "This week")}</div>
    <div class="abs" style="right:22px;top:23px;font-size:12.5px;color:var(--ink2)">${t("week 47, 16 t/m 22 november", "week 47, 16 to 22 November")}</div>
    <div class="abs" style="left:22px;top:43px;width:988px;height:2px;background:var(--ink)"></div>`;
  days.forEach((d, i) => {
    w += `<div class="abs o-day" style="left:${22 + i * 141}px;top:52px;width:141px;height:100px"><b>${i === 3 ? '<i style="display:inline-block;width:7px;height:7px;background:#c9a227;transform:rotate(45deg);margin-right:7px;vertical-align:2px"></i>' : ""}${d} <span>${16 + i}</span></b>
      ${[0, 1, 2].map((dp) => `<div class="o-seg" style="--dc:${DC[dp]};margin-top:${dp === 0 ? 9 : 0}px"><i></i><div>${Array.from({ length: WEEK[dp][i][0] }, (_, sgi) => `<u data-seg="${i}-${dp}-${sgi}"></u>`).join("")}${WEEK[dp][i][1] ? `<u class="open" data-seg="${i}-${dp}-o" style="transform:none;opacity:0"></u>` : ""}</div></div>`).join("")}
      <div class="o-cov${i === 4 || i === 6 ? " r" : ""}" data-cov="${i}" style="margin-top:14px;opacity:0">${i === 4 || i === 6 ? t("1 open", "1 open") : t("gedekt", "covered")}</div></div>`;
  });
  h += `<div class="abs p-card" style="left:24px;top:607px;width:1030px;height:181px">${w}</div>`;

  // the panel on the right
  const q = (label: string, sub: string, n: number, i: number) => `<div class="o-q">${sub ? `<div>${label}<span>${sub}</span></div>` : label}<i data-q="${i}" data-n="${n}">0</i></div>`;
  h += `<div class="abs p-card" style="left:1069px;top:74px;width:307px;height:596px;padding:19px 20px"><div data-panel>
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
  return h;
}

const def: SceneDef = {
  w: 1400,
  h: 875,
  duration: S + DUR * K,
  zoomTarget: 0.6,
  maxZoom: 3,
  camera: camKeys(S, K, [
    [-9, 700, 437, 0],
    [-1.0, 700, 437, 0], // the start is the still: the whole screen
    [1.0, 640, 330, 1], // the timeline
    [6.2, 640, 330, 1],
    [7.4, 540, 690, 1], // this week's cover
    [8.8, 540, 690, 1],
    [9.9, 1180, 330, 1], // what waits for the manager
    [11.8, 1180, 330, 1],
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

    const pointer = pointerLayer(stage, [760, 300], [
      { t0: 0.6, t1: 1.4, x: 700, y: 262 },
      { t0: 6.4, t1: 7.5, x: 24 + 22 + 4 * 141 + 40, y: 607 + 52 + 100 },
      { t0: 9.2, t1: 10.3, x: 1069 + 120, y: 74 + 19 + 48 },
    ], [T.clickWeek, T.clickPanel]);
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

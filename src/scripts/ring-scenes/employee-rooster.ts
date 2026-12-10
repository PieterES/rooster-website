// Live scene "Je rooster": the employee's own schedule on a phone (labels copied from the app). The page
// scrolls to the week, a shift opens its sheet (briefing, colleagues that day, swap / give away / report
// sick), then an open shift is requested. A pure function of t, drawn at the screen's refresh rate.
import { clamp, ease, easeOut, fmtH, pointerLayer, prog, setText, type Lang, type SceneDef, type SceneRuntime } from "./kit";

const DUR = 13.8;
const TOP = 58; // height of the app bar
const NAVH = 58; // height of the bottom navigation

const icon = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const lock = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" style="display:inline-block;vertical-align:-1px;margin-left:6px;opacity:.7"><rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;

function html(lang: Lang) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const row = (d1: string, d2: string, a: string, b: string, time: string, extra = "", id = "") =>
    `<div class="e-row" ${id}><div class="dy">${d1}<b>${d2}</b></div><div class="sl">${a}<span>${b}${extra}</span></div><div class="tm">${time}</div></div>`;
  const wk = (d1: string, d2: string, a: string, b: string, time: string, extra = "", id = "") =>
    `<div class="e-row" ${id}><div class="dy">${d1}<b>${d2}</b></div><div class="sl">${a}${extra}<span>${b}</span></div><div class="tm">${time}</div><div class="ch">⌄</div></div>`;
  const D = nl ? ["MA", "DI", "WO", "DO", "VR", "ZA", "ZO"] : ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  return `
  <div class="abs e-top"><span class="logo">Gedekt</span><span class="venue">De Gouden Lepel</span>${icon('<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>')}</div>
  <div class="abs e-scroll"><div class="e-page" data-page>
    <div class="e-card">
      <div class="e-kick">◆ ${t("Jouw rooster", "Your schedule")}</div>
      <h1 class="e-h1 rs-disp">${t("Donderdag 19 november", "Thursday 19 November")}</h1>
      <div class="e-dbl"><i></i></div>
      <p class="e-intro">${t("Bekijk je eigen rooster en dat van het team, per dag, week of maand.", "See your own schedule and the team's, by day, week or month.")}</p>
      ${row(t("NU", "NOW"), t("bezig", "on"), "Bediening", "Diner", "17:00–23:00")}
      ${row(D[4], "20", "Bediening", "Diner", "17:00–23:00")}
      ${row(D[0], "23", "Bediening", "Diner", "17:00–23:00")}
      <div class="e-week"><div class="arr">‹</div><div class="mid"><b>Week 47</b><p>${t("16 t/m 22 november", "16 to 22 November")}</p><u>${t("Tik voor maand", "Tap for month")}</u></div><div class="arr">›</div></div>
      <div class="e-dash"><i></i><i></i><i></i><i class="on"></i><i></i><i class="far"></i><i class="far"></i></div>
      <div class="e-cap" data-worked><span>${t("Deze week gewerkt", "Worked this week")}</span><span data-wh></span></div>
      <div class="e-prog"><i data-wbar></i></div>
      <div class="e-list">
        ${wk(D[0], "16", "Bediening", "Lunch", "11:00–15:30")}
        ${wk(D[1], "17", "Bediening", "Diner", "17:00–23:00", lock)}
        ${wk(D[2], "18", "Bediening", "Middag", "14:30–20:30")}
        ${wk(t("NU", "NOW"), t("bezig", "on"), "Bediening", "Diner", "17:00–23:00", "", 'data-do')}
        ${wk(D[4], "20", "Bediening", "Diner", "17:00–23:00")}
      </div>
      <div class="e-sec" data-open>
        <div class="e-cap"><span>${t("Open diensten", "Open shifts")}</span><span></span></div>
        <div class="e-list">
          <div class="e-row" data-sat><div class="dy">${D[5]}<b>21</b></div><div class="sl op">Bediening<span>Lunch · <span class="open" data-reqd style="display:inline">open</span></span></div><div class="tm">11:00–15:30</div></div>
          <div class="e-row"><div class="dy">${D[6]}<b>22</b></div><div class="sl op">Bediening<span>Diner · <span class="open" style="display:inline">open</span></span></div><div class="tm">17:00–23:00</div></div>
        </div>
      </div>
      <span class="e-cal" data-cal>${t("Zet in je agenda", "Add to your calendar")}</span>
    </div>
  </div></div>
  <div class="abs e-nav"><div class="on">${icon('<rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>')}${t("Rooster", "Schedule")}</div><div>${icon('<path d="M5 12.5l4.5 4.5L19 7.5"/>')}${t("Beschikbaar", "Available")}</div><div>${icon('<path d="M7 7h12l-3-3M17 17H5l3 3"/>')}${t("Ruilen", "Swap")}</div><div>${icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')}${t("Klokken", "Clock")}</div><div>${icon('<path d="M4 7h16M4 12h16M4 17h16"/>')}${t("Meer", "More")}</div></div>

  <div class="abs e-scrim" data-scrim></div>
  <div class="abs e-sheet" data-sheet-a><div class="grab"></div>
    <div class="cap">${t("Donderdag 19 november", "Thursday 19 November")}</div><h3 class="rs-disp">Diner</h3>
    <div class="e-kv"><span>${t("Tijd", "Time")}</span><b>17:00–23:00</b></div><div class="e-kv"><span>${t("Afdeling", "Department")}</span><b>Bediening</b></div>
    <div class="e-note">${t("Vanavond 38 reserveringen, vol vanaf 19:00. Dagschotel: kabeljauw. De allergenenlijst ligt bij de pas.", "Tonight 38 bookings, full from 19:00. Dish of the day: cod. The allergen list is at the pass.")}</div>
    <div class="e-mates"><div class="cap2">${t("Collega's die dag", "Colleagues that day")}</div>
      <div class="li" data-li><b>Sophie Janssen</b><span>17:00–23:00</span></div><div class="li" data-li><b>Vera Hoekstra</b><span>17:00–23:00</span></div><div class="li" data-li><b>Roos Vermeer</b><span>16:00–22:00</span></div></div>
    <div class="e-btns"><div class="e-b">${t("Ruilen", "Swap")}</div><div class="e-b">${t("Weggeven", "Give away")}</div><div class="e-b red">${t("Ziek melden", "Report sick")}</div></div>
  </div>
  <div class="abs e-sheet" data-sheet-b><div class="grab"></div>
    <div class="cap">${t("Zaterdag 21 november", "Saturday 21 November")}</div><h3 class="rs-disp">Lunch</h3>
    <p style="font-size:15px;color:#566170;margin-bottom:16px">11:00–15:30</p>
    <div style="position:relative;height:96px">
      <div data-ask style="position:absolute;inset:0"><div class="e-b pri" data-req style="height:46px;font-size:16px">${t("Aanvragen", "Request")}</div></div>
      <div data-asked style="position:absolute;inset:0;opacity:0"><p style="font-size:14.5px;font-weight:700;margin-bottom:12px;line-height:1.35">${t("Je hebt deze dienst aangevraagd. Je leidinggevende beslist.", "You requested this shift. Your manager decides.")}</p><div class="e-b" style="height:42px">${t("Intrekken", "Withdraw")}</div></div>
    </div>
  </div>`;
}

const def: SceneDef = {
  w: 390,
  h: 843,
  duration: DUR,
  zoomTarget: 0.6,
  maxZoom: 1,
  camera: [
    [0, 195, 421, 0],
    [1.0, 195, 421, 0],
    [1.8, 195, 360, 1],
    [3.0, 195, 420, 1],
    [3.7, 195, 610, 1],
    [6.0, 195, 610, 1],
    [6.7, 195, 380, 1],
    [8.3, 195, 420, 1],
    [8.9, 195, 650, 1],
    [11.0, 195, 650, 1],
    [11.7, 195, 420, 1],
    [12.8, 195, 520, 1],
    [13.4, 195, 421, 0],
    [DUR, 195, 421, 0],
  ],
  create(stage, lang): SceneRuntime {
    stage.innerHTML = html(lang);
    const nl = lang === "nl";
    const q = <T extends HTMLElement>(s: string) => stage.querySelector<T>(s)!;
    const scroll = q(".e-scroll"), page = q("[data-page]");
    const scrim = q("[data-scrim]"), sa = q("[data-sheet-a]"), sb = q("[data-sheet-b]");
    const wbar = q("[data-wbar]"), wh = q("[data-wh]");
    const lis = [...stage.querySelectorAll<HTMLElement>("[data-li]")];
    const ask = q("[data-ask]"), asked = q("[data-asked]"), reqd = q("[data-reqd]");

    // measure once: where things sit on the page and how far it can scroll
    const view = scroll.clientHeight;
    const maxScroll = Math.max(0, page.offsetHeight - view);
    const top = (el: HTMLElement) => {
      let y = 0;
      for (let e: HTMLElement | null = el; e && e !== page; e = e.offsetParent as HTMLElement | null) y += e.offsetTop;
      return y;
    };
    const S1 = clamp(top(q("[data-worked]")) - 150, 0, maxScroll);
    const S2 = clamp(top(q("[data-open]")) - 120, 0, maxScroll);
    const S3 = maxScroll;
    const screenY = (el: HTMLElement, s: number) => TOP + top(el) - s + el.offsetHeight / 2;
    const doY = screenY(q("[data-do]"), S1);
    const satY = screenY(q("[data-sat]"), S2);
    const calY = screenY(q("[data-cal]"), S3);
    const req = sb.querySelector<HTMLElement>("[data-req]")!;
    let reqY = req.offsetHeight / 2;
    for (let e: HTMLElement | null = req; e && e !== stage; e = e.offsetParent as HTMLElement | null) reqY += e.offsetTop;

    const pointer = pointerLayer(stage, [300, 720], [
      { t0: 2.4, t1: 3.2, x: 210, y: doY },
      { t0: 5.4, t1: 6.1, x: 195, y: 150 },
      { t0: 7.6, t1: 8.3, x: 210, y: satY },
      { t0: 9.0, t1: 9.7, x: 195, y: reqY },
      { t0: 10.4, t1: 10.9, x: 195, y: 150 },
      { t0: 11.5, t1: 12.3, x: 195, y: calY },
    ], [3.4, 6.3, 8.4, 9.8, 11.0, 12.9]);

    const sheet = (el: HTMLElement, open: number, close: number, t: number) => {
      const p = easeOut(prog(t, open, open + 0.5)) - ease(prog(t, close, close + 0.4));
      el.style.transform = `translateY(${(1 - p) * 105}%)`;
      return p;
    };
    const cal = q("[data-cal]");

    return {
      update(t) {
        // page scroll: down to the week, to the open shifts, to the calendar link
        const s = S1 * ease(prog(t, 0.8, 2.1)) + (S2 - S1) * ease(prog(t, 7.0, 7.9)) + (S3 - S2) * ease(prog(t, 11.5, 12.3));
        page.style.transform = `translate3d(0,${-s}px,0)`;

        const wp = ease(prog(t, 1.3, 2.3));
        wbar.style.width = `${(22.5 / 38) * 100 * wp}%`;
        setText(wh, `${fmtH(22.5 * wp, lang)} / 38 ${nl ? "u" : "h"}`);

        const pa = sheet(sa, 3.4, 6.4, t);
        const pb = sheet(sb, 8.4, 11.0, t);
        scrim.style.opacity = String(Math.max(pa, pb));
        lis.forEach((li, i) => {
          const k = prog(t, 4.0 + i * 0.2, 4.4 + i * 0.2);
          li.style.opacity = String(k);
          li.style.transform = `translateX(${(1 - k) * 14}px)`;
        });

        const a = prog(t, 9.8, 10.05);
        ask.style.opacity = String(1 - a);
        asked.style.opacity = String(a);
        setText(reqd, t >= 9.8 ? (nl ? "aangevraagd" : "requested") : "open");
        cal.style.transform = t >= 12.9 && t < 13.15 ? "scale(.94)" : "none";
        pointer(t);
      },
    };
  },
};

export default def;

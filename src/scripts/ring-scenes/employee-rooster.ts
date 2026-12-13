// Live scene "Je rooster": the employee's own schedule (labels copied from the app). This week as diamonds, an
// upcoming shift folds open (briefing, swap / give away / report sick), then a day in the week opens to show who
// else works. A pure function of t, drawn at the screen's refresh rate.
import { clamp, ease, fmtH, pointerLayer, prog, scrollTable, setText, type Lang, type SceneDef, type SceneRuntime } from "./kit";
import { frame, icon, ICON, shell, shiftRow, STAGE_H, STAGE_W, weekCycle } from "./employee-shell";

const DUR = 13.8;
const T = { row: 2.6, down: 5.2, day: 7.4, end: 10.4, cal: 12.4 };

function html(lang: Lang) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const D = nl ? ["MA", "DI", "WO", "DO", "VR", "ZA", "ZO"] : ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const lock = icon(ICON.lock);
  const week = ["in", "in", "in", "in today", "in", "", ""];
  const day = (d: number, n: number, shift: string, time: string, extra = "", attr = "") =>
    `<div class="pa-day" ${attr}><div class="dy">${D[d]}<b>${n}</b></div><div class="sl${shift ? "" : " none"}">${shift ? `<b>Bediening${extra}</b><span>${shift}</span>` : ""}</div><div class="rt">${time}${icon(ICON.right)}</div></div>`;
  const card = (name: string, time: string, who: string) => `<div class="pa-card"><b>${name}</b><span>${who}</span><em>${time}</em></div>`;

  const content = `
    <h2 class="pa-h2 rs-disp">${t("Deze week", "This week")}</h2>
    <div class="pa-week7">${D.map((d, i) => `<div class="${week[i]}">${d}<i></i></div>`).join("")}</div>
    <p class="pa-dayline">${t("Donderdag 19 nov: Bediening, Diner 17:00–23:00", "Thursday 19 Nov: Bediening, Diner 17:00–23:00")}</p>
    <div class="pa-rule"></div>
    <h2 class="pa-h2 rs-disp" style="margin-top:16px">${t("Komende diensten", "Upcoming shifts")}</h2>
    ${shiftRow({ day: D[4], num: 20, name: "Bediening, Diner", lines: ["17:00–23:00"], attr: "data-shift" })}
    <div class="pa-fold" data-fold><div>
      <div class="pa-note">${t("Vanavond 38 reserveringen, vol vanaf 19:00. Dagschotel: kabeljauw.", "38 bookings tonight, full from 19:00. Dish of the day: cod.")}</div>
      <div class="pa-btns" style="margin-top:10px"><div class="pa-btn">${t("Ruilen", "Swap")}</div><div class="pa-btn">${t("Weggeven", "Give away")}</div><div class="pa-btn link">${t("Ziek melden", "Report sick")}</div></div>
    </div></div>
    ${shiftRow({ day: D[0], num: 23, name: "Bediening, Diner", lines: ["17:00–23:00"] })}
    ${shiftRow({ day: D[1], num: 24, name: "Bediening, Lunch", lines: ["11:00–15:30"] })}
    ${weekCycle("Week 47", t("16 t/m 22 november", "16 to 22 November"), t("Tik voor maand", "Tap for month"))}
    <div class="pa-caps"><span>${t("Deze week gewerkt", "Worked this week")}</span><span data-wh></span></div>
    <div class="pa-meter"><i data-wbar></i></div>
    ${day(0, 16, "Lunch", "11:00–15:30")}
    ${day(1, 17, "Diner", "17:00–23:00", lock)}
    ${day(2, 18, "Middag", "14:30–20:30")}
    ${day(3, 19, "Diner", "17:00–23:00")}
    ${day(4, 20, "Diner", "17:00–23:00", "", "data-day")}
    <div class="pa-fold" data-dayfold><div>
      <div class="pa-dept"><i></i>Bediening</div>
      <div data-li>${card("Diner", "17:00–23:00", "Sophie J., Vera H.")}</div>
      <div data-li>${card("Middag", "16:00–22:00", "Roos V.")}</div>
      <div class="pa-dept"><i></i>Bar</div>
      <div data-li>${card("Avond", "17:00–23:30", "Mila P.")}</div>
    </div></div>
    ${day(5, 21, "", "")}
    ${day(6, 22, "", "")}
    <span class="pa-agenda" data-cal>${t("Zet in je agenda", "Add to your calendar")}</span>`;
  return shell(lang, { title: t("Donderdag 19 november", "Thursday 19 November"), on: 0, content });
}

const def: SceneDef = {
  w: STAGE_W,
  h: STAGE_H,
  duration: DUR,
  zoomTarget: 0.6,
  maxZoom: 1,
  camera: [[0, 195, 421, 0], [DUR, 195, 421, 0]],
  create(stage, lang): SceneRuntime {
    stage.innerHTML = html(lang);
    const nl = lang === "nl";
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const f = frame(stage);
    const fold = q("[data-fold]"), dayfold = q("[data-dayfold]"), wbar = q("[data-wbar]"), wh = q("[data-wh]"), cal = q("[data-cal]");
    const shift = q("[data-shift]"), day = q("[data-day]");
    const lis = [...stage.querySelectorAll<HTMLElement>("[data-li]")];

    const H1 = (fold.firstElementChild as HTMLElement).offsetHeight;
    const H2 = (dayfold.firstElementChild as HTMLElement).offsetHeight;
    const applyHeights = (t: number) => {
      fold.style.height = `${ease(prog(t, T.row, T.row + 0.4)) * H1}px`;
      dayfold.style.height = `${ease(prog(t, T.day, T.day + 0.45)) * H2}px`;
    };
    // measured with both folds as they are at the moment each target is used
    applyHeights(T.down);
    const S1 = Math.max(0, f.top(shift) - 190);
    const S2 = Math.max(0, f.top(day) - 190);
    applyHeights(DUR);
    const S3 = 9999;
    const sAt = scrollTable(DUR, f.page, f.view, applyHeights, (t) => S1 * ease(prog(t, 0.8, 1.8)) + (S2 - S1) * ease(prog(t, T.down, T.down + 1.4)) + (S3 - S2) * ease(prog(t, T.end, T.end + 2.4)));
    applyHeights(T.row - 0.1);
    const shiftY = f.screenY(shift, sAt(T.row));
    applyHeights(T.day - 0.1);
    const dayY = f.screenY(day, sAt(T.day));
    applyHeights(DUR);
    const calY = f.screenY(cal, sAt(T.cal));
    applyHeights(0);

    const pointer = pointerLayer(stage, [300, 720], [
      { t0: 1.7, t1: 2.5, x: 200, y: shiftY },
      { t0: 6.4, t1: 7.2, x: 200, y: dayY },
      { t0: 11.4, t1: 12.2, x: 195, y: clamp(calY, 0, 770) },
    ], [T.row, T.day, T.cal]);

    return {
      update(t) {
        applyHeights(t);
        f.scroll(sAt(t));
        shift.classList.toggle("open", t >= T.row);
        day.classList.toggle("open", t >= T.day);
        const wp = ease(prog(t, T.down + 0.3, T.down + 1.6));
        wbar.style.width = `${(22.5 / 38) * 100 * wp}%`;
        setText(wh, `${fmtH(22.5 * wp, lang)} / 38 ${nl ? "u" : "h"}`);
        lis.forEach((li, i) => {
          const k = prog(t, T.day + 0.25 + i * 0.18, T.day + 0.65 + i * 0.18);
          li.style.opacity = String(k);
          li.style.transform = `translateX(${(1 - k) * 14}px)`;
        });
        cal.style.transform = t >= T.cal && t < T.cal + 0.25 ? "scale(.94)" : "none";
        pointer(t);
      },
    };
  },
};

export default def;

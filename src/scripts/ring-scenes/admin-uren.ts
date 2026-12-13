// Live scene "Uren": the admin's day of hours, planned next to clocked (labels and layout from the app). A shift without
// a clock-in is opened in the panel, its times are filled in and saved: the row and the counters update.
import { adminNav, camKeys } from "./admin-kit";
import { ease, pointerLayer, prog, setText, type Lang, type SceneDef, type SceneRuntime } from "./kit";

const DUR = 12.6;
const S = 1.4;
const K = 1.15;
const T = { pick: 2.4, inClick: 4.0, outClick: 5.4, noteType: 6.6, save: 9.0 };
const DC = { bar: "#8c2f39", bed: "#1f5a4a", keu: "#35485c" };

interface R { name: string; sub: string; dept: string; plan: string; clock: string; brk: string; worked: string; diff: string; status: string; ok: boolean }

function rows(lang: Lang): R[] {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const OK = t("Klopt", "OK"), LATE = t("15 min te laat", "15 min late"), NO = t("Niet ingecheckt", "No clock-in");
  return [
    { name: "Joost Hendriks", sub: "Prep, Kok", dept: DC.keu, plan: "08:00–14:00", clock: "08:00–13:45", brk: "0:30", worked: "5:15", diff: "-0:15", status: OK, ok: true },
    { name: "Daan Smits", sub: "Lunch, Sous-Chef", dept: DC.keu, plan: "10:30–16:00", clock: "–", brk: "–", worked: "–", diff: "–", status: NO, ok: false },
    { name: "Lars van den Berg", sub: "Lunch, Ober", dept: DC.bed, plan: "11:00–15:30", clock: "–", brk: "–", worked: "–", diff: "–", status: NO, ok: false },
    { name: "Lisa Kuiper", sub: "Middag, Bartender", dept: DC.bar, plan: "12:00–18:00", clock: "12:15–18:00", brk: "0:30", worked: "5:15", diff: "-0:15", status: LATE, ok: false },
    { name: "Roos Vermeer", sub: "Middag, Ober", dept: DC.bed, plan: "14:30–20:00", clock: "14:30–19:45", brk: "0:30", worked: "4:45", diff: "-0:15", status: OK, ok: true },
    { name: "Emma de Wit", sub: "Diner, Chef de Cuisine", dept: DC.keu, plan: "15:00–23:00", clock: "15:15–23:00", brk: "0:30", worked: "7:15", diff: "-0:15", status: LATE, ok: false },
    { name: "Vera Hoekstra", sub: "Diner, Hoofdober", dept: DC.bed, plan: "17:00–23:00", clock: "17:15–23:00", brk: "0:30", worked: "5:15", diff: "-0:15", status: LATE, ok: false },
    { name: "Thomas Bakker", sub: "Avond, Barchef", dept: DC.bar, plan: "17:00–23:30", clock: "17:00–23:15", brk: "0:30", worked: "5:45", diff: "-0:15", status: OK, ok: true },
  ];
}
const ROW_TOP = 173;
const ROW_H = 52;
const COLS = [254, 393, 531, 612, 700, 787];

function html(lang: Lang, R: R[]) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  let h = adminNav(lang, "hours", 10);
  let c = `<div class="abs p-kick" style="left:22px;top:19px">◆ ${t("Geklokt", "Clocked")}</div>
    <div class="abs p-h1 rs-disp" style="left:22px;top:30px;font-size:36px">${t("Uren", "Hours")}</div>
    <div class="abs u-day" style="left:123px;top:30px"><b>${t("Dag", "Day")}</b><div class="u-nav">‹</div><div class="u-date">▢ ${t("Woensdag 18 november", "Wednesday 18 November")}</div><div class="u-nav">›</div></div>
    <div class="abs o-stat" style="left:390px;top:32px;width:96px"><b>${t("Gepland", "Scheduled")}</b><span>48:00 u</span></div>
    <div class="abs o-stat" style="left:502px;top:32px;width:96px"><b>${t("Geklokt", "Clocked")}</b><span data-clocked>${t("6 van 8", "6 of 8")}</span></div>
    <div class="abs u-btn" style="right:164px;top:32px">${t("Correcties", "Corrections")} <i>1</i></div><div class="abs u-btn dk" style="right:22px;top:32px">${t("Uren toevoegen", "Add hours")}</div>
    <div class="abs p-dbl" style="left:22px;top:81px;width:988px"><i></i></div>
    <p class="abs" style="left:22px;top:101px;font-size:13px;color:var(--ink2)">${t("Per dag wie er gepland stond en wanneer die in- en uitklokte. Klik op een regel om hem aan te passen.", "Per day who was scheduled and when they clocked in and out. Click a row to change it.")}</p>
    <p class="abs" style="left:22px;top:128px;width:900px;font-size:12px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t("Klokken met de telefoon: aan · afronden op het kwartier: inklokken naar boven, uitklokken naar beneden · dienstherinnering om 06:00 · uitklokformulier: 3 vragen", "Phone clocking: on · rounding to the quarter hour: clock-in up, clock-out down · shift reminder at 06:00 · clock-out form: 3 questions")}</p>
    <span class="abs" style="right:22px;top:127px;font-size:13px;font-weight:600;text-decoration:underline;text-underline-offset:3px">${t("Wijzigen", "Change")}</span>
    ${[[t("Wie en dienst", "Who and shift"), 25], [t("Gepland", "Scheduled"), COLS[0]], [t("Geklokt", "Clocked"), COLS[1]], [t("Pauze", "Break"), COLS[2]], [t("Gewerkt", "Worked"), COLS[3]], [t("Verschil", "Difference"), COLS[4]], ["Status", COLS[5]]].map(([l, x]) => `<span class="abs m-th" style="left:${x}px;top:156px">${l}</span>`).join("")}
    <div class="abs" style="left:22px;top:171px;width:988px;height:2px;background:var(--ink)"></div>`;
  R.forEach((r, i) => {
    const y = ROW_TOP + i * ROW_H;
    c += `<div class="abs u-row" data-u="${i}" style="left:22px;top:${y}px;width:988px;height:${ROW_H}px">
      <div class="u-who"><b style="color:${r.dept}">${r.name}</b><span>${r.sub}</span></div>
      <span class="u-c" style="left:${COLS[0] - 22}px">${r.plan}</span><span class="u-c" data-cell="${i}-0" style="left:${COLS[1] - 22}px">${r.clock}</span><span class="u-c" data-cell="${i}-1" style="left:${COLS[2] - 22}px">${r.brk}</span>
      <span class="u-c" data-cell="${i}-2" style="left:${COLS[3] - 22}px">${r.worked}</span><span class="u-c" data-cell="${i}-3" style="left:${COLS[4] - 22}px">${r.diff}</span>
      <span class="u-c u-st ${r.ok ? "ok" : "bad"}" data-cell="${i}-4" style="left:${COLS[5] - 22}px">${r.status}</span><span class="u-c" style="left:976px;color:var(--ink2)">›</span></div>`;
  });
  h += `<div class="abs p-card a-head" style="left:24px;top:74px;width:1030px;height:614px">${c}</div>`;

  h += `<div class="abs p-card pn-u" data-panel data-pn style="left:1069px;top:74px;width:307px;height:132px;padding:18px 20px">
    <div data-help><div style="display:flex;align-items:center;gap:10px"><i style="width:9px;height:9px;background:#c9a227;transform:rotate(45deg)"></i><span class="rs-disp" style="font-size:19px;font-weight:600">${nl ? "Uren" : "Hours"}</span></div>
      <div style="height:1.5px;background:#8a6d12;margin:8px 0 12px"></div><p style="font-size:13px;line-height:1.45;color:var(--ink2)">${t("Klik op een dienst om de geklokte tijden te bekijken of aan te passen, of om uren in te vullen voor iemand die niet heeft geklokt.", "Click a shift to see or change the clocked times, or to fill in hours for someone who didn't clock.")}</p></div>
    <div class="abs a-layer" data-form style="padding:20px;opacity:0">
      <h3 class="rs-disp" style="font-size:22px;line-height:1.1">Daan, Lunch</h3>
      <p class="k-field opt" style="margin-top:16px">${t("Medewerker", "Employee")}</p><div class="k-sel opt">Daan Smits</div>
      <p class="k-field opt" style="margin-top:12px">${t("Datum", "Date")}</p><div class="k-sel opt">18-11-2026</div>
      <div style="display:flex;gap:10px;margin-top:12px"><div style="flex:1"><p class="k-field">${t("Inchecken", "Clock in")}</p><div class="k-sel" data-tin>--:--</div></div><div style="flex:1"><p class="k-field">${t("Uitchecken", "Clock out")}</p><div class="k-sel" data-tout>--:--</div></div></div>
      <p class="k-field" style="margin-top:12px">${t("Notitie (optioneel - zichtbaar voor medewerker)", "Note (optional - shown to employee)")}</p>
      <div class="k-ta" style="min-height:64px"><span class="ph" data-ph>${t("bijv. Extra dienst gewerkt ter vervanging van zieke collega", "e.g. Worked extra shift covering for sick colleague")}</span><span data-note></span><i data-ncaret style="opacity:0"></i></div>
      <div style="display:flex;gap:8px;margin-top:16px;justify-content:flex-end"><div class="v-bt" style="flex:none;width:96px">${t("Annuleren", "Cancel")}</div><div class="v-bt dk" data-save style="flex:none;width:96px">${t("Opslaan", "Save")}</div></div>
    </div></div>`;
  return h;
}

const def: SceneDef = {
  w: 1400,
  h: 875,
  duration: S + DUR * K,
  zoomTarget: 0.45,
  maxZoom: 3,
  // The camera stays on the table: on a narrow card the form pops up over it (see the .pn-u rule).
  camera: camKeys(S, K, [
    [-9, 700, 437, 0],
    [-1.0, 700, 437, 0], // the start is the still: the whole screen
    [1.0, 400, 330, 1],
    [9.6, 400, 330, 1],
    [10.8, 600, 330, 1], // the saved row, with its new status
    [DUR - 1.8, 600, 330, 1],
    [DUR, 700, 437, 0],
  ]),
  create(stage, lang): SceneRuntime {
    const R = rows(lang);
    stage.innerHTML = html(lang, R);
    const nl = lang === "nl";
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const rowEls = R.map((_, i) => q(`[data-u="${i}"]`));
    const cam = stage.dataset.cam === "1";
    const panel = q("[data-panel]"), help = q("[data-help]"), form = q("[data-form]"), tin = q("[data-tin]"), tout = q("[data-tout]");
    const ph = q("[data-ph]"), noteEl = q("[data-note]"), caret = q("[data-ncaret]"), save = q("[data-save]"), clocked = q("[data-clocked]");
    const cell = (i: number, k: number) => q(`[data-cell="${i}-${k}"]`);
    const NOTE = nl ? "Vergeten in te klokken." : "Forgot to clock in.";
    const posIn = (el: HTMLElement) => { let x = el.offsetWidth / 2, y = el.offsetHeight / 2; for (let e: HTMLElement | null = el; e && e !== stage; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; } return { x, y }; };
    const pIn = posIn(tin), pOut = posIn(tout), pSave = posIn(save);

    const pointer = pointerLayer(stage, [760, 300], [
      { t0: 1.3, t1: 2.2, x: 24 + 300, y: 74 + ROW_TOP + ROW_H * 1 + 26 },
      { t0: 3.2, t1: 3.9, x: pIn.x, y: pIn.y },
      { t0: 4.7, t1: 5.3, x: pOut.x, y: pOut.y },
      { t0: 8.2, t1: 8.9, x: pSave.x, y: pSave.y },
    ], [T.pick, T.inClick, T.outClick, T.save]);

    return {
      update(rt) {
        const t = Math.max(0, (rt - S) / K);
        const open = t >= T.pick && t < T.save;
        const saved = t >= T.save;
        // the panel: help text, or the form of the picked shift
        const fp = open ? ease(prog(t, T.pick, T.pick + 0.35)) : saved ? 1 - ease(prog(t, T.save + 0.1, T.save + 0.45)) : 0;
        form.style.opacity = String(cam ? 1 : fp);
        help.style.opacity = String(cam ? 0 : 1 - fp);
        panel.style.height = `${132 + fp * 396}px`;
        if (cam) { panel.style.opacity = String(fp); panel.style.transform = `translateY(${(1 - fp) * 10}px) scale(${0.97 + 0.03 * fp})`; }
        rowEls.forEach((r, i) => r.classList.toggle("sel", i === 1 && open));
        // the times are filled in, then a note
        setText(tin, t >= T.inClick ? "10:30" : "--:--");
        setText(tout, t >= T.outClick ? "16:00" : "--:--");
        const n = Math.floor((t - T.noteType) / 0.06);
        const txt = NOTE.slice(0, Math.max(0, Math.min(NOTE.length, n)));
        if (noteEl.textContent !== txt) noteEl.textContent = txt;
        ph.style.opacity = txt ? "0" : "1";
        caret.style.opacity = t >= T.noteType - 0.3 && t < T.save ? (t % 1 < 0.55 ? "1" : "0") : "0";
        save.style.transform = t >= T.save && t < T.save + 0.15 ? "scale(.96)" : "none";
        // the row after saving
        const vals = saved ? ["10:30–16:00", "0:30", "5:00", "0:00", nl ? "Klopt" : "OK"] : [R[1].clock, R[1].brk, R[1].worked, R[1].diff, R[1].status];
        vals.forEach((v, k) => setText(cell(1, k), v));
        cell(1, 4).className = `abs u-c u-st ${saved ? "ok" : "bad"}`;
        setText(clocked, saved ? (nl ? "7 van 8" : "7 of 8") : nl ? "6 van 8" : "6 of 8");
        rowEls[1].classList.toggle("flash", saved && t < T.save + 1.2);
        pointer(t);
      },
    };
  },
};

export default def;

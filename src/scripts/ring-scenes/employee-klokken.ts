// Live scene "Klokken": the employee's clock page (labels from the app). Clock in, the shift runs (time-lapse), clock out
// with the break and meal form, then a correction is asked on the shift's row.
import { clamp, ease, easeOut, pointerLayer, prog, scrollTable, setText, type Lang, type SceneDef, type SceneRuntime } from "./kit";

const DUR = 19;
const TOP = 58;
const T = { inClick: 2.2, lapse0: 3.4, lapse1: 5.4, outClick: 6.2, brk: 7.4, meal: 8.3, confirm: 9.3, rowTap: 12.6, type0: 13.9, submit: 16.2 };
const REASON = { nl: "Ik moest langer blijven: de keuken zat vol.", en: "I had to stay longer: the kitchen was full." };

const icon = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const NAV = ['<rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', '<path d="M5 12.5l4.5 4.5L19 7.5"/>', '<path d="M7 7h12l-3-3M17 17H5l3 3"/>', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', '<path d="M4 7h16M4 12h16M4 17h16"/>'];
const IN = 17 * 60 + 2; // clock-in time in minutes
const OUT = 23 * 60 + 4;
const hhmm = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(Math.floor(m) % 60).padStart(2, "0")}`;
const hm = (min: number) => `${Math.floor(min / 60)}:${String(Math.round(min) % 60).padStart(2, "0")}`;

function html(lang: Lang) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const D = nl ? ["MA", "DI", "WO", "DO", "VR", "ZA", "ZO"] : ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const row = (d: number, n: number, name: string, time: string, detail: string, hh: string, extra = "") =>
    `<div class="k-row" ${extra}><div class="dy">${D[d]}<b>${n}</b></div><div class="sl">${name}<span>${time}${detail}</span></div><div class="hh">${hh}</div></div>`;
  const nav = [t("Rooster", "Schedule"), t("Beschikbaar", "Available"), t("Ruilen", "Swap"), t("Klokken", "Clock"), t("Meer", "More")];
  const pause = (m: number) => t(`${m} min pauze`, `${m} min break`);
  return `
  <div class="abs e-top"><span class="logo">Gedekt</span><span class="venue">De Gouden Lepel</span>${icon('<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>')}</div>
  <div class="abs e-scroll"><div class="e-page" data-page style="padding-bottom:24px">
    <div class="e-card" style="padding-bottom:12px">
      <div class="e-kick">◆ ${t("Donderdag 19 november", "Thursday 19 November")}</div>
      <h1 class="e-h1 rs-disp" style="font-size:40px;margin-bottom:12px">${t("Klokken", "Clock")}</h1>
      <div class="e-dbl"><i></i></div>
      <p class="e-intro" style="margin-bottom:0">${t("Klok in en uit, en zie wat je per week en maand gewerkt hebt. Klopt iets niet? Tik op de dienst om een correctie aan te vragen.", "Clock in and out, and see what you worked per week and month. Something off? Tap the shift to ask for a correction.")}</p>
      <div class="k-time" data-time>17:02</div>
      <div class="k-state"><p data-s1>${t("Niet ingeklokt", "Not clocked in")}</p><p data-s2>Diner 17:00–23:00</p></div>
      <div class="r-grow" data-note><div class="k-note" data-notetxt style="margin-top:12px"></div></div>
      <div class="k-btn" data-btn>${t("Inklokken", "Clock in")}</div>
      <p class="k-round">${t("Afronden op het kwartier: inklokken naar boven, uitklokken naar beneden.", "Rounding to the quarter hour: clock-in rounds up, clock-out rounds down.")}</p>
      <div class="k-rule"></div>
      <div class="k-wk"><div class="arr">‹</div><div class="mid"><b>Week 47</b><p>${t("ma 16 t/m zo 22", "mon 16 to sun 22")}</p><span>${t("Deze week", "This week")}</span></div><div class="arr" style="color:#c3ced9">›</div></div>
      <div class="e-dash" style="margin:14px 0 14px"><i></i><i></i><i></i><i class="on"></i></div>
      <div class="k-list">
        <div class="r-grow" data-today>${row(3, 19, t("Bediening, Diner", "Bediening, Dinner"), "", "", "", "data-todayrow")}</div>
        ${row(1, 17, t("Bediening, Diner", "Bediening, Dinner"), "18:00–00:00", ` · ${pause(30)}`, "6:00 u".replace(" u", t(" u", " h")))}
        ${row(0, 16, t("Bediening, Lunch", "Bediening, Lunch"), "11:00–15:30", "", "4:30 " + t("u", "h"))}
      </div>
      <div class="k-tot"><span>${t("Totaal", "Total")}</span><span data-total>10:30 ${t("u", "h")}</span></div>
      <div class="r-grow" data-pend><div class="k-pend" style="margin-top:14px">${t("1 correctie wacht op goedkeuring", "1 correction awaiting approval")}</div></div>
      <p class="k-link">${t("Gewerkt zonder dienst of vergeten in te klokken? Stel hier je uren in", "Worked without a shift or forgot to clock in? Enter your hours here")}</p>
    </div>
  </div></div>
  <div class="abs e-nav">${nav.map((n, i) => `<div class="${i === 3 ? "on" : ""}">${icon(NAV[i])}${n}</div>`).join("")}</div>
  <div class="abs e-scrim" data-scrim></div>
  <div class="abs e-sheet" data-sheet><div class="grab"></div>
    <div class="cap" data-outcap>${t("Uitklokken om", "Clock out at")} 23:04</div><h3 class="rs-disp">${t("Hoe ging je dienst?", "How did your shift go?")}</h3>
    <div class="k-cap" style="color:#566170;margin-top:4px">${t("Pauze", "Break")}</div>
    <div class="k-chips">${["0:00", "0:15", "0:30", "0:45", "1:00"].map((c, i) => `<div class="k-chip mono ${i === 0 ? "on" : ""}" data-brk="${i}">${c}</div>`).join("")}<div class="k-chip">${t("Anders", "Other")}</div></div>
    <div class="k-cap" style="color:#566170">${t("Maaltijd", "Meal")}</div>
    <div class="k-chips" style="grid-template-columns:1fr 1fr"><div class="k-chip" data-yes>${t("Ja", "Yes")}</div><div class="k-chip on" data-no>${t("Nee", "No")}</div></div>
    <div class="e-btns" style="margin-top:18px"><div class="e-b">${t("Terug", "Back")}</div><div class="e-b pri" data-confirm>${t("Uitklokken", "Clock out")}</div></div>
  </div>
  <div class="abs e-scrim" data-scrim2></div>
  <div class="abs k-dialog" data-dialog>
    <h3 class="rs-disp">${t("Correctie aanvragen", "Request correction")}</h3><p class="lab">${t("do 19 · Diner", "thu 19 · Dinner")}</p>
    <div style="display:flex;gap:10px"><div style="flex:1"><p class="k-field">${t("Inchecktijd *", "Clock-in *")}</p><div class="k-sel">17:00</div></div><div style="flex:1"><p class="k-field">${t("Uitchecktijd *", "Clock-out *")}</p><div class="k-sel">23:00</div></div></div>
    <p class="k-field" style="margin-top:14px">${t("Reden *", "Reason *")}</p>
    <div class="k-ta"><span class="ph" data-ph>${t("Leg uit waarom een correctie nodig is...", "Explain why a correction is needed...")}</span><span data-reason></span><i data-rcaret></i></div>
    <div class="e-btns" style="margin-top:16px"><div class="e-b pri" data-submit style="flex:none;padding:0 16px">${t("Correctie versturen", "Submit correction")}</div><div class="e-b" style="flex:none;width:100px;border-color:transparent">${t("Annuleren", "Cancel")}</div></div>
  </div>`;
}

const def: SceneDef = {
  w: 390,
  h: 843,
  duration: DUR,
  zoomTarget: 0.6,
  maxZoom: 1,
  camera: [[0, 195, 421, 0], [DUR, 195, 421, 0]],
  create(stage, lang): SceneRuntime {
    stage.innerHTML = html(lang);
    const nl = lang === "nl";
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const qa = <E extends HTMLElement>(s: string) => [...stage.querySelectorAll<E>(s)];
    const scroll = q(".e-scroll"), page = q("[data-page]");
    const time = q("[data-time]"), s1 = q("[data-s1]"), s2 = q("[data-s2]"), btn = q("[data-btn]");
    const note = q("[data-note]"), noteTxt = q("[data-notetxt]"), today = q("[data-today]"), pend = q("[data-pend]"), total = q("[data-total]");
    const scrim = q("[data-scrim]"), sheet = q("[data-sheet]"), outcap = q("[data-outcap]");
    const scrim2 = q("[data-scrim2]"), dialog = q("[data-dialog]"), ph = q("[data-ph]"), reasonEl = q("[data-reason]"), rcaret = q("[data-rcaret]");
    const brks = qa("[data-brk]"), yes = q("[data-yes]"), no = q("[data-no]");
    const sub = (a: string) => a; void sub;

    const topIn = (el: HTMLElement, root: HTMLElement) => {
      let y = 0, x = 0;
      for (let e: HTMLElement | null = el; e && e !== root; e = e.offsetParent as HTMLElement | null) { y += e.offsetTop; x += e.offsetLeft; }
      return { x, y };
    };
    const ctr = (el: HTMLElement, root: HTMLElement) => { const p = topIn(el, root); return { x: p.x + el.offsetWidth / 2, y: p.y + el.offsetHeight / 2 }; };
    // measure with the growing blocks open: the today row (height, position) and the page's scroll range
    const view = scroll.clientHeight;
    noteTxt.textContent = `${nl ? "Uitgeklokt om" : "Clocked out at"} 23:04.`; // measured with its text in, or it comes out too short
    delete (noteTxt as HTMLElement & { _v?: string })._v;
    const grows = [today, pend, note];
    grows.forEach((g) => (g.style.height = "auto"));
    const todayH = today.offsetHeight, pendH = pend.offsetHeight, noteH = note.offsetHeight;
    const rowPos = topIn(q("[data-todayrow]"), page);
    const rowH = q("[data-todayrow]").offsetHeight;
    grows.forEach((g) => (g.style.height = ""));
    const S1 = Math.max(0, rowPos.y - 250 - noteH * 0);
    const btnC = ctr(btn, page);
    // what grows and when: the notice under the state, the shift's row, the pending-correction note
    const outStart = T.confirm + 0.3;
    const noteAt = (t: number) => {
      const on = (t >= T.inClick && t < T.inClick + 1.6) || (t >= outStart && t < T.confirm + 2.0);
      if (!on) return 0;
      const a = t >= T.confirm ? outStart : T.inClick;
      return ease(prog(t, a, a + 0.3)) * noteH;
    };
    const applyHeights = (t: number) => {
      note.style.height = `${noteAt(t)}px`;
      today.style.height = `${t >= T.inClick ? ease(prog(t, T.inClick + 0.2, T.inClick + 0.6)) * todayH : 0}px`;
      pend.style.height = `${ease(prog(t, T.submit + 0.4, T.submit + 0.9)) * pendH}px`;
    };
    const sAt = scrollTable(DUR, page, view, applyHeights, (t) => S1 * ease(prog(t, T.confirm + 0.9, T.confirm + 1.8)));
    const cd = ctr(q("[data-confirm]"), stage), c0 = ctr(brks[2], stage), cYes = ctr(yes, stage), cSubmit = ctr(q("[data-submit]"), stage);

    const pointer = pointerLayer(stage, [300, 720], [
      { t0: 1.2, t1: 2.0, x: btnC.x, y: TOP + btnC.y },
      { t0: 5.4, t1: 6.1, x: btnC.x, y: TOP + btnC.y },
      { t0: 6.7, t1: 7.3, x: c0.x, y: c0.y },
      { t0: 7.7, t1: 8.2, x: cYes.x, y: cYes.y },
      { t0: 8.6, t1: 9.2, x: cd.x, y: cd.y },
      { t0: 11.6, t1: 12.5, x: 200, y: TOP + rowPos.y + rowH / 2 - sAt(12.5) },
      { t0: 15.4, t1: 16.1, x: cSubmit.x, y: cSubmit.y },
    ], [T.inClick, T.outClick, T.brk, T.meal, T.confirm, T.rowTap, T.submit]);

    const reason = REASON[lang];
    const sh = (p: number) => `translateY(${(1 - p) * 105}%)`;
    return {
      update(t) {
        // scroll: to the week's rows after clocking out, back at the end for the notice
        page.style.transform = `translate3d(0,${-sAt(t)}px,0)`;

        // clock in
        const clockedIn = t >= T.inClick && t < T.confirm;
        const outDone = t >= T.confirm;
        const m = IN + ease(prog(t, T.lapse0, T.lapse1)) * (OUT - IN);
        const shown = outDone ? OUT : t < T.inClick ? IN : m;
        setText(time, hhmm(shown));
        setText(s1, clockedIn ? `${nl ? "Ingeklokt sinds" : "Clocked in since"} 17:02` : outDone ? (nl ? "Klaar voor vandaag" : "Done for today") : nl ? "Niet ingeklokt" : "Not clocked in");
        setText(s2, clockedIn ? `${nl ? "Werken tot" : "Working until"} 23:00` : outDone ? (nl ? "Geen dienst meer vandaag" : "No more shifts today") : "Diner 17:00–23:00");
        setText(btn, clockedIn ? (nl ? "Uitklokken" : "Clock out") : nl ? "Inklokken" : "Clock in");
        btn.classList.toggle("out", clockedIn);

        // the notice under the state: "Ingeklokt om 17:02." / "Uitgeklokt om 23:04."
        const noteText = t >= T.confirm ? `${nl ? "Uitgeklokt om" : "Clocked out at"} 23:04.` : `${nl ? "Ingeklokt om" : "Clocked in at"} 17:02.`;
        setText(noteTxt, noteText);
        applyHeights(t);

        // the shift's row: running while clocked in, with its hours, then final with the break
        const rowOn = t >= T.inClick;
        const run = clamp((m - IN) / 60, 0, 99) * 60;
        const rowEl = q("[data-todayrow]");
        const sl = rowEl.querySelector<HTMLElement>(".sl")!, hh = rowEl.querySelector<HTMLElement>(".hh")!;
        const brkMin = t >= T.brk ? [0, 15, 30, 45, 60][2] : 0;
        const worked = outDone ? OUT - IN - brkMin : run;
        const tl = outDone ? `${nl ? "Bediening, Diner" : "Bediening, Dinner"}<span>17:02–23:04${brkMin ? ` · ${brkMin} min ${nl ? "pauze" : "break"}` : ""}</span>` : `${nl ? "Bediening, Diner" : "Bediening, Dinner"}<span>17:02–${nl ? "nu" : "now"} · ${nl ? "loopt nog" : "running"}</span>`;
        if (sl.dataset.k !== tl) { sl.dataset.k = tl; sl.innerHTML = tl; }
        setText(hh, `${hm(worked)} ${nl ? "u" : "h"}`);
        setText(total, `${hm(630 + (outDone ? worked : 0))} ${nl ? "u" : "h"}`);

        // the clock-out sheet: break and meal
        const sp = easeOut(prog(t, T.outClick, T.outClick + 0.5)) - ease(prog(t, T.confirm + 0.1, T.confirm + 0.5));
        sheet.style.transform = sh(sp);
        scrim.style.opacity = String(sp);
        setText(outcap, `${nl ? "Uitklokken om" : "Clock out at"} ${hhmm(OUT)}`);
        brks.forEach((b, i) => b.classList.toggle("on", t >= T.brk ? i === 2 : i === 0));
        yes.classList.toggle("on", t >= T.meal);
        no.classList.toggle("on", t < T.meal);

        // the correction dialog: a reason is typed and sent
        const dp = ease(prog(t, T.rowTap, T.rowTap + 0.35)) * (1 - ease(prog(t, T.submit + 0.15, T.submit + 0.5)));
        dialog.style.opacity = String(dp);
        dialog.style.transform = `translateY(${(1 - dp) * 14}px)`;
        scrim2.style.opacity = String(dp * 0.32);
        const n = clamp(Math.floor((t - T.type0) / 0.055), 0, reason.length);
        const txt = reason.slice(0, n);
        if (reasonEl.textContent !== txt) reasonEl.textContent = txt;
        ph.style.opacity = n ? "0" : "1";
        rcaret.style.opacity = t >= T.rowTap + 0.4 && t < T.submit ? (t % 1 < 0.55 ? "1" : "0") : "0";

        pointer(t);
      },
    };
  },
};

export default def;

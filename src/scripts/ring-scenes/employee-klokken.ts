// Live scene "Klokken": the employee's clock page (labels from the app). Clock in, the shift runs (time-lapse), clock
// out with the break and meal form, then a correction is asked on the shift's row, which folds open.
import { clamp, ease, easeOut, pointerLayer, prog, scrollTable, setText, type Lang, type SceneDef, type SceneRuntime } from "./kit";
import { banner, frame, icon, ICON, mark, onStage, shell, shiftRow, showBanner, STAGE_H, STAGE_W, weekCycle } from "./employee-shell";

const DUR = 19;
const T = { inClick: 2.2, lapse0: 3.4, lapse1: 5.4, outClick: 6.2, brk: 7.4, meal: 8.3, confirm: 9.3, rowTap: 12.4, type0: 13.8, submit: 16.4 };
const REASON = { nl: "Ik moest langer blijven: de keuken zat vol.", en: "I had to stay longer: the kitchen was full." };

const IN = 17 * 60 + 2; // clock-in time in minutes
const OUT = 23 * 60 + 4;
const BREAK = 30;
const hhmm = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(Math.floor(m) % 60).padStart(2, "0")}`;
const hm = (min: number) => `${Math.floor(min / 60)}:${String(Math.round(min) % 60).padStart(2, "0")}`;

function html(lang: Lang) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const D = nl ? ["MA", "DI", "WO", "DO", "VR", "ZA", "ZO"] : ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const dept = "#66692b";
  const hh = (v: string) => `<span class="hh">${v} ${t("u", "h")}</span>${icon(ICON.right, "ch")}`;
  const pause = t(`${BREAK} min pauze`, `${BREAK} min break`);
  const content = `
    <div class="pa-time" data-time>17:02</div>
    <div class="pa-state"><p data-s1></p><p data-s2></p></div>
    <div class="pa-btn pa-big" data-btn></div>
    <p class="pa-round">${t("Afronden op het kwartier: inklokken naar boven, uitklokken naar beneden.", "Rounding to the quarter hour: clock-in rounds up, clock-out rounds down.")}</p>
    ${weekCycle("Week 47", t("ma 16 t/m zo 22", "mon 16 to sun 22"), t("Tik voor maand", "Tap for month"), ["", "", "", "on"])}
    <div style="border-top:2px solid var(--rule2)">
      <div class="pa-fold" data-today>${shiftRow({ day: D[3], num: 19, name: "Bediening, Diner", lines: [""], dept, attr: "data-todayrow", right: `<span data-run class="hh"></span><span data-wait style="display:none">${mark(ICON.clock)}</span>${icon(ICON.right, "ch")}` })}</div>
      <div class="pa-fold" data-form><div>
        <div data-fields>
          <div class="pa-fields"><div><p class="pa-label">${t("In *", "In *")}</p><div class="pa-sel">17:00</div></div><div><p class="pa-label">${t("Uit *", "Out *")}</p><div class="pa-sel">23:30</div></div></div>
          <p class="pa-label" style="margin-top:12px">${t("Reden *", "Reason *")}</p>
          <div class="pa-ta"><span class="ph" data-ph>${t("Leg uit waarom…", "Explain why…")}</span><span data-reason></span><i data-rcaret></i></div>
          <div class="pa-btns"><div class="pa-btn">${t("Annuleren", "Cancel")}</div><div class="pa-btn pri" data-submit>${t("Versturen", "Send")}</div></div>
        </div>
      </div></div>
      <div class="pa-fold" data-pend><div><div style="text-align:right"><span class="pa-link">${t("Intrekken", "Withdraw")}</span></div><div class="pa-steps"><i class="on"></i><b></b><i></i></div><div class="pa-steplabels"><span>${t("Verstuurd", "Sent")}</span><span>${t("Goedkeuring", "Approval")}</span></div></div></div>
      ${shiftRow({ day: D[1], num: 17, name: "Bediening, Diner", lines: [`18:00–00:00 · ${pause}`], dept, right: hh("5:30") })}
      ${shiftRow({ day: D[0], num: 16, name: "Bediening, Lunch", lines: ["11:00–15:30"], dept, right: hh("4:30") })}
      <div class="pa-total"><b>${t("Totaal", "Total")}</b><span data-total></span></div>
    </div>
    <p class="pa-center"><span class="pa-link" style="font-weight:400;color:var(--ink2)">${t("Gewerkt zonder dienst of vergeten in te klokken?<br>Stel hier je uren in", "Worked without a shift or forgot to clock in?<br>Enter your hours here")}</span></p>`;
  const clockSteps = [t("Ingeklokt", "Clocked in"), t("Uitgeklokt", "Clocked out")];
  const chips = ["0:00", "0:15", "0:30", "0:45", "1:00", t("Anders", "Other")];
  const over = `
    <div class="abs pa-scrim" data-scrim></div>
    <div class="abs pa-bottom" data-sheet><div class="grab"></div>
      <p class="pa-caps">${t("Uitklokken om", "Clock out at")} 23:04</p><h3 class="rs-disp">${t("Hoe ging je dienst?", "How did your shift go?")}</h3>
      <p class="pa-caps">${t("Pauze", "Break")}</p>
      <div class="pa-chips">${chips.map((c, i) => `<div ${i < 5 ? `data-brk="${i}"` : ""}>${c}</div>`).join("")}</div>
      <p class="pa-caps">${t("Maaltijd", "Meal")}</p>
      <div class="pa-chips" style="grid-template-columns:1fr 1fr"><div data-yes>${t("Ja", "Yes")}</div><div data-no>${t("Nee", "No")}</div></div>
      <div class="pa-btns" style="margin-top:4px"><div class="pa-btn">${t("Terug", "Back")}</div><div class="pa-btn pri" data-confirm>${t("Uitklokken", "Clock out")}</div></div>
    </div>
    ${banner(ICON.clock, `${t("Ingeklokt om", "Clocked in at")} 17:02`, clockSteps, 1)}
    ${banner(ICON.clock, `${t("Uitgeklokt om", "Clocked out at")} 23:04`, clockSteps, 2)}
    ${banner(ICON.clock, t("Urencorrectie verstuurd", "Hours correction sent"), [t("Verstuurd", "Sent"), t("Goedkeuring", "Approval")])}`;
  return shell(lang, { title: t("Klok in en uit", "Clock in and out"), on: 3, content, over });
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
    const u = nl ? "u" : "h";
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const qa = <E extends HTMLElement>(s: string) => [...stage.querySelectorAll<E>(s)];
    const f = frame(stage);
    const time = q("[data-time]"), s1 = q("[data-s1]"), s2 = q("[data-s2]"), btn = q("[data-btn]");
    const total = q("[data-total]");
    const today = q("[data-today]"), form = q("[data-form]"), pend = q("[data-pend]"), row = q("[data-todayrow]");
    const run = q("[data-run]"), wait = q("[data-wait]"), line = row.querySelector<HTMLElement>(".sl span")!;
    const scrim = q("[data-scrim]"), sheet = q("[data-sheet]");
    const ph = q("[data-ph]"), reasonEl = q("[data-reason]"), rcaret = q("[data-rcaret]");
    const brks = qa("[data-brk]"), yes = q("[data-yes]"), no = q("[data-no]");

    // measured with its text in, or it comes out too short
    line.textContent = "17:02–23:04";
    const full = (el: HTMLElement) => (el.firstElementChild as HTMLElement).offsetHeight;
    const H = { today: full(today), form: full(form), pend: full(pend) };
    const applyHeights = (t: number) => {
      today.style.height = `${ease(prog(t, T.inClick + 0.2, T.inClick + 0.6)) * H.today}px`;
      form.style.height = `${ease(prog(t, T.rowTap, T.rowTap + 0.4)) * (1 - ease(prog(t, T.submit + 0.15, T.submit + 0.5))) * H.form}px`;
      pend.style.height = `${ease(prog(t, T.submit + 0.4, T.submit + 0.9)) * H.pend}px`;
    };
    applyHeights(T.rowTap);
    const S1 = Math.max(0, f.top(row) - 120);
    const sAt = scrollTable(DUR, f.page, f.view, applyHeights, (t) => S1 * ease(prog(t, T.confirm + 0.9, T.confirm + 2.0)));
    applyHeights(T.inClick - 0.1);
    const btnIn = f.screenY(btn, 0);
    applyHeights(T.outClick);
    const btnOut = f.screenY(btn, 0);
    applyHeights(T.rowTap);
    const rowY = f.screenY(row, sAt(T.rowTap));
    applyHeights(T.submit);
    const submit = q("[data-submit]");
    const subY = f.screenY(submit, sAt(T.submit)), subX = f.screenX(submit);
    applyHeights(0);
    const cd = onStage(q("[data-confirm]"), stage), c0 = onStage(brks[2], stage), cYes = onStage(yes, stage);

    const pointer = pointerLayer(stage, [300, 720], [
      { t0: 1.2, t1: 2.0, x: 195, y: btnIn },
      { t0: 5.4, t1: 6.1, x: 195, y: btnOut },
      { t0: 6.7, t1: 7.3, x: c0.x, y: c0.y },
      { t0: 7.7, t1: 8.2, x: cYes.x, y: cYes.y },
      { t0: 8.6, t1: 9.2, x: cd.x, y: cd.y },
      { t0: 11.4, t1: 12.3, x: 200, y: rowY },
      { t0: 15.6, t1: 16.3, x: subX, y: subY },
    ], [T.inClick, T.outClick, T.brk, T.meal, T.confirm, T.rowTap, T.submit]);

    const reason = REASON[lang];
    const [inSent, outSent, sent] = qa("[data-banner]");
    return {
      update(t) {
        const clockedIn = t >= T.inClick && t < T.confirm;
        const outDone = t >= T.confirm;
        const m = IN + ease(prog(t, T.lapse0, T.lapse1)) * (OUT - IN);
        setText(time, hhmm(outDone ? OUT : t < T.inClick ? IN : m));
        setText(s1, clockedIn ? `${nl ? "Ingeklokt sinds" : "Clocked in since"} 17:02` : outDone ? (nl ? "Klaar voor vandaag" : "Done for today") : nl ? "Niet ingeklokt" : "Not clocked in");
        setText(s2, clockedIn ? `${nl ? "Werken tot" : "Working until"} 23:00` : outDone ? (nl ? "Geen dienst meer vandaag" : "No more shifts today") : "Diner 17:00–23:00");
        setText(btn, clockedIn ? (nl ? "Uitklokken" : "Clock out") : nl ? "Inklokken" : "Clock in");
        btn.classList.toggle("pri", !clockedIn);
        applyHeights(t);
        f.scroll(sAt(t));

        // the shift's row: running while clocked in, then final with the break, then waiting for the correction
        const brkMin = t >= T.brk ? BREAK : 0;
        const worked = outDone ? OUT - IN - brkMin : clamp(m - IN, 0, OUT - IN);
        setText(line, outDone ? `17:02–23:04${brkMin ? ` · ${brkMin} min ${nl ? "pauze" : "break"}` : ""}` : `17:02–${nl ? "nu · loopt nog" : "now · running"}`);
        const waiting = t >= T.submit + 0.2;
        setText(run, `${hm(worked)} ${u}`);
        run.style.display = waiting ? "none" : "";
        wait.style.display = waiting ? "" : "none";
        setText(total, `${hm(600 + (outDone ? worked : 0))} ${u}`);

        row.classList.toggle("open", (t >= T.rowTap && t < T.submit + 0.15) || t >= T.submit + 0.4);
        const sp = easeOut(prog(t, T.outClick, T.outClick + 0.5)) - ease(prog(t, T.confirm + 0.1, T.confirm + 0.5));
        sheet.style.transform = `translateY(${(1 - sp) * 105}%)`;
        scrim.style.opacity = String(sp);
        brks.forEach((b, i) => b.classList.toggle("on", t >= T.brk ? i === 2 : i === 0));
        yes.classList.toggle("on", t >= T.meal);
        no.classList.toggle("on", t < T.meal);

        const n = clamp(Math.floor((t - T.type0) / 0.055), 0, reason.length);
        const txt = reason.slice(0, n);
        if (reasonEl.textContent !== txt) reasonEl.textContent = txt;
        ph.style.opacity = n ? "0" : "1";
        rcaret.style.opacity = t >= T.rowTap + 0.4 && t < T.submit ? (t % 1 < 0.55 ? "1" : "0") : "0";

        showBanner(inSent, t, T.inClick + 0.15);
        showBanner(outSent, t, T.confirm + 0.25);
        showBanner(sent, t, T.submit + 0.2);
        pointer(t);
      },
    };
  },
};

export default def;

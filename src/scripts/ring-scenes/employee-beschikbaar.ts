// Live scene "Beschikbaarheid": the employee's usual week (labels from the app). The max-days slider is dragged from 5
// to 4, a day is opened, shifts are ticked (one tap: kan, two taps: liever) and the change is saved.
import { ease, easeOut, pointerLayer, prog, scrollTable, setText, type Lang, type SceneDef, type SceneRuntime } from "./kit";
import { banner, frame, icon, ICON, onStage, shell, showBanner, STAGE_H, STAGE_W } from "./employee-shell";

const DUR = 13;
const T = { drag0: 2.7, drag1: 3.4, open: 6.0, tap1: 7.0, tap2: 7.9, tap3: 8.8, save: 10.4 };

const CHECK = icon(ICON.check);
const CHECK2 = icon('<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>');
const SHIFTS = [["Lunch", "11:00–15:30"], ["Middag", "14:30–20:00"], ["Diner", "17:00–23:00"], ["Sluit", "21:00–00:30"]];

function html(lang: Lang) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const days = nl ? ["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag", "Zondag"] : ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const base = [t("2 diensten", "2 shifts"), t("1 vast", "1 fixed"), t("2 diensten", "2 shifts"), t("1 dienst · 1 voorkeur", "1 shift · 1 preferred"), "", t("1 dienst", "1 shift"), ""];
  const none = t("Niet beschikbaar", "Not available");
  const content = `
    <div class="pa-vast"><b class="rs-disp">${t("Vaste week", "Fixed week")}</b><p>${t("Geldt elke week", "Applies every week")}</p><u>${t("Tik voor per week", "Tap for by week")}</u></div>
    <p class="pa-changed">${t("Laatste wijziging: zo 15-11 om 16:56", "Last change: Sun 15-11 at 16:56")}</p>
    <div data-slider>
      <p class="pa-caps" style="justify-content:center">${t("Hoeveel dagen wil je maximaal werken?", "How many days do you want to work at most?")}</p>
      <div class="pa-slider" data-track><div class="fill" data-fill></div><div class="thumb" data-thumb></div></div>
      <div class="pa-ticks">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<span data-tk="${n}">${n}</span>`).join("")}</div>
    </div>
    <div class="pa-notefield"><p class="pa-caps">${t("Algemene notitie", "General note")}</p><p>${t("Voeg een notitie toe…", "Add a note…")}</p></div>
    ${days.map((d, i) => `<div class="pa-avday"><div class="pa-avrow" ${i === 4 ? "data-frirow" : ""}><span class="nm rs-disp">${d}</span><span class="sm${i === 4 || i === 6 ? " none" : ""}" ${i === 4 ? "data-sum" : ""}>${i === 4 || i === 6 ? none : base[i]}</span>${icon(ICON.right)}</div>${i === 4 ? `<div class="pa-fold" data-wrap><div data-inner style="border:0;padding:0 0 8px"><div class="pa-dept"><i></i>Bediening</div>${SHIFTS.map(([c, tm], j) => `<div class="pa-pick" data-card="${j}"><b>${c}</b><span class="t">${tm}</span><span class="box">${CHECK}</span></div>`).join("")}</div></div>` : ""}</div>`).join("")}`;
  const over = `<div class="abs pa-save" data-save><strong>${t("Nog niet opgeslagen", "Not saved yet")}</strong><div class="pa-btn">${t("Herstel", "Reset")}</div><div class="pa-btn pri" data-savebtn>${t("Opslaan", "Save")}</div></div>${banner(ICON.check, t("Opgeslagen", "Saved"))}`;
  return shell(lang, { title: t("Wanneer kun je?", "When can you?"), on: 1, content, over });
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
    const page = f.page, track = q("[data-track]"), fill = q("[data-fill]"), thumb = q("[data-thumb]");
    const sum = q("[data-sum]"), wrap = q("[data-wrap]"), inner = q("[data-inner]"), save = q("[data-save]"), saveBtn = q("[data-savebtn]");
    const cards = [...stage.querySelectorAll<HTMLElement>("[data-card]")];
    const ticks = [...stage.querySelectorAll<HTMLElement>("[data-tk]")];

    // measure once: positions on the page (down to the elements that are pointed at) and how far it can scroll
    const S1 = Math.max(0, f.top(q("[data-slider]")) - 120);
    const S2 = Math.max(0, f.top(q("[data-frirow]")) - 110);
    const H = inner.offsetHeight;
    // the day grows when it opens: the scroll follows it, but never runs past the end of the content
    const applyHeights = (t: number) => { wrap.style.height = `${ease(prog(t, T.open, T.open + 0.45)) * H}px`; };
    const sAt = scrollTable(DUR, page, f.view, applyHeights, (t) => S1 * ease(prog(t, 0.8, 1.8)) + (S2 - S1) * ease(prog(t, 4.2, 5.2)));
    const trackX = (v: number) => 10 + f.left(track) + ((v - 1) / 6) * track.offsetWidth;
    applyHeights(T.tap1);
    const cardY = cards.map((c) => f.screenY(c, sAt(T.tap1)));
    applyHeights(0);
    const sb = onStage(saveBtn, stage);

    const pointer = pointerLayer(stage, [300, 720], [
      { t0: 1.9, t1: 2.6, x: trackX(5), y: f.screenY(track, sAt(2.6)) },
      { t0: T.drag0, t1: T.drag1, x: trackX(4), y: f.screenY(track, sAt(T.drag1)) },
      { t0: 5.0, t1: 5.8, x: 200, y: f.screenY(q("[data-frirow]"), sAt(5.8)) },
      { t0: 6.5, t1: 6.9, x: 200, y: cardY[1] },
      { t0: 7.4, t1: 7.8, x: 200, y: cardY[2] },
      { t0: 9.6, t1: 10.3, x: sb.x, y: sb.y },
    ], [T.open, T.tap1, T.tap2, T.tap3, T.save]);
    // the pointer rests on the Diner card between its two taps (move 2 ends at 7.8; 8.8 is a tap in place)

    const saved = q("[data-banner]");

    const stateOf = (j: number, t: number) => (j === 1 ? (t >= T.tap1 ? 1 : 0) : j === 2 ? (t >= T.tap3 ? 2 : t >= T.tap2 ? 1 : 0) : 0);

    return {
      update(t) {
        f.scroll(sAt(t));

        // the max-days slider goes from 5 to 4
        const v = 5 - ease(prog(t, T.drag0, T.drag1));
        const p = ((v - 1) / 6) * 100;
        fill.style.width = `${p}%`;
        thumb.style.left = `${p}%`;
        ticks.forEach((tk) => tk.classList.toggle("on", Number(tk.dataset.tk) === Math.round(v)));

        // the day opens, shifts get ticked
        const oh = ease(prog(t, T.open, T.open + 0.45));
        applyHeights(t);
        inner.style.opacity = String(oh);
        let kan = 0, pref = 0;
        cards.forEach((c, j) => {
          const st = stateOf(j, t);
          if (st === 1) kan++;
          if (st === 2) pref++;
          const cls = st === 2 ? "pa-pick pref" : st === 1 ? "pa-pick on" : "pa-pick";
          if (c.className !== cls) c.className = cls;
          const ck = c.querySelector<HTMLElement>(".box")!;
          const icoKey = st === 2 ? "2" : "1";
          if (ck.dataset.k !== icoKey) { ck.dataset.k = icoKey; ck.innerHTML = st === 2 ? CHECK2 : CHECK; }
        });
        const total = kan + pref;
        const txt = total === 0 ? (nl ? "Niet beschikbaar" : "Not available") : `${total} ${nl ? (total === 1 ? "dienst" : "diensten") : total === 1 ? "shift" : "shifts"}${pref ? ` · ${pref} ${nl ? "voorkeur" : "preferred"}` : ""}`;
        setText(sum, txt);
        sum.parentElement!.classList.toggle("open", t >= T.open);
        sum.classList.toggle("none", total === 0);

        // "Nog niet opgeslagen" while there is a change; Opslaan puts it away
        const up = easeOut(prog(t, T.tap1, T.tap1 + 0.3)) * (1 - ease(prog(t, T.save + 0.1, T.save + 0.5)));
        save.style.opacity = String(up > 0.01 ? 1 : 0);
        save.style.transform = `translateY(${(1 - up) * 80}px)`;
        saveBtn.style.transform = t >= T.save && t < T.save + 0.15 ? "scale(.94)" : "none";
        showBanner(saved, t, T.save + 0.2, false);
        pointer(t);
      },
    };
  },
};

export default def;

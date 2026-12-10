// Live scene "Beschikbaarheid": the employee's usual week (labels from the app). The max-days slider is dragged from 5
// to 4, a day is opened, shifts are ticked (one tap: kan, two taps: liever) and the change is saved.
import { ease, easeOut, pointerLayer, prog, scrollTable, setText, type Lang, type SceneDef, type SceneRuntime } from "./kit";

const DUR = 13;
const TOP = 58;
const T = { drag0: 2.7, drag1: 3.4, open: 6.0, tap1: 7.0, tap2: 7.9, tap3: 8.8, save: 10.4 };

const icon = (d: string, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
const CHEV = icon('<path d="m6 9 6 6 6-6"/>');
const LOCK = icon('<rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', 'width="14" height="14" style="display:inline-block;vertical-align:-2px;margin-right:6px"');
const CHECK = icon('<path d="M20 6 9 17l-5-5"/>');
const CHECK2 = icon('<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>');
const NAV = ['<rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', '<path d="M5 12.5l4.5 4.5L19 7.5"/>', '<path d="M7 7h12l-3-3M17 17H5l3 3"/>', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', '<path d="M4 7h16M4 12h16M4 17h16"/>'];

const SHIFTS = [["Lunch", "11:00–15:30"], ["Middag", "14:30–20:00"], ["Diner", "17:00–23:00"], ["Sluit", "21:00–00:30"]];

function html(lang: Lang) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const days = nl ? ["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag", "Zondag"] : ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const base = [t("2 diensten", "2 shifts"), t("1 vast", "1 fixed"), t("2 diensten", "2 shifts"), t("1 dienst · 1 voorkeur", "1 shift · 1 preferred"), "", t("1 dienst", "1 shift"), ""];
  const nav = [t("Rooster", "Schedule"), t("Beschikbaar", "Available"), t("Ruilen", "Swap"), t("Klokken", "Clock"), t("Meer", "More")];
  return `
  <div class="abs e-top"><span class="logo">Gedekt</span><span class="venue">De Gouden Lepel</span>${icon('<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>')}</div>
  <div class="abs e-scroll"><div class="e-page" data-page style="padding-bottom:24px">
    <div class="e-card" style="padding-bottom:0">
      <div class="e-kick">◆ ${t("Wanneer kun je?", "When can you?")}</div>
      <h1 class="e-h1 rs-disp" style="font-size:34px;margin-bottom:12px">${t("Beschikbaarheid", "Availability")}</h1>
      <div class="e-dbl"><i></i></div>
      <p class="e-intro" style="margin-bottom:6px">${t("Vul je vaste week in en pas losse weken aan als het anders is.", "Fill in your usual week and change single weeks when they're different.")}</p>
      <div class="b-vast"><div class="mid"><b>${t("Vaste week", "Fixed week")}</b><p>${t("Geldt elke week", "Applies every week")}</p><u>${t("Tik voor per week", "Tap for by week")}</u></div></div>
      <p class="b-lock">${LOCK}${t("Vergrendeld t/m dinsdag 1 december.", "Locked through Tuesday 1 December.")}</p>
      <div data-slider>
        <p class="b-capc">${t("Hoeveel dagen wil je maximaal werken?", "How many days do you want to work at most?")}</p>
        <div class="b-slider"><div class="b-track" data-track><div class="b-fill" data-fill></div><div class="b-thumb" data-thumb></div></div>
          <div class="b-ticks">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<span data-tk="${n}">${n}</span>`).join("")}</div></div>
      </div>
      <div class="b-note"><p class="cap" style="margin-bottom:0">${t("Algemene notitie", "General note")}</p><p>${t("Voeg een notitie toe…", "Add a note…")}</p></div>
      <div class="b-week" style="margin:0 -14px;padding:0 14px">
        ${days.map((d, i) => `<div class="b-day" ${i === 4 ? 'data-fri' : ""}><div class="b-row" ${i === 4 ? 'data-frirow' : ""}><span class="nm">${d}</span><span class="sm${i === 4 || i === 6 ? " cant" : ""}" ${i === 4 ? "data-sum" : ""}>${i === 4 || i === 6 ? t("Niet beschikbaar", "Not available") : base[i]}</span>${CHEV}</div>${i === 4 ? `<div class="b-open" data-wrap><div data-inner style="padding:0 2px 12px;--dc:#1f5a4a"><div class="b-dept"><i></i>Bediening</div>${SHIFTS.map(([c, tm], j) => `<div class="b-card" data-card="${j}"><b>${c}</b><span class="t">${tm}</span><span class="b-tick">${CHECK}</span></div>`).join("")}</div></div>` : ""}</div>`).join("")}
      </div>
    </div>
  </div></div>
  <div class="abs e-nav">${nav.map((n, i) => `<div class="${i === 1 ? "on" : ""}">${icon(NAV[i])}${n}</div>`).join("")}</div>
  <div class="abs b-save" data-save><strong>${t("Nog niet opgeslagen", "Not saved yet")}</strong><div class="bt">${t("Herstel", "Reset")}</div><div class="bt dk" data-savebtn>${t("Opslaan", "Save")}</div></div>`;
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
    const scroll = q(".e-scroll"), page = q("[data-page]"), track = q("[data-track]"), fill = q("[data-fill]"), thumb = q("[data-thumb]");
    const sum = q("[data-sum]"), wrap = q("[data-wrap]"), inner = q("[data-inner]"), save = q("[data-save]"), saveBtn = q("[data-savebtn]");
    const cards = [...stage.querySelectorAll<HTMLElement>("[data-card]")];
    const ticks = [...stage.querySelectorAll<HTMLElement>("[data-tk]")];

    // measure once: positions on the page (down to the elements that are pointed at) and how far it can scroll
    const topIn = (el: HTMLElement, root: HTMLElement) => {
      let y = 0, x = 0;
      for (let e: HTMLElement | null = el; e && e !== root; e = e.offsetParent as HTMLElement | null) { y += e.offsetTop; x += e.offsetLeft; }
      return { x, y };
    };
    const view = scroll.clientHeight;
    const S1 = Math.max(0, topIn(q("[data-slider]"), page).y - 70);
    const S2 = Math.max(0, topIn(q("[data-frirow]"), page).y - 110);
    const H = inner.offsetHeight;
    // the day grows when it opens: the scroll follows it, but never runs past the end of the content
    const applyHeights = (t: number) => { wrap.style.height = `${ease(prog(t, T.open, T.open + 0.45)) * H}px`; };
    const sAt = scrollTable(DUR, page, view, applyHeights, (t) => S1 * ease(prog(t, 0.8, 1.8)) + (S2 - S1) * ease(prog(t, 4.2, 5.2)));
    const trk = topIn(track, page);
    const trackW = track.offsetWidth;
    const sy = (y: number, s: number) => TOP + y - s;
    const trackScreenX = (v: number) => { const r = topIn(track, page); return r.x + ((v - 1) / 6) * trackW; };
    const frirow = topIn(q("[data-frirow]"), page);
    const cardY = cards.map((c) => { const p = topIn(c, page); return sy(p.y + c.offsetHeight / 2, sAt(7.0)); });
    const sb = topIn(saveBtn, stage);

    const pointer = pointerLayer(stage, [300, 720], [
      { t0: 1.9, t1: 2.6, x: trackScreenX(5), y: sy(trk.y + 2, sAt(2.6)) },
      { t0: T.drag0, t1: T.drag1, x: trackScreenX(4), y: sy(trk.y + 2, sAt(3.4)) },
      { t0: 5.0, t1: 5.8, x: 200, y: sy(frirow.y + 27, sAt(5.8)) },
      { t0: 6.5, t1: 6.9, x: 200, y: cardY[1] },
      { t0: 7.4, t1: 7.8, x: 200, y: cardY[2] },
      { t0: 9.6, t1: 10.3, x: sb.x + saveBtn.offsetWidth / 2, y: sb.y + saveBtn.offsetHeight / 2 },
    ], [T.open, T.tap1, T.tap2, T.tap3, T.save]);
    // the pointer rests on the Diner card between its two taps (move 2 ends at 7.8; 8.8 is a tap in place)

    const stateOf = (j: number, t: number) => (j === 1 ? (t >= T.tap1 ? 1 : 0) : j === 2 ? (t >= T.tap3 ? 2 : t >= T.tap2 ? 1 : 0) : 0);

    return {
      update(t) {
        page.style.transform = `translate3d(0,${-sAt(t)}px,0)`;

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
          const cls = st === 2 ? "b-card pref" : st === 1 ? "b-card pick" : "b-card";
          if (c.className !== cls) c.className = cls;
          const ck = c.querySelector<HTMLElement>(".b-tick")!;
          const icoKey = st === 2 ? "2" : "1";
          if (ck.dataset.k !== icoKey) { ck.dataset.k = icoKey; ck.innerHTML = st === 2 ? CHECK2 : CHECK; }
        });
        const total = kan + pref;
        const txt = total === 0 ? (nl ? "Niet beschikbaar" : "Not available") : `${total} ${nl ? (total === 1 ? "dienst" : "diensten") : total === 1 ? "shift" : "shifts"}${pref ? ` · ${pref} ${nl ? "voorkeur" : "preferred"}` : ""}`;
        setText(sum, txt);
        sum.classList.toggle("cant", total === 0);

        // "Nog niet opgeslagen" while there is a change; Opslaan puts it away
        const up = easeOut(prog(t, T.tap1, T.tap1 + 0.3)) * (1 - ease(prog(t, T.save + 0.1, T.save + 0.5)));
        save.style.transform = `translateY(${(1 - up) * 60}px)`;
        saveBtn.style.transform = t >= T.save && t < T.save + 0.15 ? "scale(.94)" : "none";
        pointer(t);
      },
    };
  },
};

export default def;

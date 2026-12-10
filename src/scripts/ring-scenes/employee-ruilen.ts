// Live scene "Ruilen": the employee's swap page (labels from the app). The Open tab, a shift requested, back to Mijn
// verzoeken, "Dienst ruilen of weggeven", an own shift's sheet and a swap with a colleague.
import { ease, easeOut, pointerLayer, prog, scrollTable, setText, type Lang, type SceneDef, type SceneRuntime } from "./kit";

const DUR = 17;
const TOP = 58;
const T = { openTab: 1.9, claim: 3.4, mineTab: 5.0, acc: 6.5, pickShift: 8.0, swap: 9.6, withColl: 11.0, colleague: 12.2, theirs: 13.0, confirm: 14.2 };

const icon = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const CHEV = icon('<path d="m6 9 6 6 6-6"/>');
const NAV = ['<rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', '<path d="M5 12.5l4.5 4.5L19 7.5"/>', '<path d="M7 7h12l-3-3M17 17H5l3 3"/>', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', '<path d="M4 7h16M4 12h16M4 17h16"/>'];

function html(lang: Lang) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const D = nl ? ["MA", "DI", "WO", "DO", "VR", "ZA", "ZO"] : ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const row = (d: number, n: number, name: string, time: string, act: string, below = "", extra = "") =>
    `<div class="r-row" ${extra}><div class="top"><div class="dy">${D[d]}<b>${n}</b></div><div class="sl">${name}<span>${time}</span></div><div class="act">${act}</div></div>${below}</div>`;
  const nav = [t("Rooster", "Schedule"), t("Beschikbaar", "Available"), t("Ruilen", "Swap"), t("Klokken", "Clock"), t("Meer", "More")];
  return `
  <div class="abs e-top"><span class="logo">Gedekt</span><span class="venue">De Gouden Lepel</span>${icon('<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>')}</div>
  <div class="abs e-scroll"><div class="e-page" data-page style="padding-bottom:24px">
    <div class="e-card" style="padding-bottom:6px">
      <div class="e-kick">◆ ${t("Diensten overnemen", "Take over shifts")}</div>
      <h1 class="e-h1 rs-disp" style="font-size:40px;margin-bottom:12px">${t("Ruilen", "Swap")}</h1>
      <div class="e-dbl"><i></i></div>
      <p class="e-intro" style="margin-bottom:0">${t("Neem open diensten over, of ruil je eigen diensten of geef ze weg.", "Pick up open shifts, or swap or hand off your own.")}</p>
      <div class="r-tabs" data-tabs>
        <div class="on" data-tab="0">${t("Mijn verzoeken", "My requests")}<i data-c0>1</i></div>
        <div data-tab="1">Open<i>12</i></div>
        <div data-tab="2">${t("Aangeboden", "Offered")}<i>2</i></div>
      </div>
      <div class="r-stack" data-panel>
        <div data-mine>
          ${row(3, 26, "Diner", "17:00–23:00", `<span class="r-tag">${t("bij leiding", "with manager")}</span>`, `<div class="below"><span>${t("Overname · Vera Hoekstra", "Takeover · Vera Hoekstra")}</span><span class="r-link">${t("Intrekken", "Withdraw")}</span></div>`)}
          <div class="r-grow" data-new1>${row(4, 27, "Lunch", "11:00–15:30", `<span class="r-tag">${t("bij leiding", "with manager")}</span>`, `<div class="below"><span>${t("Aanvraag", "Claim")}</span><span class="r-link">${t("Intrekken", "Withdraw")}</span></div>`)}</div>
          <div class="r-grow" data-new2>${row(4, 20, "Diner", "17:00–23:00", `<span class="r-tag">${t("wacht op collega", "waiting on colleague")}</span>`, `<div class="below"><span>${t("Ruil · Vera Hoekstra", "Swap · Vera Hoekstra")}</span><span class="r-link">${t("Intrekken", "Withdraw")}</span></div>`)}</div>
          <div class="r-acc" data-accbtn>${t("Dienst ruilen of weggeven", "Swap or give away a shift")}${CHEV}</div>
          <div class="r-grow" data-accwrap><div data-accin style="padding-top:2px">
            ${row(4, 20, "Diner", "17:00–23:00", "", "", "data-own")}
            ${row(0, 23, "Diner", "17:00–23:00", "")}
            ${row(1, 24, "Lunch", "11:00–15:30", "")}
          </div></div>
        </div>
        <div data-open style="opacity:0">
          ${row(4, 27, "Lunch", "11:00–15:30", `<span class="r-btn" data-req1>${t("Aanvragen", "Request")}</span><span data-req1b style="display:none"><span class="r-tag">${t("Aangevraagd", "Requested")}</span><br><span class="r-link" style="display:inline-block;margin-top:6px">${t("intrekken", "withdraw")}</span></span>`)}
          ${row(5, 28, "Diner", "17:00–23:00", `<span class="r-btn">${t("Aanvragen", "Request")}</span>`)}
          ${row(6, 29, "Middag", "14:30–20:00", `<span class="r-btn">${t("Aanvragen", "Request")}</span>`)}
          ${row(0, 30, "Lunch", "11:00–15:30", `<span class="r-btn">${t("Aanvragen", "Request")}</span>`)}
        </div>
      </div>
    </div>
  </div></div>
  <div class="abs e-nav">${nav.map((n, i) => `<div class="${i === 2 ? "on" : ""}">${icon(NAV[i])}${n}</div>`).join("")}</div>
  <div class="abs e-scrim" data-scrim></div>
  <div class="abs e-sheet" data-sheet><div class="grab"></div>
    <div class="cap">${t("Vrijdag 20 november", "Friday 20 November")}</div><h3 class="rs-disp">Diner</h3>
    <div style="position:relative" data-vwrap>
      <div class="r-vw" data-v="0">
        <div class="e-kv"><span>${t("Tijd", "Time")}</span><b>17:00–23:00</b></div><div class="e-kv"><span>${t("Afdeling", "Department")}</span><b>Bediening</b></div>
        <div class="e-mates" style="margin-top:12px"><div class="cap2">${t("Collega's die dag", "Colleagues that day")}</div>
          <div class="li"><b>Sophie Janssen</b><span>17:00–23:00</span></div><div class="li"><b>Vera Hoekstra</b><span>17:00–23:00</span></div><div class="li"><b>Roos Vermeer</b><span>16:00–22:00</span></div></div>
        <div class="e-btns"><div class="e-b" data-bswap>${t("Ruilen", "Swap")}</div><div class="e-b">${t("Weggeven", "Give away")}</div><div class="e-b red">${t("Ziek melden", "Report sick")}</div></div>
      </div>
      <div class="r-vw" data-v="1" style="opacity:0">
        <div class="r-opt" data-withcoll>${t("Met een collega", "With a colleague")}</div><div class="r-opt">${t("Open voor iedereen", "Open to everyone")}</div>
        <div class="e-btns" style="margin-top:12px"><div class="e-b" style="flex:none;width:110px">${t("Terug", "Back")}</div></div>
      </div>
      <div class="r-vw" data-v="2" style="opacity:0">
        <div class="r-opt" data-coll="0">Vera Hoekstra</div><div class="r-opt" data-coll="1">Roos Vermeer</div><div class="r-opt" data-coll="2">Bram Willems</div>
        <div data-theirs style="opacity:0"><div class="cap2" style="font-size:11.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#566170;margin:8px 0 6px">${t("Hun dienst", "Their shift")}</div>
          <div class="r-opt" data-their="0">${t("ma 23 nov · Lunch", "Mon 23 Nov · Lunch")}<small>11:00–15:30</small></div><div class="r-opt">${t("di 24 nov · Diner", "Tue 24 Nov · Dinner")}<small>17:00–23:00</small></div></div>
        <div class="r-input">${t("Opmerking (optioneel)", "Note (optional)")}</div>
        <div class="e-btns"><div class="e-b">${t("Terug", "Back")}</div><div class="e-b pri" data-confirm>${t("Bevestigen", "Confirm")}</div></div>
      </div>
    </div>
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
    const scroll = q(".e-scroll"), page = q("[data-page]"), mine = q("[data-mine]"), open = q("[data-open]");
    const new1 = q("[data-new1]"), new2 = q("[data-new2]"), accwrap = q("[data-accwrap]"), accin = q("[data-accin]");
    const tabs = qa("[data-tab]"), c0 = q("[data-c0]");
    const scrim = q("[data-scrim]"), sheet = q("[data-sheet]"), vwrap = q("[data-vwrap]");
    const views = qa("[data-v]"), theirs = q("[data-theirs]");
    const req1 = q("[data-req1]"), req1b = q("[data-req1b]");
    const colls = qa("[data-coll]"), their0 = q("[data-their]");

    const topIn = (el: HTMLElement, root: HTMLElement) => {
      let y = 0, x = 0;
      for (let e: HTMLElement | null = el; e && e !== root; e = e.offsetParent as HTMLElement | null) { y += e.offsetTop; x += e.offsetLeft; }
      return { x, y };
    };
    // measure with every growing block open, then put them back
    const view = scroll.clientHeight;
    const grows = [new1, new2, accwrap];
    grows.forEach((g) => (g.style.height = "auto"));
    const accBtn = topIn(q("[data-accbtn]"), page);
    const ownRow = topIn(q("[data-own]"), page);
    const ownH = q("[data-own]").offsetHeight;
    const accH = accin.offsetHeight, n1H = new1.offsetHeight, n2H = new2.offsetHeight;
    grows.forEach((g) => (g.style.height = ""));
    // measured with both new rows open: when the accordion is used the swap request (new2) is not there yet
    const accY = accBtn.y - n2H;
    const ownY = ownRow.y - n2H;
    const S1 = Math.max(0, accY - 150);
    const tabC = tabs.map((e) => { const p = topIn(e, page); return { x: p.x + e.offsetWidth / 2, y: TOP + p.y + e.offsetHeight / 2 }; });
    const req = topIn(req1, page);
    // the sheet has one fixed height (the tallest view), so positions in it stay put
    const maxV = Math.max(...views.map((v) => v.offsetHeight));
    vwrap.style.height = `${maxV}px`;
    const ctr = (el: HTMLElement) => { const p = topIn(el, stage); return { x: p.x + el.offsetWidth / 2, y: p.y + el.offsetHeight / 2 }; };
    const bSwap = ctr(q("[data-bswap]")), bWith = ctr(q("[data-withcoll]")), bColl = ctr(colls[0]), bTheir = ctr(their0), bConf = ctr(q("[data-confirm]"));

    // the lists grow as they open: the scroll follows them, but never runs past the end of the content
    const applyHeights = (t: number) => {
      new1.style.height = `${ease(prog(t, T.mineTab + 0.2, T.mineTab + 0.7)) * n1H}px`;
      accwrap.style.height = `${ease(prog(t, T.acc, T.acc + 0.5)) * accH}px`;
      new2.style.height = `${ease(prog(t, T.confirm + 0.5, T.confirm + 1.0)) * n2H}px`;
    };
    const sAt = scrollTable(DUR, page, view, applyHeights, (t) => S1 * ease(prog(t, T.acc, T.acc + 0.8)) * (1 - ease(prog(t, T.confirm + 0.7, T.confirm + 1.5))));
    const pointer = pointerLayer(stage, [300, 720], [
      { t0: 1.1, t1: 1.8, x: tabC[1].x, y: tabC[1].y },
      { t0: 2.6, t1: 3.3, x: req.x + 40, y: TOP + req.y + 17 - 0 },
      { t0: 4.2, t1: 4.9, x: tabC[0].x, y: tabC[0].y },
      { t0: 5.6, t1: 6.4, x: 200, y: TOP + accY + 27 - sAt(6.4) },
      { t0: 7.2, t1: 7.9, x: 200, y: TOP + ownY + ownH / 2 - sAt(7.9) },
      { t0: 8.9, t1: 9.5, x: bSwap.x, y: bSwap.y },
      { t0: 10.2, t1: 10.9, x: bWith.x, y: bWith.y },
      { t0: 11.5, t1: 12.1, x: bColl.x, y: bColl.y },
      { t0: 12.4, t1: 12.9, x: bTheir.x, y: bTheir.y },
      { t0: 13.4, t1: 14.1, x: bConf.x, y: bConf.y },
    ], [T.openTab, T.claim, T.mineTab, T.acc, T.pickShift, T.swap, T.withColl, T.colleague, T.theirs, T.confirm]);
    void c0;
    const sh = (p: number) => `translateY(${(1 - p) * 105}%)`;

    return {
      update(t) {
        // scroll: down to the opened list of own shifts, back up to the new request at the end
        page.style.transform = `translate3d(0,${-sAt(t)}px,0)`;

        // tabs
        const tab = t >= T.openTab && t < T.mineTab ? 1 : 0;
        tabs.forEach((e, i) => e.classList.toggle("on", i === tab));
        const cnt = t >= T.confirm ? 3 : t >= T.claim ? 2 : 1;
        setText(tabs[0].querySelector("i")!, String(cnt));
        const op = ease(prog(t, T.openTab, T.openTab + 0.35)) * (1 - ease(prog(t, T.mineTab, T.mineTab + 0.35)));
        open.style.opacity = String(op);
        mine.style.opacity = String(1 - op);

        // open tab: the shift gets requested
        const claimed = t >= T.claim;
        req1.style.display = claimed ? "none" : "";
        req1b.style.display = claimed ? "" : "none";

        // mine tab: the new request, the list of own shifts, the swap request
        applyHeights(t);

        // the sheet of an own shift: main -> swap options -> colleague and their shift -> confirm
        const sp = easeOut(prog(t, T.pickShift, T.pickShift + 0.5)) - ease(prog(t, T.confirm + 0.1, T.confirm + 0.5));
        sheet.style.transform = sh(sp);
        scrim.style.opacity = String(sp);
        const v1 = 1 - ease(prog(t, T.swap, T.swap + 0.3));
        const v2 = ease(prog(t, T.swap, T.swap + 0.3)) * (1 - ease(prog(t, T.withColl, T.withColl + 0.3)));
        const v3 = ease(prog(t, T.withColl, T.withColl + 0.3));
        [v1, v2, v3].forEach((v, i) => { views[i].style.opacity = String(v); views[i].style.pointerEvents = v > 0.5 ? "auto" : "none"; });
        colls.forEach((c, i) => c.classList.toggle("sel", i === 0 && t >= T.colleague));
        theirs.style.opacity = String(ease(prog(t, T.colleague + 0.1, T.colleague + 0.5)));
        their0.classList.toggle("sel", t >= T.theirs);
        pointer(t);
      },
    };
  },
};

export default def;

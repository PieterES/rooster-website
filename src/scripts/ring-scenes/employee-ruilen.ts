// Live scene "Ruilen": the employee's page for taking over shifts (labels from the app). The Open tab, a shift asked
// for, back to Mijn verzoeken, "Dienst ruilen of weggeven", an own shift folds open and is swapped with a colleague.
import { ease, pointerLayer, prog, scrollTable, setText, type Lang, type SceneDef, type SceneRuntime } from "./kit";
import { banner, frame, icon, ICON, mark, shell, shiftRow, showBanner, STAGE_H, STAGE_W } from "./employee-shell";

const DUR = 17;
const T = { openTab: 1.9, unfold: 3.0, claim: 4.0, mineTab: 5.4, acc: 6.6, pickShift: 8.0, swap: 9.4, withColl: 10.6, colleague: 11.8, theirs: 12.9, confirm: 14.2 };

function html(lang: Lang) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const D = nl ? ["MA", "DI", "WO", "DO", "VR", "ZA", "ZO"] : ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const row = (d: number, num: number, name: string, lines: string[], right?: string, attr?: string) => shiftRow({ day: D[d], num, name, lines, right, attr });
  const asked = t("Aangevraagd", "Requested");
  const steps = (first: string) => `<div class="pa-steps"><i class="on"></i><b></b><i></i></div><div class="pa-steplabels"><span>${first}</span><span>${t("Goedkeuring", "Approval")}</span></div>`;
  const request = `<div style="text-align:right"><span class="pa-link">${t("Intrekken", "Withdraw")}</span></div>`;
  const content = `
    <div class="pa-tabs">
      <div class="on" data-tab="0"><span>${t("Mijn<br>verzoeken", "My<br>requests")}</span><i data-c0>1</i></div>
      <div data-tab="1"><span>Open</span><i>12</i></div>
      <div data-tab="2"><span>${t("Aangeboden", "Offered")}</span><i>2</i></div>
    </div>
    <div style="position:relative">
      <div data-mine>
        ${row(0, 23, "Bediening, Lunch", ["11:00–15:30", asked], mark(ICON.calPlus) + icon(ICON.right, "ch"))}
        <div class="pa-fold" data-new1>${row(4, 27, "Bediening, Lunch", ["11:00–15:30", asked], mark(ICON.calPlus) + icon(ICON.right, "ch"))}</div>
        <div class="pa-fold" data-new2>${row(4, 20, "Bediening, Diner", ["17:00–23:00", t("Ruil met Vera Hoekstra", "Swap with Vera Hoekstra")], mark(ICON.swap) + icon(ICON.down, "ch"))}<div>${request}<div class="pa-bsteps">${[t("Verstuurd", "Sent"), t("Vera accepteert", "Vera accepts"), t("Goedkeuring", "Approval")].map((l, i) => `<div class="${i === 0 ? "done" : i === 1 ? "now" : ""}"><i></i><span>${l}</span></div>`).join("")}</div></div></div>
        <div class="pa-acc" data-accbtn>${t("Dienst ruilen of weggeven", "Swap or give away a shift")}${icon(ICON.right)}</div>
        <div class="pa-fold" data-accwrap><div data-accin style="border:0;padding:0">
          ${row(4, 20, "Bediening, Diner", ["17:00–23:00"], undefined, "data-own")}
          <div class="pa-fold" data-ownfold><div class="pa-swapwrap" data-vwrap>
            <div class="pa-view" data-v="0"><div class="pa-btns" style="padding-top:2px"><div class="pa-btn" data-bswap>${t("Ruilen", "Swap")}</div><div class="pa-btn">${t("Weggeven", "Give away")}</div><div class="pa-btn link">${t("Ziek melden", "Report sick")}</div></div></div>
            <div class="pa-view" data-v="1" style="opacity:0"><div class="pa-opt" data-withcoll>${t("Met een collega", "With a colleague")}</div><div class="pa-opt">${t("Open voor iedereen", "Open to everyone")}</div><div class="pa-btns" style="margin-top:8px"><div class="pa-btn" style="min-height:32px">${t("Terug", "Back")}</div></div></div>
            <div class="pa-view" data-v="2" style="opacity:0">
              <div class="pa-opt" data-coll="0">Vera Hoekstra</div><div class="pa-opt">Roos Vermeer</div><div class="pa-opt">Bram Willems</div>
              <div data-theirs style="opacity:0"><p class="pa-caps" style="margin:10px 0 7px">${t("Hun dienst", "Their shift")}</p>
                <div class="pa-opt" data-their>${t("ma 23 nov · Lunch", "Mon 23 Nov · Lunch")}<small>11:00–15:30</small></div><div class="pa-opt">${t("di 24 nov · Diner", "Tue 24 Nov · Diner")}<small>17:00–23:00</small></div></div>
              <div class="pa-input">${t("Opmerking (optioneel)", "Note (optional)")}</div>
              <div class="pa-btns"><div class="pa-btn">${t("Terug", "Back")}</div><div class="pa-btn pri" data-confirm>${t("Bevestigen", "Confirm")}</div></div>
            </div>
          </div></div>
          ${row(0, 23, "Bediening, Diner", ["17:00–23:00"])}
          ${row(1, 24, "Bediening, Lunch", ["11:00–15:30"])}
        </div></div>
      </div>
      <div data-open style="position:absolute;left:0;right:0;top:0;opacity:0">
        ${row(4, 27, "Bediening, Lunch", ["11:00–15:30"], `<span data-plus>${mark(ICON.plus)}</span><span data-asked style="display:none">${mark(ICON.calPlus)}</span>${icon(ICON.right, "ch")}`, "data-openrow")}
        <div class="pa-fold" data-claimfold><div style="position:relative;height:74px">
          <div data-ask><div class="pa-btn pri" data-req>${t("Aanvragen", "Request")}</div></div>
          <div data-done style="position:absolute;left:0;right:0;top:6px;opacity:0">${steps(asked)}</div>
        </div></div>
        ${row(5, 28, "Bar, Avond", ["17:00–23:30"], mark(ICON.plus) + icon(ICON.right, "ch"))}
        ${row(6, 29, "Bediening, Middag", ["14:30–20:00"], mark(ICON.plus) + icon(ICON.right, "ch"))}
        ${row(0, 30, "Keuken, Lunch", ["10:30–16:00"], mark(ICON.plus) + icon(ICON.right, "ch"))}
      </div>
    </div>`;
  const approval = t("Goedkeuring", "Approval");
  const over = banner(ICON.calPlus, t("Dienst aangevraagd", "Shift requested"), [asked, approval]) +
    banner(ICON.swap, t("Ruilverzoek verstuurd", "Swap request sent"), [t("Verstuurd", "Sent"), t("Vera accepteert", "Vera accepts"), approval]);
  return shell(lang, { title: t("Diensten overnemen", "Take over shifts"), on: 2, content, over });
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
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const qa = <E extends HTMLElement>(s: string) => [...stage.querySelectorAll<E>(s)];
    const f = frame(stage);
    const mine = q("[data-mine]"), open = q("[data-open]");
    const tabs = qa("[data-tab]"), views = qa("[data-v]"), theirs = q("[data-theirs]"), vwrap = q("[data-vwrap]");
    const coll = q("[data-coll]"), their = q("[data-their]");
    const folds = { new1: q("[data-new1]"), new2: q("[data-new2]"), acc: q("[data-accwrap]"), own: q("[data-ownfold]"), claim: q("[data-claimfold]") };

    // the three steps of swapping have their own heights; the fold follows the one shown
    const vh = views.map((v) => v.offsetHeight + 22);
    const full = (el: HTMLElement) => (el.firstElementChild as HTMLElement).offsetHeight;
    vwrap.style.height = `${vh[0]}px`;
    const accBtn = q("[data-accbtn]"), ownRow = q("[data-own]"), openRow = q("[data-openrow]");
    const H = { new1: 0, new2: 0, claim: full(folds.claim) };
    folds.new1.style.height = folds.new2.style.height = "auto";
    H.new1 = folds.new1.offsetHeight;
    H.new2 = folds.new2.offsetHeight;
    folds.new1.style.height = folds.new2.style.height = "";

    const ownH = (t: number) =>
      ease(prog(t, T.pickShift, T.pickShift + 0.35)) * (vh[0] + (vh[1] - vh[0]) * ease(prog(t, T.swap, T.swap + 0.3)) + (vh[2] - vh[1]) * ease(prog(t, T.withColl, T.withColl + 0.35))) * (1 - ease(prog(t, T.confirm + 0.2, T.confirm + 0.6)));
    const applyHeights = (t: number) => {
      const own = ownH(t);
      // the wrapper's height includes the fold's padding
      vwrap.style.height = `${own}px`;
      folds.own.style.height = `${own}px`;
      folds.claim.style.height = `${ease(prog(t, T.unfold, T.unfold + 0.35)) * H.claim}px`;
      folds.new1.style.height = `${ease(prog(t, T.mineTab + 0.2, T.mineTab + 0.7)) * H.new1}px`;
      folds.new2.style.height = `${ease(prog(t, T.confirm + 0.5, T.confirm + 1.0)) * H.new2}px`;
      folds.acc.style.height = t < T.acc ? "0px" : t < T.acc + 0.45 ? `${ease(prog(t, T.acc, T.acc + 0.45)) * full(folds.acc)}px` : "auto";
    };

    // where each tap lands, with the page as it is at that moment
    const at = (t: number, el: HTMLElement, s: number) => { applyHeights(t); return f.screenY(el, s); };
    applyHeights(T.pickShift);
    const S1 = Math.max(0, f.top(q("[data-accbtn]")) - 140);
    applyHeights(T.colleague + 1);
    const S2 = Math.max(S1, f.top(theirs) - 250);
    const S3 = Math.max(S2, f.top(q("[data-confirm]")) - 560);
    const sAt = scrollTable(DUR, f.page, f.view, applyHeights, (t) =>
      S1 * ease(prog(t, T.acc + 0.2, T.acc + 1.0)) + (S2 - S1) * ease(prog(t, T.colleague, T.colleague + 0.7)) + (S3 - S2) * ease(prog(t, T.theirs + 0.3, T.theirs + 0.9)) - S3 * ease(prog(t, T.confirm + 0.3, T.confirm + 1.2)));

    const x = (el: HTMLElement) => f.screenX(el);
    const moves = [
      { t0: 1.1, t1: 1.8, x: x(tabs[1]), y: at(T.openTab, tabs[1], 0) },
      { t0: 2.3, t1: 2.9, x: 190, y: at(T.unfold, q("[data-openrow]"), 0) },
      { t0: 3.3, t1: 3.9, x: 195, y: at(T.claim, q("[data-req]"), 0) },
      { t0: 4.6, t1: 5.3, x: x(tabs[0]), y: at(T.mineTab, tabs[0], 0) },
      { t0: 5.8, t1: 6.5, x: 200, y: at(T.acc, q("[data-accbtn]"), sAt(T.acc)) },
      { t0: 7.2, t1: 7.9, x: 200, y: at(T.pickShift, q("[data-own]"), sAt(T.pickShift)) },
      { t0: 8.6, t1: 9.3, x: x(q("[data-bswap]")), y: at(T.swap, q("[data-bswap]"), sAt(T.swap)) },
      { t0: 9.9, t1: 10.5, x: 195, y: at(T.withColl, q("[data-withcoll]"), sAt(T.withColl)) },
      { t0: 11.0, t1: 11.7, x: 195, y: at(T.colleague, coll, sAt(T.colleague)) },
      { t0: 12.3, t1: 12.8, x: 195, y: at(T.theirs, their, sAt(T.theirs)) },
      { t0: 13.4, t1: 14.1, x: x(q("[data-confirm]")), y: at(T.confirm, q("[data-confirm]"), sAt(T.confirm)) },
    ];
    applyHeights(0);
    const pointer = pointerLayer(stage, [300, 720], moves, [T.openTab, T.unfold, T.claim, T.mineTab, T.acc, T.pickShift, T.swap, T.withColl, T.colleague, T.theirs, T.confirm]);

    const plus = q("[data-plus]"), asked = q("[data-asked]"), ask = q("[data-ask]"), done = q("[data-done]");
    const count = q("[data-c0]");
    const [claimSent, swapSent] = qa("[data-banner]");

    return {
      update(t) {
        applyHeights(t);
        f.scroll(sAt(t));

        const tab = t >= T.openTab && t < T.mineTab ? 1 : 0;
        tabs.forEach((e, i) => e.classList.toggle("on", i === tab));
        setText(count, String(t >= T.confirm ? 3 : t >= T.claim ? 2 : 1));
        const op = ease(prog(t, T.openTab, T.openTab + 0.3)) * (1 - ease(prog(t, T.mineTab, T.mineTab + 0.3)));
        open.style.opacity = String(op);
        mine.style.opacity = String(1 - op);

        // open tab: the shift gets asked for
        const claimed = t >= T.claim;
        plus.style.display = claimed ? "none" : "";
        asked.style.display = claimed ? "" : "none";
        const a = prog(t, T.claim, T.claim + 0.3);
        ask.style.opacity = String(1 - a);
        done.style.opacity = String(a);

        // the swap: buttons -> how -> colleague and their shift
        const v2 = ease(prog(t, T.swap, T.swap + 0.3)), v3 = ease(prog(t, T.withColl, T.withColl + 0.3));
        [1 - v2, v2 * (1 - v3), v3].forEach((v, i) => (views[i].style.opacity = String(v)));
        accBtn.classList.toggle("open", t >= T.acc);
        ownRow.classList.toggle("open", t >= T.pickShift && t < T.confirm + 0.3);
        openRow.classList.toggle("open", t >= T.unfold);
        coll.classList.toggle("sel", t >= T.colleague);
        theirs.style.opacity = String(ease(prog(t, T.colleague + 0.1, T.colleague + 0.5)));
        their.classList.toggle("sel", t >= T.theirs);
        showBanner(claimSent, t, T.claim + 0.15);
        showBanner(swapSent, t, T.confirm + 0.2);
        pointer(t);
      },
    };
  },
};

export default def;

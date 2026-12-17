// Live scene "Ruilen" (sky look): the open shifts, one of them is asked for, and it stands under "Mijn verzoeken" until the
// manager approves. Then an own shift is offered to everybody (me/switch-shifts, requests/*).
import { ease, pointerLayer, prog, setText, type SceneDef } from "./kit";
import { DAYS, ic } from "./sky-kit";
import { banner, inPage, PH, phone, shiftRow, showBanner } from "./sky-phone";

const T = { tab: 1.6, row: 3.0, ask: 4.4, mine: 6.9, own: 8.3, shift: 9.6, give: 10.8 };
const DUR = 14;

const def: SceneDef = {
  ...PH, duration: DUR, zoomTarget: 0.6, maxZoom: 1, camera: [[0, 195, 422, 0], [DUR, 195, 422, 0]],
  create(stage, lang) {
    const nl = lang === "nl";
    const t = (a: string, b: string) => (nl ? a : b);
    const D = DAYS[lang].map((d) => d[0].toUpperCase() + d.slice(1, 2));
    const mark = (i: "plus" | "claim" | "turn" | "give") => `<span class="k-mark" style="flex:none;padding:0">${ic(i, 20, 2)}</span>`;
    const chev = ic("chevR", 16);
    const done = t("Goedkeuring", "Approval");
    stage.innerHTML = phone(lang, 2, `<h1 class="k-title">${t("Diensten overnemen", "Take over shifts")}</h1><div class="sk-block"><div class="sk-tabs"><span data-tab="0">${t("Mijn verzoeken", "My requests")}<i data-minen>1</i></span><span data-tab="1">Open<i>3</i></span><span data-tab="2">${t("Aangeboden", "Offered")}</span></div>
      <div style="position:relative"><div data-list="0">
          <div class="sk-opt" data-new><div style="padding:0">${shiftRow(D[5], 19, "Bar, Sluit", ["21:30–01:00", t("Aangevraagd", "Requested")], mark("claim") + chev)}</div></div>
          ${shiftRow(D[1], 22, "Bediening, Diner", ["17:00–23:00", t("Ruilen met Sophie", "Swap with Sophie")], mark("turn") + chev)}
          <div class="sk-open" data-own>${t("Dienst ruilen of weggeven", "Swap or give away a shift")}${chev}</div>
          <div class="sk-opt" data-ownlist><div style="padding-top:8px">${shiftRow(D[3], 24, "Bediening, Diner", ["17:00–23:00", "Ober"], chev, "data-shift", `<div class="sk-opt" data-acts><div><div class="k-duo" data-first><span>${t("Ruilen", "Swap")}</span><span data-give>${t("Weggeven", "Give away")}</span><span>${t("Ziek melden", "Report sick")}</span></div></div></div><div class="sk-opt" data-choice><div class="sk-choice"><span>${t("Aan een collega", "To a colleague")}</span><span>${t("Open voor iedereen", "Open to everyone")}</span><div class="k-duo"><span>${t("Terug", "Back")}</span></div></div></div>`)}${shiftRow(D[5], 26, "Bediening, Lunch", ["11:00–15:30", "Ober"], chev)}</div></div></div>
        <div data-list="1" style="position:absolute;left:0;right:0;top:0">${shiftRow(D[5], 19, "Bar, Sluit", ["21:30–01:00", "Bartender"], `<span style="flex:none;padding:0" data-plus>${mark("plus")}</span>` + chev, "data-openrow", `<div class="sk-opt" data-ask><div><div class="k-full" data-askb>${t("Aanvragen", "Request")}</div></div></div>`)}${shiftRow(D[1], 22, "Bediening, Middag", ["14:30–20:00", "Ober"], mark("plus") + chev)}${shiftRow(D[2], 23, "Bediening, Lunch", ["11:00–15:30", "Ober"], mark("plus") + chev)}</div></div></div>`,
      banner("claim", t("Dienst aangevraagd", "Shift requested"), [t("Aangevraagd", "Requested"), done], 1));
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const page = q("[data-page]"), tabs = [...stage.querySelectorAll<HTMLElement>("[data-tab]")], lists = [...stage.querySelectorAll<HTMLElement>("[data-list]")];
    const folds = { ask: q("[data-ask]"), fresh: q("[data-new]"), own: q("[data-ownlist]"), acts: q("[data-acts]"), choice: q("[data-choice]") };
    const H = Object.fromEntries(Object.entries(folds).map(([k, e]) => [k, (e.firstElementChild as HTMLElement).offsetHeight])) as Record<keyof typeof folds, number>;
    const ban = q("[data-ban]"), plus = q("[data-plus]"), count = q("[data-minen]"), give = q("[data-give]"), ownBtn = q("[data-own]");
    const block = lists[0].parentElement as HTMLElement;
    const heights = (s: number) => {
      const o = (a: number) => ease(prog(s, a, a + 0.4));
      folds.ask.style.height = `${o(T.row) * (1 - ease(prog(s, T.ask + 0.2, T.ask + 0.5))) * H.ask}px`;
      folds.fresh.style.height = s >= T.mine ? `${H.fresh}px` : "0";
      folds.own.style.height = s >= T.own ? "auto" : "0";
      folds.acts.style.height = `${o(T.shift) * (1 - ease(prog(s, T.give + 0.1, T.give + 0.4))) * H.acts}px`;
      folds.choice.style.height = `${ease(prog(s, T.give + 0.1, T.give + 0.4)) * H.choice}px`;
      if (s >= T.own && s < T.own + 0.45) folds.own.style.height = `${o(T.own) * H.own}px`;
    };
    heights(T.give); // every fold open, so the buttons are measured where they will be
    const P = (e: HTMLElement) => inPage(e, page);
    const tab = tabs.map(P), giveP = P(give), shiftP = P(q("[data-shift]")), ownP = P(ownBtn);
    heights(T.row + 0.45);
    const askP = P(q("[data-askb]"));
    heights(0);
    const rowP = P(q("[data-openrow]"));
    folds.acts.style.height = "0";
    H.own = (folds.own.firstElementChild as HTMLElement).offsetHeight;
    const pointer = pointerLayer(stage, [290, 620], [
      { t0: 0.7, t1: 1.5, x: tab[1].x, y: tab[1].y }, { t0: 2.1, t1: 2.9, x: 220, y: rowP.y }, { t0: 3.6, t1: 4.3, x: askP.x, y: askP.y },
      { t0: 6.0, t1: 6.8, x: tab[0].x, y: tab[0].y }, { t0: 7.4, t1: 8.2, x: ownP.x, y: ownP.y }, { t0: 8.8, t1: 9.5, x: 210, y: shiftP.top + 46 },
      { t0: 10.0, t1: 10.7, x: giveP.x, y: giveP.y }, { t0: 12, t1: 12.9, x: 300, y: 640 },
    ], [T.tab, T.row, T.ask, T.mine, T.own, T.shift, T.give]);
    return {
      update(s) {
        heights(s);
        const open = s >= T.tab && s < T.mine;
        tabs.forEach((e, i) => e.classList.toggle("k-on", i === (open ? 1 : 0)));
        lists[1].style.opacity = String(open ? prog(s, T.tab, T.tab + 0.22) : 0);
        lists[0].style.opacity = String(open ? 0 : s >= T.mine ? prog(s, T.mine, T.mine + 0.22) : 1);
        // the card is as high as the list that shows
        block.style.height = `${(open ? lists[1] : lists[0]).offsetHeight}px`;
        const asked = s >= T.ask + 0.2;
        if (plus.dataset.k !== String(asked)) { plus.dataset.k = String(asked); plus.innerHTML = mark(asked ? "claim" : "plus"); }
        setText(count, asked ? "2" : "1");
        give.style.background = s >= T.give ? "var(--fitbg)" : "";
        (ownBtn.lastElementChild as SVGElement).style.transform = `rotate(${90 * ease(prog(s, T.own, T.own + 0.3))}deg)`;
        showBanner(ban, s, T.ask + 0.2, 1.9);
        pointer(s);
      },
    };
  },
};
export default def;

// Live scene "Indelen" (sky look): every admin arranges Vandaag. "Indelen" turns the cards into equal blocks, two of them are
// dragged (Deze week to the top, Notities to the wide column) and "Klaar" shows the page in its new order.
import { ease, pointerAt, pointerLayer, prog, type Move, type SceneDef } from "./kit";
import { chain, H, ic, NOW, rail, setCount, setRail, W } from "./sky-kit";
import { DEFAULT_LAYOUT, todayHtml, todayView, WIDGET_NAME, type Layout, type Widget } from "./sky-today";

const T = { edit: 2.0, grab1: 3.5, drop1: 5.3, grab2: 6.3, drop2: 8.1, done: 9.5 };
const DUR = 14;
const wide: Widget[] = ["timeline", "news"];
// the order while it is being dragged: the others make room as soon as the card is over them
const STEPS: { at: number; layout: Layout; edit: boolean }[] = [
  { at: 0, layout: DEFAULT_LAYOUT, edit: false },
  { at: T.edit, layout: DEFAULT_LAYOUT, edit: true },
  { at: 4.2, layout: { wide, narrow: ["open", "waiting", "week", "notes", "month"] }, edit: true },
  { at: 4.5, layout: { wide, narrow: ["open", "week", "waiting", "notes", "month"] }, edit: true },
  { at: 4.8, layout: { wide, narrow: ["week", "open", "waiting", "notes", "month"] }, edit: true },
  { at: 7.25, layout: { wide: ["notes", "timeline", "news"], narrow: ["week", "open", "waiting", "month"] }, edit: true },
  { at: T.done, layout: { wide: ["notes", "timeline", "news"], narrow: ["week", "open", "waiting", "month"] }, edit: false },
];

const def: SceneDef = {
  w: W, h: H, duration: DUR, zoomTarget: 0.38, maxZoom: 2.2,
  camera: [[0, 720, 450, 0], [0.5, 720, 450, 0], [1.6, 1000, 260, 0.7], [2.4, 1000, 260, 0.7], [3.4, 1120, 560, 0.7], [5.2, 1120, 280, 0.7], [6.2, 1060, 560, 0.7], [8.0, 800, 440, 0.7], [9.4, 800, 300, 0.7], [10.8, 720, 450, 0], [DUR, 720, 450, 0]],
  create(stage, lang) {
    stage.innerHTML = `<div class="sk"><div class="sk-sky"></div>${todayHtml(lang)}${rail(lang)}<div class="sk-ghost" data-ghost>${ic("gripV")}<span></span></div></div>`;
    const v = todayView(stage, lang);
    const places = STEPS.map((s) => v.places(s.layout, s.edit));
    const ids = Object.keys(v.cards) as Widget[];
    const bars = ids.map((w) => v.cards[w].querySelector<HTMLElement>("[data-ebar]")!);
    // a card in the narrow column points left, one in the wide column right
    const across = v.cards.notes.querySelector<HTMLElement>("[data-across] svg")!;
    const ghost = v.q("[data-ghost]"), name = ghost.lastElementChild as HTMLElement;
    const arr = v.q("[data-arr]"), edits = [v.q("[data-std]"), v.q("[data-done]")];
    v.q("[data-h='1']").style.opacity = v.q("[data-say='1']").style.opacity = "0";
    setRail(stage, "today");
    setCount(stage, "requests", 4);
    setCount(stage, "notes", 3);
    v.day(NOW, "");
    v.q("[data-reqn]").textContent = lang === "nl" ? "4 verzoeken" : "4 requests";
    const start: [number, number] = [760, 560];
    const moves: Move[] = [
      { t0: 0.8, t1: 1.8, x: 975, y: 36 },
      { t0: 2.6, t1: 3.3, x: 1230, y: 720 },
      { t0: 3.6, t1: 5.1, x: 1225, y: 110 },
      { t0: 5.5, t1: 6.1, x: 1215, y: 722 },
      { t0: 6.4, t1: 7.9, x: 560, y: 400 },
      { t0: 8.4, t1: 9.2, x: 990, y: 36 },
      { t0: 10, t1: 11, x: 1010, y: 640 },
    ];
    const pointer = pointerLayer(stage, start, moves, [T.edit - 0.1, T.grab1, T.grab2, T.done - 0.1]);
    return {
      update(t) {
        const drag: Widget | null = t >= T.grab1 && t < T.drop1 ? "week" : t >= T.grab2 && t < T.drop2 ? "notes" : null;
        const e = ease(prog(t, T.edit, T.edit + 0.45)) * (1 - ease(prog(t, T.done, T.done + 0.6)));
        ids.forEach((w, i) => {
          const at = (key: "x" | "y" | "w" | "h") => chain(t, places[0][w][key], STEPS.slice(1).map((s, n) => ({ at: s.at, to: places[n + 1][w][key], dur: s.at === T.edit ? 0.5 : s.at === T.done ? 0.7 : 0.3 })));
          v.put(w, { x: at("x"), y: at("y"), w: at("w"), h: at("h") });
          bars[i].style.opacity = String(Math.min(1, e * 1.4));
          v.cards[w].style.opacity = drag === w ? "0.4" : "1";
          v.cards[w].style.zIndex = drag === w ? "4" : "5";
        });
        v.cards.open.classList.toggle("k-clear", e < 0.02);
        across.style.transform = t >= STEPS[5].at ? "scaleX(-1)" : "none";
        const editing = t >= T.edit && t < T.done;
        arr.style.display = editing ? "none" : "";
        edits[1].style.display = editing ? "inline-flex" : "none";
        edits[0].style.display = editing && t >= T.drop1 ? "inline-flex" : "none"; // only once it differs from the standard
        const [x, y] = pointerAt(start, moves, t);
        ghost.style.opacity = drag ? "1" : "0";
        ghost.style.transform = `translate3d(${x - 130}px,${y - 32}px,0)`;
        if (drag) name.textContent = WIDGET_NAME[drag][lang];
        pointer(t);
      },
    };
  },
};
export default def;

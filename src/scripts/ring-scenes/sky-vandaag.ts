// Live scene "Vandaag" (sky look): one shift is still open and somebody asked for it. One press on the tick and the day is
// covered: the sentence, the dial, the timeline and the week follow. Then the evening runs on and the dial fills up.
import { ease, lerp, pointerLayer, prog, setText, type SceneDef } from "./kit";
import { H, NOW, rail, setCount, setRail, W } from "./sky-kit";
import { DEFAULT_LAYOUT, todayHtml, todayView, type Widget } from "./sky-today";

const T = { click: 2.4, done: 3.3, run0: 6.4, run1: 11.6 };
const DUR = 13.8;
const END = 22 * 60 + 45;

const def: SceneDef = {
  w: W, h: H, duration: DUR, zoomTarget: 0.42, maxZoom: 2.2,
  camera: [[0, 720, 450, 0], [0.5, 720, 450, 0], [1.7, 1150, 430, 1], [3.3, 1150, 430, 1], [4.6, 538, 250, 1], [6.8, 538, 250, 1], [8.4, 660, 420, 0.55], [12, 660, 420, 0.55], [13.2, 720, 450, 0], [DUR, 720, 450, 0]],
  create(stage, lang) {
    stage.innerHTML = `<div class="sk"><div class="sk-sky"></div>${todayHtml(lang)}${rail(lang)}</div>`;
    const v = todayView(stage, lang);
    const from = v.places(DEFAULT_LAYOUT), to = v.places(DEFAULT_LAYOUT, false, ["open"]);
    to.waiting.h -= 56;
    (["notes", "week", "month"] as Widget[]).forEach((w) => (to[w].y -= 56));
    const req = v.q("[data-req='0']"), wait = v.q(".sk-wait"), green = v.q("[data-green]"), reqn = v.q("[data-reqn]");
    const h = [v.q("[data-h='0']"), v.q("[data-h='1']")], say = [v.q("[data-say='0']"), v.q("[data-say='1']")];
    v.cards.open.classList.add("k-clear");
    setRail(stage, "today");
    setCount(stage, "notes", 3);
    const pointer = pointerLayer(stage, [900, 640], [
      { t0: 1.0, t1: 2.2, x: 1383, y: from.waiting.y + 86 },
      { t0: 4.2, t1: 5.6, x: 1010, y: 590 },
    ], [T.click]);
    return {
      update(t) {
        const k = ease(prog(t, T.done, T.done + 0.8));
        (Object.keys(v.cards) as Widget[]).forEach((w) => {
          if (w === "open") return v.put(w, from[w]);
          const a = from[w], b = to[w];
          v.put(w, { x: a.x, w: a.w, y: lerp(a.y, b.y, k), h: lerp(a.h, b.h, k) });
        });
        // the filled shift leaves, what waits for a decision takes its place and becomes the green panel
        v.cards.open.style.opacity = String(1 - ease(prog(t, T.done, T.done + 0.3)));
        const said = t >= T.click;
        req.classList.toggle("k-said", said);
        req.style.height = `${56 * (1 - k)}px`;
        req.style.opacity = String(1 - prog(t, T.done, T.done + 0.3));
        green.style.opacity = String(ease(prog(t, T.done + 0.35, T.done + 0.8)));
        wait.classList.toggle("k-green", t >= T.done + 0.55);
        const left = t >= T.done ? 3 : 4;
        setText(reqn, `${left} ${lang === "nl" ? "verzoeken" : "requests"}`);
        setCount(stage, "requests", left);
        const a = 1 - ease(prog(t, T.done, T.done + 0.3)), b = ease(prog(t, T.done + 0.25, T.done + 0.75));
        [h, say].forEach((pair) => {
          pair[0].style.opacity = String(a);
          pair[1].style.opacity = String(b);
          pair[1].style.transform = `translateY(${(1 - b) * 14}px)`;
        });
        v.day(lerp(NOW, END, ease(prog(t, T.run0, T.run1))), t >= T.done + 0.1 ? "Sanne de Graaf" : "");
        pointer(t);
      },
    };
  },
};
export default def;

// Live scene "Notities" (sky look): a note is dragged out of the menu onto the page and stays where it is when you go to
// another page (Vandaag to Rooster); there a line is typed in it and it is moved next to the day it is about.
import { ease, easeOut, lerp, pointerAt, pointerLayer, prog, setText, type Move, type SceneDef } from "./kit";
import { H, ic, NOW, rail, railY, setCount, setRail, W } from "./sky-kit";
import { DEFAULT_LAYOUT, NOTES, todayHtml, todayView, type Widget } from "./sky-today";
import { weekGrid, weekTitle } from "./sky-week";

const T = { menu: 1.8, grab: 3.0, drop: 4.7, go: 6.0, focus: 7.3, type0: 7.6, type1: 9.4, grab2: 10.3, drop2: 11.5 };
const DUR = 14;
const TYPED = { nl: "\nVera en Roos staan al", en: "\nVera and Roos are on" };

const def: SceneDef = {
  w: W, h: H, duration: DUR, zoomTarget: 0.38, maxZoom: 2.2,
  camera: [[0, 720, 450, 0], [0.6, 720, 450, 0], [1.7, 330, 640, 1], [3.0, 330, 640, 1], [4.6, 620, 480, 0.8], [5.8, 420, 400, 0.6], [6.6, 560, 420, 0.5], [7.6, 720, 480, 1], [9.8, 720, 480, 1], [11.4, 980, 480, 0.9], [12.4, 980, 480, 0.9], [13.4, 720, 450, 0], [DUR, 720, 450, 0]],
  create(stage, lang) {
    const nl = lang === "nl";
    stage.innerHTML = `<div class="sk"><div class="sk-sky"></div><div class="sk-page" data-p1>${todayHtml(lang)}</div><div class="sk-page" data-p2>${weekTitle(lang)}<div class="sk-weekcol">${weekGrid(lang)}</div></div>${rail(lang)}
      <div class="sk-nmenu" data-nmenu><p>${nl ? "Sleep een notitie naar de plek waar je hem wilt." : "Drag a note to where you want it."}</p>${NOTES[lang].map(([a, b]) => `<div><b>${a}</b><small>${b}</small></div>`).join("")}<em>${ic("plus", 18, 1.8)}${nl ? "Nieuwe notitie" : "New note"}</em></div>
      <div class="sk-note" data-note><div>${ic("gripH")}${ic("trash", 16)}${ic("x", 17, 1.8)}</div><p><span></span><i></i></p></div></div>`;
    const p1 = stage.querySelector<HTMLElement>("[data-p1]")!, p2 = stage.querySelector<HTMLElement>("[data-p2]")!;
    const v = todayView(p1, lang);
    const at = v.places(DEFAULT_LAYOUT);
    (Object.keys(v.cards) as Widget[]).forEach((w) => v.put(w, at[w]));
    v.cards.open.classList.add("k-clear");
    v.day(NOW, "");
    v.q("[data-h='1']").style.opacity = v.q("[data-say='1']").style.opacity = "0";
    v.q("[data-reqn]").textContent = nl ? "4 verzoeken" : "4 requests";
    setCount(stage, "requests", 4);
    const menu = stage.querySelector<HTMLElement>("[data-nmenu]")!, row = menu.querySelector<HTMLElement>("div")!, rowSub = row.lastElementChild as HTMLElement;
    const note = stage.querySelector<HTMLElement>("[data-note]")!, text = note.querySelector<HTMLElement>("p span")!, caret = note.querySelector<HTMLElement>("p i")!;
    const rowNote = v.q("[data-noterow='0']"), railNote = stage.querySelector<HTMLElement>("[data-ri='notes']")!;
    const rowY = H - 24 - menu.offsetHeight + row.offsetTop + row.offsetHeight / 2;
    const base = NOTES[lang][0].join("\n"), typed = TYPED[lang];
    const start: [number, number] = [640, 700];
    const moves: Move[] = [
      { t0: 0.8, t1: 1.7, x: 54, y: railY("notes") + 4 },
      { t0: 2.2, t1: 2.9, x: 210, y: rowY },
      { t0: 3.1, t1: 4.5, x: 620, y: 400 }, // held 60,20 from its corner
      { t0: 5.0, t1: 5.9, x: 54, y: railY("schedule") + 4 },
      { t0: 6.5, t1: 7.2, x: 700, y: 475 },
      { t0: 9.6, t1: 10.2, x: 640, y: 402 },
      { t0: 10.4, t1: 11.4, x: 893, y: 372 },
      { t0: 11.8, t1: 12.8, x: 1000, y: 690 },
    ];
    const pointer = pointerLayer(stage, start, moves, [T.menu, T.grab, T.go, T.focus, T.grab2]);
    const held = (t: number): [number, number] => { const [x, y] = pointerAt(start, moves, t); return [x - 60, y - 20]; };
    const spot1 = held(T.drop), hold2 = pointerAt(start, moves, T.grab2);
    return {
      update(t) {
        const there = ease(prog(t, T.go, T.go + 0.35));
        p1.style.opacity = String(1 - there);
        p1.style.visibility = there >= 1 ? "hidden" : "";
        p2.style.opacity = String(there);
        setRail(stage, "today", "schedule", there);
        // the list opens from the menu and closes when you press somewhere else
        const m = easeOut(prog(t, T.menu, T.menu + 0.25)) * (1 - prog(t, T.go - 0.05, T.go + 0.1));
        menu.style.opacity = String(m);
        menu.style.transform = `translateY(${(1 - m) * 10}px)`;
        railNote.classList.toggle("k-open", m > 0.5);
        row.classList.toggle("k-hov", t > 2.75 && t < T.drop);
        const down = t >= T.drop;
        setText(rowSub, (down ? (nl ? "op je scherm, " : "on your screen, ") : "") + NOTES[lang][0][1]);
        setText(rowNote, (down ? (nl ? "op je scherm, " : "on your screen, ") : "") + rowNote.dataset.sub);
        setCount(stage, "notes", down ? 2 : 3);
        // the note: carried, lying still over both pages, then moved by its head
        const carry = t >= 3.12;
        const [x, y] = t < T.drop ? held(t) : [spot1[0], spot1[1]];
        const now2 = pointerAt(start, moves, Math.min(t, T.drop2));
        const dx = t >= T.grab2 ? now2[0] - hold2[0] : 0, dy = t >= T.grab2 ? now2[1] - hold2[1] : 0;
        note.style.opacity = carry ? String(prog(t, 3.12, 3.25)) : "0";
        note.style.transform = `translate3d(${x + dx}px,${y + dy}px,0)`;
        const n = Math.floor(lerp(0, typed.length, prog(t, T.type0, T.type1)));
        setText(text, base + typed.slice(0, n));
        caret.style.opacity = t >= T.focus && t < T.grab2 && (t < T.type1 ? true : (t * 1.8) % 1 < 0.5) ? "1" : "0";
        pointer(t);
      },
    };
  },
};
export default def;

// Live scene "Automatisch roosteren" (sky look): a new week with only the fixed shifts on it. Acties, Genereren: the
// engine works out the rest and the week fills up. Then it is published and the team hears about it.
import { ease, easeOut, pointerLayer, prog, setText, type Lang, type SceneDef } from "./kit";
import { DAYS, DEPTS, H, ic, posOf, rail, setCount, setRail, showToast, toast, W, WEEK } from "./sky-kit";
import { pil, shiftsWord, weekGrid, weekTitle, type WeekOptions } from "./sky-week";

const T = { menu: 2.0, gen: 3.2, fill0: 5.7, fill1: 8.3, pub: 9.7, yes: 11.0 };
const DUR = 14.4;
// the fixed shifts, already on it: row-day
const FIXED = new Set(["1-1", "1-3", "5-0", "5-5", "9-0", "9-2", "4-4", "7-1"]);
// who takes the two shifts that are open in the other scenes
const EXTRA: Record<string, string> = { "2-3": "Sanne de Graaf", "2-5": "Jesse Bos" };
const who = (r: number, d: number) => WEEK[r].cells[d] === null ? null : WEEK[r].cells[d] || EXTRA[`${r}-${d}`];
const SLOTS = WEEK.flatMap((s, r) => s.cells.map((_, d) => ({ r, d, who: who(r, d), key: `${r}-${d}` }))).filter((s) => s.who && !FIXED.has(s.key));
// the wave runs over the grid from the top left, a little uneven
const ORDER = SLOTS.map((s, i) => ({ ...s, o: s.r * 0.75 + s.d * 1.1 + ((i * 7) % 5) * 0.35 })).sort((a, b) => a.o - b.o);

const def: SceneDef = {
  w: W, h: H, duration: DUR, zoomTarget: 0.42, maxZoom: 2.2,
  camera: [[0, 720, 450, 0], [0.6, 720, 450, 0], [1.8, 1100, 260, 0.9], [3.6, 1100, 260, 0.9], [5.0, 540, 360, 0.8], [6.4, 540, 420, 0.8], [8.2, 900, 560, 0.6], [9.4, 1100, 260, 0.8], [11.2, 800, 440, 0.8], [12.6, 720, 450, 0], [DUR, 720, 450, 0]],
  create(stage, lang: Lang) {
    const nl = lang === "nl";
    const o: WeekOptions = { week: 2, period: nl ? "11 t/m 17 januari" : "11 to 17 January", from: 11, today: -1, open: SLOTS.length };
    const item = (t: string, extra = "", attr = "") => `<div ${attr}>${t}${extra}</div>`;
    stage.innerHTML = `<div class="sk"><div class="sk-sky"></div>${weekTitle(lang, o)}
      <div class="sk-weekcol"><div data-draftwrap style="overflow:hidden"><div class="sk-draft"><b>${nl ? "Concept" : "Draft"}</b> ${nl ? "Deze week is nog niet gepubliceerd. Het team ziet nog niets." : "This week is not published yet. The team sees nothing so far."}</div></div>
        ${weekGrid(lang, o, (r, d) => (FIXED.has(`${r}-${d}`) ? pil(who(r, d), "", `<i>${ic("lock", 11, 2.2)}</i>`) : pil(who(r, d) === null ? null : "")))}</div>${rail(lang)}
      <div class="sk-pop" data-menu style="left:1096px;top:72px;width:264px">${item(nl ? "Genereren" : "Generate", `<small>${SLOTS.length} open</small>`, "data-gen-item")}${item(nl ? "Roostersuggesties" : "Schedule suggestions")}<hr>${item(nl ? "Exporteer PDF" : "Export PDF")}${item(nl ? "Exporteer Excel" : "Export Excel")}<hr>${item(nl ? "Week leegmaken" : "Clear week")}${item(nl ? "Dagen sluiten…" : "Close days…")}</div>
      <div class="sk-scrim" data-scrim><div class="sk-confirm"><p>${nl ? "Deze week publiceren en alle medewerkers informeren?" : "Publish this week's schedule and notify all employees?"}</p><div><span>${nl ? "Annuleren" : "Cancel"}</span><span class="k-on" data-yes>${nl ? "Publiceren" : "Publish"}</span></div></div></div>
      ${toast(nl ? "Rooster gepubliceerd." : "Schedule published.")}</div>`;
    const root = stage.firstElementChild as HTMLElement;
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const genWrap = q("[data-gen]");
    genWrap.style.overflow = "hidden";
    genWrap.innerHTML = `<div class="sk-genbar"><p><b>${nl ? "Rooster wordt berekend…" : "Working out the schedule…"}</b><span data-sec></span></p><div><i data-genbar></i></div><small data-phase>&nbsp;</small></div>`;
    const draft = q("[data-draftwrap]"), DH = draft.offsetHeight, GH = (genWrap.firstElementChild as HTMLElement).offsetHeight + 28; // with its margins
    const cells = ORDER.map((s, i) => ({ ...s, i, el: q(`[data-cell="${s.key}"]`), on: false, at: T.fill0 + (i / ORDER.length) * (T.fill1 - T.fill0) }));
    const menu = q("[data-menu]"), genItem = q("[data-gen-item]"), scrim = q("[data-scrim]"), dialog = scrim.firstElementChild as HTMLElement, tst = q("[data-toast]");
    const open = q("[data-wopen]"), sum = q("[data-sumopen]"), version = q("[data-version]"), publish = q("[data-publish]");
    const days = DAYS.nl.map((_, d) => ({ el: q(`[data-dayopen="${d}"]`), d, total: WEEK.filter((s) => s.cells[d] !== null).length, n: -1 }));
    const depts = DEPTS.map((_, n) => ({ el: q(`[data-deptopen="${n}"]`), n, was: -1 }));
    const bar = q("[data-genbar]"), sec = q("[data-sec]"), phase = q("[data-phase]");
    setRail(stage, "schedule");
    setCount(stage, "requests", 4);
    setCount(stage, "notes", 3);
    const a = posOf(q("[data-actions]"), root), g = posOf(genItem, root), p = posOf(publish, root), y = posOf(q("[data-yes]"), root);
    const pointer = pointerLayer(stage, [760, 520], [
      { t0: 0.9, t1: 1.9, x: a.x, y: a.y + 4 }, { t0: 2.3, t1: 3.1, x: g.x - 50, y: g.y + 4 }, { t0: 3.8, t1: 5.0, x: 930, y: 640 },
      { t0: 8.6, t1: 9.6, x: p.x, y: p.y + 4 }, { t0: 10.0, t1: 10.9, x: y.x, y: y.y + 4 }, { t0: 11.6, t1: 12.6, x: 1010, y: 620 },
    ], [T.menu, T.gen, T.pub, T.yes]);
    return {
      update(t) {
        const m = easeOut(prog(t, T.menu, T.menu + 0.18)) * (1 - prog(t, T.gen, T.gen + 0.12));
        menu.style.opacity = String(m);
        menu.style.transform = `translateY(${(1 - m) * -6}px)`;
        genItem.classList.toggle("k-hov", t > 2.8);
        const gk = ease(prog(t, T.gen + 0.1, T.gen + 0.45)) * (1 - ease(prog(t, T.fill0 - 0.15, T.fill0 + 0.2)));
        genWrap.style.height = `${GH * gk}px`;
        const gp = prog(t, T.gen + 0.2, T.fill0 - 0.1);
        bar.style.width = `${gp * 95}%`;
        setText(sec, `${Math.floor(gp * 8)} s`);
        setText(phase, gp < 0.2 ? (nl ? "Beschikbaarheid en regels verzamelen" : "Gathering availability and rules") : gp < 0.7 ? (nl ? "Beste verdeling zoeken" : "Looking for the best split") : nl ? "Nog even: kijken of het nog beter kan" : "Almost there: checking whether it can be better");
        let left = 0;
        const perDay = [0, 0, 0, 0, 0, 0, 0], perDept = [0, 0, 0];
        for (const c of cells) {
          const on = t >= c.at;
          if (!on) { left++; perDay[c.d]++; perDept[WEEK[c.r].dept]++; }
          if (on !== c.on) { c.on = on; c.el.innerHTML = pil(on ? c.who : ""); }
          const k = on ? easeOut(prog(t, c.at, c.at + 0.3)) : 1;
          const s = (c.el.firstElementChild as HTMLElement).style;
          s.transform = k < 1 ? `scale(${0.9 + 0.1 * k})` : "";
          s.opacity = k < 1 ? String(0.3 + 0.7 * k) : "";
        }
        setText(open, `${left} open`);
        open.style.display = sum.style.display = left ? "" : "none";
        setText(sum.lastElementChild as HTMLElement, `${left} open`);
        for (const d of days) if (d.n !== perDay[d.d]) { d.n = perDay[d.d]; d.el.innerHTML = d.n ? `<em>${d.n} open</em>` : shiftsWord(d.total, lang); }
        for (const d of depts) if (d.was !== perDept[d.n]) { d.was = perDept[d.n]; d.el.innerHTML = d.was ? `, <b>${d.was} open</b>` : ""; }
        const ask = ease(prog(t, T.pub, T.pub + 0.2)) * (1 - ease(prog(t, T.yes, T.yes + 0.2)));
        scrim.style.opacity = String(ask);
        dialog.style.transform = `translateY(${(1 - ask) * 10}px)`;
        const out = t >= T.yes + 0.2;
        publish.style.opacity = out ? "0.55" : "1";
        setText(version, out ? (nl ? "1, gepubliceerd" : "1, published") : nl ? "concept" : "draft");
        draft.style.height = `${DH * (1 - ease(prog(t, T.yes + 0.2, T.yes + 0.6)))}px`;
        showToast(tst, t, T.yes + 0.3, 2);
        pointer(t);
      },
    };
  },
};
export default def;

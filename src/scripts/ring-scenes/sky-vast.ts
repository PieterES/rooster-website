// Live scene "Vaste diensten" (sky look), for the demo page: the days a shift runs, a closed day that is opened again, and a
// regular who gets a fixed shift. The next week starts with that shift already filled (admin/schedule).
import { ease, easeOut, pointerLayer, prog, setText, type SceneDef } from "./kit";
import { av, DAYS, H, ic, posOf, rail, setCount, setRail, W, WEEK } from "./sky-kit";
import { pil, weekGrid, weekTitle } from "./sky-week";

const T = { edit: 2.0, day: 3.6, save: 5.0, shut: 6.7, open: 8.2, shift: 10.0, fix: 11.5, make: 13.2, next: 15.0 };
const DUR = 19;
const FIXED = new Set(["1-1", "1-3", "5-5", "9-0", "9-2", "4-4", "7-1"]);
const EXTRA: Record<string, string> = { "2-3": "Sanne de Graaf", "2-5": "Jesse Bos" };
const who = (r: number, d: number) => (WEEK[r].cells[d] === null ? null : WEEK[r].cells[d] || EXTRA[`${r}-${d}`]);
const CLOSED = "2-6", MINE = "5-0";
const GRID = 948;

const def: SceneDef = {
  w: W, h: H, duration: DUR, zoomTarget: 0.38, maxZoom: 2.2,
  camera: [[0, 720, 450, 0], [0.6, 720, 450, 0], [1.7, 520, 280, 0.8], [2.4, 520, 280, 0.8], [3.3, 1010, 420, 0.9], [5.2, 1010, 420, 0.9], [6.5, 1010, 280, 0.9], [8.4, 1010, 280, 0.9], [9.7, 520, 420, 0.8], [10.4, 520, 420, 0.8], [11.3, 1010, 400, 0.9], [13.4, 1010, 400, 0.9], [14.6, 530, 280, 0.8], [17.2, 530, 420, 0.8], [18.4, 720, 450, 0], [DUR, 720, 450, 0]],
  create(stage, lang) {
    const nl = lang === "nl";
    const t = (a: string, b: string) => (nl ? a : b);
    const lock = `<i>${ic("lock", 11, 2.2)}</i>`;
    const open2 = 0, open3 = WEEK.flatMap((s, r) => s.cells.map((c, d) => (c === null || `${r}-${d}` === CLOSED || `${r}-${d}` === MINE || FIXED.has(`${r}-${d}`) ? 0 : 1))).reduce<number>((a, b) => a + b, 0);
    const w2 = { week: 2, period: t("11 t/m 17 januari", "11 to 17 January"), from: 11, today: -1, open: open2 }, w3 = { week: 3, period: t("18 t/m 24 januari", "18 to 24 January"), from: 18, today: -1, open: open3 };
    const cell = (r: number, d: number) => (FIXED.has(`${r}-${d}`) ? pil(who(r, d), "", lock) : pil(who(r, d)));
    const cell3 = (r: number, d: number) => { const k = `${r}-${d}`; return k === CLOSED || who(r, d) === null ? pil(null) : FIXED.has(k) || k === MINE ? pil(who(r, d), k === MINE ? "k-mineshift" : "", lock) : pil(""); };
    const days = nl ? ["Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"] : ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
    const inp = (l: string, v: string) => `<div><small>${l}</small><div class="k-inp">${v}</div></div>`;
    const kv = (l: string, v: string) => `<dt>${l}</dt><dd>${v}</dd>`;
    const tick = (on: boolean, id = "") => `<i class="sk-ck ${on ? "k-on" : ""}" ${id}>${ic("check", 12, 3)}</i>`;
    const page = (o: typeof w2, c: typeof cell, n: number) => `<div class="sk-page" data-wk="${n}">${weekTitle(lang, o)}<div class="sk-weekcol"><div class="sk-draft"><b>${t("Concept", "Draft")}</b> ${t("Deze week is nog niet gepubliceerd. Het team ziet nog niets.", "This week is not published yet. The team sees nothing so far.")}</div>${weekGrid(lang, o, c)}</div></div>`;
    stage.innerHTML = `<div class="sk"><div class="sk-sky"></div>${page(w2, cell, 2)}${page(w3, cell3, 3)}
      <aside class="sk-side" data-side><div class="k-tabs2"><span class="k-on">${t("Dienst", "Shift")}</span><span>Team</span></div>
        <div data-pane="0"><small>${t("Dienst wijzigen", "Edit shift")} · Bar</small><h2><i style="background:#8c2f39"></i>Sluit</h2>${inp(t("Naam", "Name"), "SLUIT")}<div class="k-duo2">${inp(t("Begin", "Start"), "21:30")}${inp(t("Einde", "End"), "01:00")}</div>${inp(t("Min. functie", "Min. function"), "Bartender")}<small>${t("Dagen", "Days")}</small><div class="k-days">${days.map((d, i) => `<span class="${i > 2 ? "k-on" : ""}" ${i === 6 ? "data-sun" : ""}>${d}</span>`).join("")}</div><div class="k-scope" data-scope><span>${t("Alleen deze week", "This week only")}</span><span class="k-on">${t("Vanaf deze week", "From this week on")}</span></div><p class="k-ckl">${tick(true)}${t("Sluitdienst", "Closing shift")}</p><div class="k-acts"><span class="k-on" data-save>${t("Opslaan", "Save")}</span><span>${t("Annuleren", "Cancel")}</span></div></div>
        <div data-pane="1"><small>${t("Zondag 17 januari, Bar", "Sunday 17 January, Bar")}</small><h2><i style="background:#8c2f39"></i>Sluit</h2><p class="k-txt">21:30–01:00, ${t("gesloten", "closed")}</p><div class="k-acts k-col"><span data-reopen>${t("Alleen deze week openen", "Open this week only")}</span><span>${t("Openen vanaf deze week", "Open from this week on")}</span></div></div>
        <div data-pane="2"><header><p>${t("Maandag 11 januari, Bediening", "Monday 11 January, Bediening")}<b>${t("Wijzigen", "Edit")}</b></p><h2>Diner</h2><p><strong>17:00–23:00</strong>${t("6 uur", "6 hours")}</p><div>${av("Vera Hoekstra", "k-md")}<b>Vera Hoekstra</b>${ic("x", 17)}</div></header><dl>${kv(t("Functie", "Function"), "Hoofdober")}${kv(t("Vaste dienst", "Fixed shift"), `<span>${tick(false, "data-fix")}<em data-fixt></em></span>`)}${kv(t("Prioriteit", "Priority"), t("normaal", "normal"))}${kv("Status", `<u>${t("concept", "draft")}</u>`)}</dl>
          <div class="sk-opt" data-form><div style="padding-top:12px"><div class="k-form"><small>${t("Vaste dienst: hoe lang?", "Fixed shift: for how long?")}</small><div class="k-inp">${t("Zonder einde", "No end")}${ic("chevD", 16)}</div><p>${t("Elke week vaste dienst van <b>Vera Hoekstra</b> op <b>maandag Diner</b>, vanaf week 2, zonder einde.", "Every week <b>Vera Hoekstra</b>'s fixed shift on <b>Monday Diner</b>, from week 2, no end.")}</p><div class="k-acts"><span class="k-on" data-make>${t("Vast maken", "Make fixed")}</span><span>${t("Annuleren", "Cancel")}</span></div></div></div></div></div>
      </aside>${rail(lang)}</div>`;
    const root = stage.firstElementChild as HTMLElement;
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const p2 = q('[data-wk="2"]'), p3 = q('[data-wk="3"]'), side = q("[data-side]"), panes = [...stage.querySelectorAll<HTMLElement>("[data-pane]")];
    const grid = p2.querySelector<HTMLElement>(".sk-grid")!, grid3 = p3.querySelector<HTMLElement>(".sk-grid")!;
    const col = grid.parentElement!, col3 = grid3.parentElement!;
    stage.querySelectorAll<HTMLElement>("[data-version]").forEach((e) => (e.textContent = t("concept", "draft")));
    stage.querySelectorAll<HTMLElement>("[data-publish]").forEach((e) => (e.style.opacity = "1"));
    const at = (k: string, n = 2) => stage.querySelector<HTMLElement>(`[data-wk="${n}"] [data-cell="${k}"]`)!;
    const sunday = at(CLOSED), mine = at(MINE), row = sunday.parentElement!.firstElementChild as HTMLElement, glow = at(MINE, 3).firstElementChild as HTMLElement;
    const badge = p2.querySelector<HTMLElement>("[data-wopen]")!, sumOpen = p2.querySelector<HTMLElement>("[data-sumopen]")!;
    const fix = q("[data-fix]"), fixText = q("[data-fixt]"), form = q("[data-form]"), FH = (form.firstElementChild as HTMLElement).offsetHeight;
    const scope = q("[data-scope]"), sun = q("[data-sun]"), chevs = [...p2.querySelectorAll<HTMLElement>(".sk-rt .k-rnd")];
    setRail(stage, "schedule");
    setCount(stage, "requests", 4);
    setCount(stage, "notes", 3);
    const layout = (k: number) => { col.style.width = `${1312 - (1312 - GRID) * k}px`; grid.classList.toggle("k-tight", k > 0.5); };
    const r = posOf(row, root);
    layout(1);
    const only = (n: number) => panes.forEach((p, i) => (p.style.display = i === n ? "" : "none"));
    only(0);
    const pDay = posOf(sun, root), pSave = posOf(q("[data-save]"), root), pCell = posOf(sunday, root), pMine = posOf(mine, root);
    only(1);
    const pOpen = posOf(q("[data-reopen]"), root);
    only(2);
    const pFix = posOf(fix, root), pMake = posOf(q("[data-make]"), root), pNext = posOf(chevs[1], root);
    layout(0);
    const pointer = pointerLayer(stage, [760, 640], [
      { t0: 0.9, t1: 1.9, x: r.x - 30, y: r.y + 4 }, { t0: 2.5, t1: 3.5, x: pDay.x, y: pDay.y + 3 }, { t0: 4.1, t1: 4.9, x: pSave.x, y: pSave.y + 4 },
      { t0: 5.7, t1: 6.6, x: pCell.x, y: pCell.y + 4 }, { t0: 7.2, t1: 8.1, x: pOpen.x, y: pOpen.y + 4 }, { t0: 8.9, t1: 9.9, x: pMine.x, y: pMine.y + 4 },
      { t0: 10.5, t1: 11.4, x: pFix.x, y: pFix.y + 4 }, { t0: 12.2, t1: 13.1, x: pMake.x, y: pMake.y + 4 }, { t0: 14.0, t1: 14.9, x: pNext.x, y: pNext.y + 4 }, { t0: 16, t1: 17, x: 700, y: 640 },
    ], [T.edit, T.day, T.save, T.shut, T.open, T.shift, T.fix, T.make, T.next]);
    const put = (el: HTMLElement, key: string, html: string) => { if (el.dataset.k !== key) { el.dataset.k = key; el.innerHTML = html; } };
    return {
      update(s) {
        const k = ease(prog(s, T.edit, T.edit + 0.35));
        layout(k);
        side.style.opacity = String(k);
        side.style.transform = `translateX(${(1 - k) * 20}px)`;
        const pane = s >= T.shift ? 2 : s >= T.shut ? 1 : 0, since = [T.edit, T.shut, T.shift][pane];
        only(pane);
        panes[pane].style.opacity = String(pane ? easeOut(prog(s, since, since + 0.25)) : 1);
        sun.classList.toggle("k-on", s < T.day);
        scope.style.display = s >= T.day ? "" : "none";
        row.classList.toggle("k-picked", s >= T.edit && s < T.shut);
        // Sunday: off from this week on, then open again for this week only
        const state = s < T.save ? "a" : s < T.open ? "b" : "c";
        put(sunday, state, state === "a" ? cell(2, 6) : pil(state === "b" ? null : ""));
        sunday.classList.toggle("k-picked", s >= T.shut && s < T.shift);
        const open = s >= T.open ? 1 : 0;
        setText(badge, `${open} open`);
        badge.style.display = sumOpen.style.display = open ? "" : "none";
        setText(sumOpen.lastElementChild as HTMLElement, "1 open");
        const fixed = s >= T.make;
        put(mine, fixed ? "l" : "o", pil(who(5, 0), "", fixed ? lock : ""));
        mine.classList.toggle("k-picked", s >= T.shift);
        fix.classList.toggle("k-on", fixed);
        setText(fixText, fixed ? t("zonder einde", "no end") : t("nee", "no"));
        form.style.height = `${FH * ease(prog(s, T.fix, T.fix + 0.35)) * (1 - ease(prog(s, T.make, T.make + 0.3)))}px`;
        const n = ease(prog(s, T.next, T.next + 0.35));
        p2.style.opacity = String(1 - n);
        p3.style.opacity = String(n);
        p2.style.visibility = n >= 1 ? "hidden" : "";
        // the panel goes with the week it belongs to
        if (n > 0) { side.style.opacity = String(1 - n); col3.style.width = `${GRID + (1312 - GRID) * n}px`; grid3.classList.toggle("k-tight", n < 0.5); }
        const g = ease(prog(s, T.next + 0.7, T.next + 1.1));
        glow.style.boxShadow = `0 0 0 ${2 * g}px #fff, 0 0 0 ${4 * g}px #1d4a38`;
        pointer(s);
      },
    };
  },
};
export default def;

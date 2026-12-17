// Live scene "Beschikbaarheid" (sky look): the maximum number of days, then a day opens and shifts are ticked. One tap:
// can, two taps: prefers. Saved from the bar at the bottom (components/shift-availability-panel.tsx).
import { ease, lerp, pointerLayer, prog, scrollTable, setText, type SceneDef } from "./kit";
import { ic } from "./sky-kit";
import { banner, inPage, PH, phone, showBanner } from "./sky-phone";

const T = { grab: 1.8, drop: 3.0, down: 3.5, open: 5.2, a: 6.6, b1: 7.7, b2: 8.3, save: 10.2 };
const DUR = 13;
const SHIFTS = [["Lunch", "11:00–15:30"], ["Middag", "14:30–20:00"], ["Diner", "17:00–23:00"]];
// per day: 0 nothing, 1 can, 2 prefers
const WEEK0 = [[0, 1, 1], [0, 0, 2], [1, 0, 1], [0, 1, 2], [0, 0, 0], [1, 1, 0], [0, 0, 0]];
const DAY = 4; // Friday opens

const def: SceneDef = {
  ...PH, duration: DUR, zoomTarget: 0.6, maxZoom: 1, camera: [[0, 195, 422, 0], [DUR, 195, 422, 0]],
  create(stage, lang) {
    const nl = lang === "nl";
    const t = (a: string, b: string) => (nl ? a : b);
    const days = nl ? ["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag", "Zondag"] : ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const say = (p: number[]) => {
      const n = p.filter(Boolean).length, pref = p.filter((x) => x === 2).length;
      return n ? `${n} ${nl ? (n === 1 ? "dienst" : "diensten") : n === 1 ? "shift" : "shifts"}${pref ? ` · ${pref} ${t("voorkeur", "preferred")}` : ""}` : t("Niet beschikbaar", "Not available");
    };
    const cls = ["", "k-can", "k-pref"];
    const row = (d: string, i: number) => `<div class="sk-avd"><div class="k-rowd" data-d="${i}"><b>${d}</b><span><small style="font-size:15px" data-say="${i}" class="${WEEK0[i].some(Boolean) ? "" : "k-none"}">${say(WEEK0[i])}</small><span class="sk-blk">${WEEK0[i].map((x) => `<i class="${cls[x]}"></i>`).join("")}</span></span>${ic("chevR", 16)}</div>
      ${i === DAY ? `<div class="sk-fold" data-fold><div><p><i style="background:#1f5a4a"></i>Bediening</p>${SHIFTS.map(([n, h], k) => `<div class="sk-tick" data-tick="${k}"><b>${n}</b><span>${h}</span><i>${ic("check", 15, 2.2)}${ic("checks", 15, 2.2)}</i></div>`).join("")}</div></div>` : ""}</div>`;
    stage.innerHTML = phone(lang, 1, `<h1 class="k-title">${t("Wanneer kun je?", "When can you?")}</h1><div class="sk-block"><div class="sk-av-top"><b>${t("Vaste week", "Fixed week")}</b><small>${t("Geldt elke week", "Applies every week")}</small><em>${t("Tik voor per week", "Tap for by week")}</em><p>${t("Laatste wijziging: wo 16-12 om 14:49", "Last change: Wed 16-12 at 14:49")}</p><p>${t("Hoeveel dagen wil je maximaal werken?", "How many days do you want to work at most?")}</p></div>
      <div class="sk-slide"><i></i><i data-fill></i><b data-thumb></b></div><div class="sk-ticks">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<span data-n="${n}">${n}</span>`).join("")}</div>
      <p class="sk-lab">${t("Algemene notitie", "General note")}</p><div class="sk-field">${t("Voeg een notitie toe…", "Add a note…")}</div>${days.map(row).join("")}</div>`,
      `<div class="sk-ban k-save" data-unsaved><div><span class="k-mark">${ic("x", 18, 2.6)}</span><p>${t("Nog niet opgeslagen", "Not saved yet")}</p><span class="k-b">${t("Herstel", "Reset")}</span><span class="k-b k-on" data-save>${t("Opslaan", "Save")}</span></div></div>${banner("check", t("Opgeslagen", "Saved"))}`);
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const page = q("[data-page]"), fold = q("[data-fold]"), FH = (fold.firstElementChild as HTMLElement).offsetHeight;
    const fill = q("[data-fill]"), thumb = q("[data-thumb]"), nums = [...stage.querySelectorAll<HTMLElement>("[data-n]")];
    const ticks = [...stage.querySelectorAll<HTMLElement>("[data-tick]")], dayRow = q(`[data-d="${DAY}"]`), dayBlocks = [...dayRow.querySelectorAll<HTMLElement>(".sk-blk i")];
    const label = q(`[data-say="${DAY}"]`), unsaved = q("[data-unsaved]"), saved = q("[data-ban]"), save = q("[data-save]"), chev = dayRow.lastElementChild as SVGElement;
    const heights = (s: number) => { fold.style.height = `${ease(prog(s, T.open, T.open + 0.4)) * FH}px`; };
    heights(0);
    const W = (thumb.parentElement as HTMLElement).offsetWidth, X = (n: number) => 14 + ((n - 1) / 6) * (W - 28);
    const S = inPage(dayRow, page).y - 250;
    const scroll = scrollTable(DUR, page, 844, heights, (s) => S * ease(prog(s, T.down, T.down + 1.2)));
    const sl = inPage(thumb.parentElement as HTMLElement, page).y, dy = inPage(dayRow, page).y - scroll(T.open);
    heights(DUR);
    const ty = ticks.map((k) => inPage(k, page).y - scroll(T.a));
    heights(0);
    const bx = 14 + save.offsetLeft + save.offsetWidth / 2, by = 844 - 92 - unsaved.offsetHeight / 2;
    const pointer = pointerLayer(stage, [300, 600], [
      { t0: 0.8, t1: 1.7, x: 32 + X(5), y: sl }, { t0: 1.9, t1: 2.9, x: 32 + X(4), y: sl }, { t0: 4.2, t1: 5.1, x: 220, y: dy },
      { t0: 5.8, t1: 6.5, x: 300, y: ty[1] }, { t0: 6.9, t1: 7.6, x: 300, y: ty[2] }, { t0: 9.0, t1: 10.1, x: bx, y: by }, { t0: 11, t1: 12, x: 320, y: 660 },
    ], [T.grab, T.open, T.a, T.b1, T.b2, T.save]);
    return {
      update(s) {
        heights(s);
        page.style.transform = `translate3d(0,${-scroll(s)}px,0)`;
        const n = lerp(5, 4, ease(prog(s, 1.9, 2.9)));
        fill.style.width = thumb.style.left = `${X(n)}px`;
        nums.forEach((e, i) => e.classList.toggle("k-on", i + 1 === Math.round(n)));
        const now = [0, s >= T.a ? 1 : 0, s >= T.b2 ? 2 : s >= T.b1 ? 1 : 0];
        ticks.forEach((e, i) => { e.classList.toggle("k-can", now[i] === 1); e.classList.toggle("k-pref", now[i] === 2); });
        dayBlocks.forEach((e, i) => (e.className = cls[now[i]]));
        setText(label, say(now));
        label.classList.toggle("k-none", !now.some(Boolean));
        chev.style.transform = `rotate(${90 * ease(prog(s, T.open, T.open + 0.3))}deg)`;
        // the bar comes with the first change and dissolves into "Opgeslagen"
        const k = ease(prog(s, T.drop - 0.3, T.drop)) * (1 - ease(prog(s, T.save + 0.15, T.save + 0.4)));
        unsaved.style.opacity = String(k);
        unsaved.style.transform = `translateY(${s < T.save ? (1 - k) * 12 : 0}px)`;
        showBanner(saved, s, T.save + 0.15);
        pointer(s);
      },
    };
  },
};
export default def;

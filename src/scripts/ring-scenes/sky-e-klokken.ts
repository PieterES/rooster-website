// Live scene "Klokken" (sky look): clock in, the rings fill with the shift, clock out with the break and the meal, and the
// hours stand in the list (me/clock).
import { ease, lerp, pointerLayer, prog, scrollTable, setText, type SceneDef } from "./kit";
import { DAYS, hhmm, hm, ic, ring } from "./sky-kit";
import { banner, inPage, PH, phone, shiftRow, showBanner } from "./sky-phone";

const T = { in: 2.0, run0: 2.9, run1: 6.6, out: 7.6, brk: 8.7, meal: 9.5, ok: 10.5, down: 11.1 };
const DUR = 14.4;
const IN = 17 * 60, OUT = 23 * 60;

const def: SceneDef = {
  ...PH, duration: DUR, zoomTarget: 0.6, maxZoom: 1, camera: [[0, 195, 422, 0], [DUR, 195, 422, 0]],
  create(stage, lang) {
    const nl = lang === "nl";
    const t = (a: string, b: string) => (nl ? a : b);
    const D = DAYS[lang], u = t("u", "h");
    const entry = (d: number, name: string, time: string, brk: string, h: string, attr = "") => shiftRow(D[d], 14 + d, `Bediening, ${name}`, [time, brk], `<i class="k-tm" ${attr ? "data-h" : ""}>${h} ${u}</i>${ic("chevR", 16)}`, attr);
    const pause = (m: number) => `${m} min ${t("pauze", "break")}`;
    stage.innerHTML = phone(lang, 3, `<h1 class="k-title" style="padding-bottom:0">${t("Klok in en uit", "Clock in and out")}</h1><div class="sk-clock"><svg viewBox="0 0 214 214" width="214" height="214">${ring(107, 101, Array(60).fill("f"), 2.5).replaceAll("data-dot-i", "data-o")}${ring(107, 84, Array(30).fill("f"), 3.2)}<text x="107" y="117" text-anchor="middle" data-big></text><text class="k-sub" x="107" y="141" text-anchor="middle" data-sub>${t("aan het werk", "at work")}</text></svg>
        <h2 data-state></h2><p data-line></p><div data-btn></div><p>${t("Afronden op het kwartier: inklokken naar boven, uitklokken naar beneden.", "Rounding to the quarter: clocking in up, clocking out down.")}</p></div>
      <div class="sk-block" style="margin-top:0"><p style="font-size:15px;color:var(--ink2)">${t("Klopt iets niet? Tik op de dienst om een correctie aan te vragen.", "Something off? Tap the shift to ask for a correction.")}</p>
        <div class="sk-cyc"><span>${ic("chevL", 20)}</span><div><b>Week 51</b><small>${t("ma 14 t/m zo 20", "mon 14 to sun 20")}</small></div><span style="opacity:.35">${ic("chevR", 20)}</span></div>
        <div style="margin-top:16px;border-top:1px solid var(--rule)"><div class="sk-opt" data-today><div style="padding:0">${entry(3, "Diner", "17:00–23:00", pause(30), "5:30", "data-e")}</div></div>${entry(2, "Lunch", "11:00–15:30", pause(15), "4:15")}${entry(0, "Diner", "17:00–23:00", pause(30), "5:30")}</div>
        <div style="display:flex;justify-content:space-between;padding-top:12px;border-top:1px solid var(--rule);font-size:16.5px"><span style="font:400 21px var(--serif)">${t("Totaal", "Total")}</span><b data-total></b></div></div>`,
      `<div class="sk-sheetbg" data-dim></div><div class="sk-bsheet" data-sheet><small>${t("Uitklokken om", "Clock out at")} 23:00</small><h2>${t("Hoe ging je dienst?", "How did your shift go?")}</h2><small>${t("Pauze", "Break")}</small><div>${["0:00", "0:15", "0:30", "0:45", "1:00", t("Anders", "Other")].map((x, i) => `<span data-brk="${i}">${x}</span>`).join("")}</div><small>${t("Maaltijd gegeten", "Had a meal")}</small><div class="k-two"><span data-meal="1">${t("Ja", "Yes")}</span><span data-meal="0">${t("Nee", "No")}</span></div><div class="k-two" style="margin:22px 0 0"><span class="k-btn">${t("Terug", "Back")}</span><span class="k-btn k-on" data-ok>${t("Uitklokken", "Clock out")}</span></div></div>
      ${banner("clock", `${t("Ingeklokt om", "Clocked in at")} 17:00`, nl ? ["Ingeklokt", "Uitgeklokt"] : ["Clocked in", "Clocked out"], 1)}${banner("clock", `${t("Uitgeklokt om", "Clocked out at")} 23:00`, nl ? ["Ingeklokt", "Uitgeklokt"] : ["Clocked in", "Clocked out"], 2)}`);
    const root = stage.firstElementChild as HTMLElement;
    const q = <E extends Element = HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const page = q("[data-page]"), big = q<SVGElement>("[data-big]") as unknown as HTMLElement, sub = q<SVGElement>("[data-sub]"), state = q("[data-state]"), line = q("[data-line]"), btn = q("[data-btn]");
    const outer = [...stage.querySelectorAll<SVGElement>("[data-o]")], inner = [...stage.querySelectorAll<SVGElement>("[data-dot-i]")];
    const today = q("[data-today]"), TH = (today.firstElementChild as HTMLElement).offsetHeight, total = q("[data-total]");
    const dim = q("[data-dim]"), sheet = q("[data-sheet]"), SH = sheet.offsetHeight, bans = [...stage.querySelectorAll<HTMLElement>("[data-ban]")];
    const brk = [...stage.querySelectorAll<HTMLElement>("[data-brk]")], meal = [...stage.querySelectorAll<HTMLElement>("[data-meal]")];
    const heights = (s: number) => { today.style.height = s >= T.ok ? `${TH}px` : "0"; };
    const at = (e: HTMLElement) => { const p = inPage(e, root); return { x: p.x, y: p.y }; };
    setText(btn, t("Inklokken", "Clock in"));
    setText(state, "x");
    setText(line, "x");
    const b = inPage(btn, page), b2 = at(brk[2]), m1 = at(meal[0]), ok = at(q("[data-ok]"));
    heights(DUR);
    const S = inPage(today, page).top - 300;
    const scroll = scrollTable(DUR, page, 844, heights, (s) => S * ease(prog(s, T.down, T.down + 1.3)));
    heights(0);
    const pointer = pointerLayer(stage, [300, 700], [
      { t0: 0.8, t1: 1.8, x: b.x, y: b.y }, { t0: 2.7, t1: 3.5, x: 300, y: 700 }, { t0: 6.6, t1: 7.5, x: b.x, y: b.y }, { t0: 8.0, t1: 8.6, x: b2.x, y: b2.y },
      { t0: 8.9, t1: 9.4, x: m1.x, y: m1.y }, { t0: 9.8, t1: 10.4, x: ok.x, y: ok.y }, { t0: 11.4, t1: 12.4, x: 320, y: 660 },
    ], [T.in, T.out, T.brk, T.meal, T.ok]);
    return {
      update(s) {
        heights(s);
        page.style.transform = `translate3d(0,${-scroll(s)}px,0)`;
        const working = s >= T.in && s < T.ok, done = s >= T.ok;
        const now = lerp(IN, OUT, ease(prog(s, T.run0, T.run1)));
        setText(big, working ? hm(now - IN) : done ? "23:00" : "17:00");
        sub.style.opacity = working ? "1" : "0";
        // the outer ring is the seconds, the inner one the shift
        const sec = Math.floor((s * 6 + 14) % 60);
        outer.forEach((e, i) => e.setAttribute("class", `k-dot-${i <= sec ? "d" : "f"}`));
        const part = Math.round(((now - IN) / (OUT - IN)) * 30);
        inner.forEach((e, i) => { e.setAttribute("class", `k-dot-${i < part ? "d" : "f"}`); e.style.opacity = working ? "1" : "0"; });
        setText(state, working ? `${t("Ingeklokt sinds", "Clocked in since")} 17:00` : done ? t("Klaar voor vandaag", "Done for today") : t("Niet ingeklokt", "Not clocked in"));
        setText(line, working ? `${t("Werken tot", "Working until")} 23:00` : done ? t("Geen dienst meer vandaag", "No more shifts today") : `Diner ${hhmm(IN)}–${hhmm(OUT)}`);
        setText(btn, working ? t("Uitklokken", "Clock out") : t("Inklokken", "Clock in"));
        setText(total, `${done ? "15:15" : "9:45"} ${u}`);
        const k = ease(prog(s, T.out + 0.05, T.out + 0.35)) * (1 - ease(prog(s, T.ok + 0.05, T.ok + 0.35)));
        dim.style.opacity = String(k);
        sheet.style.transform = `translateY(${(1 - k) * (SH + 10)}px)`;
        brk.forEach((e, i) => e.classList.toggle("k-pick", i === (s >= T.brk ? 2 : 0)));
        meal.forEach((e, i) => e.classList.toggle("k-pick", i === (s >= T.meal ? 0 : 1)));
        showBanner(bans[0], s, T.in + 0.2, 1.9);
        showBanner(bans[1], s, T.ok + 0.3, 1.9);
        pointer(s);
      },
    };
  },
};
export default def;

// Live scene "Verzoeken" (sky look): everything that waits for a decision in one list, and next to it what you need to
// decide. A claim, time off and an hours correction are approved one after the other (admin/requests).
import { ease, pointerLayer, prog, setText, type SceneDef } from "./kit";
import { H, ic, posOf, rail, setCount, setRail, W, type IconName } from "./sky-kit";

const T = { yes0: 2.6, next0: 4.1, yes1: 6.6, next1: 8.0, yes2: 10.8 };
const DUR = 13.6;

const def: SceneDef = {
  w: W, h: H, duration: DUR, zoomTarget: 0.38, maxZoom: 2.2,
  camera: [[0, 720, 450, 0], [0.5, 720, 450, 0], [1.6, 930, 400, 1], [4.2, 930, 400, 1], [5.0, 880, 400, 0.9], [8.0, 930, 400, 1], [11.2, 930, 400, 1], [12.4, 720, 450, 0], [DUR, 720, 450, 0]],
  create(stage, lang) {
    const nl = lang === "nl";
    const t = (a: string, b: string) => (nl ? a : b);
    const rows: [IconName, string, string][] = [
      ["claim", t("Sanne wil do Sluit", "Sanne wants Thu Sluit"), t("Claim, do 17 dec", "Claim, Thu 17 Dec")],
      ["sun", t("Anna wil vrij", "Anna wants time off"), t("Verlof, 28 dec t/m 3 jan", "Leave, 28 Dec to 3 Jan")],
      ["clock", t("Roos corrigeert uren", "Roos corrects hours"), t("wo 16 dec, eind 20:00 wordt 20:30", "Wed 16 Dec, end 20:00 becomes 20:30")],
      ["turn", t("Emma en Daan ruilen", "Emma and Daan swap"), t("Ruil, za 19 dec", "Swap, Sat 19 Dec")],
      ["sun", t("Joost wil vrij", "Joost wants time off"), t("Verlof, 8 t/m 10 feb", "Leave, 8 to 10 Feb")],
    ];
    const chips: [string, number][] = [[t("Alles", "All"), 5], ["Claims", 1], [t("Ruilen", "Swaps"), 1], [t("Verlof", "Leave"), 2], [t("Uren", "Hours"), 1]];
    const px = (m: number) => ((m - 720) / 780) * 100;
    const bar = (n: string, a: number, b: number, mine = false) => `<li><span class="${mine ? "k-mine" : ""}" style="left:${px(a)}%;width:${px(b) - px(a)}%">${n}</span></li>`;
    const foot = (hint: string, i: number) => `<div class="k-foot"><span class="k-go" data-go="${i}">${t("Goedkeuren", "Approve")}</span><span class="k-deny">${t("Afwijzen", "Deny")}</span><small>${hint}</small><em data-stamp="${i}">${t("goedgekeurd", "approved")}</em><span class="k-go" data-next="${i}">${t("Volgende", "Next")}</span></div>`;
    const told = t("Je team krijgt meteen bericht", "Your team hears right away");
    const panels = [
      `<p>${t("Claim, gevraagd op 16 dec, 21:04", "Claim, asked on 16 Dec, 21:04")}</p><h2>${t("Sanne wil donderdag Sluit", "Sanne wants Thursday Sluit")}</h2><p class="k-big">${t("Donderdag 17 december, 21:30–01:00 (3,5 uur), Bar", "Thursday 17 December, 21:30–01:00 (3.5 hours), Bar")}</p>
        <div class="k-two"><div><b>${t("Bar die dag", "Bar that day")}</b><div class="k-ax">${[12, 14, 16, 18, 20, 22, 24].map((h) => `<span style="left:${px(h * 60)}%">${h % 24}</span>`).join("")}</div><ul>${[12, 14, 16, 18, 20, 22, 24].map((h) => `<i style="left:${px(h * 60)}%"></i>`).join("")}${bar("Lisa", 720, 1080)}${bar("Thomas", 1020, 1410)}${bar("Sanne", 1290, 1500, true)}</ul></div>
        <div><p class="k-line">${t("Vult een open dienst", "Fills an open shift")}</p><b>${t("Sanne die week", "Sanne that week")}</b><div class="k-dots">${"<i></i>".repeat(10)}${'<i class="k-sunny"></i>'.repeat(3)}</div><p>${t("9,5 wordt 13 uur, flex", "9.5 becomes 13 hours, flex")}</p></div></div>${foot(told, 0)}`,
      `<p>${t("Verlof, gevraagd op 15 dec, 10:12", "Leave, asked on 15 Dec, 10:12")}</p><h2>${t("Anna wil vrij", "Anna wants time off")}</h2><p class="k-big">${t("28 dec t/m 3 jan, 7 dagen", "28 Dec to 3 Jan, 7 days")}</p><p class="k-quote">“${t("Met mijn ouders naar Texel", "To Texel with my parents")}”</p>
        <div><b>${t("Dit komt open te staan", "This opens up")}</b><div class="k-opens"><span><b>${t("di 29 dec", "Tue 29 Dec")}</b> Lunch, 11:00–15:30</span><span><b>${t("do 31 dec", "Thu 31 Dec")}</b> Diner 2, 18:00–22:30</span></div></div>${foot(told, 1)}`,
      `<p>${t("Urencorrectie, gevraagd op 16 dec, 20:41", "Hours correction, asked on 16 Dec, 20:41")}</p><h2>${t("Roos corrigeert uren", "Roos corrects hours")}</h2><p class="k-big">${t("Woensdag 16 december, Middag", "Wednesday 16 December, Middag")}</p><p class="k-quote">“${t("Tafel 9 wilde nog afrekenen", "Table 9 still had to pay")}”</p>
        <div class="k-ba"><div><p>${t("De klok zegt", "The clock says")}</p><span>14:30–<s>20:00</s></span></div>${ic("right", 24, 1.5)}<div><p>${t("Roos zegt", "Roos says")}</p><span class="k-new">14:30–<em>20:30</em></span></div></div><p class="k-line">${t("0:30 langer", "0:30 longer")}</p>${foot(told, 2)}`,
    ];
    stage.innerHTML = `<div class="sk"><div class="sk-sky"></div><div class="sk-ttl"><h1>${t("Verzoeken", "Requests")}</h1><span data-wait></span></div>
      <div class="sk-chips" style="top:84px">${chips.map(([l, n], i) => `<span class="${i ? "" : "k-on"}">${l} <i data-chip="${i}">${n}</i></span>`).join("")}</div>
      <div class="sk-inbox">${rows.map(([i, a, b], n) => `<div data-row="${n}"><span>${ic(i, 19, 1.8)}</span><p><b>${a}</b><small>${b}</small></p><em>${t("goedgekeurd", "approved")}</em>${ic("chevR", 16)}</div>`).join("")}</div>
      ${panels.map((p, i) => `<div class="sk-ask" data-panel="${i}">${p}</div>`).join("")}${rail(lang)}</div>`;
    const root = stage.firstElementChild as HTMLElement;
    const all = (s: string) => [...stage.querySelectorAll<HTMLElement>(s)];
    const rowEls = all("[data-row]"), ps = all("[data-panel]"), chipN = all("[data-chip]"), wait = stage.querySelector<HTMLElement>("[data-wait]")!;
    setRail(stage, "requests");
    setCount(stage, "notes", 3);
    const go = all("[data-go]").map((e) => posOf(e, root));
    // "Volgende" takes the place of the buttons once it is decided
    ps.forEach((p) => p.classList.add("k-said"));
    const next = all("[data-next]").map((e) => posOf(e, root));
    ps.forEach((p) => p.classList.remove("k-said"));
    const yes = [T.yes0, T.yes1, T.yes2], open = [0, T.next0, T.next1];
    const pointer = pointerLayer(stage, [860, 720], [
      { t0: 1.4, t1: 2.5, x: go[0].x, y: go[0].y + 4 }, { t0: 3.1, t1: 4.0, x: next[0].x, y: next[0].y + 4 },
      { t0: 5.4, t1: 6.5, x: go[1].x, y: go[1].y + 4 }, { t0: 7.1, t1: 7.9, x: next[1].x, y: next[1].y + 4 },
      { t0: 9.6, t1: 10.7, x: go[2].x, y: go[2].y + 4 }, { t0: 11.6, t1: 12.6, x: 1010, y: 720 },
    ], [T.yes0, T.next0, T.yes1, T.next1, T.yes2]);
    const kind = [1, 3, 4]; // which chip counts it
    return {
      update(s) {
        const at = s >= T.next1 ? 2 : s >= T.next0 ? 1 : 0;
        const done = yes.filter((y) => s >= y + 0.15).length;
        ps.forEach((p, i) => {
          const k = i === 0 && at === 0 ? 1 : i === at ? ease(prog(s, open[i], open[i] + 0.35)) : 0;
          p.style.opacity = String(k);
          p.style.transform = `translateY(${(1 - k) * 10}px)`;
          p.style.zIndex = i === at ? "2" : "1";
          p.classList.toggle("k-said", i < done);
        });
        rowEls.forEach((r, i) => { r.classList.toggle("k-sel", i === at); r.classList.toggle("k-said", i < done); });
        const left = 5 - done;
        setText(wait, nl ? `${left} wachten op jou` : `${left} waiting on you`);
        chipN.forEach((c, i) => { const n = chips[i][1] - (i === 0 ? done : kind.slice(0, done).filter((k) => k === i).length); setText(c, n ? String(n) : ""); });
        setCount(stage, "requests", left);
        pointer(s);
      },
    };
  },
};
export default def;

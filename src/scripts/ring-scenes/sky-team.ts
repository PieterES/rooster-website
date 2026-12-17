// Live scene "Medewerkers" (sky look): the team as rings of hours, a dot for every two hours. Filter on a department and
// click somebody: the panel shows their week, when they usually can and their contract (admin/employees).
import { ease, fmtH, pointerLayer, prog, type SceneDef } from "./kit";
import { DAYS, DEPTS, dock, H, ic, initials, posOf, rail, ring, setCount, setRail, toMin, TODAY, NOW, W, WEEK } from "./sky-kit";

const T = { chip: 2.2, a: 4.0, b: 7.8 };
const DUR = 12.8;
const TEAM: [string, string, number | null][][] = [
  [["Jesse Bos", "Barchef", null], ["Lisa Kuiper", "Barista", 24], ["Mila Pietersen", "Bartender", 32], ["Milan Peters", "Bartender", null], ["Sanne de Graaf", "Bartender", null], ["Thomas Bakker", "Barchef", 38]],
  [["Anna Visser", "Ober", 16], ["Lars Brouwer", "Ober", 24], ["Roos Vermeer", "Ober", 32], ["Sophie Janssen", "Hoofdober", 32], ["Vera Hoekstra", "Hoofdober", 38]],
  [["Bram Willems", "Chef de Cuisine", 16], ["Daan Smits", "Sous-Chef", 32], ["Emma de Wit", "Chef de Cuisine", 38], ["Finn de Jong", "Keukenhulp", null], ["Iris Mulder", "Sous-Chef", null], ["Joost Hendriks", "Kok", 38]],
];
const len = (a: string, b: string) => { const m = toMin(b) - toMin(a); return (m < 0 ? m + 1440 : m) / 60; };
const week = (n: string) => DAYS.nl.flatMap((_, d) => WEEK.filter((s) => s.cells[d] === n).map((s) => ({ d, s, h: len(s.start, s.end) })));
const hours = (n: string) => week(n).reduce((x, w) => x + w.h, 0);
const working = (n: string) => week(n).some((w) => w.d === TODAY && toMin(w.s.start) <= NOW && (toMin(w.s.end) > NOW || toMin(w.s.end) < toMin(w.s.start)));
const dots = (n: string, c: number | null) => {
  const solid = Math.round(hours(n) / 2), left = Math.max(0, Math.round((c ?? 0) / 2) - solid);
  return [...Array(solid).fill("d"), ...Array(left).fill("f"), ...Array(Math.max(0, 20 - solid - left)).fill("e")] as string[];
};
const person = (n: string, c: number | null, size: number, attr = "") =>
  `<svg ${attr} viewBox="0 0 120 120" width="${size}" height="${size}">${ring(60, 53, dots(n, c), 3.5)}<circle class="${working(n) ? "k-disc-on" : "k-disc"}" cx="60" cy="60" r="37"/><text class="${working(n) ? "k-t-on" : ""}" x="60" y="67" text-anchor="middle">${initials(n)}</text></svg>`;

const def: SceneDef = {
  w: W, h: H, duration: DUR, zoomTarget: 0.42, maxZoom: 2.2,
  camera: [[0, 720, 450, 0], [0.5, 720, 450, 0], [1.8, 530, 260, 0.9], [4.1, 530, 260, 0.9], [5.3, 1010, 290, 1], [6.4, 1010, 330, 1], [7.5, 560, 260, 0.9], [7.9, 560, 260, 0.9], [9.1, 1010, 290, 1], [11.3, 1010, 420, 1], [12.3, 720, 450, 0], [DUR, 720, 450, 0]],
  create(stage, lang) {
    const nl = lang === "nl";
    const t = (a: string, b: string) => (nl ? a : b);
    const everyone = TEAM.flat(), contract = everyone.filter((e) => e[2]);
    const total = contract.reduce((n, e) => n + e[2]!, 0), planned = contract.reduce((n, e) => n + Math.min(e[2]!, hours(e[0])), 0);
    const pct = Math.round((planned / total) * 100);
    const room = contract.map((e) => ({ n: e[0], left: e[2]! - hours(e[0]) })).filter((r) => r.left > 0).sort((a, b) => b.left - a.left).slice(0, 5);
    const on = (n: number, of: number) => Array.from({ length: of }, (_, i) => (i < n ? "d" : "e"));
    const solid = Math.round((pct / 100) * 108);
    const picked: [string, string, number][] = [["Roos Vermeer", "Ober", 32], ["Vera Hoekstra", "Hoofdober", 38]];
    const usual = [[1, 1, 1, 1, 1, 0, 1], [1, 0, 1, 1, 1, 1, 1]];
    const panel = ([n, fn, c]: [string, string, number], i: number) => `<div class="sk-person" data-p="${i}">${person(n, c, 152, `data-ring="${i}"`)}<h2>${n}</h2><p>${fn}<br>Bediening</p>
      <div class="k-btns"><span>${t("Open profiel", "Open profile")}</span><i>${ic("phone", 19)}</i><i>${ic("mail", 19)}</i></div>
      <h3>${t("Deze week", "This week")}<small>${fmtH(hours(n), lang)} ${t("van", "of")} ${c} ${t("u", "h")}</small></h3><ul>${week(n).map((w) => `<li><span><b>${DAYS[lang][w.d]} ${14 + w.d}</b> ${w.s.name}</span><i>${w.s.start}–${w.s.end}</i></li>`).join("")}</ul>
      <h3>${t("Kan meestal", "Usually can")}</h3><div class="k-can">${DAYS[lang].map((d, k) => `<span class="${usual[i][k] ? "k-yes" : ""}"><i></i>${d}</span>`).join("")}</div>
      <dl><dt>Contract</dt><dd>${c} ${t("uur per week", "hours per week")}</dd></dl></div>`;
    stage.innerHTML = `<div class="sk"><div class="sk-sky"></div><div class="sk-ttl"><h1>${t("Medewerkers", "Employees")}</h1></div>
      <div class="sk-chips" style="top:80px">${[t("Iedereen", "Everyone"), ...DEPTS.map((d) => d.name)].map((l, i) => `<span data-chip="${i}" class="${i ? "" : "k-on"}">${l} <i>${i ? TEAM[i - 1].length : everyone.length}</i></span>`).join("")}</div>
      <div class="sk-tools2"><span>${ic("search")}${t("Zoek op naam", "Find a name")}</span><span class="k-on">${t("Medewerker toevoegen", "Add employee")}</span></div>
      ${TEAM.map((g, i) => `<section class="sk-teamcard" data-team="${i}"><h2 class="sk-h2">${DEPTS[i].name}</h2><small>${g.length} ${t("mensen", "people")}</small><div>${g.map(([n, fn, c]) => `<span data-who="${n}">${person(n, c, 112)}<b>${n}</b><small>${fn}</small></span>`).join("")}</div></section>`).join("")}
      <div class="sk-teampanel" data-panel><svg viewBox="0 0 320 320" width="236" height="236">${ring(160, 150, on(Math.min(64, solid), 64), 4.6)}${ring(160, 127, on(solid - 64, 44), 4.6)}<text x="160" y="170" text-anchor="middle" class="k-pct">${pct}%</text><text x="160" y="198" text-anchor="middle" class="k-sub">${t("ingepland", "planned")}</text></svg>
        <h2>${everyone.length} ${t("in het team", "in the team")}</h2><p>${contract.length} ${t("met een contract", "on a contract")}, ${everyone.length - contract.length} flex. ${everyone.filter((e) => working(e[0])).length} ${t("nu aan het werk.", "working now.")}</p>
        <h3>${t("Nog uren over deze week", "Hours left this week")}</h3><ul>${room.map((r) => `<li>${r.n}<b>${fmtH(r.left, lang)} ${t("uur", "hours")}</b></li>`).join("")}</ul>
        <small>${t("Rond iemands naam is elke stip twee uur. Dicht is ingepland, licht hoort nog bij het contract.", "Around a name each dot is two hours. Solid is planned, light still belongs to the contract.")}</small></div>
      ${picked.map(panel).join("")}${rail(lang)}${dock([["users", t("Medewerkers", "Employees")], ["chat", ""], ["megaphone", ""], ["list", ""], ["layers", ""]])}</div>`;
    const root = stage.firstElementChild as HTMLElement;
    const q = <E extends Element = HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const all = (s: string) => [...stage.querySelectorAll<HTMLElement>(s)];
    const teams = all("[data-team]"), chips = all("[data-chip]"), first = q("[data-panel]"), people = all("[data-p]");
    const rings = picked.map((_, i) => [...q(`[data-ring="${i}"]`).querySelectorAll<SVGElement>("[data-dot-i]")]);
    const names = picked.map((p) => q(`[data-who="${p[0]}"]`));
    setRail(stage, "team");
    setCount(stage, "requests", 4);
    setCount(stage, "notes", 3);
    const TOP = [134, 403, 672];
    const chip = posOf(chips[2], root);
    const spot = names.map((n) => { let x = 0; for (let e: HTMLElement | null = n; e && e !== root; e = e.offsetParent as HTMLElement | null) x += e.offsetLeft; return x + n.offsetWidth / 2; });
    const pointer = pointerLayer(stage, [760, 560], [
      { t0: 1.0, t1: 2.1, x: chip.x, y: chip.y + 4 }, { t0: 2.9, t1: 3.9, x: spot[0] + 6, y: TOP[0] + 130 },
      { t0: 6.6, t1: 7.7, x: spot[1] + 6, y: TOP[0] + 130 }, { t0: 10.6, t1: 11.6, x: 800, y: 560 },
    ], [T.chip, T.a, T.b]);
    return {
      update(s) {
        const f = ease(prog(s, T.chip, T.chip + 0.45));
        teams.forEach((e, i) => {
          e.style.transform = `translateY(${TOP[i] - (i === 1 ? (TOP[1] - TOP[0]) * f : 0)}px)`;
          e.style.opacity = i === 1 ? "1" : String(1 - f);
          e.style.zIndex = i === 1 ? "2" : "1";
        });
        chips.forEach((c, i) => c.classList.toggle("k-on", i === (s >= T.chip ? 2 : 0)));
        names[0].classList.toggle("k-sel", s >= T.a && s < T.b);
        names[1].classList.toggle("k-sel", s >= T.b);
        const a = ease(prog(s, T.a, T.a + 0.35)), b = ease(prog(s, T.b, T.b + 0.35));
        first.style.opacity = String(1 - a);
        [a * (1 - b), b].forEach((k, i) => { people[i].style.opacity = String(k); people[i].style.transform = `translateY(${(1 - (i ? b : a)) * 12}px)`; });
        rings.forEach((r, i) => r.forEach((d, n) => (d.style.opacity = String(ease(prog(s, (i ? T.b : T.a) + 0.1 + n * 0.035, (i ? T.b : T.a) + 0.3 + n * 0.035))))));
        pointer(s);
      },
    };
  },
};
export default def;

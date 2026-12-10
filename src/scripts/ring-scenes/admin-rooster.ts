// Live scene "Automatisch roosteren": the admin's week schedule (labels and tokens copied from the app).
// Click an employee and the shifts they can take turn green, place them on one, open Acties, generate the
// schedule (roostermotor), look at the week "Op tijd", pick a planned shift (the Dienst tab opens) and publish.
// Everything is a pure function of t, drawn at the screen's refresh rate.
import { ease, easeOut, fmtH, pointerLayer, prog, setText, type Lang, type SceneDef, type SceneRuntime } from "./kit";

const DUR = 18.6; // length of the story in scene time
// The scene runs on scene time `t`: it waits S seconds (the camera zooms in meanwhile) and then plays K times slower
// than written below, so the camera's moves stay slow and calm.
const S = 1.4;
const K = 1.15;
const T = { selClick: 1.6, placeClick: 3.4, menuClick: 5.0, genClick: 5.9, modal0: 6.0, modal1: 7.8, fill0: 8.1, timeClick: 10.9, pickClick: 13.3, pubClick: 16.4 };
const FILL_PER = 0.024; // seconds between two cells of the fill wave

interface Emp { id: string; name: string; fn: string; short: string; d: number; lim: { k: "d" | "h"; n: number }; y: number }
const EMPS: Emp[] = [
  { id: "jesse", name: "Jesse Bos", fn: "Barchef", short: "Jesse B.", d: 0, lim: { k: "d", n: 3 }, y: 92 },
  { id: "thomas", name: "Thomas Bakker", fn: "Barchef", short: "Thomas B.", d: 0, lim: { k: "h", n: 26 }, y: 131.5 },
  { id: "mila", name: "Mila Pietersen", fn: "Bartender", short: "Mila P.", d: 0, lim: { k: "h", n: 20 }, y: 171 },
  { id: "milan", name: "Milan Peters", fn: "Bartender", short: "Milan P.", d: 0, lim: { k: "d", n: 2 }, y: 210.5 },
  { id: "sanne", name: "Sanne de Graaf", fn: "Bartender", short: "Sanne d.G.", d: 0, lim: { k: "d", n: 3 }, y: 250 },
  { id: "lisa", name: "Lisa Kuiper", fn: "Barista", short: "Lisa K.", d: 0, lim: { k: "h", n: 12 }, y: 289.5 },
  { id: "sophie", name: "Sophie Janssen", fn: "Hoofdober", short: "Sophie J.", d: 1, lim: { k: "h", n: 38 }, y: 366 },
  { id: "vera", name: "Vera Hoekstra", fn: "Hoofdober", short: "Vera H.", d: 1, lim: { k: "h", n: 32 }, y: 405.5 },
  { id: "lars", name: "Lars van den Berg", fn: "Ober", short: "Lars v.d.B.", d: 1, lim: { k: "h", n: 16 }, y: 445 },
  { id: "roos", name: "Roos Vermeer", fn: "Ober", short: "Roos V.", d: 1, lim: { k: "h", n: 24 }, y: 484.5 },
  { id: "anna", name: "Anna Visser", fn: "Stagiair", short: "Anna V.", d: 1, lim: { k: "h", n: 16 }, y: 524 },
  { id: "bram", name: "Bram Willems", fn: "Chef de Cuisine", short: "Bram W.", d: 2, lim: { k: "d", n: 3 }, y: 602 },
  { id: "emma", name: "Emma de Wit", fn: "Chef de Cuisine", short: "Emma W.", d: 2, lim: { k: "h", n: 30 }, y: 641.5 },
  { id: "daan", name: "Daan Smits", fn: "Sous-Chef", short: "Daan S.", d: 2, lim: { k: "h", n: 20 }, y: 681 },
  { id: "iris", name: "Iris Mulder", fn: "Sous-Chef", short: "Iris M.", d: 2, lim: { k: "d", n: 3 }, y: 720.5 },
  { id: "joost", name: "Joost Hendriks", fn: "Kok", short: "Joost H.", d: 2, lim: { k: "h", n: 38 }, y: 760 },
];
const EMP = Object.fromEntries(EMPS.map((e) => [e.id, e]));

const DEPTS = [
  { name: "Bar", c: "#8c2f39", head: 212, rule: 244 },
  { name: "Bediening", c: "#1f5a4a", head: 408, rule: 441 },
  { name: "Keuken", c: "#35485c", head: 654, rule: 687 },
];
interface Row { d: number; n: string; time: string; role: string; len: number; hatch: number[]; cand: string[]; top: number }
const ROWS: Row[] = [
  { d: 0, n: "Middag", time: "12:00–18:00", role: "Bartender", len: 6, hatch: [], cand: ["mila", "milan", "sanne", "lisa"], top: 246 },
  { d: 0, n: "Avond", time: "17:00–23:30", role: "Barchef", len: 6.5, hatch: [], cand: ["jesse", "thomas"], top: 295 },
  { d: 0, n: "Sluit", time: "21:30–01:00", role: "Bartender", len: 3.5, hatch: [0, 1, 2, 3], cand: ["mila", "sanne", "milan", "lisa"], top: 344 },
  { d: 1, n: "Lunch", time: "11:00–15:30", role: "Ober", len: 4.5, hatch: [6], cand: ["lars", "roos", "anna", "vera", "sophie"], top: 442 },
  { d: 1, n: "Middag", time: "14:30–20:00", role: "Ober", len: 5.5, hatch: [], cand: ["lars", "roos", "anna", "vera", "sophie"], top: 491 },
  { d: 1, n: "Diner", time: "17:00–23:00", role: "Hoofdober", len: 6, hatch: [], cand: ["sophie", "vera"], top: 541 },
  { d: 1, n: "Sluit", time: "21:00–00:30", role: "Ober", len: 3.5, hatch: [0, 1, 2, 3], cand: ["lars", "roos", "anna", "sophie"], top: 591 },
  { d: 2, n: "Prep", time: "08:00–14:00", role: "Kok", len: 6, hatch: [6], cand: ["joost", "bram", "emma"], top: 689 },
  { d: 2, n: "Lunch", time: "10:30–16:00", role: "Sous-Chef", len: 5.5, hatch: [6], cand: ["daan", "iris", "emma", "joost"], top: 739 },
  { d: 2, n: "Diner", time: "17:00–22:30", role: "Kok", len: 5.5, hatch: [], cand: ["emma", "bram", "daan", "iris", "joost"], top: 789 },
];
// already on the schedule when the clip starts: [row, day] -> employee, lock
const FIXED: Record<string, [string, boolean]> = {
  "1-2": ["thomas", true], "1-3": ["thomas", true], "3-2": ["sophie", false], "3-4": ["anna", true],
  "5-1": ["sophie", true], "9-0": ["emma", true], "9-2": ["emma", true],
};
const MANUAL = "5-0"; // the shift the admin places Sophie on by hand
// shifts that light up green when Sophie is selected
const ELIG = new Set(["3-0", "3-5", "4-0", "4-4", "4-5", "5-0", "5-3", "5-4", "6-4", "6-5", "6-6"]);

interface Cell {
  r: number; c: number; hatch: boolean;
  owner?: string; lock: boolean;
  kind: "hatch" | "fixed" | "manual" | "eng" | "open";
  fillAt: number;
  el: HTMLElement; cur: string;
  bar?: HTMLElement; barCur: string;
}

const lockSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;

const COLX = (i: number) => 160 + 121.3 * i;

function build(lang: Lang) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const days = nl ? ["ma", "di", "wo", "do", "vr", "za", "zo"] : ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

  const cells: Cell[] = [];
  let html = "";

  // top bar
  html += `<div class="abs a-nav"><span class="logo">Gedekt</span><span class="venue">De Gouden Lepel</span>
    <span>${t("Vandaag", "Today")}</span><span class="on">${t("Rooster", "Schedule")} ⌄</span>
    <span>${t("Verzoeken", "Requests")}<span class="badge">6</span></span><span>${t("Medewerkers", "Employees")} ⌄</span>
    <span>${t("Uren", "Hours")} ⌄</span><span>${t("Communicatie", "Communication")} ⌄</span>
    <span class="sel">${t("Alle locaties", "All locations")}</span>
    <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
    <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/></svg>
    <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg></div>`;

  // sheet
  let s = `<div class="abs a-kicker">◆ ${t("Het rooster", "The schedule")}</div><div class="abs a-h1 rs-disp">${t("Week 50", "Week 50")}</div>
    <div class="abs a-btn" style="left:159px;top:37px;width:28px">‹</div>
    <div class="abs a-btn" style="left:195px;top:37px;width:134px;border-width:0 0 1.5px;font-weight:500">▢ ${t("7 t/m 13 december", "7 to 13 December")}</div>
    <div class="abs a-btn" style="left:333px;top:37px;width:28px">›</div>
    <div class="abs a-btn dark" data-bshift style="left:376px;top:36px;width:82px;height:30px">${t("Per dienst", "By shift")}</div>
    <div class="abs a-btn" data-btime style="left:458px;top:36px;width:70px;height:30px">${t("Op tijd", "By time")}</div>
    <div class="abs a-btn" style="left:${nl ? 857 : 867}px;top:39px;width:${nl ? 70 : 76}px;height:27px">${t("Acties", "Actions")} ⌄</div>
    <div class="abs a-btn dark" style="left:${nl ? 933 : 943}px;top:39px;width:${nl ? 76 : 66}px;height:27px">${t("Publiceren", "Publish")}</div>
    <div class="abs a-rule"><i></i></div>
    <div class="abs a-sub">${t("Zet mensen op de diensten. Het team ziet wijzigingen pas als je ze publiceert.", "Put people on the shifts. The team only sees changes once you publish them.")}</div>
    <div class="abs a-banner" data-banner><b>${t("Concept", "Draft")}</b><span>${t("Deze week is nog niet gepubliceerd. Het team ziet nog niets.", "This week is not published yet. The team sees nothing so far.")}</span></div>`;
  s += `<div class="abs a-layer" data-grid>`;
  days.forEach((d, i) => {
    s += `<div class="abs a-dayhead" style="left:${COLX(i)}px;width:121px"><b>${d} <span>${7 + i}</span></b><em data-dayopen="${i}"></em></div>`;
  });
  s += `<div class="abs a-hline" style="top:197px"></div>`;
  DEPTS.forEach((d, di) => {
    s += `<div class="abs a-dept" style="top:${d.head}px;--dc:${d.c}"><i></i><b>${d.name}</b><span class="cnt" data-dcnt="${di}"></span><span class="add">+ ${t("Dienst toevoegen", "Add shift")}</span></div>
      <div class="abs a-hline" style="top:${d.rule}px;background:${d.c}"></div>`;
  });
  ROWS.forEach((r, ri) => {
    s += `<div class="abs a-rowlab" style="top:${r.top}px"><b>${r.n}</b>${r.time}<br>${r.role}</div><div class="abs a-rowline" style="top:${r.top + 49}px"></div>`;
    for (let c = 0; c < 7; c++) {
      const key = `${ri}-${c}`;
      const hatch = r.hatch.includes(c);
      const fx = FIXED[key];
      const cell: Cell = {
        r: ri, c, hatch, cur: "", lock: !!fx?.[1], owner: fx?.[0],
        kind: hatch ? "hatch" : fx ? "fixed" : key === MANUAL ? "manual" : "open", fillAt: 1e9, el: null as unknown as HTMLElement, barCur: "",
      };
      if (key === MANUAL) cell.owner = "sophie";
      cells.push(cell);
      s += `<div class="abs a-cell" data-cell="${cells.length - 1}" style="left:${COLX(c) + 6}px;top:${r.top + 12}px;--dc:${DEPTS[r.d].c}"></div>`;
    }
  });
  s += `</div>`;

  // The "Op tijd" view: the same week, one band per day, per department a lane with every shift as a bar on a
  // 08:00-01:00 axis (the app's time-grid). Bars are the grid's own cells.
  const AX0 = 172, AXW = 838, AXMIN = 1020;
  const mins = (x: string) => { const [h, m] = x.split(":").map(Number); return h * 60 + m; };
  const span = (time: string) => {
    const [a, b] = time.split("–");
    const st = mins(a);
    let en = mins(b);
    if (en <= st) en += 1440;
    const start = Math.min(Math.max(st - 480, 0), AXMIN - 30);
    const end = Math.min(Math.max(en - 480, start + 30), AXMIN);
    return { start, end };
  };
  const dayNames = nl ? ["maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag", "zondag"] : ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const dayTot: number[] = [];
  let ts = `<div class="abs a-layer" data-time style="opacity:0"><div class="abs a-hours" style="top:154px">`;
  for (let i = 0; i < 17; i++) ts += `<span style="left:${AX0 - 22 + i * (AXW / 17)}px">${String((8 + i) % 24).padStart(2, "0")}</span>`;
  ts += `</div><div class="abs a-hline" style="top:181px"></div><div class="abs a-mline" style="left:${AX0 - 22}px;top:154px;height:27px;background:var(--ink)"></div>`;
  let ty = 183;
  let pick = { x: 0, y: 0, w: 0 };
  for (let c = 0; c < 7 && ty < 790; c++) {
    dayTot[c] = ROWS.filter((r) => !r.hatch.includes(c)).length;
    ts += `<div class="abs a-tday" style="top:${ty}px"><b>${dayNames[c]} ${7 + c} ${nl ? "dec" : "Dec"}</b><span data-ttot="${c}"></span></div>`;
    ty += 46;
    DEPTS.forEach((d, di) => {
      const rows = ROWS.map((r, ri) => ({ r, ri })).filter(({ r }) => r.d === di && !r.hatch.includes(c));
      if (rows.length === 0) return;
      const spans = rows.map(({ r }) => span(r.time));
      // overlapping bars go on separate lines
      const order = spans.map((_, i) => i).sort((a, b) => spans[a].start - spans[b].start || spans[a].end - spans[b].end);
      const ends: number[] = [];
      const line = new Array<number>(spans.length).fill(0);
      for (const i of order) {
        let l = ends.findIndex((e) => e <= spans[i].start);
        if (l === -1) { l = ends.length; ends.push(0); }
        ends[l] = spans[i].end;
        line[i] = l;
      }
      const lh = Math.max(ends.length, 1) * 32 + 4;
      ts += `<div class="abs a-tlane" style="top:${ty}px;height:${lh}px;--dc:${d.c}"><i></i><b>${d.name}</b></div>
        <div class="abs a-tgrid" style="top:${ty}px;height:${lh}px"></div><div class="abs a-rowline" style="top:${ty + lh}px"></div>`;
      rows.forEach(({ ri }, k) => {
        const x = AX0 + (spans[k].start / AXMIN) * AXW;
        const w = ((spans[k].end - spans[k].start) / AXMIN) * AXW - 3;
        const by = ty + 2 + line[k] * 32 + 2;
        ts += `<div class="abs a-cell a-tb" data-bar="${ri * 7 + c}" style="left:${x.toFixed(1)}px;top:${by}px;width:${w.toFixed(1)}px;height:28px;--dc:${d.c}"></div>`;
        if (ri === 5 && c === 0) pick = { x: x + w * 0.4, y: by + 14, w };
      });
      ty += lh + 1;
    });
  }
  ts += `</div>`;
  s += ts;
  html += `<div class="abs a-sheet">${s}</div>`;

  // employees panel
  let p = `<div class="abs a-tabs"><span class="on" data-tab="0">${t("Medewerkers", "Employees")}</span><span data-tab="1">${t("Dienst", "Shift")}</span></div><div class="abs a-layer" data-medl>`;
  DEPTS.forEach((d, di) => {
    const y = [60, 335, 570][di];
    p += `<div class="abs a-dept" style="left:14px;width:270px;top:${y - 15}px;--dc:${d.c}"><i></i><b style="font-size:18px">${d.name}</b></div><div class="abs a-hline" style="left:14px;width:270px;top:${y + 16}px;background:${d.c}"></div>`;
  });
  EMPS.forEach((e) => {
    p += `<div class="abs a-emp" data-emp="${e.id}" style="top:${e.y - 18}px"><div class="nm"><b>${e.name}</b><span>${e.fn} ⌄</span></div><div class="hr" data-hr></div><div class="tr"><i></i></div></div>`;
  });
  p += `</div>`;
  // the Dienst tab: one shift (shift-panel.tsx): day and department, name, then time, function, who, fixed shift, status
  const kv = (y: number, l: string, v: string) => `<div class="abs a-kv" style="top:${y}px"><span>${l}</span><div>${v}</div></div>`;
  p += `<div class="abs a-layer" data-shiftl style="opacity:0;--dc:${DEPTS[1].c}">
    <div class="abs a-dcap" style="top:56px">${dayNames[0]} 7 ${nl ? "dec" : "Dec"} · Bediening</div>
    <div class="abs a-dtitle" style="top:75px"><i></i><b class="rs-disp">Diner</b><u>${t("Wijzigen", "Edit")}</u></div>
    ${kv(126, t("Tijd", "Time"), "<b class='mono'>17:00–23:00</b>")}
    ${kv(160, t("Functie", "Function"), "Hoofdober")}
    ${kv(194, t("Wie", "Who"), "<b class='who'>Sophie Janssen</b> <em class='x'>×</em>")}
    ${kv(228, t("Vaste dienst", "Fixed shift"), `<span class='cb'></span> ${t("nee", "no")}`)}
    ${kv(262, "Status", `<span class='hlt' data-status>${t("concept", "draft")}</span>`)}
    <div class="abs a-dcap" style="top:316px;color:var(--ink2)">${t("Notitie", "Note")}</div><div class="abs a-note"></div>
    <div class="abs a-hline" style="left:18px;width:263px;top:404px"></div>
    <div class="abs a-search">${t("Zoek medewerker", "Search employee")}</div>
    <div class="abs a-dept" style="left:18px;width:263px;top:440px;--dc:${DEPTS[1].c}"><i></i><b style="font-size:17px">Bediening</b></div><div class="abs a-hline" style="left:18px;width:263px;top:472px;background:${DEPTS[1].c}"></div>
    ${["sophie", "vera", "roos"].map((id, i) => `<div class="abs a-person" style="top:${478 + i * 34}px"><b>${EMP[id].name}</b><span>${EMP[id].fn}</span></div>`).join("")}
  </div>`;
  html += `<div class="abs a-panel">${p}</div>`;

  // actions menu, generating dialog, toasts
  html += `<div class="abs a-menu" data-menu><div>${t("Rooster genereren", "Generate schedule")}</div><div>${t("Exporteer PDF", "Export PDF")}</div><div>${t("Exporteer Excel", "Export Excel")}</div><div>${t("Week leegmaken", "Clear week")}</div></div>
    <div class="abs a-scrim" data-scrim></div>
    <div class="abs a-modal" data-modal><h3 class="rs-disp">${t("Rooster wordt berekend…", "Working out the schedule…")}</h3><div class="a-bar"><i data-mbar></i></div>
      <div class="a-step" data-step><span class="dot"></span>${t("Beschikbaarheid en regels verzamelen", "Gathering availability and rules")}</div>
      <div class="a-step" data-step><span class="dot"></span>${t("Beste verdeling zoeken", "Looking for the best split")}</div>
      <div class="a-step" data-step><span class="dot"></span>${t("Nog even: kijken of het nog beter kan", "Almost there: checking whether it can be better")}</div></div>
    <div class="abs a-toast" data-toast1></div><div class="abs a-toast" data-toast2>${t("Rooster gepubliceerd.", "Schedule published.")}</div>`;
  return { html, cells, nl, t, dayTot, pick };
}

/** Who gets which open shift once the engine runs: the same rules the app shows (contract hours / max days, one shift a day). */
function plan(cells: Cell[]) {
  const hrs: Record<string, number> = {};
  const dys: Record<string, Set<number>> = {};
  EMPS.forEach((e) => { hrs[e.id] = 0; dys[e.id] = new Set(); });
  const put = (id: string, row: Row, day: number) => { hrs[id] += row.len; dys[id].add(day); };
  cells.forEach((c) => c.owner && put(c.owner, ROWS[c.r], c.c));
  const fits = (id: string, row: Row, day: number) => {
    const lim = EMP[id].lim;
    if (dys[id].has(day)) return false;
    return lim.k === "h" ? hrs[id] + row.len <= lim.n : dys[id].size < lim.n;
  };
  let filled = 0;
  for (let day = 0; day < 7; day++) {
    ROWS.forEach((row, ri) => {
      const cell = cells[ri * 7 + day];
      if (cell.kind !== "open") return;
      for (let k = 0; k < row.cand.length; k++) {
        const id = row.cand[(day + ri + k) % row.cand.length];
        if (fits(id, row, day)) {
          cell.owner = id;
          cell.kind = "eng";
          cell.fillAt = T.fill0 + (day * ROWS.length + ri) * FILL_PER;
          put(id, row, day);
          filled++;
          break;
        }
      }
    });
  }
  return filled;
}

const def: SceneDef = {
  w: 1400,
  h: 875,
  duration: S + DUR * K,
  zoomTarget: 0.45,
  maxZoom: 3,
  // Few, slow moves with long holds; the zoom level stays put once zoomed in (the engine smooths the path again).
  // Keys are written in scene time and converted to the clip's time.
  camera: ([
    [-9, 700, 437, 0],
    [-1.0, 700, 437, 0], // the start is the still: the whole screen
    [1.0, 880, 380, 1], // the employees panel and the right half of the grid
    [2.0, 880, 380, 1],
    [3.2, 500, 490, 1], // the shift Sophie is placed on
    [3.9, 500, 490, 1],
    // from here on the camera only moves sideways, on one horizontal level
    [4.9, 760, 300, 1], // Acties, its menu and the generating dialog
    [7.9, 760, 300, 1],
    [8.8, 660, 300, 1], // the fill, and then Op tijd
    [12.2, 660, 300, 1],
    [13.6, 1030, 300, 1], // the picked shift and the Dienst tab beside it
    [15.0, 1030, 300, 1],
    [16.0, 880, 300, 1], // Publiceren and the toast
    [17.2, 880, 300, 1],
    [DUR, 700, 437, 0],
  ] as number[][]).map(([t, x, y, z]) => [S + K * t, x, y, z]),
  create(stage, lang): SceneRuntime {
    const { html, cells, nl, dayTot, pick } = build(lang);
    const total = plan(cells);
    stage.innerHTML = html;
    const q = <T extends HTMLElement>(s: string) => stage.querySelector<T>(s)!;
    cells.forEach((c, i) => {
      c.el = q(`[data-cell="${i}"]`);
      c.bar = stage.querySelector<HTMLElement>(`[data-bar="${i}"]`) ?? undefined;
    });
    const pickBar = cells[5 * 7 + 0].bar!; // Bediening Diner on Monday: the shift that gets picked
    const empEls = new Map(EMPS.map((e) => [e.id, q(`[data-emp="${e.id}"]`)]));
    const dayOpen = [...stage.querySelectorAll<HTMLElement>("[data-dayopen]")];
    const dTot = [...stage.querySelectorAll<HTMLElement>("[data-ttot]")];
    const dCnt = [...stage.querySelectorAll<HTMLElement>("[data-dcnt]")];
    const banner = q("[data-banner]"), menu = q("[data-menu]"), scrim = q("[data-scrim]"), modal = q("[data-modal]");
    const mbar = q("[data-mbar]"), toast1 = q("[data-toast1]"), toast2 = q("[data-toast2]");
    const grid = q("[data-grid]"), time = q("[data-time]"), bShift = q("[data-bshift]"), bTime = q("[data-btime]");
    const medl = q("[data-medl]"), shiftl = q("[data-shiftl]"), status = q("[data-status]");
    const tabs = [...stage.querySelectorAll<HTMLElement>("[data-tab]")];
    const menuItems = [...menu.children] as HTMLElement[];
    const steps = [...stage.querySelectorAll<HTMLElement>("[data-step]")];
    toast1.textContent = nl ? `Optimaal rooster: ${total} diensten ingevuld.` : `Optimal schedule: ${total} shifts filled.`;

    const pointer = pointerLayer(stage, [760, 300], [
      { t0: 0.7, t1: 1.5, x: 1150, y: 440 },
      { t0: 2.4, t1: 3.3, x: 24 + COLX(0) + 61, y: 74 + ROWS[5].top + 25 }, // Bediening Diner, Monday
      { t0: 4.1, t1: 4.9, x: nl ? 915 : 930, y: 127 }, // Acties
      { t0: 5.3, t1: 5.85, x: 850, y: 163 }, // Rooster genereren
      { t0: 10.2, t1: 10.8, x: 517, y: 125 }, // Op tijd
      { t0: 12.3, t1: 13.2, x: 24 + pick.x, y: 74 + pick.y }, // the shift Sophie was placed on
      { t0: 15.3, t1: 16.3, x: nl ? 995 : 1000, y: 127 }, // Publiceren
    ], [T.selClick, T.placeClick, T.menuClick, T.genClick, T.timeClick, T.pickClick, T.pubClick]);

    const stateOf = (c: Cell, t: number) => {
      if (c.hatch) return "h";
      const filled = c.kind === "fixed" || (c.kind === "manual" && t >= T.placeClick) || (c.kind === "eng" && t >= c.fillAt);
      if (filled) return "f";
      if (t >= T.selClick && t < T.placeClick && ELIG.has(`${c.r}-${c.c}`)) return "e";
      return "o";
    };
    // a cell in the grid and its bar in the time view look the same
    const paint = (el: HTMLElement, st: string, c: Cell, bar: boolean, pop: boolean) => {
      const base = bar ? "abs a-cell a-tb" : "abs a-cell";
      if (st === "h") el.className = `${base} is-hatch`;
      else if (st === "f") {
        el.className = `${base} is-fill${pop ? " pop" : ""}`;
        el.innerHTML = `<span>${EMP[c.owner!].short}</span>${c.lock ? lockSvg : ""}`;
      } else if (st === "e") {
        el.className = `${base} is-elig`;
        el.textContent = "+ Sophie";
      } else {
        el.className = `${base} is-open`;
        el.textContent = "open";
      }
    };

    return {
      update(rt) {
        const t = Math.max(0, (rt - S) / K);
        const dOpen = [0, 0, 0, 0, 0, 0, 0];
        const sOpen = [0, 0, 0];
        const sTot = [0, 0, 0];
        const hours: Record<string, number> = {};
        EMPS.forEach((e) => (hours[e.id] = 0));
        const dayCount: Record<string, Set<number>> = {};
        EMPS.forEach((e) => (dayCount[e.id] = new Set()));

        for (const c of cells) {
          const st = stateOf(c, t);
          const row = ROWS[c.r];
          if (!c.hatch) {
            sTot[row.d]++;
            if (st !== "f") { dOpen[c.c]++; sOpen[row.d]++; }
            else if (c.owner) { hours[c.owner] += row.len; dayCount[c.owner].add(c.c); }
          }
          if (st === c.cur) continue;
          const was = c.cur;
          c.cur = st;
          paint(c.el, st, c, false, !!was && was !== "f" && t > 0.3);
          if (c.bar) paint(c.bar, st, c, true, false);
        }
        pickBar.classList.toggle("pick", t >= T.pickClick);
        dayOpen.forEach((el, i) => setText(el, `${dOpen[i]} open`));
        dCnt.forEach((el, i) => setText(el, nl ? `${sTot[i]} diensten, ${sOpen[i]} open` : `${sTot[i]} shifts, ${sOpen[i]} open`));
        dTot.forEach((el, i) => {
          const key = `${dOpen[i]}`;
          if (el.dataset.k !== key) {
            el.dataset.k = key;
            el.innerHTML = `${dayTot[i]} ${nl ? "diensten" : "shifts"}, <b${dOpen[i] > 0 ? ' class="r"' : ""}>${dOpen[i]} open</b>`;
          }
        });

        // the employees' hours: Sophie's count rises when she is placed, everyone's when the engine fills the week
        EMPS.forEach((e) => {
          const el = empEls.get(e.id)!;
          const h = hours[e.id];
          const hr = el.querySelector<HTMLElement>("[data-hr]")!;
          const unit = e.lim.k === "h" ? nl ? "u" : "h" : nl ? "dagen" : "days";
          const val = e.lim.k === "h" ? h : dayCount[e.id].size;
          setText(hr, `${e.lim.k === "h" ? fmtH(val, lang) : val} / ${e.lim.n} ${unit}`);
          hr.classList.toggle("has", val > 0);
          const tr = el.querySelector<HTMLElement>(".tr i")!;
          const w = `${Math.min(100, (val / e.lim.n) * 100).toFixed(1)}%`;
          if (tr.style.width !== w) tr.style.width = w;
          el.classList.toggle("sel", e.id === "sophie" && t >= T.selClick && t < T.placeClick + 0.3);
        });

        // "Per dienst" turns into "Op tijd": the grid gives way to the week laid out on time
        const vp = ease(prog(t, T.timeClick, T.timeClick + 0.5));
        grid.style.opacity = String(1 - vp);
        time.style.opacity = String(vp);
        bShift.classList.toggle("dark", t < T.timeClick);
        bTime.classList.toggle("dark", t >= T.timeClick);

        // a planned shift is picked: the panel switches from Medewerkers to the Dienst tab
        const pp = ease(prog(t, T.pickClick, T.pickClick + 0.35));
        medl.style.opacity = String(1 - pp);
        shiftl.style.opacity = String(pp);
        tabs[0].classList.toggle("on", t < T.pickClick);
        tabs[1].classList.toggle("on", t >= T.pickClick);
        const published = t >= T.pubClick + 0.15;
        setText(status, published ? (nl ? "gepubliceerd" : "published") : nl ? "concept" : "draft");
        status.classList.toggle("hlt", !published);

        // the draft banner goes once the week is published
        banner.style.opacity = String(1 - prog(t, T.pubClick + 0.1, T.pubClick + 0.6));

        // Acties menu
        const menuOn = t >= T.menuClick && t < T.genClick + 0.05;
        menu.style.opacity = menuOn ? "1" : "0";
        menuItems[0].classList.toggle("hov", t >= 5.55 && menuOn);

        // generating dialog
        const m = Math.min(prog(t, T.modal0, T.modal0 + 0.2), 1 - prog(t, T.modal1 + 0.2, T.modal1 + 0.45));
        scrim.style.opacity = String(m);
        modal.style.opacity = String(m);
        modal.style.transform = `translateY(${(1 - easeOut(prog(t, T.modal0, T.modal0 + 0.3))) * 14}px)`;
        mbar.style.width = `${ease(prog(t, T.modal0, T.modal1)) * 100}%`;
        const cuts = [T.modal0, 6.6, 7.2, T.modal1];
        steps.forEach((el, i) => {
          const st = t < cuts[i] ? "" : t < cuts[i + 1] ? "act" : "done";
          if (el.dataset.s !== st) {
            el.dataset.s = st;
            el.className = `a-step ${st}`;
            el.firstElementChild!.textContent = st === "done" ? "✓" : "";
          }
        });

        // toasts
        const fillEnd = T.fill0 + 70 * FILL_PER;
        const ta = Math.min(prog(t, fillEnd - 0.8, fillEnd - 0.6), 1 - prog(t, fillEnd + 0.8, fillEnd + 1.1));
        toast1.style.opacity = String(ta);
        toast1.style.transform = `translateY(${(1 - ta) * -10}px)`;
        const tb = Math.min(prog(t, T.pubClick + 0.1, T.pubClick + 0.3), 1 - prog(t, T.pubClick + 1.6, T.pubClick + 1.9));
        toast2.style.opacity = String(tb);
        toast2.style.transform = `translateY(${(1 - tb) * -10}px)`;

        pointer(t);
      },
    };
  },
};

export default def;

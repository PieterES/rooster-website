// Live scene "Instellingen": the admin's settings page (labels and layout from the app). The page scrolls slowly from the
// top to the bottom past the sections; then one setting, the input method, is changed (it is live at once).
import { adminNav, camKeys } from "./admin-kit";
import { ease, pointerLayer, prog, type Lang, type SceneDef, type SceneRuntime } from "./kit";

const DUR = 13.2;
const S = 1.4;
const K = 1.15;
const T = { scroll0: 1.0, scroll1: 6.4, select: 8.6, option: 9.8 };

type Ctl = { k: "tog"; on: boolean } | { k: "seg"; opts: string[]; sel: number } | { k: "sel"; val: string };
interface Row { id: string; title: string; desc: string; y: number; h: number; ctl?: Ctl }
interface Sec { head: string; hint?: string; y: number }

function data(lang: Lang) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const seg = [t("Ik beslis", "I decide"), t("Zelfde functie gaat vanzelf", "Same function automatic"), t("Altijd goed", "Always approved")];
  const same = t("Zelfde functie", "Same function");
  const secs: Sec[] = [
    { head: t("Weergave", "Appearance"), y: 79 },
    { head: t("Functies", "Features"), hint: t("welke onderdelen gebruik je?", "which parts do you use?"), y: 189 },
    { head: t("Verzoeken & goedkeuring", "Requests & approval"), hint: t("hoeveel keur je zelf goed?", "how much do you approve yourself?"), y: 405 },
    { head: t("Beschikbaarheid invullen", "Entering availability"), y: 754 },
  ];
  const rows: Row[] = [
    { id: "dark", title: t("Donkere modus", "Dark mode"), desc: t("Donkere kleuren voor deze browser of telefoon.", "Dark colours for this browser or phone."), y: 100, h: 48, ctl: { k: "tog", on: false } },
    { id: "vac", title: t("Vakantie", "Vacation"), desc: t("Vakantieaanvragen door medewerkers. Indien uitgeschakeld verdwijnt vakantie uit het menu en dashboard.", "Vacation requests from employees. When off, vacation disappears from the menu and dashboard."), y: 207, h: 46, ctl: { k: "tog", on: true } },
    { id: "hours", title: t("Uren registratie", "Hours tracking"), desc: t("Klok in/uit, urenoverzicht, rapportages, loonexport en de klokpaal (kiosk). Indien uitgeschakeld verdwijnen deze onderdelen uit het menu voor medewerkers en admins.", "Clock in/out, hours overview, reports, payroll export, and the clock kiosk. When off, these disappear from the menu for employees and admins."), y: 253, h: 52, ctl: { k: "tog", on: true } },
    { id: "phone", title: t("Medewerkers mogen zelf klokken via hun telefoon", "Employees may clock in from their own phone"), desc: t("Medewerkers klokken zichzelf in en uit via \"Klokken\" in hun menu (dat neemt de plek van Checklist in; checklists staan dan onder Meer). De klokpaal blijft gewoon werken.", "Employees clock themselves in and out via \"Clock\" in their menu (it takes Checklist's place; checklists then move to More). The kiosk keeps working."), y: 305, h: 57, ctl: { k: "tog", on: true } },
    { id: "own", title: t("Alleen eigen afdeling/functie mag diensten oppakken", "Only own department/function can pick up shifts"), desc: t("Aan: medewerkers kunnen geen open dienst claimen of ruil/overname accepteren buiten hun afdeling of functie. Uit: iedereen kan elke dienst oppakken en jij beslist bij het goedkeuren.", "On: employees can't claim an open shift or accept a swap/handoff outside their department or function. Off: anyone can pick up any shift and you decide when approving."), y: 421, h: 56, ctl: { k: "tog", on: false } },
    { id: "claim", title: t("Open diensten claimen", "Claiming open shifts"), desc: t(`Wanneer een medewerker een open dienst claimt. "${same}" betekent: zelfde afdeling en een functie die de dienst mag vullen; anders beslis jij.`, `When an employee claims an open shift. "${same}" means: same department and a function allowed to fill the shift; otherwise you decide.`), y: 477, h: 58, ctl: { k: "seg", opts: seg, sel: 0 } },
    { id: "swap", title: t("Ruilen en overnemen", "Swaps and handoffs"), desc: t(`Wanneer een collega een ruil- of overnameaanbod accepteert. "${same}" betekent: zelfde afdeling en een functie die de dienst mag vullen; anders beslis jij.`, `When a colleague accepts a swap or handoff offer. "${same}" means: same department and a function allowed to fill the shift; otherwise you decide.`), y: 535, h: 70, ctl: { k: "seg", opts: seg, sel: 0 } },
    { id: "autovac", title: t("Vakantieaanvragen automatisch goedkeuren", "Auto-approve vacation requests"), desc: t("Aanvragen worden direct goedgekeurd. Staat de medewerker in die periode al ingeroosterd, dan worden die diensten vrijgegeven en krijg je een melding.", "Requests are approved instantly. If the employee is already scheduled in that period, those shifts are freed up and you get a notification."), y: 605, h: 57, ctl: { k: "tog", on: false } },
    { id: "autohrs", title: t("Urencorrecties automatisch goedkeuren", "Auto-approve hours corrections"), desc: t("Een correctie van in-/uitkloktijden wordt direct verwerkt in de uren van de medewerker.", "A correction of clock-in/out times is applied to the employee's hours right away."), y: 662, h: 58, ctl: { k: "tog", on: false } },
    { id: "method", title: t("Manier van invullen", "Input method"), desc: t("Tijdvak: per dag een begin- en eindtijd. Per dienst: medewerkers vinken per dag de diensten uit een template aan; diensten met een vaste medewerker zijn voor anderen verborgen. De roostermotor plant iemand dan alleen in op aangevinkte diensten. Beide soorten gegevens blijven bewaard als je switcht.", "Time window: a start and end time per day. Per shift: employees tick the shifts from a template per day; shifts with a fixed employee are hidden from others. The engine then only schedules people on shifts they ticked. Both kinds of data are kept when you switch."), y: 768, h: 72, ctl: { k: "sel", val: t("Per dienst", "Per shift") } },
    { id: "tmpl", title: "Template", desc: t("Welk template gebruiken medewerkers? Standaard is de eerste.", "Which template do employees use? Default is the first."), y: 840, h: 40, ctl: { k: "sel", val: t("winter (standaard)", "winter (default)") } },
  ];
  const nav = [t("Weergave", "Appearance"), t("Functies", "Features"), t("Verzoeken en goedkeuring", "Requests and approval"), t("Beschikbaarheid invullen", "Entering availability"), t("Dienstherinnering", "Shift reminder"), t("Klokken", "Clock"), t("Meldingen", "Notifications"), "Account", t("Taal", "Language"), t("Geavanceerde opties", "Advanced options")];
  return { secs, rows, nav, seg };
}

const CX = 54; // the main column, left; the overview of sections is on the right
const CW = 906;

function html(lang: Lang) {
  const nl = lang === "nl";
  const { secs, rows, nav, seg } = data(lang);
  let h = adminNav(lang, "settings", 6);
  h += `<div class="abs p-card a-overview" style="left:1002px;top:96px;width:370px;height:403px">${nav.map((n, i) => `<div class="abs s-nav" style="top:${12 + i * 38}px">${n}</div>`).join("")}</div>`;
  // the settings are one column of sections and rows: they take the height their text needs
  let col = "";
  const order = ["dark", "vac", "hours", "phone", "own", "claim", "swap", "autovac", "autohrs", "method", "tmpl"];
  const secOf = [0, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3];
  order.forEach((id, i) => {
    const r = rows.find((x) => x.id === id)!;
    if (i === 0 || secOf[i] !== secOf[i - 1]) {
      const sc = secs[secOf[i]];
      col += `<div class="s-sech"><span>${sc.head}</span>${sc.hint ? `<em>${sc.hint}</em>` : ""}</div>`;
    }
    const c = r.ctl!;
    col += `<div class="s-row" data-row="${r.id}"><div class="s-t"><b>${r.title}</b><span>${r.desc}</span></div>
      ${c.k === "tog" ? `<div class="s-tog" data-tog="${r.id}"><i></i><em>${nl ? "Uit" : "Off"}</em></div>` : c.k === "seg" ? `<div class="s-seg" data-seg="${r.id}">${seg.map((o, k) => `<span data-o="${k}">${o}</span>`).join("")}</div>` : `<div class="s-sel" data-sel="${r.id}"><span>${c.val}</span>⌄</div>`}</div>`;
  });
  h += `<div class="abs a-title rs-disp" style="left:${CX}px;top:107px">${nl ? "Instellingen" : "Settings"}</div>`;
  h += `<div class="abs a-stat" style="left:${nl ? 290 : 230}px;top:106px"><b>${nl ? "Abonnement" : "Subscription"}</b><span>Business, ${nl ? "maandelijks" : "monthly"}</span></div>`;
  h += `<div class="a-column" style="left:${CX - 26}px;top:165px;width:${CW + 52}px;height:730px"><div class="abs" style="left:26px;top:20px;width:${CW}px">${col}<div class="abs s-menu" data-menu><div>${nl ? "Tijdvak" : "Time window"}</div><div class="on">${nl ? "Per dienst" : "Per shift"}</div></div></div></div>`;
  return h;
}

const def: SceneDef = {
  w: 1400,
  h: 875,
  duration: S + DUR * K,
  zoomTarget: 0.45,
  maxZoom: 3,
  camera: camKeys(S, K, [
    [-9, 700, 437, 0],
    [-1.0, 700, 437, 0], // the start is the still: the whole screen
    [1.0, 420, 470, 1], // the settings' text, while the page scrolls
    [6.4, 420, 470, 1],
    [7.8, 690, 700, 1], // over to the right of the column: the input method
    [11.0, 690, 700, 1],
    [DUR, 700, 437, 0],
  ]),
  create(stage, lang): SceneRuntime {
    const { rows } = data(lang);
    const nl = lang === "nl";
    stage.innerHTML = html(lang);
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const rowEl = (id: string) => q(`[data-row="${id}"]`);
    const tog = (id: string) => q(`[data-tog="${id}"]`);
    const initOn = new Set(rows.filter((r) => r.ctl?.k === "tog" && (r.ctl as { on: boolean }).on).map((r) => r.id));
    const togIds = rows.filter((r) => r.ctl?.k === "tog").map((r) => r.id);
    const segs = { claim: [...q("[data-seg='claim']").children] as HTMLElement[], swap: [...q("[data-seg='swap']").children] as HTMLElement[] };
    const sel = q("[data-sel='method']"), menu = q("[data-menu]");
    const posIn = (el: HTMLElement) => { let x = el.offsetWidth / 2, y = el.offsetHeight / 2; for (let e: HTMLElement | null = el; e && e !== stage; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; } return { x, y }; };
    const col = menu.parentElement as HTMLElement;
    let colX = 0, colY = 0;
    for (let e: HTMLElement | null = col; e && e !== stage; e = e.offsetParent as HTMLElement | null) { colX += e.offsetLeft; colY += e.offsetTop; }
    const pTog = posIn(tog("autovac")), pSeg1 = posIn(segs.claim[1]), pSeg2 = posIn(segs.swap[2]), pSel = posIn(sel);
    const selBox = { x: pSel.x - sel.offsetWidth / 2, y: pSel.y - sel.offsetHeight / 2 };
    menu.style.left = `${selBox.x - colX}px`;
    menu.style.top = `${selBox.y - colY + sel.offsetHeight + 2}px`;
    menu.style.width = `${sel.offsetWidth}px`;
    // the page scrolls so that the input method comes up into view (never past the end of the content)
    const S1 = Math.max(0, 185 + col.offsetHeight - 875 + 30); // all the way down, to the end of the content
    const pOpt = { x: selBox.x + sel.offsetWidth / 2, y: selBox.y + sel.offsetHeight + 2 + 20 - S1 };

    void pTog; void pSeg1; void pSeg2;
    const pointer = pointerLayer(stage, [760, 300], [
      { t0: 0.7, t1: 1.6, x: 480, y: 380 },
      { t0: 3.0, t1: 4.2, x: 640, y: 520 },
      { t0: 5.2, t1: 6.2, x: 420, y: 600 },
      { t0: 7.8, t1: 8.5, x: pSel.x, y: pSel.y - S1 },
      { t0: 9.2, t1: 9.7, x: pOpt.x, y: pOpt.y },
    ], [T.select, T.option]);

    return {
      update(rt) {
        const t = Math.max(0, (rt - S) / K);
        col.style.transform = `translate3d(0,${-S1 * ease(prog(t, T.scroll0, T.scroll1))}px,0)`;
        togIds.forEach((id) => {
          const on = initOn.has(id);
          const el = tog(id);
          el.classList.toggle("on", on);
          el.lastElementChild!.textContent = on ? (nl ? "Aan" : "On") : nl ? "Uit" : "Off";
          rowEl(id).classList.toggle("dim", !on);
        });
        segs.claim.forEach((e, i) => e.classList.toggle("on", i === 0));
        segs.swap.forEach((e, i) => e.classList.toggle("on", i === 0));
        const menuOn = t >= T.select && t < T.option + 0.2;
        menu.style.opacity = String(menuOn ? ease(prog(t, T.select, T.select + 0.2)) : 0);
        (sel.firstElementChild as HTMLElement).textContent = t >= T.option ? (nl ? "Tijdvak" : "Time window") : nl ? "Per dienst" : "Per shift";
        pointer(t);
      },
    };
  },
};

export default def;

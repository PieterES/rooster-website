// Live scene "Afdelingen" (sky look), for the demo page: the functions of a department as boxes in each other, a function
// that gets "Mag roosteren", and a second location (admin/departments).
import { ease, lerp, pointerLayer, prog, setText, type SceneDef } from "./kit";
import { av, DEPTS, dock, H, ic, posOf, rail, setCount, setRail, showToast, toast, W } from "./sky-kit";

const T = { pick: 2.2, on: 4.6, shut: 6.4, add: 8.4, type0: 8.9, type1: 9.9, save: 11.2 };
const DUR = 14.4;
interface Box { name: string; also?: string; who: string[]; inside?: Box[] }
const BOXES: Box[][] = [
  [{ name: "Barchef", also: "Bartender, Barista", who: ["Jesse Bos", "Thomas Bakker"], inside: [{ name: "Bartender", who: ["Mila Pietersen", "Milan Peters", "Sanne de Graaf"] }] }, { name: "Barista", who: ["Lisa Kuiper"] }],
  [{ name: "Hoofdober", also: "Ober, Stagiair", who: ["Sophie Janssen", "Vera Hoekstra"], inside: [{ name: "Ober", who: ["Lars Brouwer", "Roos Vermeer"] }] }, { name: "Stagiair", who: ["Anna Visser"] }],
  [{ name: "Chef de Cuisine", also: "Sous-Chef", who: ["Bram Willems", "Emma de Wit"], inside: [{ name: "Sous-Chef", also: "Kok", who: ["Daan Smits", "Iris Mulder"], inside: [{ name: "Kok", who: ["Joost Hendriks"], inside: [{ name: "Keukenhulp", who: ["Finn de Jong"] }] }] }] }],
];

const def: SceneDef = {
  w: W, h: H, duration: DUR, zoomTarget: 0.42, maxZoom: 2.2,
  camera: [[0, 720, 450, 0], [0.5, 720, 450, 0], [1.8, 1080, 300, 0.9], [2.8, 1080, 300, 0.9], [4.0, 1080, 480, 0.9], [6.2, 1080, 380, 0.9], [7.6, 800, 500, 0.8], [11.4, 760, 480, 0.8], [13.4, 720, 450, 0], [DUR, 720, 450, 0]],
  create(stage, lang) {
    const nl = lang === "nl";
    const t = (a: string, b: string) => (nl ? a : b);
    const depth = (b: Box): number => (b.inside?.length ? 1 + depth(b.inside[0]) : 0);
    const box = (b: Box): string => `<div class="sk-ns k-ns${depth(b)}" ${b.name === "Chef de Cuisine" ? "data-chef" : ""}><div class="k-hdr"><p><b>${b.name}</b>${b.name === "Chef de Cuisine" ? `<small data-may>${t("mag roosteren", "can schedule")}</small>` : ""}${b.also ? `<small>${t("mag ook", "may also")}: ${b.also}</small>` : ""}</p><span>${b.who.map((w) => av(w)).join("")}</span></div>${(b.inside ?? []).map(box).join("")}</div>`;
    const right = (label: string, id = "") => `<div><b>${label}</b><i class="k-tog" ${id}><u></u></i></div>`;
    const editor = `<div class="sk-opt" data-edit><div style="padding-top:12px"><div class="sk-rank"><small>${t("Naam", "Name")}</small><div class="k-inp">Chef de Cuisine</div><p>${t("Kan ook invullen", "Can also fill")}</p><div class="k-chs"><span class="k-on">Sous-Chef</span><span>Kok</span><span>Keukenhulp</span></div>${right(t("Mag roosteren", "Can build schedules"), "data-sched")}${right(t("Mag ruil- en claimverzoeken goedkeuren", "Can approve swaps & claims"))}${right(t("Mag de klok beheren", "Can manage clock"))}</div></div></div>`;
    const people = (b: Box[]): number => b.reduce((n, x) => n + x.who.length + people(x.inside ?? []), 0);
    stage.innerHTML = `<div class="sk"><div class="sk-sky"></div><div class="sk-ttl"><h1>${t("Afdelingen", "Departments")}</h1><span>${t("wie kan wiens werk doen", "who can do whose work")}</span></div><div class="sk-tools2 k-wide" style="top:21px"><span class="k-on">${t("Afdeling toevoegen", "Add department")}</span></div>
      ${BOXES.map((b, i) => `<section class="sk-deptc" style="left:${112 + i * 441.5}px"><h2>${DEPTS[i].name}</h2><p><i style="background:${DEPTS[i].color}"></i>${people(b)} ${t("mensen", "people")}</p><span class="k-r">${ic("sliders")}</span><span class="k-r" style="right:24px">${ic("plus", 20, 1.8)}</span>${b.map(box).join("")}${i === 2 ? editor : ""}</section>`).join("")}
      <div data-locs><div class="sk-loc" style="left:112px"><i>${ic("pin", 20)}</i><p><b>${t("Hoofdvestiging", "Main location")}</b>Herengracht 42, Amsterdam<br>17 ${t("medewerkers", "employees")}</p>${ic("pencil")}</div>
        <div class="sk-loc" data-new style="left:555px"><i>${ic("pin", 20)}</i><p><b>${t("Terras", "Terrace")}</b>Herengracht 42, Amsterdam<br>0 ${t("medewerkers", "employees")}</p>${ic("pencil")}</div>
        <div class="sk-loc k-add" data-add><i>${ic("plus", 20, 1.8)}</i><p>${t("Locatie toevoegen", "Add location")}</p></div></div>
      ${rail(lang)}${dock([["users", ""], ["chat", ""], ["megaphone", ""], ["list", ""], ["layers", t("Afdelingen", "Departments")]], 4)}
      <div class="sk-scrim" data-scrim><div class="sk-confirm"><h2 class="sk-h2">${t("Locatie toevoegen", "Add location")}</h2><div class="k-inp" style="margin-top:14px;display:block"><em data-name></em></div><div class="k-inp" style="margin-top:8px;display:block">Herengracht 42, Amsterdam</div><div><span>${t("Annuleren", "Cancel")}</span><span class="k-on" data-save>${t("Toevoegen", "Add")}</span></div></div></div>${toast(t("Locatie toegevoegd", "Location added"))}</div>`;
    const root = stage.firstElementChild as HTMLElement;
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const chef = q("[data-chef]"), may = q("[data-may]"), edit = q("[data-edit]"), sched = q("[data-sched]"), locs = q("[data-locs]"), add = q("[data-add]"), fresh = q("[data-new]");
    const scrim = q("[data-scrim]"), name = q("[data-name]"), tst = q("[data-toast]"), word = t("Terras", "Terrace");
    const EH = (edit.firstElementChild as HTMLElement).offsetHeight;
    setRail(stage, "team");
    setCount(stage, "requests", 4);
    setCount(stage, "notes", 3);
    may.style.display = "none";
    edit.style.height = "0";
    const card = chef.parentElement as HTMLElement, base = 82 + card.offsetHeight + 16;
    edit.style.height = `${EH}px`;
    const sw = posOf(sched, root);
    edit.style.height = "0";
    const c = posOf(chef.firstElementChild as HTMLElement, root), save = posOf(q("[data-save]"), root);
    const pointer = pointerLayer(stage, [820, 720], [
      { t0: 1.0, t1: 2.1, x: c.x, y: c.y + 4 }, { t0: 3.4, t1: 4.5, x: sw.x, y: sw.y + 4 }, { t0: 5.5, t1: 6.3, x: c.x, y: c.y + 4 },
      { t0: 7.3, t1: 8.3, x: 700, y: base + 77 }, { t0: 10.1, t1: 11.1, x: save.x, y: save.y + 4 }, { t0: 12, t1: 13, x: 900, y: 740 },
    ], [T.pick, T.on, T.shut, T.add, T.save]);
    return {
      update(s) {
        const open = ease(prog(s, T.pick, T.pick + 0.4)) * (1 - ease(prog(s, T.shut, T.shut + 0.4)));
        edit.style.height = `${EH * open}px`;
        chef.classList.toggle("k-pickd", s >= T.pick && s < T.shut);
        const on = ease(prog(s, T.on, T.on + 0.25));
        sched.classList.toggle("k-on", on > 0.5);
        (sched.firstElementChild as HTMLElement).style.transform = `translateX(${on * 20}px)`;
        may.style.display = on > 0.5 ? "" : "none";
        locs.style.transform = `translateY(${82 + card.offsetHeight + 16}px)`;
        const ask = ease(prog(s, T.add, T.add + 0.2)) * (1 - ease(prog(s, T.save, T.save + 0.2)));
        scrim.style.opacity = String(ask);
        setText(name, word.slice(0, Math.round(lerp(0, word.length, prog(s, T.type0, T.type1)))) || " ");
        const k = ease(prog(s, T.save + 0.15, T.save + 0.6));
        fresh.style.opacity = String(k);
        fresh.style.transform = `translateY(${(1 - k) * 12}px)`;
        add.style.left = `${lerp(555, 998, k)}px`;
        showToast(tst, s, T.save + 0.2);
        pointer(s);
      },
    };
  },
};
export default def;

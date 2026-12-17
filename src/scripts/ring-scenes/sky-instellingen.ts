// Live scene "Instellingen" (sky look): how the business works, in plain sentences. A click on an answer opens the choices;
// who may approve and how times are rounded are changed and saved at once (admin/settings/settings-sentences.tsx).
import { ease, easeOut, pointerLayer, prog, setText, type SceneDef } from "./kit";
import { dock, H, ic, posOf, rail, setCount, setRail, showToast, toast, W } from "./sky-kit";

const T = { a: 2.4, pickA: 3.9, b: 6.4, pickB: 7.9, sw: 10.2 };
const DUR = 13;

const def: SceneDef = {
  w: W, h: H, duration: DUR, zoomTarget: 0.38, maxZoom: 2.2,
  camera: [[0, 720, 450, 0], [0.5, 720, 450, 0], [1.8, 570, 400, 0.9], [4.6, 570, 400, 0.9], [6.0, 570, 560, 0.9], [8.6, 570, 560, 0.9], [10, 1010, 330, 0.9], [11.6, 1010, 330, 0.9], [12.5, 720, 450, 0], [DUR, 720, 450, 0]],
  create(stage, lang) {
    const nl = lang === "nl";
    const t = (a: string, b: string) => (nl ? a : b);
    const A = (s: string, id = "") => `<span class="k-ans" ${id ? `data-ans="${id}"` : ""}>${s}</span>`;
    const me = t("beslis ik zelf", "I decide myself");
    const claims = [me, t("gaat vanzelf bij dezelfde functie", "is automatic within a function"), t("gaat altijd vanzelf", "is always automatic")];
    const round = nl ? ["de minuut", "5 minuten", "10 minuten", "een kwartier", "een half uur"] : ["the minute", "5 minutes", "10 minutes", "a quarter", "half an hour"];
    const lines = nl
      ? [`Het team geeft door wanneer het kan, per ${A("dienst")}. De herinnering ${A("komt maandag om 10:00")}, en een week ${A("sluit 2 weken vooraf")}.`, `Een open dienst mag ${A("iedereen")} pakken. Een claim ${A(me, "a")}, ruilen ${A(me)}.`, `Vakantie ${A(me)}. Wie zich ziek meldt, ${A("is meteen bevestigd")}.`, `De uren komen ${A("van de klok")}. Klokken kan met ${A("de telefoon en de klokpaal")}. We ronden af op ${A(round[3], "b")}. Een correctie ${A(me)}.`, `Een bericht over je dienst komt ${A("2 uur van tevoren")}.`]
      : [`The team passes on when they can work, per ${A("shift")}. The reminder ${A("comes on Monday at 10:00")}, and a week ${A("closes 2 weeks ahead")}.`, `An open shift can be picked up by ${A("anyone")}. A claim ${A(me, "a")}, a swap ${A(me)}.`, `Vacation ${A(me)}. A sick report ${A("is confirmed right away")}.`, `Hours come ${A("from the clock")}. Clocking works with ${A("the phone and the kiosk")}. We round to ${A(round[3], "b")}. A correction ${A(me)}.`, `A message about a shift comes ${A("2 hours before")}.`];
    const row = (a: string, b: string, on: boolean, id = "") => `<div><i class="k-tog ${on ? "k-on" : ""}" ${id ? `data-tog="${id}"` : ""}><u></u></i><b>${a}</b><p>${b}</p></div>`;
    const pop = (id: string, items: string[], cur: number) => `<div class="sk-pop" data-pop="${id}">${items.map((x, i) => `<div data-opt="${i}">${x}<small>${i === cur ? ic("check", 15, 2) : ""}</small></div>`).join("")}</div>`;
    stage.innerHTML = `<div class="sk"><div class="sk-sky"></div><div class="sk-ttl"><h1>${t("Instellingen", "Settings")}</h1><span>${t("tik op een antwoord om het te veranderen", "tap an answer to change it")}</span></div>
      <div class="sk-sent" data-sent>${lines.map((l) => `<p>${l}</p>`).join("")}</div>
      <div class="sk-set" style="top:80px"><h2 class="sk-h2">${t("Wat je gebruikt", "What you use")}</h2>${row(t("Vakantie", "Vacation"), t("Vakantieaanvragen door medewerkers.", "Vacation requests from employees."), true)}${row(t("Uren registratie", "Hours tracking"), t("Gewerkte uren, correcties, rapportages, loonexport en klokken.", "Hours worked, corrections, reports, payroll export and clocking."), true)}${row(t("Medewerkers mogen zelf klokken via hun telefoon", "Employees may clock on their own phone"), t("Medewerkers klokken zichzelf in en uit via \"Klokken\" in hun menu. De klokpaal blijft gewoon werken.", "Employees clock themselves in and out under \"Clock\" in their menu. The kiosk keeps working."), false, "phone")}</div>
      <div class="sk-set" style="top:560px"><h2 class="sk-h2">${t("Dit scherm", "This screen")}</h2>${row(t("Donkere modus", "Dark mode"), t("Donkere kleuren voor deze browser of telefoon.", "Dark colours for this browser or phone."), false)}<div class="k-lang"><b>${t("Taal", "Language")}</b><span><i class="${nl ? "k-on" : ""}">Nederlands</i><i class="${nl ? "" : "k-on"}">English</i></span></div></div>
      ${pop("a", claims, 0)}${pop("b", round, 3)}${rail(lang)}${dock([["sliders", t("Instellingen", "Settings")], ["help", ""]])}${toast(t("Opgeslagen", "Saved"))}${toast(t("Opgeslagen", "Saved"))}${toast(t("Opgeslagen", "Saved"))}</div>`;
    const root = stage.firstElementChild as HTMLElement;
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const ans = { a: q('[data-ans="a"]'), b: q('[data-ans="b"]') }, pops = { a: q('[data-pop="a"]'), b: q('[data-pop="b"]') };
    const phone = nl ? ["alleen de klokpaal", "de telefoon en de klokpaal"] : ["only the kiosk", "the phone and the kiosk"];
    // the sentence about clocking follows the switch beside it
    const clock = [...stage.querySelectorAll<HTMLElement>(".k-ans")].find((e) => e.textContent === phone[1])!;
    clock.textContent = phone[0];
    const tog = q('[data-tog="phone"]'), tsts = [...stage.querySelectorAll<HTMLElement>("[data-toast]")];
    setRail(stage, "business");
    setCount(stage, "requests", 4);
    setCount(stage, "notes", 3);
    // where things are: the second answer stands somewhere else once the first one is longer
    const a = posOf(ans.a, root);
    ans.a.textContent = claims[1];
    const b = posOf(ans.b, root);
    ans.a.textContent = claims[0];
    const place = (p: HTMLElement, at: { left: number; top: number }) => { p.style.left = `${at.left}px`; p.style.top = `${at.top + 46}px`; };
    place(pops.a, a);
    place(pops.b, b);
    const optA = posOf(pops.a.querySelector<HTMLElement>('[data-opt="1"]')!, root), optB = posOf(pops.b.querySelector<HTMLElement>('[data-opt="1"]')!, root), sw = posOf(tog, root);
    const pointer = pointerLayer(stage, [860, 760], [
      { t0: 1.2, t1: 2.3, x: a.x, y: a.y + 4 }, { t0: 2.9, t1: 3.8, x: optA.x - 20, y: optA.y + 4 },
      { t0: 5.2, t1: 6.3, x: b.x, y: b.y + 4 }, { t0: 6.9, t1: 7.8, x: optB.x - 10, y: optB.y + 4 },
      { t0: 9.0, t1: 10.1, x: sw.x, y: sw.y + 4 }, { t0: 11.2, t1: 12.1, x: 1000, y: 700 },
    ], [T.a, T.pickA, T.b, T.pickB, T.sw]);
    return {
      update(s) {
        const show = (p: HTMLElement, from: number, to: number) => {
          const k = easeOut(prog(s, from, from + 0.18)) * (1 - prog(s, to + 0.05, to + 0.2));
          p.style.opacity = String(k);
          p.style.transform = `translateY(${(1 - k) * -6}px)`;
          p.querySelector('[data-opt="1"]')!.classList.toggle("k-hov", s > to - 0.45);
        };
        show(pops.a, T.a, T.pickA);
        show(pops.b, T.b, T.pickB);
        setText(ans.a, claims[s >= T.pickA + 0.1 ? 1 : 0]);
        setText(ans.b, round[s >= T.pickB + 0.1 ? 1 : 3]);
        ans.a.classList.toggle("k-foc", s >= T.a && s < T.pickA + 0.9);
        ans.b.classList.toggle("k-foc", s >= T.b && s < T.pickB + 0.9);
        const k = ease(prog(s, T.sw, T.sw + 0.25));
        tog.classList.toggle("k-on", k > 0.5);
        (tog.firstElementChild as HTMLElement).style.transform = `translateX(${k * 20}px)`;
        setText(clock, phone[k > 0.5 ? 1 : 0]);
        clock.classList.toggle("k-foc", s >= T.sw + 0.1 && s < T.sw + 1.4);
        [T.pickA, T.pickB, T.sw].forEach((at, i) => showToast(tsts[i], s, at + 0.3));
        pointer(s);
      },
    };
  },
};
export default def;

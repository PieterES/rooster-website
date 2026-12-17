// Live scene "Rooster" of an employee (sky look): the next shift as a ticket, the week as dots, and who you work with
// tomorrow. Layout and texts from the app (me/schedule). The employee is Vera, in the same staged week as the admin scenes.
import { ease, pointerLayer, prog, scrollTable, type Lang, type SceneDef } from "./kit";
import { av, DAYS, DEPTS, ic, shortName, WEEK } from "./sky-kit";

const DUR = 13.5;
const T = { dot: 2.4, down: 3.5, shut: 6.0, open: 7.8, end: 11 };
const ME = "Vera Hoekstra";
const LONG = { nl: ["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag", "Zondag"], en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] };
const mine = (d: number) => WEEK.find((s) => s.cells[d] === ME);

const line = (d: number, lang: Lang) => {
  const s = mine(d);
  return `${LONG[lang][d]} ${14 + d} ${lang === "nl" ? "dec" : "Dec"}: ${s ? `${DEPTS[s.dept].name}, ${s.name} · <span>${s.start}–${s.end}</span>` : lang === "nl" ? "Vrij" : "Off"}`;
};

function team(d: number) {
  // your own department first
  return [1, 0, 2].map((dep) => {
    const rows = WEEK.filter((s) => s.dept === dep && s.cells[d]);
    return `<p><i style="background:${DEPTS[dep].color}"></i>${DEPTS[dep].name} <span>${rows.length}</span></p>${rows.map((s) => `<div class="sk-mate ${s.cells[d] === ME ? "k-own" : ""}" data-mate><b>${s.name}</b><span>${s.start}–${s.end}</span><small>${shortName(s.cells[d]!)}</small></div>`).join("")}`;
  }).join("");
}

function html(lang: Lang) {
  const nl = lang === "nl";
  const D = DAYS[lang];
  const day = (d: number) => {
    const s = mine(d);
    return `<div class="sk-day ${d === 2 ? "k-tod" : ""}"><div data-day="${d}"><div class="sk-dy">${D[d]}<b>${14 + d}</b></div><span>${s ? `<b>${DEPTS[s.dept].name}</b><small>${s.name}</small><em>${s.start}–${s.end}</em>` : ""}</span>${ic("chevR", 16)}</div>${d === 2 || d === 3 ? `<div class="sk-fold" data-fold="${d}"><div>${team(d)}</div></div>` : ""}</div>`;
  };
  return `<div class="sk sk-ph"><div class="sk-sky"></div><div class="sk-ph-page" data-page>
    <p class="k-date">${nl ? "Woensdag 16 december" : "Wednesday 16 December"}</p>
    <h1>${nl ? "Morgen begin je<br>om 17:00" : "Tomorrow you start<br>at 17:00"}<i>.</i></h1>
    <p class="k-say">${nl ? "Deze week sta je 33 van je 38 uur ingepland." : "This week you are planned for 33 of your 38 hours."}</p>
    <div class="sk-ticket"><div class="k-head"><span>${nl ? "Morgen" : "Tomorrow"}</span><span style="font-weight:550">${nl ? "over 18 uur" : "in 18 hours"}</span></div>
      <div class="k-top"><div class="k-times"><span>17:00</span><span class="k-way"><b>${nl ? "6 uur" : "6 hours"}</b></span><span>23:00</span></div><p><b>Diner</b><span>Bediening</span></p></div>
      <div class="k-rest"><p class="k-with">${av("Roos Vermeer")}${av("Anna Visser")}<span>${nl ? "met" : "with"} <b>${nl ? "Roos en Anna" : "Roos and Anna"}</b></span></p><div class="k-wide">${nl ? "Ruilen" : "Swap"}</div></div></div>
    <div class="sk-block"><h3>${nl ? "Deze week" : "This week"}</h3><div class="sk-dots">${D.map((d, i) => `<div data-dot="${i}" class="${mine(i) ? "k-work" : ""} ${i === 2 ? "k-tod" : ""}"><i></i>${d.slice(0, 2)}</div>`).join("")}</div><p class="k-line" data-line></p></div>
    <div class="sk-block"><h3 style="margin-bottom:0">${nl ? "Komende diensten" : "Upcoming shifts"}</h3>
      ${[3, 4, 5].map((d) => `<div class="sk-up"><div class="sk-dy">${D[d]}<b>${14 + d}</b></div><span><b>Bediening, ${mine(d)!.name}</b><small>${mine(d)!.start}–${mine(d)!.end}</small></span>${ic("chevR", 16)}</div>`).join("")}
      <div class="sk-cyc" data-cyc><span>${ic("chevL", 20)}</span><div><b>Week 51</b><small>${nl ? "14 t/m 20 december" : "14 to 20 December"}</small></div><span>${ic("chevR", 20)}</span></div>
      <div class="sk-met"><span>${nl ? "Deze week gewerkt" : "Worked this week"}</span><b>33 / 38 u</b></div><div class="sk-mbar"><i style="width:85%"></i></div>
      ${D.map((_, d) => day(d)).join("")}</div></div>
    <div class="sk-ph-bar"></div><div class="sk-ph-top"><b>Gedekt<i>.</i></b>De Gouden Lepel<span>${ic("bell", 20)}</span></div>
    <div class="sk-ph-nav"><span class="k-on">${ic("calendar", 23)}${nl ? "Rooster" : "Schedule"}</span><span>${ic("check", 23)}</span><span>${ic("swap", 23)}</span><span>${ic("clock", 23)}</span><span>${ic("menu", 23)}</span></div></div>`;
}

const def: SceneDef = {
  w: 390, h: 844, duration: DUR, zoomTarget: 0.6, maxZoom: 1,
  camera: [[0, 195, 422, 0], [DUR, 195, 422, 0]],
  create(stage, lang) {
    stage.innerHTML = html(lang);
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const page = q("[data-page]"), text = q("[data-line]"), dots = [...stage.querySelectorAll<HTMLElement>("[data-dot]")];
    const fold2 = q('[data-fold="2"]'), fold3 = q('[data-fold="3"]');
    const H2 = (fold2.firstElementChild as HTMLElement).offsetHeight, H3 = (fold3.firstElementChild as HTMLElement).offsetHeight;
    const mates = [...fold3.querySelectorAll<HTMLElement>("[data-mate]")];
    const chev = (d: number) => q(`[data-day="${d}"] > svg`);
    const top = (el: HTMLElement) => { let y = 0; for (let e: HTMLElement | null = el; e && e !== page; e = e.offsetParent as HTMLElement | null) y += e.offsetTop; return y; };
    const fold = (t: number) => {
      fold2.style.height = `${(1 - ease(prog(t, T.shut, T.shut + 0.45))) * H2}px`;
      fold3.style.height = `${ease(prog(t, T.open, T.open + 0.45)) * H3}px`;
    };
    fold(0);
    const S1 = top(q("[data-cyc]")) - 92, wanted = top(q('[data-day="2"]')) - 250;
    // with both days closed the page is at its shortest: never scroll further than that before the next one opens
    fold(T.open);
    const S2 = Math.min(wanted, page.offsetHeight - 844), y3 = top(q('[data-day="3"]')) + 31 - S2;
    fold(0);
    const S3 = top(q('[data-day="2"]')) - 70;
    const scroll = scrollTable(DUR, page, 844, fold, (t) => S1 * ease(prog(t, T.down, T.down + 1.5)) + (S2 - S1) * ease(prog(t, 5.2, 5.7)) + (S3 - S2) * ease(prog(t, 9.2, T.end - 0.4)));
    const dotY = top(dots[5]) + 31 - scroll(T.dot);
    const y2 = top(q('[data-day="2"]')) + 31 - scroll(T.shut);
    const pointer = pointerLayer(stage, [300, 470], [
      { t0: 1.2, t1: 2.2, x: 14 + 18 + (326 / 7) * 5.5, y: dotY },
      { t0: 4.6, t1: 5.8, x: 215, y: y2 },
      { t0: 6.7, t1: 7.6, x: 215, y: y3 },
      { t0: 8.6, t1: 9.8, x: 330, y: 640 },
    ], [T.dot, T.shut, T.open]);
    return {
      update(t) {
        fold(t);
        page.style.transform = `translate3d(0,${-scroll(t)}px,0)`;
        const sel = t >= T.dot ? 5 : 2;
        dots.forEach((d, i) => d.classList.toggle("k-sel", i === sel));
        if (text.dataset.d !== String(sel)) { text.dataset.d = String(sel); text.innerHTML = line(sel, lang); }
        chev(2).style.transform = `rotate(${90 * (1 - ease(prog(t, T.shut, T.shut + 0.3)))}deg)`;
        chev(3).style.transform = `rotate(${90 * ease(prog(t, T.open, T.open + 0.3))}deg)`;
        mates.forEach((m, i) => {
          const k = ease(prog(t, T.open + 0.2 + i * 0.07, T.open + 0.6 + i * 0.07));
          m.style.opacity = String(k);
          m.style.transform = `translateY(${(1 - k) * 12}px)`;
        });
        pointer(t);
      },
    };
  },
};
export default def;

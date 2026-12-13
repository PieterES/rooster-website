// One story of the hero phone as a live screen (390x844): the Help form is typed, the request is "built" and the
// result shows up in the app. Ported from seek() in scripts/ad-assets/video.mjs: every element is a pure function
// of the time t, so it is drawn at the screen's refresh rate instead of playing a recorded clip.
import { NAV_EN, STORIES, THEMES, timeline, tr, type Lang, type Story, type Theme, type Timeline } from "./stories";

const YELLOW = "#ffe873";
const ROWS: [string, string, number][] = [["Thomas Bakker", "Barchef", 9], ["Mila Pietersen", "Bartender", 7], ["Sanne de Graaf", "Bartender", 6], ["Jesse Bos", "Barchef", 4], ["Lisa Kuiper", "Barista", 2], ["Milan Peters", "Bartender", 1]];

const WX: Record<string, string> = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="#c77700" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5" fill="#f2b632" stroke="none"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
  cloud: '<svg viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 18z" fill="#9aa3ad"/></svg>',
  rain: '<svg viewBox="0 0 24 24" fill="none" stroke="#2f5c7a" stroke-width="2" stroke-linecap="round"><path d="M7 14h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 14z" fill="#7d93a6" stroke="none"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/></svg>',
};
const icon = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const NAV_ICONS = [
  '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  '<path d="M5 12l5 5L20 7"/>',
  '<path d="M7 7h13l-3-3M17 17H4l3 3"/>',
  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  '<path d="M4 6h16M4 12h16M4 18h16"/>',
];
const nav = (on: number, labels: string[]) => `<div class="nav">${labels.map((n, i) => `<div class="${i === on ? "on" : ""}">${icon(NAV_ICONS[i])}${n}</div>`).join("")}</div>`;

// A page of the app: the title in white on the green, the rest on the cream sheet.
const page = (title: string, body: string) => `<p class="title ttl">${title}</p><div class="sheet">${body}</div>`;

// The employee's Rooster page. With weather, each upcoming shift has a (hidden) weather line under its time.
const dashboard = (weather: boolean) => {
  const row = (day: string, num: string, slot: string, sub: string, time: string, wx: [string, string], i: number) => `
    <div class="row"><div class="day">${day}<b>${num}</b></div>
      <div class="slot">${slot}, ${sub}<span>${time}</span></div>
      ${weather ? `<div class="wx" data-i="${i}">${WX[wx[0]]}<span>${wx[1]}</span></div>` : ""}</div>`;
  const week = ["in", "in", "in", "in today", "in", "", ""];
  return page("Donderdag 19 november", `
    <div style="text-align:center;height:28px"><p class="ttl h2" data-k="lbl">Deze week</p>${weather ? `<span data-k="wxtag" class="wxtag">Nieuw: weer bij elke dienst</span>` : ""}</div>
    <div class="week7">${["MA", "DI", "WO", "DO", "VR", "ZA", "ZO"].map((d, i) => `<div class="${week[i]}">${d}<i></i></div>`).join("")}</div>
    <p class="ttl h2" style="border-top:1px solid var(--rule2);padding-top:14px;margin-top:16px;text-align:center">Komende diensten</p>
    ${row("VR", "20", "Bediening", "Terras", "12:00–18:00", ["sun", "24°, zon"], 0)}
    ${row("ZA", "21", "Bar", "Avond", "17:00–23:30", ["cloud", "17°, bewolkt"], 1)}
    ${row("MA", "23", "Bediening", "Terras", "12:00–18:00", ["rain", "13°, regen"], 2)}
    <div style="text-align:center;padding:16px 0 18px"><p class="ttl" style="font-size:25px">Week 47</p><p class="muted" style="font-size:14px">16 t/m 22 november</p></div>
    <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;letter-spacing:.12em"><span>DEZE WEEK GEWERKT</span><span style="letter-spacing:0;font-weight:500;font-size:13px">22,5 / 38 u</span></div>
    <div style="height:4px;background:var(--rule);margin-top:8px"><div style="width:59%;height:100%;background:var(--accent)"></div></div>`);
};

const bell = `<svg class="bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`;

const screenHtml = (S: Story, lang: Lang) => `
  <div class="bar">
    <span class="barA"><span class="wm">Gedekt</span><span class="venue">${S.venue}</span></span>
    ${S.mono ? `<span class="barB"><span class="mono">${S.mono}</span><span class="wm">${S.venue}</span></span>` : ""}
    ${bell}
  </div>
  ${S.fromDashboard ? `<div class="layer" data-k="dash">${dashboard(!!S.weather)}</div>` : ""}
  <div class="layer" data-k="form">
    <p class="title ttl">Hulp</p>
    <div class="sheet help">
      <p class="sub">Zoek in de handleiding, stel een vraag, meld een probleem of vraag een eigen functie aan.</p>
      <div class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><span>Waar heb je hulp bij? Bijv. ruil goedkeuren</span></div>
      <h2 class="ttl">Vraag of eigen functie</h2>
      <div class="chips"><span class="chip">Vraag</span><span class="chip">Probleem</span><span class="chip sel">Eigen functie</span></div>
      <p class="intro">Een eigen functie, pagina of look. Beschrijf wat jullie nodig hebben en we bouwen het voor jullie zaak.</p>
      <p class="cap">Wat wil je in de app?</p>
      <div class="box" style="min-height:84px">
        <span data-k="ph1" class="ph">Bijv. een overzicht van wie de meeste sluitdiensten draait, een extra vraag bij het uitklokken of jullie eigen kleuren</span>
        <span data-k="f1"></span><i class="caret" data-k="c1"></i>
      </div>
      <p class="cap">Zodat ik kan… <span>(optioneel)</span></p>
      <div class="box" style="min-height:40px"><span data-k="f2"></span><i class="caret" data-k="c2"></i></div>
      <div class="btn" data-k="send">Versturen<i class="tap" data-k="tap"></i></div>
    </div>
  </div>
  <div class="layer" data-k="loading">
    <div class="sheet full" style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 30px 80px;text-align:center">
    <div class="spin" data-k="spin"></div>
    <p class="ttl" style="font-size:26px;margin-top:28px;line-height:1.15">${S.building}</p>
    <div style="width:100%;height:6px;background:var(--rule);margin-top:26px"><div data-k="prog" style="height:100%;width:0;background:var(--accent)"></div></div>
    <div style="margin-top:18px;font-size:14.5px;line-height:1.9;text-align:left;align-self:stretch">
      <p class="st" data-d="0"><b>✓</b> Verzoek ontvangen</p>
      <p class="st" data-d="0.9"><b>✓</b> ${S.built}</p>
      <p class="st" data-d="2.0"><b>✓</b> Klaar voor ${S.venue}</p>
    </div>
    </div>
  </div>
  ${S.result === "page" ? `<div class="layer" data-k="page">
    <p class="title ttl">Sluitdiensten</p>
    <div class="sheet">
      <span style="display:inline-block;background:${YELLOW};color:#1b2430;font-size:12px;font-weight:700;padding:3px 8px">Nieuw, door jullie gevraagd</span>
      <p class="muted" style="font-size:14.5px;margin:12px 0 8px">Wie sloot het vaakst, laatste 8 weken.</p>
      ${ROWS.map(([n, f, c], i) => `<div class="row" style="display:block"><div style="display:flex;justify-content:space-between;align-items:baseline"><p style="font-weight:600;font-size:15.5px">${n} <span class="muted" style="font-weight:400;font-size:13px">${f}</span></p><p class="ttl num" style="font-size:20px" data-n="${c}" data-i="${i}">0</p></div><div style="height:6px;background:var(--rule);margin-top:7px"><div class="fill" data-w="${c * 11}" data-i="${i}" style="width:0;height:100%;background:var(--accent)"></div></div></div>`).join("")}
      <p class="muted" style="font-size:13px;margin-top:14px">Gemiddeld 4,8 per persoon. Thomas en Mila sluiten het vaakst.</p>
    </div>
  </div>` : ""}
  <div class="notif" data-k="notif"><b>Gedekt</b><span>nu</span><p>${S.notif}</p></div>
  ${nav(S.fromDashboard ? 0 : 4, lang === "en" ? NAV_EN : ["Rooster", "Beschikbaar", "Ruilen", "Klokken", "Meer"])}`;

export interface HeroStage {
  el: HTMLElement;
  T: Timeline;
  /** Where playback starts: the clips that open on the dashboard start on the Help page. */
  start: number;
  /** Seconds a story runs. */
  duration: number;
  /** When the three beats of the text start: typing, building, ready. */
  cuts: [number, number, number];
  update(t: number): void;
}

const ease = (x: number) => 1 - Math.pow(1 - x, 3);
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const mix = (a: string, b: string, k: number) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.substr(i, 2), 16) * (1 - k) + parseInt(b.substr(i, 2), 16) * k).toString(16).padStart(2, "0")).join("");

export function createHeroStage(story: Story, lang: Lang): HeroStage {
  const S = { ...story, request: tr(story.request, lang), value: tr(story.value, lang) };
  const T = timeline(story.request, story.value, story.fromDashboard);
  const themeA: Theme = { ...THEMES[story.startTheme] };
  const themeB: Theme | null = story.endTheme ? { ...THEMES[story.endTheme] } : null;

  const el = document.createElement("div");
  el.className = "hp-scr";
  el.innerHTML = tr(screenHtml(story, lang), lang);
  for (const key in themeA) el.style.setProperty(`--${key}`, themeA[key as keyof Theme]);

  const $ = <E extends HTMLElement>(k: string) => el.querySelector<E>(`[data-k="${k}"]`)!;
  const dash = story.fromDashboard ? $("dash") : null;
  const form = $("form"), f1 = $("f1"), f2 = $("f2"), ph1 = $("ph1"), c1 = $("c1"), c2 = $("c2"), send = $("send"), tap = $("tap");
  const loading = $("loading"), spin = $("spin"), prog = $("prog"), notif = $("notif");
  const page = story.result === "page" ? $("page") : null;
  const sts = [...el.querySelectorAll<HTMLElement>(".st")];
  const fills = [...el.querySelectorAll<HTMLElement>(".fill")];
  const nums = [...el.querySelectorAll<HTMLElement>(".num")];
  const wxs = [...el.querySelectorAll<HTMLElement>(".wx")];
  const wxtag = story.weather ? $("wxtag") : null, lbl = story.weather ? $("lbl") : null;
  const barA = el.querySelector<HTMLElement>(".barA")!, barB = el.querySelector<HTMLElement>(".barB");
  let themeK = -1;

  const update = (t: number) => {
    const seg = (a: number, b: number) => clamp((t - a) / (b - a));
    const show = (e: HTMLElement | null, a: number, b: number, rise = 24, d = 0.45) => {
      if (!e) return;
      const i = ease(seg(a, a + d)), o = 1 - ease(seg(b - d, b));
      e.style.opacity = String(Math.min(i, o));
      e.style.transform = `translateY(${(1 - i) * rise}px)`;
    };
    const typed = (times: number[]) => times.filter((x) => x <= t).length;
    const blink = () => (t % 1 < 0.55 ? 1 : 0);

    // Theme: a blend of the start and end look (the look story fades from one to the other)
    if (themeB) {
      const k = ease(seg(T.effect, T.effect + 1.4));
      const kr = Math.round(k * 200) / 200;
      if (kr !== themeK) {
        themeK = kr;
        for (const key in themeA) el.style.setProperty(`--${key}`, mix(themeA[key as keyof Theme], themeB[key as keyof Theme], kr));
      }
      const swap = ease(seg(T.effect + 0.5, T.effect + 1.0));
      barA.style.opacity = String(1 - swap);
      barB!.style.opacity = String(swap);
      barB!.style.transform = `scale(${0.9 + swap * 0.1})`;
    }

    // Dashboard before the request, and again as the result
    if (dash) {
      const before = 1 - ease(seg(T.formIn - 0.05, T.formIn + 0.3));
      const after = ease(seg(T.resultIn, T.resultIn + 0.5));
      dash.style.opacity = String(Math.max(before, after));
      dash.style.transform = `translateY(${t > T.formIn ? (1 - after) * 30 : 0}px)`;
    }

    // Form: typing, then the tap on Versturen
    const formIn = story.fromDashboard ? ease(seg(T.formIn, T.formIn + 0.35)) : 1;
    const formOut = 1 - ease(seg(T.loadIn - 0.35, T.loadIn));
    form.style.opacity = String(Math.min(formIn, formOut));
    const n1 = typed(T.f1), n2 = typed(T.f2);
    const s1 = S.request.slice(0, n1), s2 = S.value.slice(0, n2);
    if (f1.textContent !== s1) f1.textContent = s1;
    if (f2.textContent !== s2) f2.textContent = s2;
    ph1.style.opacity = n1 ? "0" : "1";
    const inF2 = t >= T.f2[0] - 0.3;
    c1.style.opacity = String(!inF2 ? (t < T.f1[0] || t > T.f1[T.f1.length - 1] ? blink() : 1) : 0);
    c2.style.opacity = String(inF2 && t < T.tap ? (t > T.f2[T.f2.length - 1] ? blink() : 1) : 0);
    const press = seg(T.tap - 0.05, T.tap + 0.1) * (1 - seg(T.tap + 0.25, T.tap + 0.4));
    send.style.transform = `scale(${1 - press * 0.03})`;
    tap.style.opacity = String(t >= T.tap - 0.05 && t <= T.tap + 0.5 ? 1 - seg(T.tap, T.tap + 0.5) : 0);
    tap.style.transform = `scale(${0.4 + seg(T.tap - 0.05, T.tap + 0.5) * 1.6})`;

    // Building
    show(loading, T.loadIn, T.resultIn + 0.2, 16, 0.35);
    spin.style.transform = `rotate(${(t - T.loadIn) * 420}deg)`;
    prog.style.width = `${ease(seg(T.loadIn, T.loadDone)) * 100}%`;
    sts.forEach((e) => show(e, T.loadIn + Number(e.dataset.d) + 0.3, 99, 8, 0.3));

    // Notification
    const nIn = ease(seg(T.notifIn, T.notifIn + 0.4)), nOut = ease(seg(T.notifOut, T.notifOut + 0.35));
    notif.style.transform = `translateY(${-160 + nIn * 160 - nOut * 160}px)`;

    // Result: the new page with its bars, or the weather lines on the dashboard
    if (page) {
      show(page, T.resultIn, 99, 30, 0.5);
      const grow = (e: HTMLElement) => ease(seg(T.effect + Number(e.dataset.i) * 0.12, T.effect + Number(e.dataset.i) * 0.12 + 0.8));
      fills.forEach((e) => (e.style.width = `${grow(e) * Number(e.dataset.w)}%`));
      nums.forEach((e) => (e.textContent = String(Math.round(grow(e) * Number(e.dataset.n)))));
    }
    if (story.weather) {
      wxs.forEach((e) => show(e, T.effect + 0.2 + Number(e.dataset.i) * 0.25, 99, 10, 0.35));
      const tag = ease(seg(T.effect, T.effect + 0.35));
      wxtag!.style.opacity = String(tag);
      wxtag!.style.display = tag > 0.01 ? "inline-block" : "none";
      lbl!.style.display = tag > 0.01 ? "none" : "inline-block";
    }
  };

  const start = story.fromDashboard ? 1.3 : 0; // the dashboard-first stories open on the Help page
  return { el, T, start, duration: 13.5, cuts: [0, T.loadIn, T.effect], update };
}

export const createAllStages = (lang: Lang) => STORIES.map((s) => createHeroStage(s, lang));

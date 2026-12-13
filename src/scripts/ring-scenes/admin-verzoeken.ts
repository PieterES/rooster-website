// Live scene "Verzoeken": the admin's one inbox (labels and layout from the app). Filter on Claims, open a claim that
// doesn't fit (the warning and the person's hours show up beside it), add a note and approve; then approve the next one.
import { adminNav, camKeys } from "./admin-kit";
import { banner, ICON, showBanner } from "./employee-shell";
import { ease, pointerLayer, prog, setText, type Lang, type SceneDef, type SceneRuntime } from "./kit";

const DUR = 14.4;
const S = 1.4;
const K = 1.15;
const T = { chip: 1.6, pick1: 3.4, type0: 4.6, ok1: 7.4, pick2: 9.0, ok2: 10.6 };

interface Row { kind: "claim" | "swap" | "leave"; id: string; date: string; title: string; sub: string; note?: string; all: number; claims: number; h: number }

function rows(lang: Lang): Row[] {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  return [
    { kind: "claim", id: "c1", date: t("vr 20 nov", "Fri 20 Nov"), title: t("Anna wil vrijdag Lunch", "Anna wants friday Lunch"), sub: "Anna Visser, Bediening · 11:00–15:30", all: 1, claims: 1, h: 78 },
    { kind: "claim", id: "c2", date: t("za 21 nov", "Sat 21 Nov"), title: t("Jesse wil zaterdag Diner", "Jesse wants saturday Diner"), sub: "Jesse Bos, Bediening · 17:00–23:00", note: t("Jesse is niet ingeschreven bij deze afdeling.", "Jesse is not enrolled in this department."), all: 1, claims: 1, h: 100 },
    { kind: "claim", id: "c3", date: t("zo 22 nov", "Sun 22 Nov"), title: t("Roos wil zondag Middag", "Roos wants sunday Middag"), sub: "Roos Vermeer, Bediening · 14:30–20:00", all: 0, claims: 1, h: 78 },
    { kind: "claim", id: "c4", date: t("di 24 nov", "Tue 24 Nov"), title: t("Sanne wil dinsdag Middag", "Sanne wants tuesday Middag"), sub: "Sanne de Graaf, Bar · 12:00–18:00", all: 0, claims: 1, h: 78 },
    { kind: "swap", id: "s1", date: t("do 26 nov", "Thu 26 Nov"), title: t("Vera en Roos ruilen", "Vera and Roos swap"), sub: t("donderdag Diner tegen vrijdag Lunch · 17:00–23:00", "thursday Diner for friday Lunch · 17:00–23:00"), all: 1, claims: 0, h: 78 },
    { kind: "leave", id: "l1", date: t("23 t/m 27 nov", "23 to 27 Nov"), title: t("Mila, vakantie", "Mila, leave"), sub: t("Mila Pietersen · 5 dagen · saldo 12 dagen", "Mila Pietersen · 5 days · balance 12 days"), all: 1, claims: 0, h: 78 },
  ];
}

const HOURS: [string, number, number, string][] = [["Anna Visser", 17.5, 16, "u"], ["Jesse Bos", 3, 3, "d"], ["Roos Vermeer", 16.5, 24, "u"], ["Vera Hoekstra", 24, 32, "u"], ["Mila Pietersen", 15.5, 20, "u"]];

function html(lang: Lang, R: Row[]) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  let h = adminNav(lang, "requests", 10);
  let c = `<div class="abs p-kick" style="left:26px;top:22px">◆ ${t("Wacht op jou", "Waiting for you")}</div>
    <div class="abs p-h1 rs-disp" style="left:26px;top:34px;font-size:36px">${t("Verzoeken", "Requests")}</div>
    <div class="abs o-stat" style="left:300px;top:40px;width:96px"><b>Open</b><span data-open>10</span></div>
    <div class="abs o-stat" style="left:420px;top:40px;width:110px"><b>${t("Afgehandeld", "Handled")}</b><span data-done>3</span></div>
    <div class="abs p-dbl" style="left:26px;top:86px;width:978px"><i></i></div>
    <p class="abs" style="left:26px;top:104px;font-size:13.5px;color:var(--ink2)">${t("Claims, ruilen, verlof, uren en ziekmeldingen van je team: keur goed of wijs af.", "Claims, swaps, leave, hours and sick reports from your team: approve or reject.")}</p>
    <div class="abs v-chips" style="left:26px;top:140px">${[["Claims", 4], [t("Ruilen", "Swaps"), 4], [t("Verlof", "Leave"), 1], [t("Uren", "Hours"), 1], [t("Ziek", "Sick"), 0]].map(([l, n], i) => `<span class="v-chip" data-chip="${i}">${l}${n ? `<i data-cc="${i}">${n}</i>` : ""}</span>`).join("")}</div>
    <div class="abs" style="left:26px;top:196px;width:978px;height:2px;background:var(--rule2)"></div>`;
  R.forEach((r, i) => {
    c += `<div class="abs v-row" data-row="${i}" style="left:26px;top:198px;width:978px;height:${r.h}px">
      <div class="v-cap"><span>${r.kind === "claim" ? "Claim" : r.kind === "swap" ? t("Ruil", "Swap") : t("Verlof", "Leave")}</span><span class="tnum">${r.date}</span></div>
      <div class="v-body"><div class="v-t">${r.title}</div><div class="v-s">${r.sub}</div>${r.note ? `<div class="v-n">${r.note}</div>` : ""}</div>
      <div class="v-act" data-act="${i}">›</div></div>`;
  });
  h += `<div class="abs p-card a-head" style="left:24px;top:74px;width:1030px;height:780px">${c}</div>`;

  // right: the hours of the people involved, or the picked request
  const hoursHtml = HOURS.map(([n, v, lim, u], i) => `<div class="v-hr"><b>${n}</b><span data-hv="${i}" class="${v > lim ? "r" : ""}">${nl ? String(v).replace(".", ",") : v} / ${lim} ${u === "u" ? (nl ? "u" : "h") : nl ? "dagen" : "days"}</span><div class="v-tr"><i style="width:${Math.min(100, (v / lim) * 100)}%" class="${v > lim ? "r" : ""}"></i></div></div>`).join("");
  h += `<div class="abs p-card pn-v" data-pn style="left:1069px;top:74px;width:307px;height:640px"><div class="abs a-layer" data-hours style="padding:22px 20px">
      <div class="o-sec" style="padding-top:0">${t("Uren deze week", "Hours this week")}</div>${hoursHtml}</div>
    <div class="abs a-layer" data-detail style="padding:20px 20px;opacity:0">
      <div style="display:flex;justify-content:space-between;align-items:center"><span class="p-caps" data-dcap>Claim</span><span style="font-size:13px;font-weight:600;color:var(--ink2)">${t("Sluiten", "Close")} ×</span></div>
      <p class="p-caps opt" style="margin-top:16px;color:var(--ink2)">${t("Dienst", "Shift")}</p>
      <div class="v-shift"><b data-dname>Diner</b><span data-dtime>17:00–23:00</span></div>
      <div class="v-line"><span>${t("Medewerker", "Employee")}</span><b data-demp>Jesse Bos</b></div>
      <div class="v-line opt"><span>${t("Aangevraagd", "Requested")}</span><b>19 ${t("nov", "Nov")} 09:12</b></div>
      <div class="v-line" data-dwarn style="display:block"><span style="color:var(--red)">${t("Jesse is niet ingeschreven bij deze afdeling.", "Jesse is not enrolled in this department.")}</span></div>
      <p class="p-caps" style="margin-top:16px;color:var(--ink2)">${t("Opmerking voor de medewerker(s)", "Note for the employee(s)")}</p>
      <div class="v-ta"><span class="ph" data-ph>${t("Opmerking voor medewerkers (optioneel)", "Note for employees (optional)")}</span><span data-note></span><i data-ncaret></i></div>
      <div style="display:flex;gap:8px;margin-top:16px"><div class="v-bt dk" data-approve>${t("Goedkeuren", "Approve")}</div><div class="v-bt">${t("Afwijzen", "Deny")}</div></div>
    </div></div>`;
  // the confirmation after each decision
  const approved = () => banner(ICON.check, t("Claim goedgekeurd", "Claim approved"), [t("Aangevraagd", "Requested"), t("Akkoord", "Agreed")], 2);
  h += approved() + approved();
  return h;
}

const def: SceneDef = {
  w: 1400,
  h: 875,
  duration: S + DUR * K,
  zoomTarget: 0.45,
  maxZoom: 3,
  // The camera stays on the list: on a narrow card the request's details pop up over it (see the .pn-v rule).
  camera: camKeys(S, K, [
    [-9, 700, 437, 0],
    [-1.0, 700, 437, 0], // the start is the still: the whole screen
    [1.0, 380, 390, 1],
    [DUR - 1.8, 380, 390, 1],
    [DUR, 700, 437, 0],
  ]),
  create(stage, lang): SceneRuntime {
    const R = rows(lang);
    stage.innerHTML = html(lang, R);
    const nl = lang === "nl";
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const cam = stage.dataset.cam === "1";
    const pn = q("[data-pn]");
    const rowEls = R.map((_, i) => q(`[data-row="${i}"]`));
    const acts = R.map((_, i) => q(`[data-act="${i}"]`));
    const chips = [...stage.querySelectorAll<HTMLElement>("[data-chip]")];
    const cc0 = q("[data-cc='0']"), open = q("[data-open]"), done = q("[data-done]");
    const hoursEl = q("[data-hours]"), detail = q("[data-detail]"), dcap = q("[data-dcap]"), dname = q("[data-dname]"), dtime = q("[data-dtime]"), demp = q("[data-demp]"), dwarn = q("[data-dwarn]");
    const ph = q("[data-ph]"), noteEl = q("[data-note]"), caret = q("[data-ncaret]"), approve = q("[data-approve]");
    const [said1, said2] = [...stage.querySelectorAll<HTMLElement>("[data-banner]")];
    const NOTE = nl ? "Alleen deze keer, bedankt!" : "Just this once, thanks!";
    // where the Goedkeuren button sits, with and without the warning line in the details
    const btnPos = (warn: boolean) => {
      dwarn.style.display = warn ? "block" : "none";
      let x = approve.offsetWidth / 2, y = approve.offsetHeight / 2;
      for (let e: HTMLElement | null = approve; e && e !== stage; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; }
      return { x, y };
    };
    const ap1 = btnPos(true), ap2 = btnPos(false);

    // where the rows sit once the Claims filter is on (for the pointer): top = 198 + the rows above
    const claimRows = R.map((r, i) => ({ r, i })).filter(({ r }) => r.claims);
    const topClaims = (idx: number) => { let y = 198; for (const { r, i } of claimRows) { if (i === idx) return y; y += r.h; } return y; };
    const rowC = (idx: number) => ({ x: 24 + 26 + 480, y: 74 + topClaims(idx) + R[idx].h / 2 });

    const pointer = pointerLayer(stage, [760, 300], [
      { t0: 0.8, t1: 1.5, x: 24 + 26 + 36, y: 74 + 140 + 17 },
      { t0: 2.6, t1: 3.3, x: rowC(1).x, y: rowC(1).y },
      { t0: 6.4, t1: 7.2, x: ap1.x, y: ap1.y },
      { t0: 8.2, t1: 8.9, x: rowC(0).x, y: rowC(0).y },
      { t0: 9.8, t1: 10.5, x: ap2.x, y: ap2.y },
    ], [T.chip, T.pick1, T.ok1, T.pick2, T.ok2]);

    return {
      update(rt) {
        const t = Math.max(0, (rt - S) / K);
        // the Claims filter: the list reflows to the claims only
        const p = ease(prog(t, T.chip, T.chip + 0.5));
        let y = 198;
        R.forEach((r, i) => {
          const v = (1 - p) * r.all + p * r.claims;
          const el = rowEls[i];
          el.style.top = `${y}px`;
          el.style.opacity = String(v);
          el.style.visibility = v < 0.02 ? "hidden" : "visible";
          y += r.h * v;
        });
        chips.forEach((c, i) => c.classList.toggle("on", i === 0 && t >= T.chip));

        // decisions: the row is quieted with a stamp, the counters go down
        const d1 = t >= T.ok1, d2 = t >= T.ok2;
        const sel = t >= T.pick1 && t < T.ok1 ? 1 : t >= T.pick2 && t < T.ok2 ? 0 : -1;
        R.forEach((_, i) => {
          const decided = (i === 1 && d1) || (i === 0 && d2);
          const el = rowEls[i];
          el.classList.toggle("dec", decided);
          el.classList.toggle("sel", sel === i);
          setText(acts[i], decided ? (nl ? "goedgekeurd" : "approved") : "›");
          acts[i].classList.toggle("tag", decided);
        });
        const handled = (d1 ? 1 : 0) + (d2 ? 1 : 0);
        setText(open, String(10 - handled));
        setText(done, String(3 + handled));
        setText(cc0, String(4 - handled));

        // the right side: hours of the people involved, or the picked request
        const showDet = sel >= 0;
        const dp = ease(prog(t, showDet ? (sel === 1 ? T.pick1 : T.pick2) : 0, (showDet ? (sel === 1 ? T.pick1 : T.pick2) : 0) + 0.35));
        const dd = showDet ? dp : 0;
        detail.style.opacity = String(cam ? 1 : dd);
        hoursEl.style.opacity = String(cam ? 0 : 1 - dd);
        if (cam) { pn.style.opacity = String(dd); pn.style.transform = `translateY(${(1 - dd) * 10}px) scale(${0.97 + 0.03 * dd})`; }
        if (sel === 1) { setText(dname, "Diner"); setText(dtime, "17:00–23:00"); setText(demp, "Jesse Bos"); dwarn.style.display = "block"; }
        if (sel === 0) { setText(dname, "Lunch"); setText(dtime, "11:00–15:30"); setText(demp, "Anna Visser"); dwarn.style.display = "none"; }
        setText(dcap, "Claim");
        const tx = Math.floor((t - T.type0) / 0.06);
        const txt = sel === 1 ? NOTE.slice(0, Math.max(0, Math.min(NOTE.length, tx))) : "";
        if (noteEl.textContent !== txt) noteEl.textContent = txt;
        ph.style.opacity = txt ? "0" : "1";
        caret.style.opacity = sel === 1 && t >= T.type0 - 0.3 ? (t % 1 < 0.55 ? "1" : "0") : "0";
        approve.style.transform = (t >= T.ok1 && t < T.ok1 + 0.15) || (t >= T.ok2 && t < T.ok2 + 0.15) ? "scale(.96)" : "none";
        showBanner(said1, t, T.ok1 + 0.15);
        showBanner(said2, t, T.ok2 + 0.15);
        // the second takes over from the first
        if (t >= T.ok2 + 0.15) said1.style.opacity = "0";
        pointer(t);
      },
    };
  },
};

export default def;

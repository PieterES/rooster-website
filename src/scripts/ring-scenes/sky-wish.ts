// "Describe what you want" (sky look): the form under Hulp is filled in and sent, and a little later it is in the app.
// Three stories for the demo page: a page of their own (sky-e-wens-pagina), their own look (-look) and the weather at every
// shift (-weer). The form and its texts are the app's (app/support); what gets built is an example.
import { ease, easeOut, lerp, pointerLayer, prog, setText, type Lang, type SceneDef } from "./kit";
import { av, DAYS, ic, type IconName } from "./sky-kit";
import { inPage, PH, phone } from "./sky-phone";

type Kind = "pagina" | "look" | "weer";
type Two = Record<Lang, string>;
const TEXT: Record<Kind, { ask: Two; value: Two; ready: Two }> = {
  pagina: { ask: { nl: "Een overzicht van wie de meeste sluitdiensten draait.", en: "An overview of who works the most closing shifts." }, value: { nl: "ze eerlijk verdelen", en: "share them fairly" }, ready: { nl: "Nieuw in jullie app: Sluitdiensten", en: "New in your app: Closing shifts" } },
  look: { ask: { nl: "Onze eigen kleuren en ons logo: bordeauxrood met goud.", en: "Our own colours and logo: burgundy with gold." }, value: { nl: "het onze eigen app noemen", en: "call it our own app" }, ready: { nl: "Jullie nieuwe look staat klaar", en: "Your new look is ready" } },
  weer: { ask: { nl: "Laat bij elke dienst zien wat voor weer het wordt.", en: "Show the weather for every shift." }, value: { nl: "op tijd extra mensen inzetten", en: "put on extra people in time" }, ready: { nl: "Nieuw in jullie app: het weer bij elke dienst", en: "New in your app: the weather on every shift" } },
};
const TALLY: [string, number][] = [["Thomas Bakker", 9], ["Mila Pietersen", 7], ["Sanne de Graaf", 6], ["Jesse Bos", 4], ["Lisa Kuiper", 2], ["Milan Peters", 1]];
const DUR = 14;
const T = { f0: 1.0, f1: 3.4, v0: 3.7, v1: 4.8, send: 5.9, later: 7.2, note: 8.0, show: 8.5, effect: 9.0 };

export function wish(kind: Kind): SceneDef {
  return {
    ...PH, duration: DUR, zoomTarget: 0.6, maxZoom: 1, camera: [[0, 195, 422, 0], [DUR, 195, 422, 0]],
    create(stage, lang) {
      const nl = lang === "nl";
      const t = (a: string, b: string) => (nl ? a : b);
      const x = TEXT[kind], D = DAYS[lang];
      const help = `<h1 class="k-title">${t("Hulp", "Help")}</h1><div class="sk-block"><h3>${t("Vraag of eigen functie", "Question or own feature")}</h3><div class="sk-tabs"><span>${t("Vraag", "Question")}</span><span>${t("Probleem", "Problem")}</span><span class="k-on">${t("Eigen functie", "Own feature")}</span></div>
        <div data-form><p class="sk-lab" style="font-size:15px">${t("Een eigen functie, pagina of look. Beschrijf wat jullie nodig hebben en we bouwen het voor jullie zaak.", "Your own feature, page or look. Describe what you need and we build it for your business.")}</p>
        <p class="sk-lab">${t("Wat wil je in de app?", "What do you want in the app?")}</p><div class="sk-field k-tall"><em data-ph>${t("Bijv. een overzicht van wie de meeste sluitdiensten draait, een extra vraag bij het uitklokken of jullie eigen kleuren", "E.g. an overview of who works the most closing shifts, an extra question at clock-out, or your own colours")}</em><b data-ask></b><i data-c1></i></div>
        <p class="sk-lab">${t("Zodat ik kan... (optioneel)", "So that I can... (optional)")}</p><div class="sk-field k-one"><b data-value></b><i data-c2></i></div><div class="sk-full" data-send>${t("Versturen", "Submit")}</div></div>
        <div data-sent class="sk-sent2"><span>${ic("check", 26, 2.2)}</span><p>${t("Verstuurd. We nemen contact met je op over wat we voor jullie gaan bouwen.", "Sent. We'll get in touch about what we'll build for you.")}</p></div></div>`;
      const row = (d: number, name: string, time: string, w: [IconName, string]) => `<div class="sk-up"><div class="sk-dy">${D[d]}<b>${14 + d}</b></div><span><b>Bediening, ${name}</b><small>${time}</small></span>${kind === "weer" ? `<em class="sk-wx" data-wx>${ic(w[0], 19)}${w[1]}</em>` : ""}${ic("chevR", 16)}</div>`;
      const home = `<p class="k-date">${t("Woensdag 16 december", "Wednesday 16 December")}</p><h1>${t("Morgen begin je<br>om 17:00", "Tomorrow you start<br>at 17:00")}<i>.</i></h1><p class="k-say">${t("Deze week sta je 33 van je 38 uur ingepland.", "This week you are planned for 33 of your 38 hours.")}</p>
        ${kind === "weer" ? "" : `<div class="sk-ticket"><div class="k-head"><span>${t("Morgen", "Tomorrow")}</span><span style="font-weight:550">${t("over 18 uur", "in 18 hours")}</span></div><div class="k-top"><div class="k-times"><span>17:00</span><span class="k-way"><b>${t("6 uur", "6 hours")}</b></span><span>23:00</span></div><p><b>Diner</b><span>Bediening</span></p></div><div class="k-rest"><p class="k-with">${av("Roos Vermeer")}${av("Anna Visser")}<span>${t("met", "with")} <b>${t("Roos en Anna", "Roos and Anna")}</b></span></p><div class="k-wide">${t("Ruilen", "Swap")}</div></div></div>`}
        <div class="sk-block"><h3 style="margin-bottom:0">${t("Komende diensten", "Upcoming shifts")}</h3>${row(3, "Diner", "17:00–23:00", ["wcloud", "7°"])}${row(4, "Diner 2", "18:00–22:30", ["wrain", "5°"])}${row(5, "Diner", "17:00–23:00", ["wsun", "9°"])}${kind === "weer" ? row(6, "Diner", "17:00–23:00", ["wsun", "8°"]) : ""}</div>`;
      const tally = `<h1 class="k-title">${t("Sluitdiensten", "Closing shifts")}</h1><div class="sk-block"><p style="font-size:15px;color:var(--ink2)">${t("Wie sloot het vaakst, de laatste 8 weken.", "Who closed most often in the last 8 weeks.")}</p>${TALLY.map(([n, c], r) => `<div class="sk-tally" data-tr="${r}">${av(n, "k-md")}<p><b>${n}</b><span>${Array.from({ length: c }, (_, i) => `<i data-td="${r * 2 + i}"></i>`).join("")}</span></p><strong data-tn="${c}">0</strong></div>`).join("")}</div>`;
      const screen = (on: number, body: string, cls = "") => `<div class="sk-layer ${cls}">${phone(lang, on, body)}</div>`;
      stage.innerHTML = `<div class="sk" style="background:#14201a">${screen(4, help, "k-l0")}${kind === "pagina" ? screen(4, tally, "k-l1") : screen(0, home, "k-l1")}${kind === "look" ? screen(0, home, "k-l2 sk-bordeaux") : ""}
        <div class="sk-later" data-later><span>${t("Even later", "A little later")}</span></div><div class="sk-push" data-push><span><b>G</b></span><p><b>Gedekt</b>${x.ready[lang]}</p><small>${t("nu", "now")}</small></div></div>`;
      const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
      const l0 = q(".k-l0"), l1 = q(".k-l1"), l2 = stage.querySelector<HTMLElement>(".k-l2");
      if (kind === "look") {
        // this story is about another business, which ends up with its own name on top
        stage.querySelectorAll<HTMLElement>(".sk-ph-top b").forEach((e) => (e.nextSibling!.textContent = "Bistro Noord"));
        const own = l2!.querySelector<HTMLElement>(".sk-ph-top b")!;
        own.innerHTML = "Bistro Noord<i>.</i>";
        own.nextSibling!.textContent = "";
      }
      const form = q("[data-form]"), sent = q("[data-sent]"), ask = q("[data-ask]"), value = q("[data-value]"), ph = q("[data-ph]"), c1 = q("[data-c1]"), c2 = q("[data-c2]"), send = q("[data-send]");
      const later = q("[data-later]"), push = q("[data-push]"), wx = [...stage.querySelectorAll<HTMLElement>("[data-wx]")], tds = [...stage.querySelectorAll<HTMLElement>("[data-td]")], tns = [...stage.querySelectorAll<HTMLElement>("[data-tn]")];
      const button = inPage(send, l0.querySelector<HTMLElement>("[data-page]")!);
      const pointer = pointerLayer(stage, [300, 660], [{ t0: 4.7, t1: 5.8, x: button.x, y: button.y }, { t0: 9.2, t1: 10.2, x: 330, y: 700 }], [T.send]);
      const typed = (s: string, a: number, b: number, at: number) => s.slice(0, Math.round(lerp(0, s.length, prog(at, a, b))));
      return {
        update(s) {
          setText(ask, typed(x.ask[lang], T.f0, T.f1, s));
          setText(value, typed(x.value[lang], T.v0, T.v1, s));
          ph.style.display = s < T.f0 + 0.05 ? "" : "none";
          const blink = (s * 1.8) % 1 < 0.55;
          c1.style.opacity = s < T.v0 - 0.1 && (blink || (s > T.f0 && s < T.f1)) ? "1" : "0";
          c2.style.opacity = s >= T.v0 - 0.1 && s < T.send && (blink || s < T.v1) ? "1" : "0";
          const ok = ease(prog(s, T.send + 0.1, T.send + 0.4));
          form.style.opacity = String(1 - ok);
          sent.style.opacity = String(ok);
          // the night in between: a dark screen that says so
          const dark = ease(prog(s, T.later, T.later + 0.3)) * (1 - ease(prog(s, T.show, T.show + 0.4)));
          later.style.opacity = String(dark);
          l0.style.visibility = s < T.show ? "" : "hidden";
          l1.style.visibility = s < T.show ? "hidden" : "";
          const p = ease(prog(s, T.note, T.note + 0.35)) * (1 - ease(prog(s, T.note + 2.4, T.note + 2.8)));
          push.style.transform = `translateY(${(1 - p) * -130}px)`;
          push.style.opacity = String(Math.min(1, p * 2));
          if (l2) {
            const k = ease(prog(s, T.effect + 0.5, T.effect + 1.7));
            l2.style.visibility = s < T.show ? "hidden" : "";
            l2.style.clipPath = `circle(${k * 130}% at 50% 12%)`;
          }
          wx.forEach((e, i) => { const k = easeOut(prog(s, T.effect + 0.3 + i * 0.18, T.effect + 0.75 + i * 0.18)); e.style.opacity = String(k); e.style.transform = `scale(${0.7 + 0.3 * k})`; });
          tds.forEach((e) => { const at = T.effect + Number(e.dataset.td) * 0.09, k = easeOut(prog(s, at, at + 0.3)); e.style.opacity = String(k); e.style.transform = `scale(${k})`; });
          tns.forEach((e, i) => setText(e, String(Math.round(Number(e.dataset.tn) * prog(s, T.effect + i * 0.18, T.effect + i * 0.18 + 0.09 * Number(e.dataset.tn) + 0.2)))));
          pointer(s);
        },
      };
    },
  };
}

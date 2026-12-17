// Live scene "Meer" of an employee (sky look): who you are, what is new, your own things and the settings. Vera marks her
// notifications as read, opens Instellingen, switches push on and scrolls to language and calendar (me/meer, me/settings).
import { ease, pointerLayer, prog, type SceneDef } from "./kit";
import { ic } from "./sky-kit";
import { inPage, PH, phone } from "./sky-phone";

const T = { read: 2.4, open: 4.8, push: 6.8, down: 8.0 };
const DUR = 14;

const def: SceneDef = {
  ...PH, duration: DUR, zoomTarget: 0.6, maxZoom: 1, camera: [[0, 195, 422, 0], [DUR, 195, 422, 0]],
  create(stage, lang) {
    const t = (a: string, b: string) => (lang === "nl" ? a : b);
    const chev = ic("chevR", 18);
    const note = (text: string, time: string) => `<div class="sk-mr-note"><i></i><b>${text}</b><span>${time}</span></div>`;
    const row = (label: string, status = "", dot = false, attr = "") => `<div class="sk-mr-link" ${attr}>${label}${status ? `<em>${status}</em>` : ""}${dot ? "<i></i>" : ""}${chev}</div>`;
    const kv = (k: string, v: string) => `<div class="sk-mr-kv"><span>${k}</span>${v}</div>`;
    const meer = `<div><div class="sk-mr-me"><span>VH</span><h1>Vera Hoekstra</h1><p>${t("Ober, Bediening", "Waiter, Service")}</p></div>
      <div class="sk-block">
        <div class="sk-mr-notes" data-notes><div><div class="sk-mr-sec"><h3>${t("Meldingen", "Notifications")}</h3><b data-read>${t("Alles gelezen", "Mark all read")}</b></div>
          ${note(t("Het rooster van week 52 staat online", "The schedule for week 52 is online"), "14:12")}
          ${note(t("Je ruil met Sophie is goedgekeurd", "Your swap with Sophie is approved"), t("gisteren", "yesterday"))}<hr></div></div>
        <h3>${t("Mijn zaken", "My things")}</h3>
        ${row(t("Verlof &amp; ziek", "Leave &amp; sick"), t("1 aanvraag open", "1 open"))}${row("Checklist")}${row("Chat", "", true)}${row(t("Mijn documenten", "My documents"), "2")}
        <div class="sk-mr-rest">${row(t("Instellingen", "Settings"), "", false, "data-open")}<p>${t("Uitloggen", "Sign out")}</p></div>
      </div></div>`;
    const settings = `<div class="sk-ph-page" data-settings style="opacity:0"><h1 class="k-title">${t("Instellingen", "Settings")}</h1>
      <div class="sk-block sk-mr-set">
        <h3>Vera Hoekstra</h3>
        ${kv(t("Functie", "Function"), t("Bediening · Ober", "Service · Waiter"))}${kv(t("Leeftijd", "Age"), t("22 jaar", "22 years old"))}${kv(t("Dagen gewerkt", "Days worked"), "48")}
        <h3>${t("Meldingsvoorkeuren", "Notification preferences")}</h3>
        <div class="sk-mr-push"><p><b>${t("Pushmeldingen", "Push notifications")}</b><small>${t("Ontvang meldingen ook als de app gesloten is.", "Receive notifications even when the app is closed.")}</small></p><i data-push></i></div>
        <h3>${t("Taal", "Language")}</h3>
        <div class="sk-mr-seg"><span class="${lang === "nl" ? "k-on" : ""}">Nederlands</span><span class="${lang === "en" ? "k-on" : ""}">English</span></div>
        <h3>${t("Weergave", "Appearance")}</h3>
        <div class="sk-mr-push"><p><b>${t("Donkere modus", "Dark mode")}</b></p><i></i></div>
        <h3>${t("Agenda", "Calendar")}</h3>
        <p class="sk-mr-cal">${t("Je diensten automatisch in je eigen agenda.", "Your shifts in your own calendar, automatically.")}</p>
        <div class="sk-mr-btns"><span>Google</span><span>Apple</span><span>${t("Link kopiëren", "Copy link")}</span></div>
        <h3>Account</h3>
        <div class="sk-mr-link"><b>${t("Wachtwoord wijzigen", "Change password")}</b>${chev}</div>
      </div></div>`;
    stage.innerHTML = phone(lang, 4, meer, settings);
    const q = <E extends HTMLElement>(s: string) => stage.querySelector<E>(s)!;
    const page = q("[data-page]"), set = q("[data-settings]"), notes = q("[data-notes]"), push = q("[data-push]");
    const H = (notes.firstElementChild as HTMLElement).offsetHeight;
    const readP = inPage(q("[data-read]"), page);
    notes.style.height = "0";
    const openP = inPage(q("[data-open]"), page);
    notes.style.height = `${H}px`;
    const pushP = inPage(push, set);
    const far = Math.max(0, set.offsetHeight - PH.h);
    const pointer = pointerLayer(stage, [300, 640], [
      { t0: 1.0, t1: 2.1, x: readP.x, y: readP.y },
      { t0: 3.6, t1: 4.6, x: 200, y: openP.y },
      { t0: 5.7, t1: 6.6, x: pushP.x, y: pushP.y },
      { t0: 7.6, t1: 8.6, x: 290, y: 600 },
    ], [T.read, T.open, T.push]);
    return {
      update(s) {
        const gone = ease(prog(s, T.read + 0.2, T.read + 0.7));
        notes.style.height = `${(1 - gone) * H}px`;
        notes.style.opacity = String(1 - gone);
        const shown = ease(prog(s, T.open + 0.1, T.open + 0.45));
        page.style.opacity = String(1 - shown);
        set.style.opacity = String(shown);
        set.style.transform = `translate3d(0,${(1 - shown) * 14 - far * ease(prog(s, T.down, T.down + 2.2))}px,0)`;
        push.classList.toggle("k-on", s >= T.push);
        pointer(s);
      },
    };
  },
};
export default def;

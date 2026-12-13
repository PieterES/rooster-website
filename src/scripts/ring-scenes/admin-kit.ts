// Shared pieces of the admin scenes (desktop, 1400x875): the top bar and the camera timing.
import "../../styles/admin-scenes.css";
import "../../styles/employee-scenes.css";
import type { Lang } from "./kit";

export type AdminPage = "today" | "schedule" | "requests" | "employees" | "hours" | "settings";

const ICON = {
  search: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  bell: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/></svg>',
  gear: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',
};

/** The admin top bar with the active page highlighted. `badge` is the count next to Verzoeken. */
export function adminNav(lang: Lang, active: AdminPage, badge = 6) {
  const nl = lang === "nl";
  const t = (a: string, b: string) => (nl ? a : b);
  const item = (key: AdminPage, label: string, extra = "") => `<span class="${key === active ? "on" : ""}">${label}${extra}</span>`;
  return `<div class="abs a-bg"></div><div class="abs a-nav"><span class="logo">Gedekt</span><span class="venue">De Gouden Lepel</span>
    ${item("today", t("Vandaag", "Today"))}${item("schedule", t("Rooster", "Schedule"), " ⌄")}
    ${item("requests", t("Verzoeken", "Requests"), `<span class="badge">${badge}</span>`)}${item("employees", t("Medewerkers", "Employees"), " ⌄")}
    ${item("hours", t("Uren", "Hours"), " ⌄")}<span>${t("Communicatie", "Communication")} ⌄</span>
    <span class="sel">${t("Alle locaties", "All locations")}</span>${ICON.search}<span class="bell">${ICON.bell}</span><span class="${active === "settings" ? "on" : ""}" style="display:flex">${ICON.gear}</span></div>`;
}

/** Camera keys written in scene time -> the clip's time (the scene waits S seconds and then runs K times slower). */
export const camKeys = (S: number, K: number, keys: number[][]) => keys.map(([t, x, y, z]) => [S + K * t, x, y, z]);

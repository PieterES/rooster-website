// Screens in the homepage "Eén app, twee kanten" / "One app, two sides" row (FeatureRing), in both
// languages. Every card plays a live scene (src/scripts/ring-scenes/sky-*.ts) over its still, the scene's first frame:
// src/assets/home-ring/<id>[-en].webp, rendered by scripts/ring-stills.mjs.
// Captions reuse the demo titles (src/data/demos.ts), so only claim features that exist in the app.
export type RingSide = "employee" | "admin";
export type RingLang = "nl" | "en";

export interface RingCard {
  id: string;
  side: RingSide;
  title: string;
  caption: string; // one line, used on small screens
  detail: string; // longer description, shown from tablet width up
}

const nl: Omit<RingCard, "side">[] = [
  { id: "sky-rooster", title: "Je rooster", caption: "Je diensten en collega's, op je telefoon.", detail: "Medewerkers zien hun diensten met de briefing, wie er nog meer werkt en welke diensten open staan. Hun rooster zetten ze zo in hun eigen agenda." },
  { id: "sky-beschikbaar", title: "Beschikbaarheid", caption: "Eén tik: kan. Twee: liever.", detail: "Eén tik betekent: kan. Twee tikken: liever. Ook geven ze door hoeveel dagen ze maximaal willen werken, zonder appjes naar de manager." },
  { id: "sky-ruilen", title: "Ruilen", caption: "Ruilen, claimen of vrij vragen.", detail: "Een open dienst aanvragen, ruilen met een collega of vrij vragen: alles loopt via de app en komt bij jou binnen in één inbox." },
  { id: "sky-klokken", title: "Klokken", caption: "In- en uitklokken op je telefoon.", detail: "Inklokken en uitklokken met pauze en maaltijd. Klopt er iets niet, dan vragen ze een correctie aan, die jij goedkeurt." },
  { id: "sky-meer", title: "Meer", caption: "Verlof, chat en meldingen.", detail: "Onder Meer staan de meldingen, verlof en ziek melden, checklists, de teamchat, eigen documenten en de instellingen." },
  { id: "sky-vandaag", title: "Overzicht", caption: "In tien seconden weet je of vandaag loopt.", detail: "Wie er nu werkt, wie nog komt en wat er open staat. Een tijdlijn laat zien wie is ingeklokt, je ziet de bezetting van deze week per dag en wat er op je wacht." },
  { id: "sky-indelen", title: "Zelf indelen", caption: "Zet bovenaan wat jij wilt zien.", detail: "Iedere beheerder deelt het scherm Vandaag zelf in. Klik op Indelen, sleep de kaarten naar hun plek en klaar. Je collega's houden hun eigen indeling." },
  { id: "sky-notities", title: "Notities", caption: "Een notitie die overal meegaat.", detail: "Sleep een notitie uit het menu naar de plek waar je hem wilt. Hij blijft staan als je naar een andere pagina gaat. Iedereen die het rooster maakt ziet je notities, het team niet." },
  { id: "sky-automatisch", title: "Automatisch roosteren", caption: "Een volledig rooster in een paar klikken.", detail: "Vaste krachten staan er al op. Kies Genereren en de roostermotor vult de rest op basis van beschikbaarheid, functie en contracturen. Daarna schuif je zelf nog wat je wilt. Je team ziet het pas als je publiceert." },
  { id: "sky-verzoeken", title: "Verzoeken", caption: "Eén inbox in plaats van vier pagina's.", detail: "Claims, ruilverzoeken, vakantie en urencorrecties komen op één plek binnen. Filter met één klik, zie meteen of een functie past of iemand over zijn uren gaat, en keur goed, met een opmerking als je wilt." },
  { id: "sky-team", title: "Medewerkers", caption: "Je hele team in één overzicht.", detail: "Per afdeling zie je ieders functie, contracturen en hoeveel uur ze deze week staan. Klik op iemand voor de contactgegevens, wanneer diegene meestal kan en de diensten van deze week." },
  { id: "sky-uren", title: "Uren", caption: "Kloppende uren en loonkosten.", detail: "Per dag gepland naast geklokt: op tijd, te laat of niet gekomen. Klik een dienst open voor de kloktijden. Het rapport toont uren en loonkosten per medewerker, met export naar PDF, Excel of je salarisadministratie." },
  { id: "sky-instellingen", title: "Instellingen", caption: "Stel in hoe jullie werken.", detail: "Beschikbaarheid per dienst of per tijdvak, wat automatisch wordt goedgekeurd, herinneringen, afronding van kloktijden. Zelf aan te passen, direct actief." },
]

const en: Omit<RingCard, "side">[] = [
  { id: "sky-rooster", title: "Your schedule", caption: "Your shifts and team, on your phone.", detail: "Employees see their shifts with the briefing, who else is working and which shifts are open. They add their schedule to their own calendar." },
  { id: "sky-beschikbaar", title: "Availability", caption: "One tap: can. Two: prefer.", detail: "One tap means: can. Two taps: prefer. They also say how many days they want to work at most, without messaging the manager." },
  { id: "sky-ruilen", title: "Swaps", caption: "Swap, claim or ask for time off.", detail: "Request an open shift, swap with a colleague or ask for time off: it all runs through the app and reaches you in one inbox." },
  { id: "sky-klokken", title: "Clocking", caption: "Clock in and out on your phone.", detail: "Clock in and out with break and meals. If something's off, they ask for a correction, which you approve." },
  { id: "sky-meer", title: "More", caption: "Leave, chat and notifications.", detail: "Under More are the notifications, leave and sick reports, checklists, team chat, their own documents and the settings." },
  { id: "sky-vandaag", title: "Overview", caption: "Know in ten seconds whether today is on track.", detail: "Who is working now, who is still to come and what is open. A timeline shows who has clocked in, you see this week's cover per day and what is waiting for you." },
  { id: "sky-indelen", title: "Arrange it yourself", caption: "Put what matters to you on top.", detail: "Every admin arranges the Today screen their own way. Click Arrange, drag the cards into place and you're done. Your colleagues keep their own layout." },
  { id: "sky-notities", title: "Notes", caption: "A note that follows you around.", detail: "Drag a note from the menu to where you want it. It stays there when you go to another page. Everyone who makes the schedule sees your notes, the team doesn't." },
  { id: "sky-automatisch", title: "Automatic scheduling", caption: "A complete schedule in a few clicks.", detail: "Your regulars are already on it. Choose Generate and the scheduling engine fills the rest based on availability, function and contract hours. Then move around whatever you like. Your team only sees it when you publish." },
  { id: "sky-verzoeken", title: "Requests", caption: "One inbox instead of four pages.", detail: "Claims, swaps, leave and hours corrections arrive in one place. Filter in one click, see straight away whether a function fits or someone goes over their hours, and approve, with a note if you like." },
  { id: "sky-team", title: "Employees", caption: "Your whole team in one overview.", detail: "Per department you see everyone's function, contract hours and how many hours they have this week. Click someone for their contact details, when they can usually work and this week's shifts." },
  { id: "sky-uren", title: "Hours", caption: "Correct hours and staff costs.", detail: "Per day, planned next to clocked: on time, late or a no-show. Open a shift for the clock times. The report shows hours and labour cost per employee, with export to PDF, Excel or your payroll." },
  { id: "sky-instellingen", title: "Settings", caption: "Set up how you work.", detail: "Availability per shift or per time period, what gets approved automatically, reminders, rounding of clock times. Yours to change, active right away." },
]

const sides: Record<string, RingSide> = {
  "sky-rooster": "employee",
  "sky-beschikbaar": "employee",
  "sky-ruilen": "employee",
  "sky-klokken": "employee",
  "sky-meer": "employee",
  "sky-vandaag": "admin",
  "sky-indelen": "admin",
  "sky-notities": "admin",
  "sky-automatisch": "admin",
  "sky-verzoeken": "admin",
  "sky-team": "admin",
  "sky-uren": "admin",
  "sky-instellingen": "admin",
};

const texts = { nl, en };
export const ringCardsFor = (lang: RingLang): RingCard[] => texts[lang].map((c) => ({ ...c, side: sides[c.id] }));
/** File suffix of the stills and loops: Dutch is the default, English has "-en". */
export const ringSuffix = (lang: RingLang) => (lang === "en" ? "-en" : "");

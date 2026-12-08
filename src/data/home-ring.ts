// Screens in the homepage "Eén app, twee kanten" / "One app, two sides" row (FeatureRing), in both
// languages. Stills live in src/assets/home-ring/<id>[-en].webp and the 10-second loops in
// public/videos/ring-<id>[-en].{webm,mp4}; both are frames/cuts of the demo clips of that language.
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
  { id: "e-rooster", title: "Je rooster", caption: "Je diensten, wie er werkt en open diensten, op je telefoon.", detail: "Medewerkers zien hun diensten met de briefing, wie er nog meer werkt en welke diensten open staan. Hun rooster zetten ze zo in hun eigen agenda." },
  { id: "e-beschikbaar", title: "Beschikbaarheid", caption: "Eén tik: kan. Twee tikken: liever. En maximaal aantal dagen.", detail: "Eén tik betekent: kan. Twee tikken: liever. Ook geven ze door hoeveel dagen ze maximaal willen werken, zonder appjes naar de manager." },
  { id: "e-ruilen", title: "Ruilen", caption: "Open dienst aanvragen, ruilen met een collega of vrij vragen.", detail: "Een open dienst aanvragen, ruilen met een collega of vrij vragen: alles loopt via de app en komt bij jou binnen in één inbox." },
  { id: "e-klokken", title: "Klokken", caption: "Inklokken, een correctie vragen en uitklokken met pauze en maaltijd.", detail: "Inklokken en uitklokken met pauze en maaltijd. Klopt er iets niet, dan vragen ze een correctie aan, die jij goedkeurt." },
  { id: "a-vandaag", title: "Overzicht", caption: "In tien seconden weet je of vandaag loopt.", detail: "Wie er nu werkt, wie nog komt en wat er open staat. Een tijdlijn laat zien wie is ingeklokt, je ziet de bezetting van deze week per dag en wat er op je wacht." },
  { id: "a-rooster", title: "Automatisch roosteren", caption: "Een volledig rooster in een paar klikken.", detail: "Vaste krachten staan er al op. Klik op iemand en je ziet in het groen welke diensten diegene kan doen, of sleep een collega erop. De roostermotor vult de rest op basis van beschikbaarheid, functie en contracturen. Je team ziet het pas als je publiceert." },
  { id: "a-verzoeken", title: "Verzoeken", caption: "Eén inbox in plaats van vier pagina's.", detail: "Claims, ruilverzoeken, vakantie en urencorrecties komen op één plek binnen. Filter met één klik, zie meteen of een functie past of iemand over zijn uren gaat, en keur goed, met een opmerking als je wilt." },
  { id: "a-medewerkers", title: "Medewerkers", caption: "Je hele team in één overzicht.", detail: "Per afdeling zie je ieders functie, contracturen en hoeveel uur ze deze week staan. Klik op iemand voor de contactgegevens, wanneer diegene meestal kan en de diensten van deze week." },
  { id: "a-uren", title: "Uren", caption: "Uren die kloppen, en weten wat je personeel kost.", detail: "Per dag gepland naast geklokt: op tijd, te laat of niet gekomen. Klik een dienst open voor de kloktijden. Het rapport toont uren en loonkosten per medewerker, met export naar PDF, Excel of je salarisadministratie." },
  { id: "a-instellingen", title: "Instellingen", caption: "Zet onderdelen aan of uit en stel in hoe jullie werken.", detail: "Beschikbaarheid per dienst of per tijdvak, wat automatisch wordt goedgekeurd, herinneringen, afronding van kloktijden. Zelf aan te passen, direct actief." },
]

const en: Omit<RingCard, "side">[] = [
  { id: "e-rooster", title: "Your schedule", caption: "Your shifts, who's working and open shifts, on your phone.", detail: "Employees see their shifts with the briefing, who else is working and which shifts are open. They add their schedule to their own calendar." },
  { id: "e-beschikbaar", title: "Availability", caption: "One tap: can. Two taps: prefer. And a maximum number of days.", detail: "One tap means: can. Two taps: prefer. They also say how many days they want to work at most, without messaging the manager." },
  { id: "e-ruilen", title: "Swaps", caption: "Request an open shift, swap with a colleague or ask for time off.", detail: "Request an open shift, swap with a colleague or ask for time off: it all runs through the app and reaches you in one inbox." },
  { id: "e-klokken", title: "Clocking", caption: "Clock in, ask for a correction and clock out with break and meals.", detail: "Clock in and out with break and meals. If something's off, they ask for a correction, which you approve." },
  { id: "a-vandaag", title: "Overview", caption: "Know in ten seconds whether today is on track.", detail: "Who is working now, who is still to come and what is open. A timeline shows who has clocked in, you see this week's cover per day and what is waiting for you." },
  { id: "a-rooster", title: "Automatic scheduling", caption: "A complete schedule in a few clicks.", detail: "Your regulars are already on it. Click someone to see in green which shifts they can take, or drag a colleague onto one. The scheduling engine fills the rest based on availability, function and contract hours. Your team only sees it when you publish." },
  { id: "a-verzoeken", title: "Requests", caption: "One inbox instead of four pages.", detail: "Claims, swaps, leave and hours corrections arrive in one place. Filter in one click, see straight away whether a function fits or someone goes over their hours, and approve, with a note if you like." },
  { id: "a-medewerkers", title: "Employees", caption: "Your whole team in one overview.", detail: "Per department you see everyone's function, contract hours and how many hours they have this week. Click someone for their contact details, when they can usually work and this week's shifts." },
  { id: "a-uren", title: "Hours", caption: "Hours that add up, and knowing what your staff cost.", detail: "Per day, planned next to clocked: on time, late or a no-show. Open a shift for the clock times. The report shows hours and labour cost per employee, with export to PDF, Excel or your payroll." },
  { id: "a-instellingen", title: "Settings", caption: "Switch features on or off and set how you work.", detail: "Availability per shift or per time period, what gets approved automatically, reminders, rounding of clock times. Yours to change, active right away." },
]

const sides: Record<string, RingSide> = {
  "e-rooster": "employee",
  "e-beschikbaar": "employee",
  "e-ruilen": "employee",
  "e-klokken": "employee",
  "a-vandaag": "admin",
  "a-rooster": "admin",
  "a-verzoeken": "admin",
  "a-medewerkers": "admin",
  "a-uren": "admin",
  "a-instellingen": "admin",
};

const texts = { nl, en };
export const ringCardsFor = (lang: RingLang): RingCard[] => texts[lang].map((c) => ({ ...c, side: sides[c.id] }));
/** File suffix of the stills and loops: Dutch is the default, English has "-en". */
export const ringSuffix = (lang: RingLang) => (lang === "en" ? "-en" : "");

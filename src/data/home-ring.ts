// Screens in the homepage "Eén app, twee kanten" row (FeatureRing). Stills live in
// src/assets/home-ring/<id>.webp and the 10-second loops in public/videos/ring-<id>.{webm,mp4}; both
// are frames/cuts of the demo clips. Captions reuse the demo titles (src/data/demos.ts), so only
// claim features that exist in the app.
export type RingSide = "employee" | "admin";

export interface RingCard {
  id: string;
  side: RingSide;
  title: string;
  caption: string; // one line, used on small screens
  detail: string; // longer description, shown from tablet width up
  href: string; // the demo page this screen belongs to
}

export const ringCards: RingCard[] = [
  { id: "e-rooster", side: "employee", title: "Je rooster", caption: "Je diensten, wie er werkt en open diensten, op je telefoon.", detail: "Medewerkers zien hun diensten met de briefing, wie er nog meer werkt en welke diensten open staan. Hun rooster zetten ze zo in hun eigen agenda.", href: "/hoe-het-werkt/medewerkers-app" },
  { id: "e-beschikbaar", side: "employee", title: "Beschikbaarheid", caption: "Eén tik: kan. Twee tikken: liever. En maximaal aantal dagen.", detail: "Eén tik betekent: kan. Twee tikken: liever. Ook geven ze door hoeveel dagen ze maximaal willen werken, zonder appjes naar de manager.", href: "/hoe-het-werkt/medewerkers-app" },
  { id: "e-ruilen", side: "employee", title: "Ruilen", caption: "Open dienst aanvragen, ruilen met een collega of vrij vragen.", detail: "Een open dienst aanvragen, ruilen met een collega of vrij vragen: alles loopt via de app en komt bij jou binnen in één inbox.", href: "/hoe-het-werkt/medewerkers-app" },
  { id: "e-klokken", side: "employee", title: "Klokken", caption: "Inklokken, een correctie vragen en uitklokken met pauze en maaltijd.", detail: "Inklokken en uitklokken met pauze en maaltijd. Klopt er iets niet, dan vragen ze een correctie aan, die jij goedkeurt.", href: "/hoe-het-werkt/medewerkers-app" },
  { id: "a-vandaag", side: "admin", title: "Overzicht", caption: "In tien seconden weet je of vandaag loopt.", detail: "Wie er nu werkt, wie nog komt en wat er open staat. Een tijdlijn laat zien wie is ingeklokt, je ziet de bezetting van deze week per dag en wat er op je wacht.", href: "/hoe-het-werkt/vandaag" },
  { id: "a-rooster", side: "admin", title: "Automatisch roosteren", caption: "Een volledig rooster in een paar klikken.", detail: "Vaste krachten staan er al op. Klik op iemand en je ziet in het groen welke diensten diegene kan doen, of sleep een collega erop. De roostermotor vult de rest op basis van beschikbaarheid, functie en contracturen. Je team ziet het pas als je publiceert.", href: "/hoe-het-werkt/rooster-maken" },
  { id: "a-verzoeken", side: "admin", title: "Verzoeken", caption: "Eén inbox in plaats van vier pagina's.", detail: "Claims, ruilverzoeken, vakantie en urencorrecties komen op één plek binnen. Filter met één klik, zie meteen of een functie past of iemand over zijn uren gaat, en keur goed, met een opmerking als je wilt.", href: "/hoe-het-werkt/claims-en-ruilverzoeken" },
  { id: "a-medewerkers", side: "admin", title: "Medewerkers", caption: "Je hele team in één overzicht.", detail: "Per afdeling zie je ieders functie, contracturen en hoeveel uur ze deze week staan. Klik op iemand voor de contactgegevens, wanneer diegene meestal kan en de diensten van deze week.", href: "/hoe-het-werkt/medewerkers" },
  { id: "a-uren", side: "admin", title: "Uren", caption: "Uren die kloppen, en weten wat je personeel kost.", detail: "Per dag gepland naast geklokt: op tijd, te laat of niet gekomen. Klik een dienst open voor de kloktijden. Het rapport toont uren en loonkosten per medewerker, met export naar PDF, Excel of je salarisadministratie.", href: "/hoe-het-werkt/uren-en-loonkosten" },
  { id: "a-instellingen", side: "admin", title: "Instellingen", caption: "Zet onderdelen aan of uit en stel in hoe jullie werken.", detail: "Beschikbaarheid per dienst of per tijdvak, wat automatisch wordt goedgekeurd, herinneringen, afronding van kloktijden. Zelf aan te passen, direct actief.", href: "/hoe-het-werkt/eigen-functie-aanvragen" },
];

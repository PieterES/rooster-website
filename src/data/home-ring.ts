// Screens in the homepage "Eén app, twee kanten" row (FeatureRing). Stills live in
// src/assets/home-ring/<id>.webp and the 10-second loops in public/videos/ring-<id>.{webm,mp4}; both
// are frames/cuts of the demo clips. Captions reuse the demo titles (src/data/demos.ts), so only
// claim features that exist in the app.
export type RingSide = "employee" | "admin";

export interface RingCard {
  id: string;
  side: RingSide;
  title: string;
  caption: string;
  href: string; // the demo page this screen belongs to
}

export const ringCards: RingCard[] = [
  { id: "e-rooster", side: "employee", title: "Je rooster", caption: "Je diensten, wie er werkt en open diensten, op je telefoon.", href: "/hoe-het-werkt/medewerkers-app" },
  { id: "e-beschikbaar", side: "employee", title: "Beschikbaarheid", caption: "Eén tik: kan. Twee tikken: liever. En maximaal aantal dagen.", href: "/hoe-het-werkt/medewerkers-app" },
  { id: "e-ruilen", side: "employee", title: "Ruilen", caption: "Open dienst aanvragen, ruilen met een collega of vrij vragen.", href: "/hoe-het-werkt/medewerkers-app" },
  { id: "e-klokken", side: "employee", title: "Klokken", caption: "Inklokken, een correctie vragen en uitklokken met pauze en maaltijd.", href: "/hoe-het-werkt/medewerkers-app" },
  { id: "a-vandaag", side: "admin", title: "Vandaag", caption: "In tien seconden weet je of vandaag loopt.", href: "/hoe-het-werkt/vandaag" },
  { id: "a-rooster", side: "admin", title: "Rooster", caption: "Een volledig rooster in een paar klikken.", href: "/hoe-het-werkt/rooster-maken" },
  { id: "a-verzoeken", side: "admin", title: "Verzoeken", caption: "Eén inbox in plaats van vier pagina's.", href: "/hoe-het-werkt/claims-en-ruilverzoeken" },
  { id: "a-medewerkers", side: "admin", title: "Medewerkers", caption: "Je hele team in één overzicht.", href: "/hoe-het-werkt/medewerkers" },
  { id: "a-uren", side: "admin", title: "Uren", caption: "Uren die kloppen, en weten wat je personeel kost.", href: "/hoe-het-werkt/uren-en-loonkosten" },
  { id: "a-instellingen", side: "admin", title: "Instellingen", caption: "Zet onderdelen aan of uit en stel in hoe jullie werken.", href: "/hoe-het-werkt/eigen-functie-aanvragen" },
];

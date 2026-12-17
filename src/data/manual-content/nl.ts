import type { ManualArticle } from "../manual";

type Entry = Omit<ManualArticle, "lang">;

const articles: Entry[] = [
  // ─── Aan de slag ──────────────────────────────────────────────────────────
  {
    id: "setup",
    slug: "eerste-keer-inrichten",
    category: "start",
    title: "Gedekt de eerste keer inrichten",
    description: "In welke volgorde je afdelingen, medewerkers en je weekpatroon instelt, zodat je eerste rooster meteen klopt.",
    sections: [
      {
        heading: "Het menu",
        html: `<p>Links staat het menu: <span class="ui">Vandaag</span>, <span class="ui">Rooster</span>, <span class="ui">Team</span>, <span class="ui">Uren</span>, <span class="ui">Verzoeken</span> en <span class="ui">Instellingen</span>. De pagina's binnen zo'n groep kies je op een computer met de pictogrammen in de donkere balk onderin. Op je telefoon zit het menu onderin en vind je de rest onder <span class="ui">Meer</span>.</p>`,
      },
      {
        heading: "De volgorde",
        html: `<ol>
<li><strong>Afdelingen en functies</strong>: zie <a href="/handleiding/afdelingen-en-functies">Afdelingen en functies instellen</a>.</li>
<li><strong>Locaties</strong>, alleen als je op meer dan één plek werkt: zie <a href="/handleiding/locaties">Werken met meerdere locaties</a>.</li>
<li><strong>Medewerkers</strong>: zie <a href="/handleiding/medewerker-toevoegen">Een medewerker toevoegen</a>.</li>
<li><strong>Weekpatroon</strong>: welke diensten er elke week draaien en wie er vast op staat. Zie <a href="/handleiding/vaste-diensten">Je weekpatroon vastleggen</a>.</li>
<li><strong>Instellingen</strong>: zie <a href="/handleiding/instellingen-kiezen">De belangrijkste instellingen kiezen</a>.</li>
<li><strong>Je eerste rooster</strong>: zie <a href="/handleiding/rooster-maken">Een weekrooster maken</a>.</li>
</ol>`,
      },
      {
        heading: "Sneller beginnen met het startsheet",
        html: `<p>Is je zaak nog leeg, dan staat op <span class="ui">Vandaag</span> <span class="ui">Startsheet downloaden</span>. Vul in het spreadsheet je diensten en medewerkers in en kies <span class="ui">Startsheet uploaden</span>. Afdelingen worden vanzelf aangemaakt. Je ziet eerst wat er wordt gemaakt en daarna klik je op <span class="ui">Importeren</span>.</p>`,
      },
      {
        heading: "Aan de slag en hulp",
        html: `<p>De kaart <span class="ui">Aan de slag</span> op <span class="ui">Vandaag</span> loopt de eerste stappen met je door en wijst aan waar je moet klikken. Je vindt ze later terug onder <span class="ui">Instellingen</span> → <span class="ui">Hulp</span>.</p>`,
      },
    ],
    related: ["settings", "departments", "today"],
  },
  {
    id: "today",
    slug: "vandaag-scherm",
    category: "start",
    title: "Het scherm Vandaag lezen en zelf indelen",
    description: "In tien seconden zien of vandaag loopt, open diensten vullen, verzoeken afhandelen en de kaarten op je eigen volgorde zetten.",
    path: ["Vandaag"],
    sections: [
      {
        heading: "Wat je ziet",
        html: `<p>Bovenaan staat in één zin hoe vandaag ervoor staat. De wijzerplaat ernaast loopt van de eerste tot de laatste dienst: groen is gewerkt, licht komt nog, oranje ontbreekt. Het getal in het midden is hoeveel diensten van vandaag gevuld zijn.</p>
<ul>
<li><strong>Open dienst</strong>: een kaartje met wie vrij en beschikbaar is. Met <span class="ui">Zet in</span> zet je iemand erop. Het team ziet het na publiceren.</li>
<li><strong>Tijdlijn</strong>: wie er werkt, wie nog komt en wie te laat is.</li>
<li><span class="ui">Wacht op jou</span>: verzoeken keur je hier meteen goed of af.</li>
<li><span class="ui">Deze week</span>: de bezetting per dag, en op een computer de hele maand.</li>
</ul>`,
      },
      {
        heading: "Zelf indelen",
        html: `<p>Op een computer klik je naast de datum op <span class="ui">Indelen</span>. Sleep de kaarten naar de plek waar je ze wilt; elke verplaatsing wordt meteen opgeslagen. <span class="ui">Klaar</span> stopt, <span class="ui">Standaard indeling</span> zet alles terug. De indeling is alleen van jou.</p>`,
      },
    ],
    related: ["swaps-claims", "open-shifts", "notes"],
  },
  {
    id: "settings",
    slug: "instellingen-kiezen",
    category: "start",
    title: "De belangrijkste instellingen kiezen",
    description: "Welke onderdelen je aanzet, hoeveel je zelf goedkeurt, hoe medewerkers beschikbaarheid doorgeven en waar de uren vandaan komen.",
    path: ["Instellingen", "Instellingen"],
    sections: [
      {
        heading: "Zo werkt jouw zaak",
        html: `<p>Bovenaan <span class="ui">Instellingen</span> staat in gewone zinnen hoe je zaak werkt. Klik op een gemarkeerd antwoord om het ter plekke te veranderen. Daaronder staan dezelfde instellingen en de rest, met uitleg.</p>`,
      },
      {
        heading: "Wat je gebruikt",
        html: `<p>Zet onderdelen aan of uit, zoals vakantie, <span class="ui">Uren registratie</span> en klokken met de telefoon. Wat uit staat verdwijnt uit het menu.</p>`,
      },
      {
        heading: "Verzoeken en goedkeuring",
        html: `<ul>
<li><span class="ui">Open diensten claimen</span> en <span class="ui">Ruilen en overnemen</span>: <span class="ui">Ik beslis</span>, <span class="ui">Zelfde functie gaat vanzelf</span> of <span class="ui">Altijd goed</span>.</li>
<li><span class="ui">Alleen eigen afdeling/functie mag diensten oppakken</span>.</li>
<li><span class="ui">Ziekmeldingen automatisch bevestigen</span> (staat standaard aan), <span class="ui">Vakantieaanvragen automatisch goedkeuren</span> en <span class="ui">Urencorrecties automatisch goedkeuren</span>.</li>
</ul>`,
      },
      {
        heading: "Beschikbaarheid invullen",
        html: `<p>Kies <span class="ui">Tijdvak</span> (een begin- en eindtijd per dag), <span class="ui">Per dienst</span> (diensten aanvinken) of <span class="ui">Per afdeling</span> (per dag de afdeling aantikken). Met <span class="ui">Beschikbaarheid vergrendelen</span> zet je de weken vast waarvoor je al roostert.</p>`,
      },
      {
        heading: "Uren",
        html: `<p>Bij <span class="ui">Waar komen de uren vandaan?</span> kies je <span class="ui">Van de klok</span> of <span class="ui">Van het rooster</span>. Bij <span class="ui">Van het rooster</span> klokt niemand: na afloop van een gepubliceerde dienst tellen de geplande uren.</p>`,
      },
      {
        heading: "Geavanceerde opties",
        html: `<p>Hier staan onder meer <span class="ui">Teamchat</span>, <span class="ui">Roosterritme</span>, de <span class="ui">Roostermotor</span>, <span class="ui">Automatisch rooster</span>, <span class="ui">Automatisch aanbieden</span>, de <span class="ui">Beschikbaarheidsherinnering</span> en de <span class="ui">Klokpaal (kiosk)</span>.</p>`,
      },
    ],
    related: ["setup", "swaps-claims", "availability-admin"],
  },

  // ─── Personeel ────────────────────────────────────────────────────────────
  {
    id: "add-employee",
    slug: "medewerker-toevoegen",
    category: "staff",
    title: "Een medewerker toevoegen",
    description: "Een nieuwe medewerker aanmaken, koppelen aan een afdeling en functie, en een uitnodiging voor de app sturen.",
    path: ["Team", "Medewerkers"],
    sections: [
      {
        heading: "Stap voor stap",
        html: `<ol>
<li>Ga naar <span class="ui">Team</span> → <span class="ui">Medewerkers</span> en klik op <span class="ui">Toevoegen</span> (op je telefoon de ronde plus).</li>
<li>Vul <span class="ui">Volledige naam</span>, <span class="ui">Geboortedatum</span>, <span class="ui">E-mail</span> en <span class="ui">Telefoon</span> in.</li>
<li>Vul eventueel <span class="ui">Min. contracturen per week</span> in (leeg is een flexwerker), <span class="ui">Max. dagen per week</span> en het uurloon.</li>
<li>Kies onder <span class="ui">Afdelingen en functies</span> waar iemand werkt en met welke functie. Bij meer afdelingen kun je per afdeling een aantal dagen instellen.</li>
<li>Sla op.</li>
</ol>`,
      },
      {
        heading: "De uitnodiging",
        html: `<p><span class="ui">Uitnodiging nu versturen</span> staat standaard aan. Zet je het uit, dan nodig je later uit via <span class="ui">Uitnodiging versturen</span> op het profiel, of iedereen tegelijk met <span class="ui">Uitnodigen</span> boven de lijst.</p>
<p>Heeft het e-mailadres al een Gedekt-inlog (iemand werkt ook elders), dan krijgt die persoon een uitnodiging om te accepteren, geen nieuw wachtwoord.</p>`,
      },
    ],
    related: ["manage-employee", "departments", "permissions"],
  },
  {
    id: "manage-employee",
    slug: "medewerker-beheren",
    category: "staff",
    title: "Een medewerker aanpassen, deactiveren of verwijderen",
    description: "Gegevens en contract wijzigen, een wachtwoord resetten, een uitnodiging opnieuw sturen of iemand uit dienst halen.",
    path: ["Team", "Medewerkers"],
    sections: [
      {
        heading: "Het profiel openen",
        html: `<p>Iedereen staat per afdeling als een ring: een stip is twee uur, dicht is deze week ingepland, licht hoort nog bij het contract. Klik op iemand en kies <span class="ui">Open profiel</span>. Onder <span class="ui">Profiel en contract</span> pas je gegevens aan en klik je op <span class="ui">Profiel opslaan</span>.</p>`,
      },
      {
        heading: "Wachtwoord en uitnodiging",
        html: `<p>Op het profiel staan <span class="ui">Wachtwoord resetten</span>, <span class="ui">Activatiemail opnieuw sturen</span>, <span class="ui">App-links opnieuw sturen</span> en <span class="ui">Bekijk als medewerker</span>.</p>`,
      },
      {
        heading: "Deactiveren of verwijderen",
        html: `<p><span class="ui">Deactiveren</span> haalt iemand uit de planning en de klokpaal en logt hem uit. Zijn geplande diensten vanaf vandaag komen open en zijn beschikbaarheid en vaste diensten vervallen. Gewerkte uren blijven. <span class="ui">Activeren</span> laat hem weer inloggen, maar zet die diensten niet terug.</p>
<p><span class="ui">Medewerker definitief verwijderen</span> kan niet ongedaan worden gemaakt. <span class="ui">Account verwijderen</span> haalt alleen de inlog weg.</p>`,
      },
    ],
    related: ["add-employee", "permissions", "documents"],
  },
  {
    id: "departments",
    slug: "afdelingen-en-functies",
    category: "staff",
    title: "Afdelingen en functies instellen",
    description: "Afdelingen zoals Bar en Keuken aanmaken, functies op volgorde zetten en bepalen wie voor wie mag invallen.",
    path: ["Team", "Afdelingen"],
    sections: [
      {
        heading: "Een afdeling toevoegen",
        html: `<p>Ga naar <span class="ui">Team</span> → <span class="ui">Afdelingen</span> en klik op <span class="ui">Afdeling toevoegen</span>. Een nieuwe afdeling heeft minstens één functie nodig voor je er iemand in kunt roosteren.</p>`,
      },
      {
        heading: "Functies als vakjes in elkaar",
        html: `<p>De functies staan als vakjes in elkaar, de hoogste buitenom: wie buiten staat kan ook het werk daarbinnen. Klik op een functie om haar te hernoemen, omhoog of omlaag te zetten of rechten te geven. Met de plus bij een afdeling voeg je een functie toe.</p>
<p>Met <span class="ui">Kan ook diensten invullen van:</span> laat je een functie de diensten van een andere functie overnemen, binnen dezelfde afdeling.</p>`,
      },
      {
        heading: "Kleur, locatie en verwijderen",
        html: `<p>De knop met schuifjes bij een afdeling heeft de kleur, de locatie en <span class="ui">Afdeling verwijderen</span>. Verwijderen kan alleen als er geen medewerkers of diensten meer bij horen; een functie alleen als niemand haar nog heeft.</p>`,
      },
    ],
    related: ["shift-types", "add-employee", "permissions"],
  },
  {
    id: "permissions",
    slug: "rechten-en-rollen",
    category: "staff",
    title: "Rechten geven: roosteraar, goedkeurder, klokbeheer en admin",
    description: "Een vertrouwde medewerker laten roosteren of verzoeken laten goedkeuren zonder volledige toegang, of iemand admin maken.",
    path: ["Team", "Medewerkers"],
    sections: [
      {
        heading: "Drie rechten",
        html: `<ul>
<li><span class="ui">Mag roosteren</span>: rooster maken en publiceren, zonder uurlonen of instellingen te zien. De medewerker wisselt met <span class="ui">Roosteren</span> onder <span class="ui">Meer</span>.</li>
<li><span class="ui">Mag ruil- en claimverzoeken goedkeuren</span>: verzoeken van collega's staan onder <span class="ui">Meer</span> → <span class="ui">Goedkeuringen</span>.</li>
<li><span class="ui">Mag de klok beheren</span>: collega's in- en uitklokken via <span class="ui">Meer</span> → <span class="ui">Collega's in-/uitklokken</span>.</li>
</ul>`,
      },
      {
        heading: "Per functie of per persoon",
        html: `<p>Per functie: klik op de functie onder <span class="ui">Team</span> → <span class="ui">Afdelingen</span>. Per persoon: op het profiel onder <span class="ui">Rechten</span>.</p>`,
      },
      {
        heading: "Iemand admin maken",
        html: `<p>Kies op het profiel <span class="ui">Promoveren tot admin</span>. Die persoon blijft inroosterbaar en wisselt via zijn initialen onderaan het menu naar zijn eigen medewerkerspagina's. Terugdraaien kan nog niet.</p>`,
      },
    ],
    related: ["departments", "manage-employee", "swaps-claims"],
  },
  {
    id: "locations",
    slug: "locaties",
    category: "staff",
    title: "Werken met meerdere locaties",
    description: "Locaties toevoegen en per locatie plannen, met afdelingen en medewerkers per vestiging.",
    path: ["Team", "Afdelingen"],
    sections: [
      {
        heading: "Een locatie toevoegen",
        html: `<p>Ga naar <span class="ui">Team</span> → <span class="ui">Afdelingen</span>. In de kaarten onder de afdelingen kies je <span class="ui">Locatie toevoegen</span>. Koppel daarna afdelingen en medewerkers aan hun locatie.</p>`,
      },
      {
        heading: "Per locatie werken",
        html: `<p>Het rooster en de rapporten kun je op één locatie filteren. De roostermotor zet mensen alleen op diensten van hun eigen locaties. Klokt iemand zonder dienst, dan vraagt de klokpaal op welke locatie.</p>`,
      },
    ],
    related: ["departments", "build-schedule"],
  },
  {
    id: "documents",
    slug: "documenten",
    category: "staff",
    title: "Contracten en documenten van medewerkers bewaren",
    description: "Contracten en certificaten per medewerker uploaden. De medewerker downloadt alleen zijn eigen documenten.",
    path: ["Team", "Medewerkers"],
    sections: [
      {
        heading: "Een document uploaden",
        html: `<p>Open het profiel van de medewerker en kies bij de documenten de soort en het bestand: PDF, JPG of PNG, maximaal 8 MB.</p>`,
      },
      {
        heading: "Wie ziet wat?",
        html: `<p>De medewerker ziet alleen zijn eigen documenten, onder <span class="ui">Meer</span> → <span class="ui">Mijn documenten</span>. Roosteraars zien ze niet. Documenten blijven 7 jaar na het deactiveren bewaard en worden dan verwijderd.</p>`,
      },
    ],
    related: ["manage-employee"],
  },

  // ─── Rooster ──────────────────────────────────────────────────────────────
  {
    id: "shift-types",
    slug: "diensten-instellen",
    category: "schedule",
    title: "Diensten instellen",
    description: "Diensten toevoegen aan je weekpatroon, met tijden, dagen, minimale functie en afwijkende tijden per dag.",
    path: ["Rooster", "Weekpatroon"],
    sections: [
      {
        heading: "Een dienst toevoegen",
        html: `<ol>
<li>Ga naar <span class="ui">Rooster</span> → <span class="ui">Weekpatroon</span>.</li>
<li>Klik op <span class="ui">Dienst toevoegen</span> naast een afdeling, of klik op een bestaande dienst om hem te wijzigen.</li>
<li>Vul naam, begin en einde in en kies bij <span class="ui">Draait op</span> de dagen.</li>
<li>Stel eventueel <span class="ui">Min. functie</span>, <span class="ui">Andere tijden voor andere dagen</span>, <span class="ui">Eerst vullen bij Genereren</span> en <span class="ui">Sluitdienst</span> in.</li>
</ol>
<p>Elke dienst is één plek voor één persoon. Heb je drie mensen nodig, maak dan drie diensten.</p>`,
      },
      {
        heading: "Direct of vanaf een week",
        html: `<p>Bovenaan een dienst kies je <span class="ui">Direct</span> of <span class="ui">Vanaf een week</span>. Zo gaat bijvoorbeeld een andere tijd of het verwijderen van een dienst pas later in. Gepubliceerde weken blijven zoals ze zijn.</p>`,
      },
      {
        heading: "Alleen deze week anders",
        html: `<p>Werkt iemand één keer korter, klik dan in <span class="ui">Rooster</span> → <span class="ui">Week</span> op de dienst en kies <span class="ui">Wijzigen</span>.</p>`,
      },
    ],
    related: ["templates", "departments", "build-schedule"],
  },
  {
    id: "templates",
    slug: "vaste-diensten",
    category: "schedule",
    title: "Je weekpatroon vastleggen (vaste diensten)",
    description: "Eén keer instellen hoe een normale week eruitziet, met vaste medewerkers, en werken met week A en B of een zomerpatroon.",
    path: ["Rooster", "Weekpatroon"],
    sections: [
      {
        heading: "Zo werkt het weekpatroon",
        html: `<p><span class="ui">Weekpatroon</span> is waar elke nieuwe week mee begint: links de diensten, bovenaan de dagen zonder datum. Een wijziging hier gaat naar alle komende weken die nog niet gepubliceerd zijn.</p>`,
      },
      {
        heading: "Iemand vast zetten",
        html: `<p>Klik op een vakje en kies de persoon bij <span class="ui">Wie staat hier vast?</span>, eventueel met een einddatum. Die staat dan in elke nieuwe week op de dienst, met een slotje. <span class="ui">Per week kiezen</span> maakt de plek weer vrij. Medewerkers zien hun vaste diensten in de app.</p>`,
      },
      {
        heading: "Meer weekpatronen",
        html: `<p>Met <span class="ui">Nog een weekpatroon</span> maak je bijvoorbeeld Week B of Zomer. Bij <span class="ui">Volgorde</span> bepaal je hoe ze elkaar afwisselen en in welke week dat begint, en geef je een periode een eigen patroon. Voor één week een ander patroon kiezen kan in <span class="ui">Rooster</span> → <span class="ui">Week</span>, bij de sleutel naast de datums.</p>`,
      },
      {
        heading: "Een dag of week dicht",
        html: `<p>Een dienst die op een weekdag nooit draait, zet je hier uit. Ben je dicht, zoals met kerst, kies dan in <span class="ui">Rooster</span> → <span class="ui">Week</span> onder <span class="ui">Acties</span> <span class="ui">Dagen sluiten…</span>.</p>`,
      },
    ],
    related: ["shift-types", "build-schedule", "engine"],
  },
  {
    id: "build-schedule",
    slug: "rooster-maken",
    category: "schedule",
    title: "Een weekrooster maken",
    description: "Mensen op diensten zetten, tijden aanpassen, een notitie of extra dienst toevoegen en de week opnieuw beginnen.",
    path: ["Rooster", "Week"],
    sections: [
      {
        heading: "De week",
        html: `<p>Ga naar <span class="ui">Rooster</span> → <span class="ui">Week</span>. Links de diensten per afdeling, bovenaan de dagen, in de vakken de mensen. Een gestreept oranje veld is nog open. Met <span class="ui">Per dienst</span> of <span class="ui">Op tijd</span> kies je de weergave.</p>`,
      },
      {
        heading: "Mensen inplannen",
        html: `<p>Klik op een dienst. Rechts opent een paneel: wie past staat bovenaan, bij de anderen staat waarom niet. Kies een naam, of <span class="ui">Toch inplannen</span>. Je kunt ook eerst in het tabblad <span class="ui">Team</span> mensen aanklikken (de passende open diensten worden groen) of iemand naar een dienst slepen.</p>`,
      },
      {
        heading: "Tijd, notitie en extra dienst",
        html: `<ul>
<li><span class="ui">Wijzigen</span> in het paneel verandert tijd of functie, alleen voor deze datum.</li>
<li><span class="ui">Notitie</span> zet een korte tekst bij de dienst, zichtbaar voor de medewerker.</li>
<li><span class="ui">Extra dienst</span> naast een afdeling maakt een eenmalige dienst.</li>
</ul>`,
      },
      {
        heading: "Opnieuw beginnen",
        html: `<p>In een niet gepubliceerde week zet <span class="ui">Acties</span> → <span class="ui">Week leegmaken</span> de week terug naar het weekpatroon.</p>`,
      },
    ],
    related: ["publish", "engine", "templates"],
  },
  {
    id: "publish",
    slug: "rooster-publiceren",
    category: "schedule",
    title: "Het rooster publiceren en delen",
    description: "Een week zichtbaar maken voor je team, wijzigingen doorvoeren, een oude versie terugzetten en exporteren.",
    path: ["Rooster", "Week"],
    sections: [
      {
        heading: "Publiceren",
        html: `<p>Klik in de groene balk boven het rooster op <span class="ui">Publiceren</span>. Daarna ziet je team de week en krijgt iedereen een melding.</p>`,
      },
      {
        heading: "Iets wijzigen daarna",
        html: `<p>Wijzigingen in een gepubliceerde week zijn eerst een concept: je team ziet nog het oude rooster. Gewijzigde diensten krijgen een W. <span class="ui">Wijzigingen publiceren</span> maakt ze zichtbaar en meldt het alleen aan wie het raakt. <span class="ui">Weggooien</span> maakt ze ongedaan.</p>`,
      },
      {
        heading: "Versies en oude weken",
        html: `<p>Elke publicatie is een versie. Via het versienummer zet je met <span class="ui">Deze versie terugzetten</span> een oudere terug als concept. Onder <span class="ui">Rooster</span> → <span class="ui">Gepubliceerd</span> staan de gepubliceerde weken.</p>`,
      },
      {
        heading: "Exporteren",
        html: `<p>Onder <span class="ui">Acties</span> kies je <span class="ui">Exporteer PDF</span> of <span class="ui">Exporteer Excel</span>.</p>`,
      },
    ],
    related: ["build-schedule", "open-shifts", "notifications"],
  },
  {
    id: "engine",
    slug: "roostermotor",
    category: "schedule",
    title: "Automatisch een rooster laten maken (roostermotor)",
    description: "De open diensten van een week in één keer laten vullen op basis van beschikbaarheid, functie en contracturen.",
    path: ["Rooster", "Week", "Genereren"],
    plan: "pro",
    sections: [
      {
        heading: "Een rooster genereren",
        html: `<ol>
<li>Plan eventueel eerst zelf wie zeker moet staan; dat blijft staan, net als vaste diensten.</li>
<li>Kies onder <span class="ui">Acties</span> <span class="ui">Genereren</span>.</li>
<li>Controleer het resultaat en klik op <span class="ui">Publiceren</span>.</li>
</ol>`,
      },
      {
        heading: "Waar de motor rekening mee houdt",
        html: `<p>Afdeling en functie, beschikbaarheid, goedgekeurde vakantie, hoogstens één dienst per dag en het maximum aantal dagen. Onder de 18 geen dienst die na 23:00 eindigt. Daarbinnen vult hij zo veel mogelijk diensten, eerst die met voorrang, dan contracturen, een eerlijke verdeling en voorkeuren. Met de <span class="ui">Roosterwensen</span> onder <span class="ui">Geavanceerde opties</span> stuur je lange reeksen en losse vrije dagen bij.</p>`,
      },
      {
        heading: "Een dienst blijft open",
        html: `<p>Dan was er niemand die paste. Met <span class="ui">Acties</span> → <span class="ui">Roostersuggesties</span> zie je wie je kunt vragen, met zo min mogelijk vragen. Zegt iemand ja, kies dan <span class="ui">Zei ja, doorvoeren</span>.</p>`,
      },
      {
        heading: "Automatisch op een vaste dag",
        html: `<p>Onder <span class="ui">Geavanceerde opties</span> → <span class="ui">Automatisch rooster</span> kies je dag, herhaling en hoeveel weken vooruit. Met <span class="ui">Ook automatisch publiceren</span> gaat het meteen naar je team.</p>`,
      },
    ],
    related: ["build-schedule", "open-shifts", "availability-admin"],
  },
  {
    id: "open-shifts",
    slug: "open-diensten-vullen",
    category: "schedule",
    title: "Open diensten gevuld krijgen",
    description: "Zelf iemand inzetten, medewerkers open diensten laten aanvragen en ze automatisch laten aanbieden.",
    sections: [
      {
        heading: "Zelf inzetten",
        html: `<p>Op <span class="ui">Vandaag</span> staat een open dienst als kaartje met wie er vrij is: klik op <span class="ui">Zet in</span>. In <span class="ui">Rooster</span> → <span class="ui">Week</span> toont het aantal open diensten bovenaan de volgende open plek.</p>`,
      },
      {
        heading: "Medewerkers laten aanvragen",
        html: `<p>Open diensten van een gepubliceerde week zien medewerkers onder <span class="ui">Ruilen</span> → <span class="ui">Open</span>. Of je de aanvraag zelf goedkeurt, stel je in bij <a href="/handleiding/ruilverzoeken-en-claims">claims en ruilverzoeken</a>.</p>`,
      },
      {
        heading: "Automatisch aanbieden",
        html: `<p>Zet onder <span class="ui">Geavanceerde opties</span> <span class="ui">Automatisch aanbieden</span> aan. Open diensten die binnen de <span class="ui">Vooruitblik</span> beginnen, worden aan geschikte collega's aangeboden. Met <span class="ui">Direct toewijzen (geen goedkeuring)</span> is de eerste die reageert meteen ingepland.</p>`,
      },
    ],
    related: ["engine", "swaps-claims", "sick"],
  },

  // ─── Beschikbaarheid ──────────────────────────────────────────────────────
  {
    id: "availability-admin",
    slug: "beschikbaarheid-beheren",
    category: "availability",
    title: "Beschikbaarheid van je team bekijken en instellen",
    description: "Zien wie wanneer kan, beschikbaarheid aanpassen, de manier van invullen kiezen, vergrendelen en herinneren.",
    path: ["Rooster", "Beschikbaarheid"],
    sections: [
      {
        heading: "Het overzicht",
        html: `<p>Onder <span class="ui">Rooster</span> → <span class="ui">Beschikbaarheid</span> zie je per week wie kan, wie liever werkt en wie vakantie heeft of ziek is. Zoek iemand en klik op de naam om de beschikbaarheid aan te passen. Dat kan ook in een vergrendelde week; de medewerker krijgt dan een melding.</p>`,
      },
      {
        heading: "Manier van invullen",
        html: `<ul>
<li><span class="ui">Tijdvak</span>: per dag een begin- en eindtijd.</li>
<li><span class="ui">Per dienst</span>: per dag de diensten aanvinken. De roostermotor plant iemand alleen op aangevinkte diensten.</li>
<li><span class="ui">Per afdeling</span>: per dag de afdeling aantikken, één keer is kan, twee keer is liever.</li>
</ul>`,
      },
      {
        heading: "Vergrendelen",
        html: `<p>Met <span class="ui">Beschikbaarheid vergrendelen</span> zet je de huidige week plus een aantal weken vast, of alles tot en met een datum. Een gepubliceerde week is voor medewerkers altijd vergrendeld. Jij kunt alles blijven aanpassen.</p>`,
      },
      {
        heading: "Herinnering",
        html: `<p>Met de <span class="ui">Beschikbaarheidsherinnering</span> vraag je medewerkers op een vaste dag en tijd om komende weken in te vullen.</p>`,
      },
    ],
    related: ["give-availability", "engine", "settings"],
  },

  // ─── Verzoeken ────────────────────────────────────────────────────────────
  {
    id: "swaps-claims",
    slug: "ruilverzoeken-en-claims",
    category: "requests",
    title: "Claims en ruilverzoeken goedkeuren",
    description: "Hoe ruilen, weggeven en aanvragen werkt, waar je het goedkeurt, en hoe je het automatisch laat gaan.",
    path: ["Verzoeken"],
    sections: [
      {
        heading: "Alles op één plek",
        html: `<p>Alle verzoeken komen binnen onder <span class="ui">Verzoeken</span>. Filter met <span class="ui">Alles</span>, <span class="ui">Claims</span>, <span class="ui">Ruilen</span>, <span class="ui">Verlof</span>, <span class="ui">Uren</span> of <span class="ui">Ziek</span>.</p>`,
      },
      {
        heading: "Goedkeuren of afwijzen",
        html: `<p>Op een computer opent rechts wie wat wil, de uren van die persoon ervoor en erna en de dag in de afdeling. Oranje betekent: kijk even, bijvoorbeeld boven de contracturen of een functie die niet past. Klik op <span class="ui">Goedkeuren</span> of <span class="ui">Afwijzen</span>, eventueel met een <span class="ui">Opmerking voor de medewerker</span>. Het rooster werkt zichzelf bij.</p>
<p>Vragen meer mensen dezelfde dienst, dan kies je er één; de andere aanvragen vervallen.</p>`,
      },
      {
        heading: "Minder zelf goedkeuren",
        html: `<p>Onder <span class="ui">Verzoeken & goedkeuring</span> kies je <span class="ui">Ik beslis</span>, <span class="ui">Zelfde functie gaat vanzelf</span> of <span class="ui">Altijd goed</span>. Of geef een teamleider <span class="ui">Mag ruil- en claimverzoeken goedkeuren</span>.</p>`,
      },
    ],
    related: ["open-shifts", "permissions", "swap-shift"],
  },
  {
    id: "leave",
    slug: "vakantieaanvragen",
    category: "requests",
    title: "Vakantieaanvragen beoordelen",
    description: "Vakantie goedkeuren of afwijzen en zien welke diensten daardoor open komen.",
    path: ["Verzoeken"],
    sections: [
      {
        heading: "Een aanvraag beoordelen",
        html: `<p>Ga naar <span class="ui">Verzoeken</span> en kies <span class="ui">Verlof</span>. Bij een aanvraag zie je de periode, het saldo als je dat bijhoudt, en onder <span class="ui">Dit komt open te staan</span> welke diensten vrijkomen. Kies <span class="ui">Goedkeuren</span> of <span class="ui">Afwijzen</span>.</p>`,
      },
      {
        heading: "Na goedkeuring",
        html: `<p>De medewerker gaat van zijn diensten in die periode af en telt daar als niet beschikbaar, ook voor de roostermotor. Het saldo komt uit <span class="ui">Vakantiedagen per jaar</span> op het profiel.</p>`,
      },
    ],
    related: ["request-leave", "open-shifts", "settings"],
  },
  {
    id: "sick",
    slug: "ziekmeldingen",
    category: "requests",
    title: "Ziekmeldingen afhandelen",
    description: "Wat er gebeurt als een medewerker zich ziek meldt, en hoe je de dienst weer gevuld krijgt.",
    path: ["Verzoeken"],
    sections: [
      {
        heading: "Hoe een ziekmelding werkt",
        html: `<p>Een medewerker meldt zich ziek voor één dienst of voor een periode. Alle diensten in die periode komen meteen open en jij krijgt één melding.</p>
<p>Met <span class="ui">Ziekmeldingen automatisch bevestigen</span> (standaard aan) is het daarmee klaar. Staat het uit, dan kies je onder <span class="ui">Verzoeken</span> → <span class="ui">Ziek</span> <span class="ui">Bevestigen</span> of <span class="ui">Afwijzen</span>.</p>`,
      },
      {
        heading: "De dienst weer vullen",
        html: `<p>Zet iemand in vanaf <span class="ui">Vandaag</span>, laat collega's de dienst aanvragen of gebruik automatisch aanbieden. Zie <a href="/handleiding/open-diensten-vullen">Open diensten gevuld krijgen</a>.</p>`,
      },
    ],
    related: ["open-shifts", "report-sick", "swaps-claims"],
  },

  // ─── Uren & klokken ───────────────────────────────────────────────────────
  {
    id: "kiosk",
    slug: "klokpaal-instellen",
    category: "hours",
    title: "De klokpaal (kiosk) instellen",
    description: "Een tablet bij de ingang instellen zodat medewerkers in- en uitklokken door op hun naam te tikken.",
    path: ["Instellingen", "Instellingen", "Klokpaal (kiosk)"],
    sections: [
      {
        heading: "De klokpaal koppelen",
        html: `<ol>
<li>Zet <span class="ui">Uren registratie</span> aan.</li>
<li>Ga in de instellingen naar <span class="ui">Klokpaal (kiosk)</span> en klik op <span class="ui">Token genereren</span>.</li>
<li>Kopieer de code, open op de tablet <span class="ui">clock.gedekt.com</span>, plak hem en klik op <span class="ui">Klokpaal activeren</span>.</li>
</ol>`,
      },
      {
        heading: "Zo klokken medewerkers",
        html: `<p>Ze tikken op hun naam en kiezen inklokken of uitklokken, zonder pincode. Vragen uit je <a href="/handleiding/uitklokformulier">uitklokformulier</a> komen bij het uitklokken.</p>`,
      },
      {
        heading: "Tablet kwijt of vervangen?",
        html: `<p>Maak een nieuwe code. De oude tablet werkt dan niet meer.</p>`,
      },
    ],
    related: ["phone-clock", "clock-out-form", "hours"],
  },
  {
    id: "phone-clock",
    slug: "klokken-met-telefoon",
    category: "hours",
    title: "Medewerkers laten klokken met hun telefoon",
    description: "Zelf in- en uitklokken via de app aanzetten voor zaken zonder tablet bij de ingang.",
    path: ["Instellingen", "Instellingen"],
    sections: [
      {
        heading: "Aanzetten",
        html: `<p>Zet bij <span class="ui">Wat je gebruikt</span> <span class="ui">Uren registratie</span> aan en daarna klokken met de telefoon. Medewerkers krijgen <span class="ui">Klokken</span> in het menu onderin; <span class="ui">Checklist</span> staat dan onder <span class="ui">Meer</span>. De klokpaal blijft werken.</p>`,
      },
      {
        heading: "Goed om te weten",
        html: `<p>Er is nog geen locatiecontrole. Klokt iemand zonder geplande dienst, dan komt er een extra dienst bij die dag. Niet uitgeklokt? Twaalf uur na het einde van de dienst sluit Gedekt de registratie op de geplande eindtijd.</p>`,
      },
    ],
    related: ["kiosk", "hours", "clock-in-out"],
  },
  {
    id: "hours",
    slug: "uren-controleren",
    category: "hours",
    title: "Gewerkte uren controleren en corrigeren",
    description: "Per dag gepland naast geklokt zien, uren toevoegen of aanpassen, en correcties goedkeuren.",
    path: ["Uren", "Uren"],
    sections: [
      {
        heading: "Het dagoverzicht",
        html: `<p>Onder <span class="ui">Uren</span> → <span class="ui">Uren</span> is elke dienst een baan op de tijd: gestreept is gepland, groen is geklokt. Te laat, niet ingeklokt en vergeten uit te klokken zijn oranje. Klik op een dienst om de tijden aan te passen, of kies <span class="ui">Uren toevoegen</span>.</p>`,
      },
      {
        heading: "Iemand nu in- of uitklokken",
        html: `<p>Onder <span class="ui">Uren</span> → <span class="ui">Klokken</span> tik je op een naam.</p>`,
      },
      {
        heading: "Correcties",
        html: `<p>Correcties van medewerkers staan onder <span class="ui">Verzoeken</span> → <span class="ui">Uren</span> en rechts op de urenpagina, met oud en nieuw naast elkaar. Kies <span class="ui">Klopt</span> of <span class="ui">Klopt niet</span>.</p>`,
      },
      {
        heading: "Zonder klokken, en de vergrendeling",
        html: `<p>Komen de uren <span class="ui">Van het rooster</span>, dan klokt niemand en tellen de geplande uren na afloop van de dienst. Was iemand er niet, verwijder dan de uren. Na <span class="ui">Uren vergrendelen na</span> (standaard 5 weken) kan niemand de uren meer wijzigen.</p>`,
      },
    ],
    related: ["reports", "kiosk", "hours-corrections"],
  },
  {
    id: "clock-out-form",
    slug: "uitklokformulier",
    category: "hours",
    title: "Het uitklokformulier instellen (pauze, maaltijd)",
    description: "Eigen vragen bij het uitklokken, zoals pauzetijd of een personeelsmaaltijd met bedrag.",
    path: ["Instellingen", "Instellingen", "Uitklokformulier"],
    sections: [
      {
        heading: "Een vraag toevoegen",
        html: `<p>Ga in de instellingen naar de <span class="ui">Vragen bij het uitklokken</span>. Typ een vraag, kies <span class="ui">Ja/Nee (vinkje)</span>, <span class="ui">Pauzetijd (minuten)</span> of <span class="ui">Vergoeding (€)</span> en klik op <span class="ui">Toevoegen</span>. Met <span class="ui">Verplicht</span> kan niemand uitklokken zonder te antwoorden.</p>`,
      },
      {
        heading: "Waar de antwoorden terugkomen",
        html: `<p>In de uren, de rapporten en de loonexport. De pauze gaat van de gewerkte tijd af als <span class="ui">Pauze aftrekken van gewerkte uren</span> aan staat.</p>`,
      },
    ],
    related: ["kiosk", "reports", "hours"],
  },
  {
    id: "reports",
    slug: "rapporten-en-salarisexport",
    category: "hours",
    title: "Rapporten en de loonexport",
    description: "Gewerkte uren, loonkosten, no-shows en contracturen per periode bekijken en exporteren voor je loonadministratie.",
    path: ["Uren", "Rapporten"],
    sections: [
      {
        heading: "Een rapport bekijken",
        html: `<p>Ga naar <span class="ui">Uren</span> → <span class="ui">Rapporten</span>. Je ziet een maand; klik erop voor een <span class="ui">Eigen periode</span>. Je ziet wat de periode kost, de uren per dag en per medewerker gewerkt tegen gepland, met kosten en contracturen.</p>`,
      },
      {
        heading: "Exporteren",
        html: `<p><span class="ui">PDF</span> om te printen, <span class="ui">Excel</span> voor een spreadsheet, <span class="ui">Loonexport</span> voor je loonadministratie. Het is een algemeen Nederlands formaat; je koppelt de kolommen zelf in je salarispakket.</p>
<p class="tip">Loonkosten kloppen alleen als bij elke medewerker een uurloon is ingevuld.</p>`,
      },
    ],
    related: ["hours", "clock-out-form"],
  },

  // ─── Communicatie ─────────────────────────────────────────────────────────
  {
    id: "announcements",
    slug: "mededelingen",
    category: "communication",
    title: "Een mededeling naar je team sturen",
    description: "Een bericht plaatsen voor iedereen of voor bepaalde afdelingen, functies of locaties, eventueel met een datum.",
    path: ["Team", "Mededelingen"],
    sections: [
      {
        heading: "Een mededeling plaatsen",
        html: `<ol>
<li>Ga naar <span class="ui">Team</span> → <span class="ui">Mededelingen</span>.</li>
<li>Vul <span class="ui">Titel</span> en <span class="ui">Bericht</span> in en kies de ontvangers: <span class="ui">Iedereen</span> of een selectie.</li>
<li>Voeg bij een vergadering een <span class="ui">Vergaderdatum (optioneel)</span> toe; die komt in de agenda van de ontvangers.</li>
<li>Klik op <span class="ui">Plaatsen</span>.</li>
</ol>
<p>De mededeling blijft bovenaan staan tot je haar verwijdert.</p>`,
      },
    ],
    related: ["chat-logbook", "notifications"],
  },
  {
    id: "chat-logbook",
    slug: "chat-en-logboek",
    category: "communication",
    title: "Teamchat",
    description: "Chatten met het team in kanalen, in dezelfde app als het rooster.",
    path: ["Team", "Chat"],
    sections: [
      {
        heading: "De chat aanzetten",
        html: `<p>Zet onder <span class="ui">Geavanceerde opties</span> <span class="ui">Teamchat</span> aan. Nieuwe zaken beginnen met de chat uit.</p>`,
      },
      {
        heading: "Kanalen",
        html: `<p>Onder <span class="ui">Team</span> → <span class="ui">Chat</span> maak je kanalen en kies je bij <span class="ui">Wie zien dit kanaal?</span> hele afdelingen of losse mensen. Beheerders zien elk kanaal. Medewerkers vinden de chat onder <span class="ui">Meer</span> → <span class="ui">Chat</span>.</p>`,
      },
    ],
    related: ["announcements", "notes"],
  },
  {
    id: "notes",
    slug: "notities",
    category: "communication",
    title: "Notities maken die op je scherm blijven",
    description: "Losse notities voor iedereen die roostert, die op elke pagina blijven staan waar je ze neerzet.",
    sections: [
      {
        heading: "Een notitie maken",
        html: `<p>Kies <span class="ui">Notities</span> in het menu, de knop met het notitieblok boven het rooster of de plus in de kaart op <span class="ui">Vandaag</span>. De notitie slaat zichzelf op.</p>`,
      },
      {
        heading: "Verplaatsen en weghalen",
        html: `<p>Sleep een notitie aan de bovenkant naar waar je haar wilt. Het kruisje haalt haar van je scherm; ze blijft bij <span class="ui">Notities</span>. De prullenbak verwijdert haar voor iedereen.</p>
<p>Iedereen die mag roosteren ziet de notities. Medewerkers niet.</p>`,
      },
    ],
    related: ["today", "chat-logbook"],
  },
  {
    id: "checklists",
    slug: "checklists",
    category: "communication",
    title: "Checklists voor openen en sluiten",
    description: "Vaste checklists maken, eenmalige takenlijsten toewijzen en zien wat er is afgevinkt.",
    path: ["Team", "Checklists"],
    sections: [
      {
        heading: "Een checklist maken",
        html: `<p>Ga naar <span class="ui">Team</span> → <span class="ui">Checklists</span> en kies <span class="ui">Checklists beheren</span> → <span class="ui">Nieuw</span>. Vul een naam in, kies het <span class="ui">Tijdstip</span> en voeg taken toe. Met <span class="ui">Map</span> orden je lijsten per afdeling; iedereen ziet ze allemaal.</p>`,
      },
      {
        heading: "Eenmalige taken",
        html: `<p>Met <span class="ui">Nieuwe takenlijst</span> maak je een lijst voor één keer, eventueel voor één persoon en met een deadline.</p>`,
      },
      {
        heading: "Zien wat er is gedaan",
        html: `<p>Elke lijst is een kaart voor de gekozen dag; de groene is nu aan de beurt. Daaronder zie je twee weken terug; een overgeslagen dag is oranje. Onder <span class="ui">Eerdere dagen</span> lees je wat is ingevuld.</p>`,
      },
    ],
    related: ["employee-checklists", "announcements"],
  },

  // ─── Instellingen & abonnement ────────────────────────────────────────────
  {
    id: "notifications",
    slug: "meldingen",
    category: "account",
    title: "Meldingen en herinneringen instellen",
    description: "Per soort bericht kiezen wat je krijgt, en welke herinneringen je team krijgt.",
    path: ["Instellingen", "Instellingen", "Meldingen"],
    sections: [
      {
        heading: "Meldingen voor jou",
        html: `<p>Zet onder <span class="ui">Meldingen</span> <span class="ui">Pushmeldingen inschakelen</span> aan op elk apparaat. Kies per soort bericht <span class="ui">Uit</span>, <span class="ui">In de app</span> of <span class="ui">App + melding</span>. Op een iPhone zet je de app eerst op je beginscherm.</p>`,
      },
      {
        heading: "Voor je team",
        html: `<ul>
<li><span class="ui">Dienstherinnering</span>: een aantal uur voor de dienst, standaard 2.</li>
<li><span class="ui">E-mail bij gepubliceerd rooster</span>: standaard uit; een melding in de app komt altijd.</li>
<li><span class="ui">Beschikbaarheidsherinnering</span>: op een vaste dag en tijd.</li>
</ul>`,
      },
    ],
    related: ["settings", "install-app"],
  },
  {
    id: "billing",
    slug: "abonnement",
    category: "account",
    title: "Je abonnement: betalen, wisselen en opzeggen",
    description: "Na de gratis maand een plan kiezen, betalen, van plan wisselen en opzeggen.",
    path: ["Instellingen", "Abonnement"],
    sections: [
      {
        heading: "Prijs",
        html: `<p>Per actieve medewerker per maand, incl. btw: Gedekt €2, Automatisch €2,50, AI-assistent €3. Op de 1e van de maand tellen de medewerkers die dan actief zijn.</p>`,
      },
      {
        heading: "Betalen",
        html: `<p>De eerste maand is gratis. Ga naar <span class="ui">Instellingen</span> → <span class="ui">Abonnement</span>, kies een plan en klik op <span class="ui">Betalen</span> (bijvoorbeeld met iDEAL). Je betaalt eerst de dagen tot de volgende 1e; daarna gaat het elke 1e vanzelf.</p>`,
      },
      {
        heading: "Van plan wisselen",
        html: `<p>Klik op een ander plan en kies <span class="ui">Plan wijzigen</span>. Het gaat meteen in; het verschil wordt verrekend op de volgende 1e.</p>`,
      },
      {
        heading: "Opzeggen en niet betalen",
        html: `<p>Met <span class="ui">Abonnement opzeggen</span> blijft alles werken tot de betaalde datum. Daarna, of als een betaling meer dan 7 dagen mislukt, kun je alles nog bekijken maar niets meer wijzigen.</p>`,
      },
    ],
    related: ["support"],
  },
  {
    id: "support",
    slug: "hulp-en-support",
    category: "account",
    title: "Hulp vragen, een fout melden of een eigen functie aanvragen",
    description: "Waar je terechtkunt als je iets niet kunt vinden, iets niet werkt of je een functie mist.",
    path: ["Instellingen", "Hulp"],
    sections: [
      {
        heading: "Eerst zoeken",
        html: `<p>Onder <span class="ui">Instellingen</span> → <span class="ui">Hulp</span> zoek je in deze handleiding en start je de <span class="ui">Aan de slag</span>-stappen opnieuw.</p>`,
      },
      {
        heading: "Een vraag, fout of eigen functie",
        html: `<p>Naast de zoekbalk stel je een vraag, meld je een probleem of kies je <span class="ui">Eigen functie</span>: beschrijf een functie, pagina of look die je mist, en wij bouwen die voor jullie zaak. Antwoord op vragen komt per e-mail.</p>`,
      },
    ],
    related: ["setup", "billing"],
  },

  // ─── Voor medewerkers ─────────────────────────────────────────────────────
  {
    id: "install-app",
    slug: "app-installeren",
    category: "employee",
    title: "De app installeren en meldingen aanzetten",
    description: "Je account activeren, Gedekt op je beginscherm zetten en kiezen welke meldingen je krijgt.",
    sections: [
      {
        heading: "Je account activeren",
        html: `<p>Je krijgt een e-mail met een link en een tijdelijk wachtwoord. Activeer je account en kies bij het eerste inloggen je eigen wachtwoord. Had je al een Gedekt-inlog, dan log je daarmee in en accepteer je de uitnodiging.</p>`,
      },
      {
        heading: "Op je beginscherm zetten",
        html: `<ul>
<li><strong>iPhone</strong>: open app.gedekt.com in Safari, tik op het deelicoon en kies <em>Zet op beginscherm</em>.</li>
<li><strong>Android</strong>: open app.gedekt.com in Chrome, open het menu en kies <em>App installeren</em> of <em>Toevoegen aan startscherm</em>.</li>
</ul>`,
      },
      {
        heading: "Meldingen, taal en weergave",
        html: `<p>Onder <span class="ui">Meer</span> → <span class="ui">Instellingen</span> zet je <span class="ui">Pushmeldingen</span> aan en kies je per soort bericht <span class="ui">Uit</span>, <span class="ui">In de app</span> of <span class="ui">App + melding</span>. Daar staan ook <span class="ui">Taal</span> en <span class="ui">Donkere modus</span>.</p>`,
      },
    ],
    related: ["give-availability", "view-schedule"],
  },
  {
    id: "give-availability",
    slug: "beschikbaarheid-doorgeven",
    category: "employee",
    title: "Je beschikbaarheid doorgeven",
    description: "Je vaste week instellen, één week anders invullen en aangeven hoeveel dagen je wilt werken.",
    path: ["Beschikbaar"],
    sections: [
      {
        heading: "Je vaste week",
        html: `<p>Tik onderin op <span class="ui">Beschikbaar</span>. <span class="ui">Vaste week</span> geldt elke week. Per dag vul je, afhankelijk van je zaak, een tijd in, vink je diensten aan of tik je de afdeling aan (één keer is kan, twee keer is liever). Zet ook hoeveel dagen je maximaal wilt werken.</p>`,
      },
      {
        heading: "Eén week anders",
        html: `<p>Tik op <span class="ui">Tik voor per week</span>, kies de week en pas alleen die aan. Je vaste week blijft staan.</p>`,
      },
      {
        heading: "Vergeet niet op te slaan",
        html: `<p>Onderaan verschijnt <span class="ui">Nog niet opgeslagen</span>: tik op <span class="ui">Opslaan</span>.</p>`,
      },
      {
        heading: "Vergrendelde week",
        html: `<p>Een gepubliceerde of vergrendelde week kun je alleen bekijken. Kun je toch niet, ruil dan je dienst of overleg met je leidinggevende.</p>`,
      },
    ],
    related: ["view-schedule", "request-leave"],
  },
  {
    id: "view-schedule",
    slug: "rooster-bekijken",
    category: "employee",
    title: "Je rooster bekijken en in je agenda zetten",
    description: "Je volgende dienst, je week of maand, wie er nog meer werkt, en je diensten in je eigen agenda.",
    path: ["Rooster"],
    sections: [
      {
        heading: "Je rooster",
        html: `<p><span class="ui">Rooster</span> opent met je volgende dienst en met wie je werkt. Daaronder <span class="ui">Deze week</span> en <span class="ui">Komende diensten</span>. Tik op de titel om tussen week en <span class="ui">Maand</span> te wisselen. Je ziet alleen gepubliceerde weken. Tik op een dienst voor de details en de notitie.</p>`,
      },
      {
        heading: "In je eigen agenda",
        html: `<p>Kies onder <span class="ui">Meer</span> → <span class="ui">Instellingen</span> bij <span class="ui">Agenda</span> voor <span class="ui">Google</span>, <span class="ui">Apple</span> of <span class="ui">Link kopiëren</span>. Je diensten blijven daarna vanzelf bijgewerkt.</p>`,
      },
    ],
    related: ["swap-shift", "give-availability"],
  },
  {
    id: "swap-shift",
    slug: "dienst-ruilen",
    category: "employee",
    title: "Een dienst ruilen of weggeven",
    description: "Een dienst die je niet kunt werken ruilen of weggeven, aan een collega of aan iedereen.",
    path: ["Ruilen"],
    sections: [
      {
        heading: "Zo doe je dat",
        html: `<ol>
<li>Tik op je dienst op <span class="ui">Rooster</span>, of kies onder <span class="ui">Ruilen</span> <span class="ui">Dienst ruilen of weggeven</span>.</li>
<li>Kies <span class="ui">Ruilen</span> of <span class="ui">Weggeven</span>.</li>
<li>Kies een collega of <span class="ui">Open voor iedereen</span>. Bij ruilen met een collega kies je ook de dienst die je terug wilt.</li>
<li>Voeg eventueel een opmerking toe en tik op <span class="ui">Bevestigen</span>.</li>
</ol>`,
      },
      {
        heading: "Daarna",
        html: `<p>Tot het rond is, blijft de dienst van jou. Onder <span class="ui">Ruilen</span> → <span class="ui">Mijn verzoeken</span> zie je de stand en kun je <span class="ui">Intrekken</span>.</p>`,
      },
    ],
    related: ["claim-shift", "report-sick"],
  },
  {
    id: "claim-shift",
    slug: "open-dienst-claimen",
    category: "employee",
    title: "Een open dienst oppakken",
    description: "Extra werken door een open dienst aan te vragen of een dienst van een collega over te nemen.",
    path: ["Ruilen"],
    sections: [
      {
        heading: "Open diensten",
        html: `<p>Tik onder <span class="ui">Ruilen</span> op <span class="ui">Open</span>, tik op een dienst en kies <span class="ui">Aanvragen</span>. Lees een eventuele waarschuwing eerst.</p>`,
      },
      {
        heading: "Diensten van collega's",
        html: `<p>Onder <span class="ui">Aangeboden</span> zie je wat collega's weggeven of willen ruilen. Kies <span class="ui">Overnemen</span>. Soms is de dienst meteen van jou, soms keurt je leidinggevende hem eerst goed.</p>`,
      },
    ],
    related: ["swap-shift", "view-schedule"],
  },
  {
    id: "report-sick",
    slug: "ziek-melden",
    category: "employee",
    title: "Je ziek melden",
    description: "Je ziek melden voor een dienst of een periode, zodat je leidinggevende het meteen weet.",
    path: ["Meer", "Verlof & ziek"],
    sections: [
      {
        heading: "Voor één dienst",
        html: `<p>Tik op <span class="ui">Rooster</span> op de dienst en kies <span class="ui">Ziek melden</span>.</p>`,
      },
      {
        heading: "Voor meer dagen",
        html: `<p>Ga naar <span class="ui">Meer</span> → <span class="ui">Verlof & ziek</span> (of <span class="ui">Ziek melden</span>), kies <span class="ui">Ziek melden</span> en vul de eerste en laatste dag in. Al je diensten in die periode komen vrij.</p>
<p class="tip">Heeft je zaak afgesproken dat je ook even belt? Doe dat dan ook.</p>`,
      },
    ],
    related: ["swap-shift", "request-leave"],
  },
  {
    id: "request-leave",
    slug: "vakantie-aanvragen",
    category: "employee",
    title: "Vakantie aanvragen",
    description: "Vrij vragen via de app, de status volgen en zien hoeveel vakantiedagen je nog hebt.",
    path: ["Meer", "Verlof & ziek"],
    sections: [
      {
        heading: "Een aanvraag doen",
        html: `<ol>
<li>Ga naar <span class="ui">Meer</span> → <span class="ui">Verlof & ziek</span>.</li>
<li>Kies bij <span class="ui">Nieuwe aanvraag</span> <span class="ui">Van</span> en <span class="ui">Tot en met</span>, eventueel met een bericht.</li>
<li>Tik op <span class="ui">Aanvragen</span>.</li>
</ol>
<p>Onder <span class="ui">Mijn aanvragen</span> zie je de stand. Zolang die openstaat kun je <span class="ui">Intrekken</span>.</p>`,
      },
    ],
    related: ["give-availability", "report-sick"],
  },
  {
    id: "clock-in-out",
    slug: "in-en-uitklokken",
    category: "employee",
    title: "In- en uitklokken",
    description: "Klokken op de klokpaal of op je telefoon, en wat je doet als je vergat te klokken.",
    sections: [
      {
        heading: "Op de klokpaal",
        html: `<p>Tik op je naam en kies inklokken, en aan het eind uitklokken. Beantwoord de vragen als die komen.</p>`,
      },
      {
        heading: "Op je telefoon",
        html: `<p>Staat dat aan, dan tik je onderin op <span class="ui">Klokken</span> en daarna op <span class="ui">Inklokken</span> of <span class="ui">Uitklokken</span>. Je zaak bepaalt hoe de tijd wordt afgerond; dat staat op het scherm.</p>`,
      },
      {
        heading: "Vergeten te klokken?",
        html: `<p>Vraag een correctie aan. Zie <a href="/handleiding/uren-en-correcties">Je uren bekijken en een correctie aanvragen</a>.</p>`,
      },
    ],
    related: ["hours-corrections", "view-schedule"],
  },
  {
    id: "hours-corrections",
    slug: "uren-en-correcties",
    category: "employee",
    title: "Je uren bekijken en een correctie aanvragen",
    description: "Je gewerkte uren per week of maand zien en een correctie aanvragen als er iets niet klopt.",
    sections: [
      {
        heading: "Je uren",
        html: `<p>Ze staan onder <span class="ui">Klokken</span> onderin, of onder <span class="ui">Uren</span> als je zaak niet met de telefoon klokt. Tik op de titel om tussen week en maand te wisselen.</p>`,
      },
      {
        heading: "Een correctie aanvragen",
        html: `<p>Tik op de dienst en vul de juiste tijden in. Werkte je zonder dienst of vergat je in te klokken, kies dan <span class="ui">Gewerkt zonder dienst of vergeten in te klokken? Stel hier je uren in</span>. Zolang de correctie openstaat kun je haar <span class="ui">Intrekken</span>.</p>`,
      },
    ],
    related: ["clock-in-out"],
  },
  {
    id: "employee-checklists",
    slug: "checklist-invullen",
    category: "employee",
    title: "Een checklist afvinken",
    description: "Taken voor het openen of sluiten afvinken en de checklist verzenden.",
    path: ["Checklist"],
    sections: [
      {
        heading: "Zo werkt het",
        html: `<p>Tik onderin op <span class="ui">Checklist</span>, of onder <span class="ui">Meer</span> als je uren in de app staan. Kies <span class="ui">Start</span>, vink de taken af, voeg eventueel een notitie toe en tik op <span class="ui">Checklist verzenden</span>. <span class="ui">Eenmalige taken</span> voor jou staan er ook.</p>`,
      },
    ],
    related: ["clock-in-out"],
  },
  {
    id: "gedekt-ai",
    slug: "gedekt-ai",
    category: "account",
    title: "Gedekt AI: vragen stellen over je rooster, uren en personeel",
    description: "Stel een vraag over je rooster, personeel, uren of verzoeken, of vraag hoe je iets doet. Gedekt AI geeft antwoord, maar wijzigt niets.",
    path: ["Gedekt AI"],
    plan: "business",
    sections: [
      {
        heading: "Wat kun je vragen?",
        html: `<p>Gedekt AI is een assistent voor beheerders, ingebouwd in de app. Hij kent de gegevens van jouw zaak en de handleiding van Gedekt. Je kunt hem twee soorten vragen stellen:</p>
<ul>
<li><strong>Over je eigen gegevens</strong>: rooster, medewerkers, uren, beschikbaarheid en openstaande verzoeken. Bijvoorbeeld <em>Wie staat er morgen ingeroosterd?</em>, <em>Is er nu iemand ingeklokt?</em> of <em>Zijn er openstaande verzoeken om te bekijken?</em></li>
<li><strong>Hoe doe ik...?</strong> Bijvoorbeeld <em>Hoe keur ik een ruilverzoek goed?</em>. Hij zoekt het antwoord op in de handleiding.</li>
</ul>`,
      },
      {
        heading: "Gedekt AI openen",
        html: `<ol>
<li>Tik op de ronde knop rechtsonder in de app (<span class="ui">Gedekt AI openen</span>).</li>
<li>Kies een van de voorbeeldvragen, of typ je eigen vraag bij <span class="ui">Stel een vraag…</span>.</li>
<li>Met de duimpjes bij een antwoord laat je weten of het klopte. Met <span class="ui">Gesprek wissen</span> begin je opnieuw.</li>
</ol>`,
      },
      {
        heading: "Wat doet hij niet?",
        html: `<p>Gedekt AI kan vragen beantwoorden, maar kan niets voor je wijzigen: hij past geen rooster, medewerker of instelling aan. Vraag je dat toch, dan wijst hij je de pagina in de app waar je het zelf doet.</p>
<p>Hij beantwoordt alleen vragen over Gedekt en over jouw eigen gegevens. Weet hij iets niet, dan zegt hij dat, in plaats van te gokken. Controleer belangrijke aantallen of afspraken altijd even op de pagina zelf.</p>`,
      },
      {
        heading: "Zie je de knop niet?",
        html: `<p>Gedekt AI zit alleen in het AI-assistent-abonnement en wordt per zaak aangezet. Zie je de knop niet, dan is hij voor jullie zaak nog niet aan. <a href="/contact">Neem contact met ons op</a>, dan kijken we ernaar.</p>`,
      },
    ],
    related: ["swaps-claims", "view-schedule"],
  },
];

export const nlManual: ManualArticle[] = articles.map((a) => ({ ...a, lang: "nl" }));

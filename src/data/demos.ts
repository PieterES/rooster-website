// Demo pages under /hoe-het-werkt/<slug> and /en/how-it-works/<slug>.
// Each page plays one or more live scenes of the app (src/scripts/ring-scenes/sky-*.ts, in ScenePlayer.astro).

type Text = { nl: string; en: string };

export interface Demo {
  slug: Text;
  /** Scene ids (see loaders in ring-scenes/engine.ts). Phones stand side by side and play one after the other. */
  scenes: { id: string; caption?: Text }[];
  device: "desktop" | "phone";
  title: Text;
  menuLabel: Text;
  lede: Text;
  steps: Text[];
}

export const demos: Demo[] = [
  {
    slug: { nl: "rooster-maken", en: "creating-a-schedule" },
    scenes: [{ id: "sky-automatisch" }],
    device: "desktop",
    menuLabel: { nl: "Rooster maken", en: "Creating a schedule" },
    title: { nl: "Een volledig rooster in een paar klikken.", en: "A complete schedule in a few clicks." },
    lede: {
      nl: "Vaste krachten staan er al op. Kies Genereren en de roostermotor vult de rest op basis van beschikbaarheid, functie en contracturen. Pas je daarna iets aan, dan ziet je team het pas als je publiceert, en krijgen alleen de mensen die het raakt een melding.",
      en: "Your regulars are already on it. Choose Generate and the scheduling engine fills the rest based on availability, function and contract hours. Change something afterwards and your team only sees it when you publish, and only the people it affects get a message.",
    },
    steps: [
      { nl: "Een nieuwe week, met je vaste krachten er al op", en: "A new week, with your regulars already on it" },
      { nl: "Genereren vult de rest. Schuiven kan daarna altijd nog", en: "Generate fills the rest. You can still move things around afterwards" },
      { nl: "Publiceren, en je team krijgt bericht", en: "Publish, and your team hears about it" },
    ],
  },
  {
    slug: { nl: "vandaag", en: "today" },
    scenes: [{ id: "sky-vandaag" }],
    device: "desktop",
    menuLabel: { nl: "Vandaag in één oogopslag", en: "Today at a glance" },
    title: { nl: "In tien seconden weet je of vandaag loopt.", en: "Know in ten seconds whether today is on track." },
    lede: {
      nl: "Wie er nu werkt, wie nog komt en wat er open staat. Een tijdlijn met wie is ingeklokt, de bezetting van deze week per dag, en wat er op je wacht.",
      en: "Who is working now, who is still to come and what is open. A timeline of who has clocked in, this week's cover per day, and what is waiting for you.",
    },
    steps: [
      { nl: "Eén zin en één cijfer: hoe je er vandaag voor staat", en: "One sentence and one number: how today stands" },
      { nl: "Keur een verzoek goed en de open plek is gevuld", en: "Approve a request and the open spot is filled" },
      { nl: "De tijdlijn: wie werkt, wie nog komt en wie klaar is", en: "The timeline: who is working, who is still to come and who is done" },
    ],
  },
  {
    slug: { nl: "afdelingen-en-functies", en: "departments-and-functions" },
    scenes: [{ id: "sky-afdelingen" }],
    device: "desktop",
    menuLabel: { nl: "Afdelingen & functies", en: "Departments & functions" },
    title: { nl: "Je zaak zoals hij echt werkt.", en: "Your business the way it really works." },
    lede: {
      nl: "Afdelingen met een eigen kleur, functies als vakken in elkaar: wie in het buitenste vak staat, kan ook het werk daarbinnen doen. Geef een functie \"Mag roosteren\" en je chef maakt zelf het rooster voor de keuken. Locaties erbij als je op meer plekken werkt.",
      en: "Departments with their own colour, functions as boxes in each other: whoever is in the outer box can also do the work inside it. Give a function \"Can build schedules\" and your head chef makes the kitchen schedule. Add locations if you work in more than one place.",
    },
    steps: [
      { nl: "Afdelingen, kleuren en functies", en: "Departments, colours and functions" },
      { nl: "\"Mag roosteren\": het rooster maken overlaten aan je chef", en: "\"Can build schedules\": leave the schedule to your head chef" },
      { nl: "Locaties, zoals een terras", en: "Locations, such as a terrace" },
    ],
  },
  {
    slug: { nl: "medewerkers", en: "employees" },
    scenes: [{ id: "sky-team" }],
    device: "desktop",
    menuLabel: { nl: "Je team", en: "Your team" },
    title: { nl: "Je hele team in één overzicht.", en: "Your whole team in one overview." },
    lede: {
      nl: "Per afdeling zie je ieders functie, contracturen en hoeveel uur ze deze week staan. Klik op iemand voor de contactgegevens, wanneer diegene meestal kan en de diensten van deze week.",
      en: "Per department you see everyone's function, contract hours and how many hours they have this week. Click someone for their contact details, when they can usually work and this week's shifts.",
    },
    steps: [
      { nl: "Per afdeling: functie, contract en uren deze week", en: "Per department: function, contract and hours this week" },
      { nl: "Klik op iemand: bellen, mailen of het profiel openen", en: "Click someone: call, mail or open the profile" },
      { nl: "Wanneer iemand meestal kan, en de diensten van deze week", en: "When someone can usually work, and this week's shifts" },
    ],
  },
  {
    slug: { nl: "vaste-diensten", en: "fixed-shifts" },
    scenes: [{ id: "sky-vast" }],
    device: "desktop",
    menuLabel: { nl: "Diensten & vaste diensten", en: "Shifts & fixed shifts" },
    title: { nl: "Eén keer instellen. Elke week vult zichzelf.", en: "Set it up once. Every week fills itself." },
    lede: {
      nl: "Elke dienst heeft tijden, een minimale functie en de dagen waarop hij draait, bijvoorbeeld geen late dienst op maandag. Markeer een sluitdienst, zet een dag dicht, en maak een dienst vast voor je vaste kracht: elke nieuwe week begint zo vanzelf.",
      en: "Every shift has times, a minimum function and the days it runs, for example no late shift on Mondays. Mark a closing shift, close a day, and make a shift fixed for your regular: every new week starts that way by itself.",
    },
    steps: [
      { nl: "Dagen per dienst (ma–zo) en een sluitdienst", en: "Days per shift (Mon–Sun) and a closing shift" },
      { nl: "Een dag gesloten, met één klik weer open", en: "A day closed, reopened in one click" },
      { nl: "Een vaste dienst met een slotje: elke week weer ingepland", en: "A fixed shift with a lock: scheduled again every week" },
    ],
  },
  {
    slug: { nl: "claims-en-ruilverzoeken", en: "claims-and-swaps" },
    scenes: [{ id: "sky-verzoeken" }],
    device: "desktop",
    menuLabel: { nl: "Verzoeken", en: "Requests" },
    title: { nl: "Eén inbox in plaats van vier pagina's.", en: "One inbox instead of four pages." },
    lede: {
      nl: "Claims, ruilverzoeken, vakantie en urencorrecties komen op één plek binnen. Filter met één klik, zie meteen of een functie past of iemand over zijn uren gaat, en keur goed, met een opmerking als je wilt.",
      en: "Claims, swaps, leave and hours corrections arrive in one place. Filter in one click, see straight away whether a function fits or someone goes over their hours, and approve, with a note if you like.",
    },
    steps: [
      { nl: "Een claim: je ziet wie er die dag staat en hoeveel uur diegene maakt", en: "A claim: you see who is on that day and how many hours they make" },
      { nl: "Verlof: je ziet meteen welke diensten open komen", en: "Time off: you see right away which shifts open up" },
      { nl: "Een urencorrectie: wat de klok zegt naast wat je medewerker zegt", en: "An hours correction: what the clock says next to what your employee says" },
    ],
  },
  {
    slug: { nl: "uren-en-loonkosten", en: "hours-and-labour-cost" },
    scenes: [{ id: "sky-uren" }],
    device: "desktop",
    menuLabel: { nl: "Uren & loonkosten", en: "Hours & labour cost" },
    title: { nl: "Uren die kloppen, en weten wat je personeel kost.", en: "Hours that add up, and knowing what your staff cost." },
    lede: {
      nl: "Per dag gepland naast geklokt: op tijd, te laat of niet gekomen. Klik een dienst open voor de kloktijden en wat iemand bij het uitklokken invulde. Correcties keur je goed in de inbox, en het rapport toont uren en loonkosten per medewerker, met export naar PDF, Excel of je salarisadministratie.",
      en: "Per day, planned next to clocked: on time, late or a no-show. Open a shift for the clock times and what someone filled in when clocking out. Approve corrections in the inbox, and the report shows hours and labour cost per employee, with export to PDF, Excel or your payroll.",
    },
    steps: [
      { nl: "Per dag wie er werkte, en wat er niet klopt", en: "Per day who worked, and what is off" },
      { nl: "Een urencorrectie goedkeuren met één klik", en: "Approve an hours correction in one click" },
      { nl: "Rapport per maand, met export", en: "Monthly report, with export" },
    ],
  },
  {
    slug: { nl: "medewerkers-app", en: "staff-app" },
    scenes: [
      { id: "sky-rooster", caption: { nl: "Rooster bekijken", en: "Check the schedule" } },
      { id: "sky-beschikbaar", caption: { nl: "Beschikbaarheid doorgeven", en: "Share availability" } },
      { id: "sky-ruilen", caption: { nl: "Open diensten en ruilen", en: "Open shifts and swaps" } },
      { id: "sky-klokken", caption: { nl: "In- en uitklokken", en: "Clock in and out" } },
    ],
    device: "phone",
    menuLabel: { nl: "De app voor je team", en: "The app for your team" },
    title: { nl: "Je team regelt het zelf. Op hun telefoon.", en: "Your team handles it. On their phone." },
    lede: {
      nl: "Geen uitleg nodig: medewerkers zien hun diensten en de briefing, zetten hun rooster in hun eigen agenda, geven door wanneer ze kunnen, pakken open diensten, ruilen met een collega, vragen vrij en klokken in en uit — zonder appjes naar de manager.",
      en: "No training needed: staff see their shifts and the briefing, put their schedule in their own calendar, share when they can work, pick up open shifts, swap with a colleague, ask for time off and clock in and out — without texting the manager.",
    },
    steps: [
      { nl: "Je volgende dienst, je week en met wie je werkt", en: "Your next shift, your week and who you work with" },
      { nl: "Eén tik: kan. Twee tikken: liever. En maximaal aantal dagen.", en: "One tap: can. Two taps: prefer. And a maximum number of days." },
      { nl: "Een open dienst aanvragen, of je eigen dienst ruilen of weggeven", en: "Request an open shift, or swap or give away your own" },
      { nl: "Inklokken, en uitklokken met je pauze en maaltijd", en: "Clock in, and clock out with your break and meal" },
    ],
  },
  {
    slug: { nl: "eigen-functie-aanvragen", en: "request-a-feature" },
    scenes: [
      { id: "sky-wens-pagina", caption: { nl: "Een eigen pagina", en: "Your own page" } },
      { id: "sky-wens-look", caption: { nl: "Een eigen look", en: "Your own look" } },
      { id: "sky-wens-weer", caption: { nl: "Weer bij elke dienst", en: "Weather on every shift" } },
    ],
    device: "phone",
    menuLabel: { nl: "Zelf iets laten bouwen", en: "Have something built" },
    title: { nl: "Beschrijf wat je wilt. Even later staat het in je app.", en: "Describe what you want. Shortly after, it's in your app." },
    lede: {
      nl: "Mis je een overzicht, een extra vraag bij het uitklokken of je eigen kleuren? Je beschrijft het in de app, onder Hulp. Het wordt voor jullie zaak gebouwd, je krijgt een melding en het staat in je app. Drie voorbeelden van zo'n aanvraag.",
      en: "Missing an overview, an extra question when clocking out or your own colours? You describe it in the app, under Help. It's built for your business, you get a notification and it's in your app. Three examples of such a request.",
    },
    steps: [
      { nl: "Open Hulp, kies Eigen functie en beschrijf wat je wilt", en: "Open Help, choose Own feature and describe what you want" },
      { nl: "Versturen: het wordt voor jullie zaak gebouwd", en: "Send: it's built for your business" },
      { nl: "Je krijgt een melding en het staat in je app", en: "You get a notification and it's in your app" },
    ],
  },
];

export const demoHref = (demo: Demo, lang: "nl" | "en") =>
  lang === "nl" ? `/hoe-het-werkt/${demo.slug.nl}` : `/en/how-it-works/${demo.slug.en}`;

export const demoBySlug = (slug: string, lang: "nl" | "en") => demos.find((d) => d.slug[lang] === slug);

# Google Search campaign, January 2027

Live in Google Ads since 1 January 2027 as "Zoeken horeca rooster" (campaign id 24695381506), with ad groups 1 and 2.
It was made with `scripts/ads-api/ads.py` from the files in `scripts/ads-api/changes/`; this page describes the account
as it is, so change both together. Every headline is at most 30 characters and every description at most 90
(checked). Prices as on `/prijzen`; change them here when they change there. Competitor prices were read on their own
pricing pages on 1 January 2027; read them again before using a number in an ad or on a page.

## Settings

| Setting | Value | Why |
|---|---|---|
| Campaign type | Search only | No Display, no Performance Max: they spend a small budget on views, not on buyers |
| Networks | Search partners off, Display off | Same |
| Location | Netherlands, "Presence" (not "Presence or interest") | Only people who are here |
| Language | Dutch and English | Dutch searches from browsers set to English |
| Bidding | Maximize clicks with a bid limit of €1,50. Look at the search terms after a week | Automatic bidding on sign-ups needs about 15 conversions in 30 days |
| Budget | €4 a day | Performance Max has €7, together €11 a day: the goal is €400 spent in the account by 30 January 2027 |
| Match types | Exact and phrase only | Broad match finds school timetables and grills |
| AI Max, automatically created text | Off | They rewrite the ads and send clicks to other pages |
| Auto-applied recommendations | None set | |
| Schedule | All hours for now. Monday to Friday 8:00 to 18:00 and Sunday evening, after two weeks of data | Owners make the schedule on Sunday |
| Conversions | "Proefaanmelding" (a trial created) primary. "Klik naar aanmelden" (a click to the sign-up page) secondary, watch only | The site also sends `signup_start` and `whatsapp_click`, but no conversion action counts them |

## Ad group 1 (live): horeca rooster app → `https://gedekt.com/`

Keywords: `[rooster app horeca]` `[horeca rooster app]` `[roosterprogramma horeca]` `[horeca rooster systeem]`
`[roostersysteem horeca]` `[roostermaker horeca]` `[horeca rooster software]` `"rooster app horeca"`
`"roosterprogramma horeca"` `"horeca rooster maken"`

Headlines (pin the first to position 1):

1. Rooster app voor de horeca
2. Roosterprogramma horeca
3. €2 per medewerker per maand
4. Eerste maand gratis
5. Zonder betaalgegevens starten
6. Maandelijks opzegbaar
7. Rooster, uren en ruilen
8. Je team ziet het in de app
9. Beschikbaarheid in één app
10. Klokken via telefoon of kiosk
11. Gedekt: simpel roosteren
12. Weg met Excel en groepsapps
13. Voor café, bar en restaurant

Descriptions:

1. Maak het weekrooster en deel het met je team. Ruilen, verlof en uren in dezelfde app.
2. Vanaf €2 per medewerker per maand. Eerste maand gratis, zonder betaalgegevens.
3. Gebouwd voor de horeca: afdelingen, functies, vaste diensten en oproepkrachten.
4. Je team geeft beschikbaarheid door in de app. Jij ziet meteen wie er kan en wie past.

## Ad group 2 (live): personeelsplanning horeca → `https://gedekt.com/personeelsplanning/`

Keywords: `[personeelsplanning horeca]` `[personeelsplanning horeca app]` `[personeelsplanning software horeca]`
`[personeelsplanning restaurant]` `"personeelsplanning horeca"`

Headlines: "Personeelsplanning horeca" pinned first, then 3 to 13 of ad group 1, plus:

- 120 medewerkers? €240 p.m.
- Meerdere locaties, één account

Descriptions 1, 2, 4 of ad group 1, plus:

- Ook voor grote teams: 120 medewerkers voor €240 per maand, meerdere locaties erbij.

## Ad group 3 (not made yet): urenregistratie horeca → `https://gedekt.com/urenregistratie-horeca/`

Start this one only after 1 and 2 have run for a month: the page is a guide, not a sales page.

Keywords: `[urenregistratie horeca]` `[urenregistratie app horeca]` `[tijdregistratie horeca]` `[prikklok horeca]`

Headlines: "Urenregistratie voor de horeca" pinned first, "Klokken via telefoon of kiosk", then 3 to 6 of ad group 1.

Description: Je team klokt in via telefoon of kiosk. De gewerkte uren staan klaar om goed te keuren.

## Ad group 4 (not made yet): overstappen (needs its own page first)

Eitje's own pricing page says €4 per team member plus €1 for clocking from 1 March 2027. Build `/eitje-alternatief` with
a fair comparison before turning this on, and do not put a competitor's name in the ad text: Google may refuse it and
the owner of the name can complain.

Keywords: `[eitje alternatief]` `[eitje prijs]` `[eitje kosten]` `[shiftbase alternatief]` `[shiftbase kosten]`
`[l1nda alternatief]` `[dyflexis alternatief]`

Headlines: "Overstappen van je roosterapp?", "€2 per medewerker per maand", "Eerste maand gratis",
"Maandelijks opzegbaar", "Rooster, uren en ruilen".

## Automatic scheduling

Headline "Automatisch roosteren: €2,50" and description "Laat het weekrooster automatisch vullen op beschikbaarheid,
functie en contracturen." are ready, but the free month does not include automatic scheduling today. Use them only when
the trial has it, or the visitor gets a trial without the thing the ad promised.

## Sitelinks and callouts (campaign level)

| Sitelink | Goes to |
|---|---|
| Prijzen vanaf €2 ("Per medewerker per maand." / "Maandelijks opzegbaar.") | `/prijzen/` |
| Probeer een maand gratis | `/aanmelden/` |
| Zo werkt het | `/hoe-het-werkt/` |
| App voor je medewerkers | `/hoe-het-werkt/rooster-maken/` |

The sitelinks are shared with the Performance Max campaign: a change to one shows in both.

Callouts: Eerste maand gratis, Zonder betaalgegevens, Maandelijks opzegbaar, Rooster, uren en ruilen

## Negative keywords (campaign level, phrase match)

School and study: zermelo, school, onderwijs, les, lesrooster, klas, student, hogeschool, universiteit, hu, uu, vu, uva

Other sectors and employers: zorg, ziekenhuis, albert heijn, ah, jumbo, ns, trein

Job seekers and existing users: vacature, vacatures, baan, salaris, inloggen, login, app store

Other software: afas

Templates: excel, word, whatsapp, template, voorbeeld, download, printen

The other "rooster": bbq, grill, oven, barbecue, afvoer, putje, ventilatie, vloer, airfryer, koken, bakken

Other: betekenis, engels, tv, sport, voetbal

Not in the account: "gratis". The ads promise a free first month; add it if the people looking for a free tool convert
badly.

## Not claimed, and why

- "Goedkoopste": Tiemdo (€1 and €2) and Snelplan (€1,99) cost the same or less.
- Numbers of customers or reviews: there are none on the site yet.

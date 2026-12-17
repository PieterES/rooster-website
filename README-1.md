ds# The Gedekt website in the look of the app

Design for gedekt.com (repo `rooster-website`, Astro 6 + Tailwind 4). Nothing in that repo has been changed yet. Build it there with the existing components, data files and routes; this folder is the picture to match.

- **Pages:** open any `.html` here in a browser. They are responsive and the live parts work.
- **Pictures:** `png/desktop` (1440 wide) and `png/telefoon` (390 wide, at double size).
- **Styles:** `site.css` holds the exact sizes, colours and spacing. Take the values from it; split it over the components as you like.
- **Canvas:** https://claude.ai/artifact/QdwW5a9YfTRqz9bRCVfJQn (private to the owner until shared).
- **Source:** `node build.mjs` writes the pages again from one file.

## Which page is which

| Design | Route | Component now |
|---|---|---|
| `index.html` | `/` | `HomeHero`, `LiveDashboard`, `ChaosToOrder`, `FeatureRing` |
| `prijzen.html` | `/prijzen` | `PricingCard`, `PricingChat`, `PricingFeature` |
| `hoe-het-werkt.html` | `/hoe-het-werkt` | page file, `FeatureCard` |
| `product-tour.html` | `/product-tour` | page file, `DemoVideo` |
| `contact.html` | `/contact`, with `#verhaal` | `ContactPage`, `ContactStory`, `ContactChat` |
| `aanmelden.html` | `/aanmelden` | `SignupForm`, `SignupPreview` |
| `handleiding.html` | `/handleiding` | `HelpHub`, `ManualSearch` |
| `artikel.html` | `/handleiding/<slug>` | `ManualArticlePage` |
| `gids.html` | `/<slug>` (guides) | `GuidePage` |
| `landingspagina.html` | `/<slug>` (landing pages) | `LandingPage` |
| `demo.html` | `/hoe-het-werkt/<slug>` | `DemoPage`, `VideoPlayer` |
| `privacy.html` | `/privacy`, `/voorwaarden` | `PrivacyContent`, `TermsContent` |
| `404.html` | 404 | `404.astro` |
| `onderdelen.html` | | colours, type, buttons, fields, `ConsentBanner`, phone menu, WhatsApp button |

The English pages use the same layouts.

## The idea

Every page is one evening. It opens in the light of the hour before service (`.sky`) and ends after closing time (`.night`), where the last call to action and the footer sit. Between the two the ground is plain `#e6ebe4`.

## Rules

1. **Amber means that somebody is needed:** an open shift, an error, the full stop after a title, the play button and the arrow on the main button. Nothing else is amber.
2. **Green means covered.** Dark green is working or done, light green is still to come or chosen.
3. **One green panel on a page,** for the thing that matters most there. Home has the request panel and, at the top, the open shift.
4. **Newsreader for titles, Hanken Grotesk for everything else.** Times, prices and other large numbers are thin Hanken, never the serif. Host both fonts yourself with `@fontsource-variable`; the Google link here is only for the preview. Hanken replaces Libre Franklin.
5. **Titles take at most two lines on a laptop.** Two long page titles take three.
6. **Pictures are the app itself:** screens, the dial, the ticket, the dots. No photographs, illustrations, 3D or emoji.
7. **No labels above titles, no numbered steps, no icon cards.** Lists are rows in one card.
8. Corners: cards 28px, fields 14px, buttons and chips fully round. Shadows only under phones, screens and tickets.

## The parts that react

- **Home, the evening.** "Zet in" fills the open shift. The dial goes to 9/9, the lane gets the person, the ticket and Friday lose their amber. It is three radio buttons and CSS `:has()`, so it works without script. See `png/desktop/01-home-dienst-gevuld.png`.
- **Home, two sides.** The chips switch the screen, also with radio buttons.
- **Price.** The slider fills one dot per employee and changes the amount: €2 on Home, €2.50 on Prijzen. Let it follow the chosen plan if that is easy.
- **Aanmelden.** The ticket takes over the name of the business, the person and the plan while you type.
- Moving parts stop under `prefers-reduced-motion`.

## Keep as it is

- All routes, the NL/EN pairs, hreflang, structured data, the sitemap, Pagefind, the consent logic, the sign-up request and its fields.
- The texts in the data files. Where a sentence here differs slightly from the live site, **the live site wins**. The guide and the legal pages show only the first part of their text.

These texts are new and still need the owner's approval:

- Home: the titles "Je team tikt, jij beslist", "Mis je iets? Beschrijf het" and "Je betaalt per medewerker", with the sentences beside them, and all texts in the evening at the top.
- Hoe het werkt: "Bekijk het in het echt", and the line about the dots under the team.
- Product tour: "Aanvragen zonder appen".
- Aanmelden: the ticket, and "Liever eerst een demo?".

## Still to do

- **Screens of the app.** `img/` holds stills of the new app with demo data. The demo videos still show the old look: record them again with `npm run record:demos` once the new app is live.
- **The phone story in the current hero** (`src/scripts/hero-phone/`) has no place in this design. It could become the film in "Mis je iets? Beschrijf het". Ask the owner before removing it.
- **`og-image.png` and the favicons** need the new look.
- The names and shifts on the pages are demo data.

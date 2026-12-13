// Structured data (schema.org JSON-LD) shared across pages.
import { SITE } from "./routes";
import { contact } from "./contact";

export const organization = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Gedekt",
  url: `${SITE}/`,
  logo: `${SITE}/apple-touch-icon.png`,
  areaServed: "NL",
  email: contact.email,
  telephone: contact.phone,
  legalName: contact.legalName,
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.street,
    postalCode: contact.postalCode,
    addressLocality: contact.city,
    addressCountry: contact.country,
  },
  ...(contact.vat ? { vatID: contact.vat } : {}),
  ...(contact.kvk
    ? { identifier: { "@type": "PropertyValue", propertyID: "KvK", value: contact.kvk } }
    : {}),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: contact.email,
    telephone: contact.phone,
    availableLanguage: ["Dutch", "English"],
  },
};

export const website = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: "Gedekt",
  url: `${SITE}/`,
  inLanguage: ["nl-NL", "en"],
  publisher: { "@id": `${SITE}/#organization` },
};

const plans = [
  { nl: "Gedekt", en: "Gedekt", price: "2" },
  { nl: "Automatisch", en: "Automatic", price: "2.5" },
  { nl: "AI assistent", en: "AI assistant", price: "3" },
];

/** The app itself, with its plans — used on the home and pricing pages. */
export const softwareApplication = (lang: "nl" | "en") => ({
  "@type": "SoftwareApplication",
  "@id": `${SITE}/#app`,
  name: "Gedekt",
  url: "https://app.gedekt.com",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: lang === "nl" ? "Personeelsplanning" : "Workforce scheduling",
  operatingSystem: "Web, iOS, Android",
  inLanguage: ["nl-NL", "en"],
  description:
    lang === "nl"
      ? "Rooster app en personeelsplanning voor de Nederlandse horeca. Automatisch roosters maken op basis van beschikbaarheid, functie en contracturen. Vanaf €2 per medewerker per maand."
      : "Staff scheduling and rota app for Dutch hospitality. Generates schedules from availability, function and contract hours. From €2 per employee per month.",
  publisher: { "@id": `${SITE}/#organization` },
  offers: plans.map((p) => ({
    "@type": "Offer",
    name: p[lang],
    price: p.price,
    priceCurrency: "EUR",
    url: `${SITE}${lang === "nl" ? "/prijzen/" : "/en/pricing/"}`,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: p.price,
      priceCurrency: "EUR",
      unitCode: "MON",
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitText: lang === "nl" ? "medewerker per maand" : "employee per month" },
    },
  })),
});

export const breadcrumbs = (items: { name: string; url: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: item.url,
  })),
});

export const faqPage = (faq: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: faq.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

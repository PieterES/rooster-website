// Example conversation of Gedekt AI for the pricing chat (src/components/PricingChat.astro).
// The panel text (title, empty state, disclaimer) is the app's own wording. The answers are examples
// with demo data (the fictional "De Gouden Lepel"), and the how-to answer follows the manual article
// on approving swaps. Nothing here talks to the real assistant.
export const aiDemo = {
  nl: {
    title: "Gedekt AI",
    clear: "Gesprek wissen",
    empty: "Vraag me iets over je rooster, personeel, uren — of hoe je iets in de app doet.",
    thinking: "Aan het nadenken…",
    disclaimer: "Kan vragen beantwoorden, maar kan niets voor je wijzigen.",
    demo: "Voorbeeld met demogegevens. Klik op een vraag.",
    qa: [
      {
        q: "Wie staat er morgen ingeroosterd?",
        a: [
          "Morgen staan er 5 mensen op het rooster:",
          "• Bar: Thomas Bakker (17:00–23:30)",
          "• Bediening: Sophie Janssen en Vera Hoekstra (17:00–23:00)",
          "• Keuken: Daan Smits (10:30–16:00) en Emma de Wit (15:00–23:00)",
          "Er staat nog 1 dienst open: Bediening lunch (11:00–15:30).",
        ],
      },
      {
        q: "Is er nu iemand ingeklokt?",
        a: [
          "Ja, 3 mensen zijn nu ingeklokt:",
          "• Roos Vermeer, sinds 14:30",
          "• Sophie Janssen, sinds 17:00",
          "• Thomas Bakker, sinds 17:05",
          "Lisa Kuiper had om 12:00 moeten beginnen en is nog niet ingeklokt.",
        ],
      },
      {
        q: "Hoe keur ik een ruilverzoek goed?",
        a: [
          "Zo keur je een ruilverzoek goed:",
          "1. Open Verzoeken → Ruilverzoeken.",
          "2. Bij elk verzoek zie je wie wat geeft en krijgt. Een Let op waarschuwt als het niet past, bijvoorbeeld door de functie.",
          "3. Schrijf eventueel een opmerking voor de medewerkers en kies Goedkeuren of Afwijzen.",
          "Wil je minder zelf goedkeuren? Dat stel je in onder Instellingen → Verzoeken & goedkeuring.",
        ],
      },
      {
        q: "Zijn er openstaande verzoeken om te bekijken?",
        a: [
          "Ja, er wachten 4 verzoeken op je:",
          "• 2 ruilverzoeken",
          "• 1 vakantieaanvraag",
          "• 1 urencorrectie",
          "Je vindt ze onder Verzoeken.",
        ],
      },
    ],
  },
  en: {
    title: "Gedekt AI",
    clear: "Clear chat",
    empty: "Ask me about your schedule, staff, hours — or how to do something in the app.",
    thinking: "Thinking…",
    disclaimer: "Can answer questions, but can't make changes for you.",
    demo: "Example with demo data. Click a question.",
    qa: [
      {
        q: "Who is scheduled tomorrow?",
        a: [
          "5 people are on the schedule tomorrow:",
          "• Bar: Thomas Bakker (17:00–23:30)",
          "• Service: Sophie Janssen and Vera Hoekstra (17:00–23:00)",
          "• Kitchen: Daan Smits (10:30–16:00) and Emma de Wit (15:00–23:00)",
          "1 shift is still open: Service lunch (11:00–15:30).",
        ],
      },
      {
        q: "Is anyone clocked in right now?",
        a: [
          "Yes, 3 people are clocked in right now:",
          "• Roos Vermeer, since 14:30",
          "• Sophie Janssen, since 17:00",
          "• Thomas Bakker, since 17:05",
          "Lisa Kuiper was due to start at 12:00 and isn't clocked in yet.",
        ],
      },
      {
        q: "How do I approve a shift swap?",
        a: [
          "Here's how to approve a shift swap:",
          "1. Open Requests → Swaps.",
          "2. Each request shows who gives and gets what. A Heads up warns you if it doesn't fit, for example because of the function.",
          "3. Optionally write a note for the employees and choose Approve or Reject.",
          "Want to approve less yourself? Set that under Settings → Requests & approval.",
        ],
      },
      {
        q: "Any pending requests I should look at?",
        a: [
          "Yes, 4 requests are waiting for you:",
          "• 2 shift swaps",
          "• 1 leave request",
          "• 1 hours correction",
          "You'll find them under Requests.",
        ],
      },
    ],
  },
};

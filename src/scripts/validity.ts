// The browser writes its "please fill out this field" bubbles in the browser's own language. This gives a form's
// fields messages in the language of the page instead.
const messages = {
  nl: {
    required: "Vul dit veld in.",
    email: "Vul een geldig e-mailadres in, bijvoorbeeld naam@jouwzaak.nl.",
    phone: "Vul een geldig telefoonnummer in, bijvoorbeeld 06 12345678.",
    short: "Vul minimaal {n} tekens in.",
    check: "Vink dit aan om door te gaan.",
    choose: "Maak een keuze.",
    plan: "Kies een plan.",
  },
  en: {
    required: "Please fill in this field.",
    email: "Please enter a valid e-mail address, for example name@yourvenue.com.",
    phone: "Please enter a valid phone number, for example +31 6 12345678.",
    short: "Please enter at least {n} characters.",
    check: "Tick this box to continue.",
    choose: "Please make a choice.",
    plan: "Please choose a plan.",
  },
};

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export function localiseValidity(form: HTMLFormElement, lang: "nl" | "en") {
  const m = messages[lang];
  const message = (el: Field): string => {
    const v = el.validity;
    if (v.valid) return "";
    const type = el.getAttribute("type");
    if (type === "email" && el.value) return m.email;
    if (v.valueMissing) {
      if (type === "checkbox") return m.check;
      if (type === "radio") return el.name === "plan" ? m.plan : m.choose;
      return el instanceof HTMLSelectElement ? m.choose : m.required;
    }
    if (v.tooShort) return m.short.replace("{n}", el.getAttribute("minlength")!);
    if (type === "tel") return m.phone;
    return m.required;
  };
  // capture: the invalid event does not bubble
  form.addEventListener("invalid", (e) => {
    const el = e.target as Field;
    el.setCustomValidity("");
    el.setCustomValidity(message(el));
  }, true);
  // a custom message keeps the field invalid until it is taken away again
  const clear = (e: Event) => {
    const el = e.target as Field;
    if (el.type === "radio") form.querySelectorAll<HTMLInputElement>(`input[name="${el.name}"]`).forEach((r) => r.setCustomValidity(""));
    else el.setCustomValidity?.("");
  };
  form.addEventListener("input", clear, true);
  form.addEventListener("change", clear, true);
}

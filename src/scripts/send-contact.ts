// Sends a contact message (classic form and chat). It goes to the app, which mails Pieter, pings Slack and mails the
// sender a confirmation (HorecaRooster: src/app/api/public/contact). If the app can't take it (down, not deployed yet,
// origin not allowed), the message still goes out the old way, through Web3Forms, without a confirmation.
const API = import.meta.env.PUBLIC_CONTACT_API ?? "https://app.gedekt.com/api/public/contact";

/** `fields` holds what the form has (name, email, type, function, venue, message) plus Web3Forms' access_key and subject. */
export async function sendContact(fields: FormData, lang: "nl" | "en"): Promise<{ confirmed: boolean }> {
  const get = (key: string) => String(fields.get(key) ?? "").trim() || undefined;
  try {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: get("name"), email: get("email"), type: get("type"), function: get("function"), venue: get("venue"), message: get("message"), lang }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) {
      const json = await res.json();
      return { confirmed: !!json.confirmationSent };
    }
  } catch {
    // fall through to Web3Forms
  }
  const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: fields });
  const json = await res.json();
  if (!json.success) throw new Error("submission failed");
  return { confirmed: false };
}

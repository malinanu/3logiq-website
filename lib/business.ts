// The business facts the policy pages print. A payment provider and its partner bank read these pages, so they
// must match the details on the PayHere application. Fill them in .env (see .env.example); the build warns when
// one is missing instead of printing a placeholder.
export const business = {
  /** Registered business name, exactly as on the business registration (e.g. "3logiq" or "3logiq (Pvt) Ltd"). */
  legalName: process.env.NEXT_PUBLIC_BUSINESS_NAME || "3logiq",
  /** Registered address, one line. */
  address: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || "21/C 1/2, Alfred Place, Colombo 03, Sri Lanka",
  /** Support email shown on the policies. */
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@3logiq.com",
  /** Support phone, with country code (+94 ...). */
  phone: process.env.NEXT_PUBLIC_SUPPORT_PHONE || "+94 78 622 3031",
  /** WhatsApp link for the same number (wa.me takes digits only). */
  get whatsapp() {
    return `https://wa.me/${this.phone.replace(/\D/g, "")}`;
  },
  /** The reply promise, worded the same everywhere it appears. */
  replyTime: "within one working day",
  /** Date the policies were last changed. Update it whenever a policy's wording changes. */
  policiesUpdated: "13 December 2026",
} as const;

const missing = (["address", "email", "phone"] as const).filter((k) => !business[k]);
if (missing.length && process.env.NODE_ENV === "production") {
  console.warn(`[business] missing for the policy pages: ${missing.join(", ")}. Set NEXT_PUBLIC_BUSINESS_ADDRESS, NEXT_PUBLIC_SUPPORT_EMAIL and NEXT_PUBLIC_SUPPORT_PHONE before applying to PayHere.`);
}

/** Replaces {{token}} in policy Markdown; a line whose token is empty is dropped. */
export function fillBusiness(md: string): string {
  const v: Record<string, string> = {
    legalName: business.legalName,
    address: business.address,
    email: business.email ? `[${business.email}](mailto:${business.email})` : "",
    phone: business.phone,
    updated: business.policiesUpdated,
  };
  return md
    .split("\n")
    .filter((line) => !/\{\{(\w+)\}\}/.test(line) || [...line.matchAll(/\{\{(\w+)\}\}/g)].every((m) => v[m[1]]))
    .join("\n")
    .replace(/\{\{(\w+)\}\}/g, (_, k) => v[k] ?? "");
}

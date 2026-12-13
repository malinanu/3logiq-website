export const site = {
  name: "3logiq",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://3logiq.com").replace(/\/$/, ""),
  title: "3logiq: software studio in Colombo, Sri Lanka",
  description:
    "3logiq builds web apps, mobile apps and browser games for clients in Sri Lanka, Australia and the UAE, and runs its own products Trunc, Yathra, Sapmaya, Spotto and HappyWedding and the games Frostvale, AstroSpin and Christmas Endless Runner. Founded by Malin Jayaweera.",
  // Where the enquiry form posts (n8n webhook). Empty: the form falls back to a mailto: link.
  formEndpoint: process.env.NEXT_PUBLIC_CONTACT_WEBHOOK || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@3logiq.com",
  turnstileKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "",
  beacon: process.env.NEXT_PUBLIC_CF_BEACON_TOKEN || "",
  founded: "2020",
  founder: "Malin Jayaweera",
} as const;

/** Kit scripts, loaded in order once React has hydrated (they add classes and nodes to the page). */
export const kitScripts = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
  "/assets/diagrams/mount.js",
  "/assets/moments/moments.js",
];

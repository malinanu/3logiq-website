export const site = {
  name: "3logiq",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://3logiq.com").replace(/\/$/, ""),
  tagline: "A software product studio from Sri Lanka",
  description:
    "3logiq builds and runs its own SaaS products, and builds custom web, mobile and AR software for businesses in Sri Lanka, Australia and the UAE.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@3logiq.com",
  founded: "2020",
  founder: "Malin Jayaweera",
  location: "Colombo, Sri Lanka",
} as const;

export const nav = [
  { href: "/#products", label: "Products" },
  { href: "/labs/", label: "Labs" },
  { href: "/work-with-us/", label: "Work with us" },
  { href: "/about/", label: "About" },
] as const;

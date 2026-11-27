import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Work with us",
  description:
    "Custom SaaS, web, mobile and AR software built by 3logiq for businesses in Sri Lanka, Australia and the UAE.",
  alternates: { canonical: "/work-with-us/" },
};

const steps = [
  { t: "1. Discovery", d: "A short call, then a written scope with requirements, risks and a fixed quote or a monthly retainer." },
  { t: "2. Build", d: "Weekly demos on a staging URL. You see working software from week two, not slides." },
  { t: "3. Launch", d: "Deployment, monitoring and handover documentation. You own the code and the infrastructure." },
  { t: "4. Run", d: "Optional support and hosting plans, priced in LKR, AUD, AED or USD." },
];

const stack = ["Go", "PostgreSQL", "Redis", "Next.js", "React", "Flutter", "three.js", "Docker", "Cloudflare", "n8n", "PayHere", "Polar.sh"];

export default function WorkWithUs() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
      <p className="text-sm font-medium text-brand">Work with us</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
        Custom software, built like a product.
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-mute">
        We build for clients the same way we build our own SaaS: a small senior team, a proven stack, and code you can
        maintain after we hand it over.
      </p>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.t} className="rounded-2xl border border-line bg-panel p-6">
            <h2 className="font-semibold">{s.t}</h2>
            <p className="mt-2 text-sm text-mute">{s.d}</p>
          </div>
        ))}
      </div>

      <div className="mt-14">
        <h2 className="text-sm font-medium text-mute">Stack</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {stack.map((s) => (
            <li key={s} className="rounded-full border border-line px-3 py-1 text-sm">
              {s}
            </li>
          ))}
        </ul>
      </div>

      <section id="contact" className="mt-20 grid scroll-mt-20 gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Tell us what you need</h2>
          <p className="mt-4 text-mute">
            A few lines is enough to start. We reply within one business day. Based in Colombo (GMT+5:30), and we work
            with clients across Sri Lanka, Australia and the UAE.
          </p>
        </div>
        <ContactForm />
      </section>
    </div>
  );
}

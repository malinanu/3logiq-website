import Link from "next/link";
import { getProducts } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Section } from "@/components/Section";
import { LogoMark } from "@/components/Logo";

const proof = [
  { k: "8+ years", v: "shipping production software" },
  { k: "Go · Next.js · Flutter", v: "one stack, web and mobile" },
  { k: "LKR · AUD · AED · USD", v: "local payments and global billing" },
  { k: "Colombo", v: "built in Sri Lanka, used worldwide" },
];

const services = [
  { t: "SaaS & web platforms", d: "Multi-tenant apps, dashboards and APIs in Go and Next.js, on PostgreSQL." },
  { t: "Mobile apps", d: "Flutter apps for iOS and Android that share one backend with the web." },
  { t: "AR & 3D", d: "WebAR campaigns and three.js experiences that run in the browser, no app install." },
  { t: "Payments & integrations", d: "PayHere, Polar.sh, SMS gateways, n8n automations and the glue between them." },
];

export default function Home() {
  const products = getProducts();

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-20 sm:px-6 sm:pt-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs text-mute">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            Software product studio · Colombo, Sri Lanka
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
            We build software products <span className="text-brand">and run them.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-mute">
            3logiq designs, ships and operates its own SaaS products, and builds custom platforms for businesses in Sri
            Lanka, Australia and the UAE.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#products" className="rounded-lg bg-brand px-5 py-3 font-medium text-white hover:bg-brand-600">
              See our products
            </Link>
            <Link href="/work-with-us/" className="rounded-lg border border-line px-5 py-3 font-medium hover:border-fg/40">
              Build something with us
            </Link>
          </div>
        </div>
      </section>

      <Section
        id="products"
        eyebrow="Products"
        title="Software we own and operate"
        intro="Each product is built, hosted and supported by 3logiq. Pricing is in LKR for local customers and in USD for everyone else."
      >
        {products.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-line p-8 sm:flex-row sm:items-center">
            <LogoMark className="h-12 w-12 shrink-0" />
            <div>
              <p className="font-medium">Our first products are launching soon.</p>
              <p className="mt-1 text-sm text-mute">
                Want early access?{" "}
                <Link href="/work-with-us/#contact" className="text-brand underline underline-offset-4">
                  Get in touch
                </Link>
                .
              </p>
            </div>
          </div>
        )}
      </Section>

      <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6" aria-label="Why 3logiq">
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {proof.map((p) => (
            <div key={p.k} className="bg-panel p-6">
              <dt className="text-lg font-semibold">{p.k}</dt>
              <dd className="mt-1 text-sm text-mute">{p.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section
        eyebrow="Labs"
        title="Experiments in AR and 3D"
        intro="Things we build to push the browser further. Some become features in our products."
      >
        <a
          href="/new-year/"
          className="group grid overflow-hidden rounded-2xl border border-line bg-panel transition hover:border-brand/60 md:grid-cols-2"
        >
          <div className="grid min-h-48 place-items-center bg-gradient-to-br from-amber-900/40 via-ink to-ink p-8 text-center">
            <span className="text-4xl font-semibold text-amber-200/90">අලුත් අවුරුදු</span>
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-xs text-mute">WebAR · MediaPipe · three.js</p>
            <h3 className="mt-2 text-xl font-semibold group-hover:text-brand">Aluth Avurudda Avatar</h3>
            <p className="mt-2 text-sm text-mute">
              A Sinhala and Tamil New Year experience that tracks your body through the webcam and drives a 3D avatar in
              real time. It runs entirely in the browser.
            </p>
            <p className="mt-4 text-sm font-medium text-brand">Try it →</p>
          </div>
        </a>
      </Section>

      <Section
        eyebrow="Work with us"
        title="Need something built?"
        intro="We take on a small number of custom projects each year, built with the same stack and standards as our own products."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s) => (
            <div key={s.t} className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-mute">{s.d}</p>
            </div>
          ))}
        </div>
        <Link
          href="/work-with-us/"
          className="mt-8 inline-block rounded-lg bg-brand px-5 py-3 font-medium text-white hover:bg-brand-600"
        >
          Start a project
        </Link>
      </Section>
    </>
  );
}

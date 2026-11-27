import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "3logiq is a Sri Lankan software product studio founded by Malin Jayaweera.",
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-16 sm:px-6">
      <p className="text-sm font-medium text-brand">About</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Small studio, long-term products.</h1>
      <div className="prose-3l mt-8">
        <p>
          3logiq is a software product studio based in {site.location}. We build SaaS products we own and operate, and
          we take on a few custom builds for clients who want the same quality.
        </p>
        <p>
          The company&apos;s first records date from {site.founded}. Since November 2025, 3logiq has been the full-time
          focus of its founder, {site.founder}.
        </p>
        <h2>Founder</h2>
        <p>
          {site.founder} is a full-stack engineer with more than eight years of experience. Before 3logiq, he spent
          several years in the digital and innovation team of an advertising agency, building AR and WebAR campaigns
          and web platforms. Today he designs, builds and runs 3logiq&apos;s products end to end, from Go backends and
          PostgreSQL to Next.js and Flutter frontends.
        </p>
        <h2>How we work</h2>
        <ul>
          <li>Own the whole product: design, code, hosting, billing and support.</li>
          <li>Boring, proven infrastructure: Go, PostgreSQL, Docker and Cloudflare.</li>
          <li>Local where it matters: LKR pricing, local payment gateways and SMS, and Sri Lankan regulations.</li>
        </ul>
      </div>
      <Link
        href="/work-with-us/#contact"
        className="mt-6 inline-block rounded-lg bg-brand px-5 py-3 font-medium text-white hover:bg-brand-600"
      >
        Get in touch
      </Link>
    </div>
  );
}

import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "3logiq is a software studio in Colombo, Sri Lanka, founded by Malin Jayaweera.",
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <article className="page">
      <div className="wrap">
        <p className="t-label muted">About</p>
        <h1>A software studio that runs its own products</h1>
        <p className="t-lead">
          3logiq builds web apps, mobile apps and browser games in Colombo, Sri Lanka, for clients here, in Australia
          and in the UAE, and it runs products of its own.
        </p>
        <div className="prose">
          <h2>The founder</h2>
          <p>
            {site.founder} founded 3logiq and writes its code, as a full-stack engineer with more than eight years of
            experience. The company&apos;s first records date from {site.founded}; it has been Malin&apos;s full-time
            work since November 2025.
          </p>
          <h2>Before 3logiq</h2>
          <p>
            Malin spent several years in the digital and innovation team of an advertising agency in Sri Lanka, building
            AR and WebAR campaigns and web platforms. That work, shown here for its makers, not as 3logiq work:
          </p>
          <ul>
            <li>Virtual Nade Gura, an AR guide for the Sri Pada pilgrimage, for Sunquick</li>
            <li>The Cycling Challenge, a branded game and AR experience for MILO</li>
            <li>A karaoke WebAR filter that records your performance in the browser</li>
          </ul>
          <h2>How we work</h2>
          <ul>
            <li>One stack: Go, PostgreSQL and Redis behind Next.js web apps and Flutter mobile apps.</li>
            <li>Hosted on servers we manage on Oracle Cloud, with Docker and Cloudflare, or on your own cloud account.</li>
            <li>Local services where they matter: PayHere and Polar.sh for payments, Text.lk for SMS.</li>
          </ul>
        </div>
        <div className="btn-row" style={{ marginTop: "var(--s-7)" }}>
          <a className="btn btn--primary" href="/#start">Start a project</a>
        </div>
      </div>
    </article>
  );
}

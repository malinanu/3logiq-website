import type { Metadata, Viewport } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { kitScripts, site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | 3logiq" },
  description: site.description,
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: { type: "website", siteName: "3logiq", title: site.title, description: site.description, images: ["/share.jpg"] },
  twitter: { card: "summary_large_image" },
  other: { "site-kind": "software", "page-type": "software" },
};

export const viewport: Viewport = { themeColor: "#e6dbc7", viewportFit: "cover" };

// Every deploy gets new asset URLs, so Cloudflare and browser caches (the server sends year-long max-age) never serve
// last deploy's CSS or JS with this deploy's HTML.
const V = (process.env.GITHUB_SHA || Date.now().toString(36)).slice(0, 8);
const ver = (u: string) => `${u}?v=${V}`;

const css = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/backgrounds/backgrounds.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
  "/assets/ui/base.css",
  "/assets/ui/window/fragment.css",
  "/assets/ui/search/fragment.css",
  "/assets/ui/notify/fragment.css",
  "/assets/ui/checklist/fragment.css",
  "/assets/diagrams/diagram.css",
  "/assets/page.css",
];

// Runs before first paint: the hero waits for motion.js (700 ms fallback), moments get their guard.
const headBoot = `document.documentElement.classList.add('m-enter','mo-js');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500)`;

// The kit edits the DOM, so it starts only after load (React has hydrated by then), in order.
const kitBoot = `addEventListener('load',function(){setTimeout(async function(){for(const s of ${JSON.stringify(kitScripts.map(ver))}){try{await import(s)}catch(e){console.error('kit',s,e)}}},0)})`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="software" data-radius="soft" data-ground="sky" data-buttons="tonal" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@400..700&family=Funnel+Sans:wght@400..600&family=DM+Mono:wght@400;500&display=swap"
        />
        {css.map((href) => (
          <link key={href} rel="stylesheet" href={ver(href)} />
        ))}
        <script dangerouslySetInnerHTML={{ __html: headBoot }} />
        <script src={ver("/assets/backgrounds/backgrounds.js")} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
      </head>
      <body suppressHydrationWarning>
        {/* deal (v3.1): hero split; palette from the client's logo (start.mjs brand: slate ground, orange accent); type
            funnel; nav-mega (v2's, the client's choice), close-type, footer-columns, rhythm dark-band (#games, a deeper
            slate), buttons tonal; effect grain-gradient in the hero frame; moments liquid-type (#run) and
            pinned-chapters (#process); the client's logo in place of the dealt mark */}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "3logiq",
            url: site.url,
            logo: `${site.url}/logo.png`,
            foundingDate: site.founded,
            founder: { "@type": "Person", name: site.founder },
            address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
            description: site.description,
          }}
        />
        <Nav />
        <main id="top">{children}</main>
        <Footer />
        <script dangerouslySetInnerHTML={{ __html: kitBoot }} />
        {site.beacon && (
          <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: site.beacon })} />
        )}
      </body>
    </html>
  );
}

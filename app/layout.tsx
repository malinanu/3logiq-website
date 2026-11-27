import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const beacon = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `3logiq | ${site.tagline}`, template: "%s | 3logiq" },
  description: site.description,
  applicationName: "3logiq",
  alternates: { canonical: "/" },
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: {
    type: "website",
    siteName: "3logiq",
    url: site.url,
    title: `3logiq | ${site.tagline}`,
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "3logiq" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0f1317" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-brand focus:px-3 focus:py-2">
          Skip to content
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "3logiq",
            url: site.url,
            logo: `${site.url}/logo.png`,
            email: site.email,
            foundingDate: site.founded,
            founder: { "@type": "Person", name: site.founder },
            address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
            description: site.description,
          }}
        />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        {beacon && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: beacon })}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}

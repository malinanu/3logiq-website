import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getProducts, statusLabel } from "@/lib/products";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const products = getProducts();
  // Static export needs at least one param; the placeholder 404s at build time instead of failing.
  return products.length ? products.map((p) => ({ slug: p.slug })) : [{ slug: "_none" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.tagline,
    alternates: { canonical: `/products/${p.slug}/` },
    openGraph: { title: `${p.name} by 3logiq`, description: p.tagline, images: p.screenshot ? [p.screenshot] : undefined },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 pt-16 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: p.name,
          description: p.tagline,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          url: p.url || `${site.url}/products/${p.slug}/`,
          publisher: { "@type": "Organization", name: "3logiq", url: site.url },
        }}
      />
      <Link href="/#products" className="text-sm text-mute hover:text-fg">
        ← All products
      </Link>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
        <span className="text-mute">{p.category}</span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs">{statusLabel[p.status]}</span>
      </div>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{p.name}</h1>
      <p className="mt-4 max-w-2xl text-lg text-mute">{p.tagline}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {p.url && (
          <a href={p.url} className="rounded-lg bg-brand px-5 py-3 font-medium text-white hover:bg-brand-600" rel="noopener">
            {p.status === "live" ? "Open " + p.name : "Visit site"}
          </a>
        )}
        <Link href="/work-with-us/#contact" className="rounded-lg border border-line px-5 py-3 font-medium hover:border-fg/40">
          Ask a question
        </Link>
      </div>
      {p.pricing && <p className="mt-4 text-sm text-mute">{p.pricing}</p>}
      {p.screenshot && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.screenshot} alt={`${p.name} screenshot`} className="mt-10 w-full rounded-2xl border border-line" />
      )}
      <div className="prose-3l mt-10" dangerouslySetInnerHTML={{ __html: p.html }} />
    </article>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getOne, getWork, sectionLabel } from "@/lib/work";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { shot } from "@/lib/img";

export const dynamicParams = false;
export const generateStaticParams = () => getWork().map((w) => ({ slug: w.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const w = getOne((await params).slug);
  if (!w) return {};
  return {
    title: w.name,
    description: w.tagline,
    alternates: { canonical: `/work/${w.slug}/` },
    openGraph: { title: `${w.name} by 3logiq`, description: w.tagline, images: w.image ? [w.image] : undefined },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const w = getOne((await params).slug);
  if (!w) notFound();
  const back = w.section === "product" ? "/#products" : w.section === "game" ? "/#games" : "/#clients";
  const phone = w.image?.includes("-app");

  return (
    <article className="page">
      {w.section !== "client" && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": w.section === "game" ? "VideoGame" : "SoftwareApplication",
            name: w.name,
            description: w.tagline,
            applicationCategory: w.section === "game" ? "GameApplication" : "BusinessApplication",
            operatingSystem: "Web",
            url: w.link || `${site.url}/work/${w.slug}/`,
            publisher: { "@type": "Organization", name: "3logiq", url: site.url },
          }}
        />
      )}
      <div className="wrap">
        <a className="link" href={back}>See all {w.section === "product" ? "products" : w.section === "game" ? "games" : "client work"}</a>
        <h1>{w.name}</h1>
        <p className="t-lead">{w.tagline}</p>
        <p className="page__meta">
          <span>{sectionLabel[w.section]}</span>
          <span>{w.status}</span>
        </p>
        {w.link && (
          <div className="btn-row" style={{ marginTop: "var(--s-6)" }}>
            <a className="btn btn--secondary" href={w.link} rel="noopener">
              {w.section === "game" ? `Play ${w.name}` : `Open ${new URL(w.link).hostname}`}
            </a>
          </div>
        )}
        {w.image && (
          <figure className={`page__shot${phone ? " page__shot--phone" : ""}`}>
            <img {...shot(w.image, "(max-width: 1279px) 100vw, 1280px")} alt={`${w.name}, a screenshot`} />
          </figure>
        )}
        <div className="prose" dangerouslySetInnerHTML={{ __html: w.html }} />
        {w.stack.length > 0 && (
          <ul className="chips" aria-label="Built with">
            {w.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

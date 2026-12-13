import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import matter from "gray-matter";
import { marked } from "marked";
import { fillBusiness } from "@/lib/business";

// The policy pages (PayHere asks for their URLs): /refund-policy/, /privacy/, /terms/. Text in content/legal/*.md.
const DIR = path.join(process.cwd(), "content", "legal");
const SLUGS = ["refund-policy", "privacy", "terms"] as const;

export const dynamicParams = false;
export const generateStaticParams = () => SLUGS.map((legal) => ({ legal }));

function load(slug: string) {
  if (!(SLUGS as readonly string[]).includes(slug)) return null;
  const { data, content } = matter(fs.readFileSync(path.join(DIR, `${slug}.md`), "utf8"));
  return { title: String(data.title), description: String(data.description), html: marked.parse(fillBusiness(content), { async: false }) as string };
}

export async function generateMetadata({ params }: { params: Promise<{ legal: string }> }): Promise<Metadata> {
  const doc = load((await params).legal);
  if (!doc) return {};
  return { title: doc.title, description: doc.description, alternates: { canonical: `/${(await params).legal}/` } };
}

export default async function LegalPage({ params }: { params: Promise<{ legal: string }> }) {
  const doc = load((await params).legal);
  if (!doc) notFound();
  return (
    <article className="page">
      <div className="wrap">
        <p className="t-label muted">Policies</p>
        <h1>{doc.title}</h1>
        <div className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
      </div>
    </article>
  );
}

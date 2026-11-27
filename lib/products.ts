import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type ProductStatus = "live" | "beta" | "coming";

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: ProductStatus;
  url?: string;
  pricing?: string;
  audience?: string[];
  screenshot?: string;
  order: number;
  draft: boolean;
  html: string;
}

const DIR = path.join(process.cwd(), "content", "products");
const STATUSES: ProductStatus[] = ["live", "beta", "coming"];

function load(file: string): Product {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.md$/, "");
  for (const key of ["name", "tagline", "category"]) {
    if (typeof data[key] !== "string" || !data[key]) {
      throw new Error(`content/products/${file}: missing "${key}" in frontmatter`);
    }
  }
  const status = STATUSES.includes(data.status) ? (data.status as ProductStatus) : "coming";
  return {
    slug,
    name: data.name,
    tagline: data.tagline,
    category: data.category,
    status,
    url: data.url || undefined,
    pricing: data.pricing || undefined,
    audience: Array.isArray(data.audience) ? data.audience : undefined,
    screenshot: data.screenshot || undefined,
    order: typeof data.order === "number" ? data.order : 100,
    draft: data.draft === true,
    html: marked.parse(content, { async: false }) as string,
  };
}

export function getProducts(): Product[] {
  if (!fs.existsSync(DIR)) return [];
  const showDrafts = process.env.SHOW_DRAFTS === "1";
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(load)
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

export function getProduct(slug: string): Product | undefined {
  return getProducts().find((p) => p.slug === slug);
}

export const statusLabel: Record<ProductStatus, string> = {
  live: "Live",
  beta: "Beta",
  coming: "Coming soon",
};

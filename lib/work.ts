import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type Section = "product" | "game" | "client";

export interface Work {
  slug: string;
  name: string;
  tagline: string;
  section: Section;
  status: string;
  link?: string;
  image?: string;
  stack: string[];
  order: number;
  html: string;
}

const DIR = path.join(process.cwd(), "content", "work");
const SECTIONS: Section[] = ["product", "game", "client"];

function load(file: string): Work {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  for (const key of ["name", "tagline", "status"]) {
    if (typeof data[key] !== "string" || !data[key]) throw new Error(`content/work/${file}: missing "${key}"`);
  }
  if (!SECTIONS.includes(data.section)) throw new Error(`content/work/${file}: section must be ${SECTIONS.join(" | ")}`);
  return {
    slug: file.replace(/\.md$/, ""),
    name: data.name,
    tagline: data.tagline,
    section: data.section,
    status: data.status,
    link: data.link || undefined,
    image: data.image || undefined,
    stack: Array.isArray(data.stack) ? data.stack : [],
    order: typeof data.order === "number" ? data.order : 100,
    html: marked.parse(content, { async: false }) as string,
  };
}

let cache: Work[] | undefined;

export function getWork(): Work[] {
  if (!cache) {
    cache = fs
      .readdirSync(DIR)
      .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
      .map(load)
      .sort((a, b) => SECTIONS.indexOf(a.section) - SECTIONS.indexOf(b.section) || a.order - b.order);
  }
  return cache;
}

export const getBySection = (s: Section) => getWork().filter((w) => w.section === s);
export const getOne = (slug: string) => getWork().find((w) => w.slug === slug);
export const sectionLabel: Record<Section, string> = { product: "Product", game: "Game", client: "Client build" };

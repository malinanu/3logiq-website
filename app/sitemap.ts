import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/work-with-us/", "/about/", "/labs/", "/new-year/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...getProducts().map((p) => ({ url: `${site.url}/products/${p.slug}/` })),
  ];
}

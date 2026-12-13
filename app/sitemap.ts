import type { MetadataRoute } from "next";
import { getWork } from "@/lib/work";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/about/", "/contact/", "/labs/", "/new-year/", "/privacy/", "/terms/", "/refund-policy/"].map((p) => ({ url: `${site.url}${p}` })),
    ...getWork().map((w) => ({ url: `${site.url}/work/${w.slug}/` })),
  ];
}

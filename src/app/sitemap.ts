import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/** Every page, with the most important first */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = site.seo.updated;
  const pages: [string, number][] = [
    ["", 1],
    ...site.audiences.map((a): [string, number] => [`/for/${a.slug}`, 0.8]),
    ["/templates", 0.8],
    ["/check", 0.7],
    ...site.projects.map((p): [string, number] => [`/work/${p.slug}`, 0.6]),
  ];
  return pages.map(([path, priority]) => ({ url: site.url + path, lastModified, changeFrequency: "monthly", priority }));
}

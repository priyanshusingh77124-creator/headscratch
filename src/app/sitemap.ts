import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/check", ...site.audiences.map((a) => `/for/${a.slug}`), ...site.projects.map((p) => `/work/${p.slug}`)].map((path) => ({ url: site.url + path }));
}

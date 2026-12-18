import type { MetadataRoute } from "next";
import { forBids, site } from "@/data/site";

/**
 * Search engines and AI assistants are all welcome. The copy for bids stays readable too,
 * so search engines can see its noindex tag.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, ...(!forBids && { sitemap: `${site.url}/sitemap.xml`, host: site.url }) };
}

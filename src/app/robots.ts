import type { MetadataRoute } from "next";
import { forBids, site } from "@/data/site";

/** The copy for bids stays readable, so search engines can see its noindex tag. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/api/" }, ...(!forBids && { sitemap: `${site.url}/sitemap.xml` }) };
}

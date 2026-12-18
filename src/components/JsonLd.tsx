import { jsonLdText } from "@/lib/seo";

/** Structured data for search engines and AI assistants. Renders nothing visible. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(data) }} />;
}

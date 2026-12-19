import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Templates } from "@/components/Templates";
import { forBids, site } from "@/data/site";
import { openGraphFor, templatesJsonLd } from "@/lib/seo";
import { templateItems } from "@/lib/templates";

const { templatesPage: page } = site;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/templates" },
  openGraph: openGraphFor("/templates"),
};

/** Working demos to start from, each shown with the visitor's business name if they type it */
export default function TemplatesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 pb-20 sm:px-8 sm:pt-16 sm:pb-28">
      <JsonLd data={templatesJsonLd()} />
      <h1 className="max-w-[15ch] text-[2.75rem] leading-[1.04] font-bold tracking-[-0.02em] text-balance sm:text-7xl">{page.heading}</h1>
      <p className="mt-6 max-w-[56ch] text-xl leading-normal text-pretty">{page.intro}</p>
      <Templates items={templateItems()} copy={page} contact={site.contact} newTab={site.newTab} forBids={forBids} />
      {forBids && <p className="mt-14 max-w-[54ch] text-pretty">{site.bidContact.text}</p>}
      <p className="mt-14">
        <Link href={forBids ? "/#services" : "/#contact"} className="inline-block py-2 font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-night">
          {page.otherWays}
        </Link>
      </p>
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LinkMaker } from "@/components/LinkMaker";
import { forBids, site } from "@/data/site";
import { templateItems } from "@/lib/templates";

const { linkMaker } = site;

export const metadata: Metadata = {
  title: linkMaker.title,
  robots: { index: false, follow: false },
};

/** Private: makes personal preview links for cold messages. Not in the sitemap, the menu or the copy for bids. */
export default function MakeLinkPage() {
  if (forBids) notFound();
  return (
    <div className="mx-auto min-h-svh max-w-6xl px-5 pt-10 pb-20 sm:px-8 sm:pt-16 sm:pb-28">
      <h1 className="text-[2.75rem] leading-[1.04] font-bold tracking-[-0.02em] text-balance sm:text-6xl">{linkMaker.heading}</h1>
      <p className="mt-5 max-w-[56ch] text-xl leading-normal text-pretty">{linkMaker.intro}</p>
      <LinkMaker
        items={templateItems().map(({ slug, title, name, pitch, demoUrl }) => ({ slug, title, name, pitch, demoUrl }))}
        copy={linkMaker}
        newTab={site.newTab}
      />
    </div>
  );
}

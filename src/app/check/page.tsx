import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckForm } from "@/components/CheckForm";
import { CheckUp } from "@/components/CheckUp";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";
import { checkJsonLd, openGraphFor } from "@/lib/seo";

const { check } = site;

export const metadata: Metadata = {
  title: check.title,
  description: check.description,
  alternates: { canonical: "/check" },
  openGraph: openGraphFor("/check"),
};

export default function CheckPage() {
  return (
    // Tall enough that the footer stays below the screen while a result loads
    <div className="mx-auto min-h-svh max-w-6xl px-5 pt-10 pb-20 sm:px-8 sm:pt-16 sm:pb-28">
      <JsonLd data={checkJsonLd()} />
      <h1 className="max-w-[14ch] text-[2.75rem] leading-[1.04] font-bold tracking-[-0.02em] text-balance sm:text-6xl">
        {check.heading}
      </h1>
      <p className="mt-5 mb-8 max-w-[50ch] text-xl leading-normal text-pretty">{check.intro}</p>
      <Suspense fallback={<CheckForm copy={check} />}>
        <CheckUp copy={check} contact={site.contact} newTab={site.newTab} />
      </Suspense>
    </div>
  );
}

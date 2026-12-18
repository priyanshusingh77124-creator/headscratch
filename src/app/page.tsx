import type { Metadata } from "next";
import { AddOns } from "@/components/AddOns";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Make } from "@/components/Make";
import { Night } from "@/components/Night";
import { Pricing } from "@/components/Pricing";
import { Process } from "@/components/Process";
import { Products } from "@/components/Products";
import { Services } from "@/components/Services";
import { JsonLd } from "@/components/JsonLd";
import { Work } from "@/components/Work";
import { forBids } from "@/data/site";
import { businessJsonLd, openGraphFor } from "@/lib/seo";

// llms.txt is a plain summary of the site for AI assistants
export const metadata: Metadata = { alternates: { canonical: "/", types: { "text/plain": "/llms.txt" } }, openGraph: openGraphFor("/") };

export default function Home() {
  return (
    <>
      <JsonLd data={businessJsonLd()} />
      <Hero />
      <Work />
      <Make />
      <Services />
      <Night />
      <AddOns />
      <Products />
      {!forBids && <Pricing />}
      <Process />
      <Faq />
      <Contact />
    </>
  );
}

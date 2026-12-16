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
import { Work } from "@/components/Work";
import { forBids } from "@/data/site";
import { businessJsonLd } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd()).replace(/</g, "\\u003c") }}
      />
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

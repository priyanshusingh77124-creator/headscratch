import { AddOns } from "@/components/AddOns";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Pricing } from "@/components/Pricing";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <AddOns />
      <Work />
      <Pricing />
      <Process />
      <Contact />
    </>
  );
}

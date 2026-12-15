import Link from "next/link";
import { site } from "@/data/site";
import { ContactButton } from "./ContactButton";
import { Scribble } from "./Scribble";

export function Hero() {
  const { hero } = site;
  return (
    <section data-has-contact className="mx-auto max-w-6xl px-5 pt-6 pb-20 sm:px-8 sm:pt-10 sm:pb-28">
      <h1 className="text-[2.75rem] leading-[1.02] font-bold tracking-[-0.02em] text-balance sm:text-6xl lg:text-[5.5rem]">
        {hero.headline.map((sentence) => (
          <span key={sentence} className="sm:block">
            {sentence}{" "}
          </span>
        ))}
      </h1>
      <div className="my-6 sm:my-4">
        <Scribble />
      </div>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <p className="max-w-[38ch] text-xl leading-normal text-pretty">{hero.intro}</p>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <ContactButton />
          <Link
            href="/#work"
            className="px-2 py-3 text-center whitespace-nowrap font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-night"
          >
            {hero.workCta}
          </Link>
        </div>
      </div>
    </section>
  );
}

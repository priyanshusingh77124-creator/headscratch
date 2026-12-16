import Link from "next/link";
import { forBids, site } from "@/data/site";
import { ContactButton } from "./ContactButton";
import { HungWork } from "./HungWork";
import { Scribble } from "./Scribble";
import { buttonClass } from "./styles";

export function Hero() {
  const { hero } = site;
  return (
    <section data-has-contact className="overflow-x-clip">
      <div className="mx-auto max-w-6xl px-5 pt-6 pb-16 sm:px-8 sm:pt-10 sm:pb-20">
        <h1 className="text-[2.75rem] leading-[1.02] font-bold tracking-[-0.02em] text-balance sm:text-6xl lg:text-[5.5rem]">
          {hero.headline.map((sentence) => (
            <span key={sentence} className="sm:block">
              {sentence}{" "}
            </span>
          ))}
        </h1>
        {/* Laptop: the work hangs from the line, beside the words. Phone and tablet: the
            tangle settles down onto a line that runs the full width, and the work hangs under it. */}
        <div className="flex flex-col lg:mt-4 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="order-2 mt-8 lg:order-none lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mt-0">
            <Scribble />
          </div>
          <div className="order-1 mt-5 lg:order-none lg:col-start-1 lg:row-start-2 lg:mt-4">
            <p className="max-w-[38ch] text-xl leading-normal text-pretty">{hero.intro}</p>
            <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              {forBids ? (
                <Link href="/#work" className={`${buttonClass} bg-ink text-white hover:bg-night`}>
                  {hero.workCta}
                </Link>
              ) : (
                <>
                  <ContactButton />
                  <Link
                    href="/#work"
                    className="px-2 py-3 text-center whitespace-nowrap font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-night"
                  >
                    {hero.workCta}
                  </Link>
                </>
              )}
            </div>
          </div>
          {/* The top margin is half the drawing's height, which puts this row exactly on the line */}
          <div className="relative order-3 -mx-5 overflow-x-auto overflow-y-hidden border-t-[3px] border-ink px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:overflow-x-clip sm:px-8 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:mt-[16.43%] lg:overflow-visible lg:border-0 lg:pr-0 lg:pl-12">
            <HungWork />
          </div>
        </div>
      </div>
    </section>
  );
}

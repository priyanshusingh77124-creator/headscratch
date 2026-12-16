import Link from "next/link";
import { site } from "@/data/site";

/** What the bots and tools get done overnight, as entries either side of the margin rule */
export function Night() {
  const { heading, intro, items } = site.night;
  return (
    <section id="night" className="bg-night text-white">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[2fr_3fr]">
        <div>
          <h2 className="text-4xl leading-tight font-bold tracking-[-0.01em] text-balance sm:text-5xl">{heading}</h2>
          <p className="mt-3 max-w-[42ch] text-pretty text-white/90">{intro}</p>
        </div>
        <ol>
          {items.map((item) => (
            <li key={item.time} className="group grid grid-cols-[5.75rem_1fr] sm:grid-cols-[7rem_1fr]">
              <p className="pt-0.5 pr-4 text-right font-bold text-marker tabular-nums">{item.time}</p>
              <p className="border-l-2 border-margin pb-7 pl-5 text-pretty group-last:pb-1 sm:pl-7 sm:text-xl sm:leading-normal">
                {item.text}{" "}
                {item.link && (
                  <Link href={item.link.href} className="font-semibold whitespace-nowrap underline decoration-2 underline-offset-4 hover:text-marker">
                    {item.link.label}
                  </Link>
                )}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

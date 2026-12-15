import Link from "next/link";
import { site } from "@/data/site";

export function Services() {
  const { services } = site;
  return (
    <section id="services" className="border-y border-rule bg-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="py-14 sm:py-20">
          <h2 className="text-4xl leading-tight font-bold tracking-[-0.01em] sm:text-5xl">
            {services.heading}
          </h2>
          <p className="mt-3 text-pencil">{services.intro}</p>
        </div>
        {/* Problem on the left, worked answer past the pink margin line */}
        <ul>
          {services.items.map((s) => (
            <li key={s.name} className="grid border-t border-rule md:grid-cols-[1fr_1.1fr]">
              <p className="pt-7 pb-4 text-2xl leading-snug font-medium text-pretty md:py-9 md:pr-12">
                {s.problem}
              </p>
              <div className="mb-8 border-l-2 border-margin pl-5 md:mb-0 md:py-9 md:pl-10">
                <h3 className="text-xl font-bold">
                  <span className="marker">{s.name}</span>
                </h3>
                <p className="mt-2 max-w-[52ch] text-pretty">{s.answer}</p>
                {s.demo ? (
                  <Link
                    href={`/work/${s.demo}`}
                    className="mt-2 inline-block py-1 font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-night"
                  >
                    {services.demoLabel}
                    <span className="sr-only">: {s.name}</span>
                  </Link>
                ) : (
                  <p className="mt-2 py-1 text-base text-pencil">{services.noDemoLabel}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

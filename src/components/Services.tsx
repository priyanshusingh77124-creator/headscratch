import Link from "next/link";
import { site } from "@/data/site";
import { TryIt } from "./tries/TryIt";

export function Services() {
  const { services } = site;
  return (
    <section id="services" className="border-y border-rule bg-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="py-14 sm:py-20">
          <h2 className="text-4xl leading-tight font-bold tracking-[-0.01em] sm:text-5xl">
            {services.heading}
          </h2>
          <p className="mt-3 max-w-[60ch] text-pretty text-pencil">{services.intro}</p>
        </div>
        {/* Problem on the left, worked answer past the pink margin line */}
        <ul>
          {services.items.map((s) => (
            <li key={s.name} className="grid border-t border-rule md:grid-cols-[1fr_1.1fr]">
              <p className={`pt-7 pb-4 text-2xl leading-snug font-medium text-pretty md:py-9 md:pr-12 ${s.tryIt ? "md:sticky md:top-16 md:self-start" : ""}`}>
                {s.problem}
              </p>
              <div className="mb-8 border-l-2 border-margin pl-5 md:mb-0 md:py-9 md:pl-10">
                <h3 className="text-xl font-bold">
                  <span className="marker">{s.name}</span>
                </h3>
                <p className="mt-2 max-w-[52ch] text-pretty">{s.answer}</p>
                {s.links && (
                  <p className="mt-2 flex flex-wrap gap-x-6">
                    {s.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-block py-1 font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-night"
                      >
                        {link.label}
                        <span className="sr-only">: {s.name}</span>
                      </Link>
                    ))}
                  </p>
                )}
                {s.tryIt && (
                  <details open={s.tryIt === "booking"} className="group mt-3">
                    <summary className="inline-flex cursor-pointer list-none items-center gap-2 py-2 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        aria-hidden="true"
                        className="transition-transform duration-200 ease-snappy group-open:rotate-45 motion-reduce:transition-none"
                      >
                        <path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      </svg>
                      {services.tryLabel}
                      <span className="sr-only">: {s.name}</span>
                    </summary>
                    <div className="mt-2 max-w-xl rounded-lg bg-paper p-4 ring-1 ring-rule sm:p-5">
                      <TryIt kind={s.tryIt} />
                    </div>
                  </details>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

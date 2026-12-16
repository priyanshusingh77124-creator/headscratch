import { site } from "@/data/site";

export function Faq() {
  const { heading, items } = site.faq;
  return (
    <section id="questions" className="border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[2fr_3fr]">
        <h2 className="text-4xl leading-tight font-bold tracking-[-0.01em] sm:text-5xl">{heading}</h2>
        <div className="border-b border-rule">
          {items.map((item) => (
            <details key={item.ask} className="group border-t border-rule">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 text-xl leading-snug font-bold hover:text-ink [&::-webkit-details-marker]:hidden">
                {item.ask}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  aria-hidden="true"
                  className="shrink-0 text-ink transition-transform duration-200 ease-snappy group-open:rotate-45 motion-reduce:transition-none"
                >
                  <path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="max-w-[58ch] pb-6 text-pretty">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

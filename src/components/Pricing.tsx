import { site } from "@/data/site";
import { formatINR } from "@/lib/format";

export function Pricing() {
  const { heading, intro, from, tiers, lists } = site.pricing;
  return (
    <section id="prices" className="border-b border-rule bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="text-4xl leading-tight font-bold tracking-[-0.01em] sm:text-5xl">{heading}</h2>
        <p className="mt-3 max-w-[56ch] text-pretty">{intro}</p>
        <ul className="mt-10 border-b border-rule">
          {tiers.map((tier) => (
            <li
              key={tier.name}
              className="grid gap-x-10 gap-y-1 border-t border-rule py-6 sm:grid-cols-[8rem_1fr_auto] sm:items-baseline"
            >
              <h3 className="text-2xl font-bold">{tier.name}</h3>
              <p className="text-pretty">{tier.examples}</p>
              <p className="mt-1 tabular-nums sm:mt-0 sm:text-right">
                {from} <span className="marker mr-0! ml-1! text-3xl font-bold">{formatINR(tier.price)}</span>
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 sm:gap-10">
          {lists.map((list) => (
            <div key={list.heading}>
              <h3 className="text-xl font-bold">{list.heading}</h3>
              <ul className="mt-2 list-disc pl-5 marker:text-pencil">
                {list.items.map((item) => (
                  <li key={item} className="py-0.5 text-pretty">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { site } from "@/data/site";
import { CheckForm } from "./CheckForm";

export function AddOns() {
  const { heading, intro, listHeading, items, note } = site.addOns;
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
        <div>
          <h2 className="text-4xl leading-tight font-bold tracking-[-0.01em] text-balance sm:text-5xl">{heading}</h2>
          <p className="mt-3 max-w-[46ch] text-pretty">{intro}</p>
        </div>
        <CheckForm copy={site.check} />
      </div>
      <h3 className="mt-14 text-2xl font-bold">{listHeading}</h3>
      <ul className="mt-5 grid gap-x-16 border-b border-rule md:grid-cols-2">
        {items.map((item) => (
          <li key={item.name} className="border-t border-rule py-4">
            <p className="text-xl leading-snug font-bold">{item.name}</p>
            <p className="mt-1 text-pretty">{item.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-5 max-w-[62ch] text-pretty text-pencil">{note}</p>
    </section>
  );
}

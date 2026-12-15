import { site } from "@/data/site";

export function AddOns() {
  const { heading, intro, items, note } = site.addOns;
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <h2 className="text-4xl leading-tight font-bold tracking-[-0.01em] sm:text-5xl">{heading}</h2>
      <p className="mt-3 max-w-[52ch] text-pretty">{intro}</p>
      <ul className="mt-10 border-b border-rule">
        {items.map((item) => (
          <li key={item.name} className="border-t border-rule py-4 md:grid md:grid-cols-[1fr_1.1fr]">
            <p className="text-xl leading-snug font-bold md:pr-12">{item.name}</p>
            <p className="mt-1 text-pretty md:mt-0 md:pl-10">{item.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-[62ch] text-pretty text-pencil">{note}</p>
    </section>
  );
}

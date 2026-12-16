import Link from "next/link";
import { site, type LookName } from "@/data/site";

/** Everything on offer, beside one shop drawn three ways. The looks switch with CSS alone. */
export function Make() {
  const { heading, intro, items, looks } = site.make;
  const { shop } = looks;
  return (
    <section id="make" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <h2 className="text-4xl leading-tight font-bold tracking-[-0.01em] sm:text-5xl">{heading}</h2>
      <p className="mt-3 max-w-[56ch] text-pretty">{intro}</p>
      <div className="mt-10 grid gap-x-16 gap-y-14 lg:grid-cols-[1fr_1.1fr]">
        <ul className="self-start border-b border-rule">
          {items.map((item) => (
            <li key={item.name} className="border-t border-rule py-4">
              <h3 className="text-xl leading-snug font-bold">{item.name}</h3>
              <p className="mt-0.5 text-pretty">
                {item.text}{" "}
                {item.link && (
                  <Link href={item.link.href} className="font-semibold whitespace-nowrap text-ink underline decoration-2 underline-offset-4 hover:text-night">
                    {item.link.label}
                  </Link>
                )}
              </p>
            </li>
          ))}
        </ul>
        <div className="looks lg:sticky lg:top-24 lg:self-start">
          <h3 className="text-2xl font-bold">{looks.heading}</h3>
          <p className="mt-1">{looks.intro}</p>
          <fieldset className="mt-4 flex flex-wrap gap-2">
            <legend className="sr-only">{looks.pick}</legend>
            {(Object.keys(looks.names) as LookName[]).map((name, i) => (
              <label
                key={name}
                className="cursor-pointer rounded-lg px-3.5 py-2 leading-snug ring-1 ring-pencil ring-inset hover:bg-white has-checked:bg-marker has-checked:font-semibold has-checked:ring-2 has-checked:ring-night has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink"
              >
                <input type="radio" name="look" value={name} defaultChecked={i === 0} className="sr-only" />
                {looks.names[name]}
              </label>
            ))}
          </fieldset>
          <div className="mt-4 overflow-hidden rounded-xl border-4 border-night bg-night">
            <div className="shopfront">
              <span className="shop-buttons" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <p className="shop-name">{shop.name}</p>
              <p className="shop-line">{shop.line}</p>
              <p className="shop-text">{shop.text}</p>
              <span className="shop-cta">{shop.button}</span>
              <ul className="shop-prices">
                {shop.prices.map(([name, price]) => (
                  <li key={name}>
                    <span>{name}</span> <span>{price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-2 text-base text-pencil">{looks.note}</p>
        </div>
      </div>
    </section>
  );
}

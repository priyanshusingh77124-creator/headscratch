import Link from "next/link";
import { site } from "@/data/site";
import { ProjectShots } from "./ProjectShots";

const link = "inline-block py-2 font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-night";

/** HeadScratch's own products, either side of the margin rule. */
export function Products() {
  const { products, work } = site;
  const items = site.projects.filter((p) => p.product);
  return (
    <section id="products" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="max-w-[20ch] text-4xl leading-tight font-bold tracking-[-0.01em] text-balance sm:text-5xl">
          {products.heading}
        </h2>
        <p className="mt-3 max-w-[56ch] text-pretty">{products.intro}</p>
        <div className="mt-10 grid gap-y-16 sm:mt-14 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-0">
          {items.map((p) => (
            <article
              key={p.slug}
              className="lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-y-8 lg:odd:pr-12 lg:even:border-l-2 lg:even:border-margin lg:even:pl-12"
            >
              <div className="lg:self-end">
                <ProjectShots project={p} />
              </div>
              <div className="mt-7 lg:mt-0">
                <p>
                  <mark className="bg-marker px-2 py-0.5 text-night">{p.product?.status}</mark>
                </p>
                <h3 className="mt-3 text-3xl leading-tight font-bold sm:text-4xl">{p.name}</h3>
                <p className="mt-1 text-xl leading-snug">{p.kind}</p>
                <p className="mt-4 max-w-[58ch] text-pretty">{p.summary}</p>
                <p className="mt-3 text-base text-pencil">
                  {work.techLabel} {p.tech}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-6">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener" className={link}>
                      {work.liveLabel}
                      <span className="sr-only">
                        : {p.name} {site.newTab}
                      </span>
                    </a>
                  )}
                  <Link href={`/work/${p.slug}`} className={link}>
                    {products.caseStudyLabel.replace("{name}", p.name)}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { site } from "@/data/site";
import { buttonClass } from "./ContactButton";
import { ProjectShots } from "./ProjectShots";

export function Work() {
  const { work, projects } = site;
  return (
    <section id="work" className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="text-4xl leading-tight font-bold tracking-[-0.01em] sm:text-5xl">{work.heading}</h2>
        <p className="mt-3 max-w-[52ch] text-pretty text-white/90">{work.intro}</p>
        {projects.map((p) => (
          <article key={p.slug} className="mt-10 not-first-of-type:mt-16 not-first-of-type:border-t not-first-of-type:border-white/30 not-first-of-type:pt-16 sm:mt-14 sm:not-first-of-type:mt-24 sm:not-first-of-type:pt-24">
            <ProjectShots project={p} />
            <div className="mt-8 grid gap-6 md:grid-cols-[1fr_1.4fr] md:gap-12">
              <div>
                <h3 className="text-3xl font-bold">{p.name}</h3>
                <p className="mt-1">{p.kind}</p>
                <p className="mt-1 text-marker">{p.label}</p>
              </div>
              <div>
                <p className="max-w-[58ch] text-pretty">{p.summary}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener"
                    className={`${buttonClass} bg-marker text-night hover:bg-white`}
                  >
                    {work.liveLabel}
                    <span className="sr-only">: {p.name} {site.newTab}</span>
                  </a>
                  <Link
                    href={`/work/${p.slug}`}
                    className="py-3 text-center whitespace-nowrap font-semibold underline decoration-2 underline-offset-4 hover:text-marker"
                  >
                    {work.caseStudyLabel}
                    <span className="sr-only">: {p.name}</span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

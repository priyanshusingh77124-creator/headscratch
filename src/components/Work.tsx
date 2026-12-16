import Link from "next/link";
import { site } from "@/data/site";
import { buttonClass } from "./styles";
import { ProjectShots } from "./ProjectShots";

export function Work() {
  const { work, projects } = site;
  return (
    <section id="work" className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="text-4xl leading-tight font-bold tracking-[-0.01em] sm:text-5xl">{work.heading}</h2>
        <p className="mt-3 max-w-[60ch] text-pretty text-white/90">{work.intro}</p>
        {projects.map((p) => (
          <article
            key={p.slug}
            className="mt-10 not-first-of-type:mt-12 not-first-of-type:border-t not-first-of-type:border-white/30 not-first-of-type:pt-12 sm:mt-14 sm:not-first-of-type:mt-16 sm:not-first-of-type:pt-16 lg:grid lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-14"
          >
            <ProjectShots project={p} />
            <div className="mt-7 lg:mt-0">
              <p className="text-marker">{p.label}</p>
              <h3 className="mt-1 text-3xl leading-tight font-bold sm:text-4xl">{p.name}</h3>
              <p className="mt-1 text-xl leading-snug">{p.kind}</p>
              <p className="mt-4 max-w-[58ch] text-pretty">{p.summary}</p>
              <p className="mt-3 max-w-[58ch] text-base text-pretty text-white/80">
                {work.techLabel} {p.tech}
              </p>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener"
                  className={`${buttonClass} bg-marker text-night hover:bg-white`}
                >
                  {work.liveLabel}
                  <span className="sr-only">
                    : {p.name} {site.newTab}
                  </span>
                </a>
                <Link
                  href={`/work/${p.slug}`}
                  className="py-3 text-center font-semibold whitespace-nowrap underline decoration-2 underline-offset-4 hover:text-marker"
                >
                  {work.caseStudyLabel}
                  <span className="sr-only">: {p.name}</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

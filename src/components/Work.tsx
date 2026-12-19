import Link from "next/link";
import { forBids, site } from "@/data/site";
import { AudienceLinks } from "./AudienceLinks";
import { ProjectCard } from "./ProjectCard";

export function Work() {
  const { work } = site;
  const [first, ...rest] = site.projects.filter((p) => !p.product);
  return (
    <section id="work" className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="text-4xl leading-tight font-bold tracking-[-0.01em] sm:text-5xl">{work.heading}</h2>
        <p className="mt-3 max-w-[60ch] text-pretty text-white/90">{work.intro}</p>
        <div className="mt-5">
          <AudienceLinks label={site.audiencePage.pick} dark />
        </div>
        <Link href="/templates" className="mt-2 inline-block py-2 font-semibold underline decoration-2 underline-offset-4 hover:text-marker">
          {work.templatesLink}
        </Link>
        <div className="mt-12 sm:mt-14">
          <ProjectCard project={first} large />
        </div>
        <div className="mt-14 grid gap-x-14 gap-y-14 border-t border-white/30 pt-14 md:grid-cols-2 sm:gap-y-20 sm:pt-16">
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
          {rest.length % 2 === 1 && (
            <div className="flex flex-col items-start justify-center rounded-xl border-2 border-dashed border-white/60 p-7 sm:p-10">
              <h3 className="text-3xl leading-tight font-bold">{work.yours.heading}</h3>
              <p className="mt-2 max-w-[40ch] text-pretty">{work.yours.text}</p>
              <Link
                href={forBids ? "/#services" : "/#contact"}
                className="mt-3 py-2 font-semibold underline decoration-2 underline-offset-4 hover:text-marker"
              >
                {work.yours.link}
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

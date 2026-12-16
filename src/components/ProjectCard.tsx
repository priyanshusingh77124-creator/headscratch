import Link from "next/link";
import { site, type Project } from "@/data/site";
import { ProjectShots } from "./ProjectShots";
import { buttonClass } from "./styles";

/** A project on the blue background. Large puts the pictures beside the words. */
export function ProjectCard({ project: p, large = false }: { project: Project; large?: boolean }) {
  const { work } = site;
  return (
    <article className={large ? "lg:grid lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-14" : ""}>
      <ProjectShots project={p} />
      <div className={large ? "mt-7 lg:mt-0" : "mt-6"}>
        <p className="text-marker">{p.product ? `${p.label}. ${p.product.status}.` : p.label}</p>
        <h3 className={`mt-1 leading-tight font-bold ${large ? "text-3xl sm:text-4xl" : "text-3xl"}`}>{p.name}</h3>
        <p className="mt-1 text-xl leading-snug">{p.kind}</p>
        <p className="mt-3 max-w-[58ch] text-pretty">{p.summary}</p>
        <p className="mt-3 max-w-[58ch] text-base text-pretty text-white/80">
          {work.techLabel} {p.tech}
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener" className={`${buttonClass} bg-marker text-night hover:bg-white`}>
              {work.liveLabel}
              <span className="sr-only">
                : {p.name} {site.newTab}
              </span>
            </a>
          )}
          <Link
            href={`/work/${p.slug}`}
            className={`py-3 font-semibold whitespace-nowrap underline decoration-2 underline-offset-4 hover:text-marker ${p.liveUrl ? "text-center" : ""}`}
          >
            {work.caseStudyLabel}
            <span className="sr-only">: {p.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

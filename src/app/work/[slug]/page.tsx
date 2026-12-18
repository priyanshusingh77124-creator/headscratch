import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactButton } from "@/components/ContactButton";
import { JsonLd } from "@/components/JsonLd";
import { ProjectShots } from "@/components/ProjectShots";
import { buttonClass } from "@/components/styles";
import { forBids, site } from "@/data/site";
import { openGraphFor, projectJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return site.projects.map((p) => ({ slug: p.slug }));
}

async function findProject(params: PageProps<"/work/[slug]">["params"]) {
  const { slug } = await params;
  return site.projects.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug, caseStudy } = await findProject(params);
  const path = `/work/${slug}`;
  return { title: caseStudy.title, description: caseStudy.description, alternates: { canonical: path }, openGraph: openGraphFor(path, "article") };
}

const h2 = "text-3xl leading-tight font-bold sm:text-4xl";

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const project = await findProject(params);
  const { caseStudy: study } = project;
  const next = site.projects[(site.projects.indexOf(project) + 1) % site.projects.length];
  return (
    <>
      <JsonLd data={projectJsonLd(project)} />
      <article className="mx-auto max-w-6xl px-5 pt-4 pb-20 sm:px-8 sm:pb-28">
        <Link
          href={project.product ? "/#products" : "/#work"}
          className="inline-block py-2 font-semibold text-ink underline decoration-2 underline-offset-4"
        >
          {project.product ? site.caseStudyPage.backToProducts : site.caseStudyPage.back}
        </Link>
        <h1 className="mt-4 max-w-[16ch] text-[2.75rem] leading-[1.04] font-bold tracking-[-0.02em] text-balance sm:text-6xl">
          {study.title}
        </h1>
        <p className="mt-6 max-w-[62ch] border-l-2 border-margin pl-5 text-pretty">{study.notice}</p>
        <div className="mt-10">
          <ProjectShots project={project} large />
        </div>
        <p className="mt-10 max-w-[56ch] text-xl leading-normal text-pretty">{study.intro}</p>
        <p className="mt-4 text-pencil">
          {site.work.techLabel} {project.tech}
        </p>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener"
            className={`${buttonClass} mt-6 bg-ink text-white hover:bg-night`}
          >
            {site.work.liveLabel}
            <span className="sr-only"> {site.newTab}</span>
          </a>
        ) : (
          project.product && (
            <p className="mt-6 font-bold">
              <mark className="bg-marker px-2 py-1 text-night">{project.product.status}</mark>
            </p>
          )
        )}

        <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_20rem] lg:items-start lg:gap-20">
          <div className="space-y-14">
            {study.sections.map((s) => (
              <section key={s.heading}>
                <h2 className={h2}>{s.heading}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="mt-4 max-w-[62ch] text-pretty">
                    {p}
                  </p>
                ))}
                {s.points && (
                  <dl className="mt-6 space-y-6">
                    {s.points.map((point) => (
                      <div key={point.title}>
                        <dt className="text-xl font-bold">{point.title}</dt>
                        <dd className="mt-1 max-w-[62ch] text-pretty">{point.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </section>
            ))}
            {study.scores && (
              <section>
                <h2 className={h2}>{study.scores.heading}</h2>
                <p className="mt-4">{study.scores.intro}</p>
                <table className="mt-6 w-full max-w-xl text-left tabular-nums">
                  <thead>
                    <tr>
                      {study.scores.columns.map((col) => (
                        <th key={col} scope="col" className="pb-2 font-bold">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {study.scores.rows.map(([label, phone, laptop]) => (
                      <tr key={label} className="border-t border-rule">
                        <th scope="row" className="py-3 pr-4 font-normal">
                          {label}
                        </th>
                        <td className="py-3">{phone}</td>
                        <td className="py-3">{laptop}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-base text-pencil">{study.scores.note}</p>
              </section>
            )}
          </div>
          <Image
            src={study.sidePhoto.src}
            alt={study.sidePhoto.alt}
            sizes="320px"
            className="w-full max-w-80 rounded-3xl border-8 border-night lg:sticky lg:top-8"
          />
        </div>
      </article>
      <section data-has-contact className="border-t border-rule bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <h2 className={h2}>{site.caseStudyPage.closingHeading}</h2>
          <p className="mt-3 max-w-[56ch] text-pretty">{study.closing}</p>
          {forBids ? (
            <p className="mt-3 max-w-[56ch] text-pretty">{site.bidContact.text}</p>
          ) : (
            <div className="mt-6">
              <ContactButton />
            </div>
          )}
        </div>
      </section>
      <nav aria-label={site.caseStudyPage.next} className="border-t border-rule">
        <Link href={`/work/${next.slug}`} className="group mx-auto block max-w-6xl px-5 py-8 sm:px-8">
          <span className="text-pencil">{site.caseStudyPage.next}</span>
          <span className="mt-1 block text-2xl font-bold text-ink underline decoration-2 underline-offset-4 group-hover:text-night">
            {next.name}
          </span>
          <span className="mt-1 block">{next.kind}</span>
        </Link>
      </nav>
    </>
  );
}

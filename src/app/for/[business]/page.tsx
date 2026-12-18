import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AudienceLinks } from "@/components/AudienceLinks";
import { ContactButton } from "@/components/ContactButton";
import { JsonLd } from "@/components/JsonLd";
import { ProjectCard } from "@/components/ProjectCard";
import { forBids, site } from "@/data/site";
import { formatINR } from "@/lib/format";
import { audienceJsonLd, openGraphFor } from "@/lib/seo";

export function generateStaticParams() {
  return site.audiences.map((a) => ({ business: a.slug }));
}

async function findAudience(params: PageProps<"/for/[business]">["params"]) {
  const { business } = await params;
  return site.audiences.find((a) => a.slug === business) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/for/[business]">): Promise<Metadata> {
  const { slug, seoTitle, description } = await findAudience(params);
  const path = `/for/${slug}`;
  return { title: seoTitle, description, alternates: { canonical: path }, openGraph: openGraphFor(path) };
}

const h2 = "text-4xl leading-tight font-bold tracking-[-0.01em] sm:text-5xl";

/** One page for each kind of business, so a message to a clinic can link to clinic things only */
export default async function BusinessPage({ params }: PageProps<"/for/[business]">) {
  const audience = await findAudience(params);
  const { audiencePage, pricing } = site;
  const projects = audience.projects.flatMap((slug) => site.projects.filter((p) => p.slug === slug));
  return (
    <>
      <JsonLd data={audienceJsonLd(audience)} />
      <section data-has-contact className="mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-20">
        <h1 className="max-w-[15ch] text-[2.75rem] leading-[1.04] font-bold tracking-[-0.02em] text-balance sm:text-7xl">{audience.title}</h1>
        <p className="mt-6 max-w-[54ch] text-xl leading-normal text-pretty">{audience.intro}</p>
        {forBids ? (
          <p className="mt-4 max-w-[54ch] text-pretty">{site.bidContact.text}</p>
        ) : (
          <div className="mt-7">
            <ContactButton message={audience.message} />
          </div>
        )}
      </section>
      <section className="border-t border-rule bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className={`${h2} py-14 sm:py-16`}>{audiencePage.needsHeading}</h2>
          <ul>
            {audience.needs.map((need) => (
              <li key={need.problem} className="grid border-t border-rule md:grid-cols-[1fr_1.1fr]">
                <h3 className="pt-7 pb-4 text-2xl leading-snug font-medium text-pretty md:py-9 md:pr-12">{need.problem}</h3>
                <div className="mb-8 border-l-2 border-margin pl-5 md:mb-0 md:py-9 md:pl-10">
                  <p className="max-w-[52ch] text-pretty">{need.answer}</p>
                  {need.link && (
                    <Link href={need.link.href} className="mt-2 inline-block py-1 font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-night">
                      {need.link.label}
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <h2 className={h2}>{audiencePage.workHeading}</h2>
          <div className="mt-10 grid gap-x-14 gap-y-14 sm:mt-14 md:grid-cols-2 sm:gap-y-20">
            {projects.map((p, i) => {
              // With an odd number, the first gets the whole row
              const large = i === 0 && projects.length % 2 === 1;
              return (
                <div key={p.slug} className={large ? "md:col-span-2" : ""}>
                  <ProjectCard project={p} large={large} />
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section data-has-contact className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <h2 className={h2}>{forBids ? site.bidContact.heading : site.contactSection.heading}</h2>
        {forBids ? (
          <p className="mt-4 max-w-[54ch] text-pretty">{site.bidContact.text}</p>
        ) : (
          <>
            <p className="mt-4 max-w-[54ch] text-pretty">
              {audiencePage.cost.replace("{price}", formatINR(pricing.tiers[0].price))}{" "}
              <Link href="/#prices" className="font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-night">
                {audiencePage.costLink}
              </Link>
            </p>
            <div className="mt-6">
              <ContactButton message={audience.message} />
            </div>
          </>
        )}
        <div className="mt-14">
          <AudienceLinks label={audiencePage.others} except={audience.slug} />
        </div>
      </section>
    </>
  );
}

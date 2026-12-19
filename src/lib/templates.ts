import type { TemplateItem } from "@/components/Templates";
import { forBids, site } from "@/data/site";
import { formatINR } from "@/lib/format";

/** Each template with what it needs from its project, ready for the page. Demos that aren't live are left out. */
export function templateItems(): TemplateItem[] {
  const { templates, projects, pricing, templatesPage } = site;
  return templates.flatMap((t) => {
    const project = projects.find((p) => p.slug === t.project);
    if (!project?.liveUrl) return [];
    const tier = !forBids && pricing.tiers.find((x) => x.name === t.tier);
    return [
      {
        slug: project.slug,
        name: project.name,
        title: t.title,
        goodFor: t.goodFor,
        changes: t.changes,
        pitch: t.pitch,
        price: tier ? `${pricing.from} ${formatINR(tier.price)}` : templatesPage.priceAsk,
        minPrice: tier ? tier.price : undefined,
        demoUrl: project.liveUrl,
        phone: project.phone,
      },
    ];
  });
}

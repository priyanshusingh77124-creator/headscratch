import { forBids, site } from "@/data/site";
import { templateItems } from "@/lib/templates";
import { formatINR } from "@/lib/format";
import { homeDescription } from "@/lib/seo";

/**
 * /llms.txt: a plain summary of the site for AI assistants (see llmstxt.org).
 * Built from site.ts, so it says only what the pages say. The copy for bids leaves out contact details and prices.
 */
export function GET() {
  const { contact, services, pricing, audiences, projects, faq, process, check } = site;
  const link = (path: string) => site.url + path;
  const lines: string[] = [`# ${site.name}`, "", `> ${homeDescription()}`, "", site.seo.llmsIntro, ""];

  if (!forBids) {
    lines.push("## Contact", "");
    if (contact.whatsapp) lines.push(`- WhatsApp: ${contact.whatsapp}`);
    if (contact.email) lines.push(`- Email: ${contact.email}`);
    lines.push(`- Website: ${site.url}`, ...contact.profiles.map((p) => `- ${p.label}: ${p.href}`), "");
  }

  lines.push("## Services", "");
  for (const s of services.items) {
    const proof = s.links?.map((l) => `[${l.label}](${l.href.startsWith("/") ? link(l.href) : l.href})`).join(", ");
    lines.push(`- **${s.name}**. Problem it solves: “${s.problem}” ${s.answer}${proof ? ` ${proof}` : ""}`);
  }
  lines.push("");

  if (!forBids) {
    lines.push("## Prices", "", pricing.intro, "");
    for (const t of pricing.tiers) lines.push(`- ${t.name}: ${pricing.from} ${formatINR(t.price)}. ${t.examples}.`);
    for (const l of pricing.lists) lines.push("", `${l.heading}:`, ...l.items.map((i) => `- ${i}`));
    lines.push("");
  }

  lines.push("## By kind of business", "");
  for (const a of audiences) lines.push(`- [${a.seoTitle}](${link(`/for/${a.slug}`)}): ${a.description}`);
  lines.push("");

  lines.push("## Work", "", "Each project says whether it is a real client project, a demo for a made-up business, or a HeadScratch product.", "");
  for (const p of projects) {
    const extra = [p.liveUrl && `Try it: <${p.liveUrl}>`, p.product && `Status: ${p.product.status}`].filter(Boolean).join(". ");
    lines.push(`- [${p.name}](${link(`/work/${p.slug}`)}) (${p.label}). ${p.summary} Built with ${p.tech}.${extra ? ` ${extra}.` : ""}`);
  }
  lines.push("");

  lines.push("## Start from a demo", "", `[${site.templatesPage.title}](${link("/templates")}): ${site.templatesPage.description}`, "");
  for (const t of templateItems()) lines.push(`- ${t.title}, from the ${t.name} demo <${t.demoUrl}>. Good for: ${t.goodFor}. Price: ${t.price}`);
  lines.push("");

  lines.push("## Free tool", "", `- [${check.title}](${link("/check")}): ${check.description}`, "");

  lines.push("## How it goes", "", ...process.steps.map((s, i) => `${i + 1}. ${s.title}. ${s.text}`), "");

  lines.push("## Questions", "");
  for (const q of faq.items) lines.push(`### ${q.ask}`, "", q.answer, "");

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

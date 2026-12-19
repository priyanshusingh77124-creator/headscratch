import type { Audience, Project } from "@/data/site";
import { forBids, site } from "@/data/site";
import { formatINR } from "@/lib/format";
import { templateItems } from "@/lib/templates";

/**
 * Structured data (JSON-LD) that tells search engines and AI assistants who runs the site,
 * what's on offer and what each page is. Everything here is also visible on the page.
 * Empty details are left out, and the copy for bids leaves out contact details and prices.
 */

const businessId = `${site.url}/#business`;
const personId = `${site.url}/#priyanshu`;
const websiteId = `${site.url}/#website`;

/** Text for the `<script type="application/ld+json">` tag, safe against `</script>` in the data */
export function jsonLdText(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** The search description for the home page, with the lowest starting price filled in */
export function homeDescription() {
  return site.seo.description.replace("{price}", formatINR(site.pricing.tiers[0].price));
}

/**
 * Open Graph details for one page. Next replaces a parent's `openGraph` instead of merging it,
 * so every page passes the whole set.
 */
export function openGraphFor(path: string, type: "website" | "article" = "website") {
  return { siteName: site.name, locale: "en_IN", type, url: path };
}

function areaServed() {
  return site.seo.areaServed.map((name) => (name === "Worldwide" ? name : { "@type": "Country", name }));
}

function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: site.name, path: "" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: site.url + item.path,
    })),
  };
}

/** Home page: the site, the business, the person behind it, what's on offer and the questions answered on the page */
export function businessJsonLd() {
  const { contact, services, pricing, faq, about } = site;
  const telephone = contact.whatsapp.replace(/\s/g, "");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        description: homeDescription(),
        inLanguage: "en-IN",
        publisher: { "@id": businessId },
      },
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon.svg`,
        image: `${site.url}/opengraph-image.png`,
        description: site.description,
        slogan: site.hero.headline.join(" "),
        founder: { "@id": personId },
        employee: { "@id": personId },
        areaServed: areaServed(),
        knowsAbout: site.seo.knowsAbout,
        ...(!forBids && contact.email && { email: contact.email }),
        ...(!forBids && telephone && { telephone }),
        ...(!forBids && { priceRange: `${formatINR(pricing.tiers[0].price)}+`, currenciesAccepted: "INR" }),
        ...(contact.profiles.length > 0 && { sameAs: contact.profiles.map((p) => p.href) }),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: services.heading,
          itemListElement: services.items.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, description: s.answer, provider: { "@id": businessId } },
          })),
        },
        ...(!forBids && {
          makesOffer: pricing.tiers.map((t) => ({
            "@type": "Offer",
            name: `${t.name} job`,
            description: t.examples,
            priceSpecification: { "@type": "PriceSpecification", minPrice: t.price, priceCurrency: "INR" },
          })),
        }),
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Priyanshu",
        jobTitle: site.seo.jobTitle,
        description: about.paragraphs[0],
        worksFor: { "@id": businessId },
        knowsAbout: site.seo.knowsAbout,
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faq.items.map((q) => ({
          "@type": "Question",
          name: q.ask,
          acceptedAnswer: { "@type": "Answer", text: q.answer },
        })),
      },
    ],
  };
}

/** A page for one kind of business: the services it offers that business, and where it sits in the site */
export function audienceJsonLd(audience: Audience) {
  const url = `${site.url}/for/${audience.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: audience.seoTitle,
        description: audience.description,
        url,
        provider: { "@id": businessId },
        areaServed: areaServed(),
        audience: { "@type": "BusinessAudience", name: audience.label.replace(/^an? /, "") },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: audience.seoTitle,
          itemListElement: audience.needs.map((n) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: n.problem, description: n.answer },
          })),
        },
        ...(!forBids && {
          offers: {
            "@type": "Offer",
            priceSpecification: { "@type": "PriceSpecification", minPrice: site.pricing.tiers[0].price, priceCurrency: "INR" },
          },
        }),
      },
      breadcrumbs([{ name: audience.seoTitle, path: `/for/${audience.slug}` }]),
    ],
  };
}

/** A case study: what was made, who made it, and whether it's real, a demo or HeadScratch's own product */
export function projectJsonLd(project: Project) {
  const url = `${site.url}/work/${project.slug}`;
  const image = (project.desktop ?? project.phone).src.src;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": project.product ? "SoftwareApplication" : "CreativeWork",
        "@id": `${url}#work`,
        name: project.name,
        headline: project.caseStudy.title,
        description: project.caseStudy.description,
        abstract: project.summary,
        url,
        image: image.startsWith("http") ? image : site.url + image,
        genre: project.kind,
        disambiguatingDescription: project.label,
        creator: { "@id": businessId },
        author: { "@id": personId },
        keywords: project.tech,
        ...(project.liveUrl && { sameAs: project.liveUrl }),
        ...(project.product && { applicationCategory: "BusinessApplication", creativeWorkStatus: project.product.status }),
      },
      breadcrumbs([{ name: project.caseStudy.title, path: `/work/${project.slug}` }]),
    ],
  };
}

/** The free website check-up, which is a tool anyone can use */
export function checkJsonLd() {
  const url = `${site.url}/check`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#tool`,
        name: site.check.title,
        description: site.check.description,
        url,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
        provider: { "@id": businessId },
      },
      breadcrumbs([{ name: site.check.title, path: "/check" }]),
    ],
  };
}

/** The templates page: a list of demos that can be rebuilt for a business, with starting prices where they're fixed */
export function templatesJsonLd() {
  const url = `${site.url}/templates`;
  const { templatesPage } = site;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        name: templatesPage.title,
        description: templatesPage.description,
        url,
        isPartOf: { "@id": websiteId },
        about: { "@id": businessId },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: templateItems().map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: t.title,
              description: `${t.goodFor}. Starts from the ${t.name} demo: ${t.changes.join(", ").toLowerCase()}.`,
              url: t.demoUrl,
              subjectOf: `${site.url}/work/${t.slug}`,
              provider: { "@id": businessId },
              ...(t.minPrice !== undefined && {
                offers: {
                  "@type": "Offer",
                  priceSpecification: { "@type": "PriceSpecification", minPrice: t.minPrice, priceCurrency: "INR" },
                },
              }),
            },
          })),
        },
      },
      breadcrumbs([{ name: templatesPage.title, path: "/templates" }]),
    ],
  };
}

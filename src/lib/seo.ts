import { forBids, site } from "@/data/site";

/** Tells search engines who runs the site and what's on offer. Empty details are left out. */
export function businessJsonLd() {
  const { contact, services } = site;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en-IN" },
      {
        "@type": "Organization",
        "@id": `${site.url}/#business`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon.svg`,
        description: site.description,
        founder: { "@type": "Person", name: "Priyanshu" },
        ...(!forBids && { email: contact.email, telephone: contact.whatsapp.replace(/\s/g, "") }),
        ...(contact.profiles.length > 0 && { sameAs: contact.profiles.map((p) => p.href) }),
        makesOffer: services.items.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.answer },
        })),
      },
    ],
  };
}

import { forBids, site } from "@/data/site";
import { MessageBuilder } from "./MessageBuilder";

export function Contact() {
  const { about, bidContact, contact, contactSection: c } = site;
  return (
    <section id="contact" data-has-contact className="border-t border-rule bg-white">
      <div className="mx-auto grid max-w-6xl px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="py-16 sm:py-24 lg:pr-14">
          <h2 className="text-4xl leading-[1.05] font-bold tracking-[-0.02em] text-balance sm:text-6xl">
            {forBids ? bidContact.heading : c.heading}
          </h2>
          <p className="mt-5 max-w-[46ch] text-xl leading-normal text-pretty">{forBids ? bidContact.text : c.intro}</p>
          {!forBids && (
            <MessageBuilder copy={c} contact={contact} services={site.services.items.map((s) => s.name)} newTab={site.newTab} />
          )}
          {contact.profiles.length > 0 && (
            <ul aria-label={c.profilesLabel} className="mt-6 flex flex-wrap gap-x-6">
              {contact.profiles.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-2 font-semibold text-ink underline decoration-2 underline-offset-4"
                  >
                    {p.label}
                    <span className="sr-only"> {site.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mb-16 max-w-[60ch] border-l-2 border-margin pl-5 lg:mb-0 lg:py-24 lg:pl-10">
          <h3 className="text-2xl font-bold">{about.heading}</h3>
          {about.paragraphs.map((p) => (
            <p key={p} className="mt-4 text-pretty">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

import { site } from "@/data/site";
import { emailHref, whatsappHref } from "@/lib/links";
import { buttonClass } from "./ContactButton";

export function Contact() {
  const { about, contact, contactSection: c } = site;
  const whatsapp = whatsappHref();
  const email = emailHref();
  return (
    <section id="contact" className="border-t border-rule bg-white">
      <div className="mx-auto grid max-w-6xl px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="py-16 sm:py-24 lg:pr-14">
          <h2 className="text-4xl leading-[1.05] font-bold tracking-[-0.02em] text-balance sm:text-6xl">
            {c.heading}
          </h2>
          <p className="mt-5 max-w-[46ch] text-xl leading-normal text-pretty">{c.intro}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonClass} bg-ink text-white hover:bg-night`}
              >
                {c.whatsappLabel}
                <span className="sr-only"> {site.newTab}</span>
              </a>
            )}
            {email && (
              <a
                href={email}
                className={`${buttonClass} text-ink ring-2 ring-ink ring-inset hover:bg-ink hover:text-white`}
              >
                {c.emailLabel}
              </a>
            )}
          </div>
          {email && <p className="mt-5 break-words text-pencil select-all">{contact.email}</p>}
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

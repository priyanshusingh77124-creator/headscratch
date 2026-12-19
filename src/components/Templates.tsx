"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import type { Site } from "@/data/site";
import { emailHref, whatsappHref } from "@/lib/links";
import { previewHref } from "@/lib/preview";
import { buttonClass } from "./styles";

export type TemplateItem = {
  slug: string;
  name: string;
  title: string;
  goodFor: string;
  changes: string[];
  /** For the preview message, e.g. "online booking" */
  pitch: string;
  price: string;
  /** For search engines; left out when the price depends on the job */
  minPrice?: number;
  demoUrl: string;
  phone: { src: StaticImageData; alt: string };
};

type Props = {
  items: TemplateItem[];
  copy: Site["templatesPage"];
  contact: Site["contact"];
  newTab: string;
  forBids: boolean;
};

const link = "inline-block py-2 font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-night";
const pill =
  "cursor-pointer rounded-lg px-3.5 py-2.5 text-base leading-snug ring-1 ring-pencil ring-inset hover:bg-paper has-checked:bg-marker has-checked:font-semibold has-checked:ring-2 has-checked:ring-night has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink";
const field = "mt-2 w-full max-w-md rounded-lg bg-white px-4 py-3 ring-1 ring-pencil ring-inset";

/** The list of demos, with a name box that puts the visitor's business on every one, and a brief to send. */
export function Templates({ items, copy: c, contact, newTab, forBids }: Props) {
  const id = useId();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [picked, setPicked] = useState("");
  const [changes, setChanges] = useState<string[]>([]);
  const [business, setBusiness] = useState("");
  const [notes, setNotes] = useState("");
  const formRef = useRef<HTMLElement>(null);

  const typed = name.trim();
  const chosen = items.find((t) => t.slug === picked);
  const f = c.form;
  const message = [
    chosen
      ? f.start.replace("{template}", () => `${chosen.title.charAt(0).toLowerCase()}${chosen.title.slice(1)} like ${chosen.name}`)
      : f.startAny,
    business.trim() && f.business.replace("{business}", () => business.trim()),
    changes.length > 0 && f.change.replace("{changes}", () => changes.join(", ").toLowerCase()),
    notes.trim() && f.notes.replace("{notes}", () => notes.trim()),
  ]
    .filter(Boolean)
    .join("\n");
  const whatsapp = whatsappHref(contact, message);
  const email = emailHref(contact, message);

  function makeMine(slug: string) {
    setPicked(slug);
    if (typed && !business) setBusiness(city.trim() ? `${typed}, ${city.trim()}` : typed);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    formRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    // Move focus with the view, so keyboard and screen reader users land in the form too
    formRef.current?.querySelector<HTMLInputElement>(`input[value="${slug}"]`)?.focus({ preventScroll: true });
  }

  return (
    <>
      <div className="mt-9 grid max-w-2xl gap-x-5 gap-y-4 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <label htmlFor={`${id}-name`} className="block font-bold">
            {c.nameLabel}
          </label>
          <input
            id={`${id}-name`}
            aria-describedby={`${id}-name-hint`}
            value={name}
            maxLength={60}
            autoComplete="organization"
            onChange={(e) => setName(e.target.value)}
            className={`${field} max-w-none`}
          />
        </div>
        <div>
          <label htmlFor={`${id}-city`} className="block font-bold">
            {c.cityLabel}
          </label>
          <input
            id={`${id}-city`}
            value={city}
            maxLength={40}
            autoComplete="address-level2"
            onChange={(e) => setCity(e.target.value)}
            className={`${field} max-w-none`}
          />
        </div>
        <p id={`${id}-name-hint`} aria-live="polite" className="text-base text-pencil sm:col-span-2">
          {typed ? (
            <mark className="bg-marker px-1 text-night [box-decoration-break:clone]">{c.named.replace("{name}", () => typed)}</mark>
          ) : (
            c.nameHint
          )}
        </p>
      </div>

      <ul className="mt-14 border-b border-rule sm:mt-20">
        {items.map((t) => (
          <li key={t.slug} className="grid border-t border-rule md:grid-cols-[1fr_1.1fr]">
            <div className="flex items-start gap-5 pt-8 pb-6 md:py-10 md:pr-12">
              <Image
                src={t.phone.src}
                alt={t.phone.alt}
                sizes="(min-width: 640px) 112px, 88px"
                className="w-22 shrink-0 rounded-xl ring-1 ring-rule sm:w-28"
              />
              <div>
                <h2 className="text-2xl leading-snug font-bold text-pretty sm:text-3xl">{t.title}</h2>
                <p className="mt-1 text-pencil">{t.name}</p>
              </div>
            </div>
            <div className="mb-10 border-l-2 border-margin pl-5 md:mb-0 md:py-10 md:pl-10">
              <dl className="grid gap-y-4">
                <div>
                  <dt className="font-bold">{c.goodForLabel}</dt>
                  <dd className="max-w-[52ch] text-pretty">{t.goodFor}</dd>
                </div>
                <div>
                  <dt className="font-bold">{c.changesLabel}</dt>
                  <dd>
                    <ul className="max-w-[52ch] list-disc pl-5 marker:text-margin">
                      {t.changes.map((change) => (
                        <li key={change} className="text-pretty">
                          {change}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="font-bold">{c.priceLabel}</dt>
                  <dd className="max-w-[52ch] text-pretty">{t.price}</dd>
                </div>
              </dl>
              <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
                <a href={previewHref(t.demoUrl, typed, city, forBids)} target="_blank" rel="noopener" className={link}>
                  {typed ? c.openNamed.replace("{name}", () => typed) : c.openDemo}
                  <span className="sr-only"> {newTab}</span>
                </a>
                <Link href={`/work/${t.slug}`} className={link}>
                  {c.howItWorks}
                  <span className="sr-only">: {t.name}</span>
                </Link>
                {!forBids && (
                  <button type="button" onClick={() => makeMine(t.slug)} className={`${link} cursor-pointer`}>
                    {c.pickThis}
                    <span className="sr-only">: {t.title}</span>
                  </button>
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {!forBids && (
        <section ref={formRef} id="make-it-yours" aria-labelledby={`${id}-form`} className="scroll-mt-24 pt-16 sm:pt-20">
          <h2 id={`${id}-form`} className="text-4xl leading-tight font-bold tracking-[-0.01em] sm:text-5xl">
            {f.heading}
          </h2>
          <p className="mt-4 max-w-[54ch] text-xl leading-normal text-pretty">{f.intro}</p>
          <fieldset className="mt-8">
            <legend className="font-bold">{f.pickLabel}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {items.map((t) => (
                <label key={t.slug} className={pill}>
                  <input
                    type="radio"
                    name={`${id}-template`}
                    value={t.slug}
                    className="sr-only"
                    checked={picked === t.slug}
                    onChange={() => setPicked(t.slug)}
                  />
                  {t.title}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-7">
            <legend className="font-bold">{f.changesLabel}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {f.changeOptions.map((option) => (
                <label key={option} className={pill}>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={changes.includes(option)}
                    onChange={(e) =>
                      setChanges((now) => (e.target.checked ? [...now, option] : now.filter((x) => x !== option)))
                    }
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
          <label htmlFor={`${id}-business`} className="mt-7 block font-bold">
            {f.businessLabel}
          </label>
          <p id={`${id}-business-hint`} className="text-base text-pencil">
            {f.businessHint}
          </p>
          <input
            id={`${id}-business`}
            aria-describedby={`${id}-business-hint`}
            value={business}
            maxLength={80}
            onChange={(e) => setBusiness(e.target.value)}
            className={field}
          />
          <label htmlFor={`${id}-notes`} className="mt-6 block font-bold">
            {f.notesLabel}
          </label>
          <p id={`${id}-notes-hint`} className="text-base text-pencil">
            {f.notesHint}
          </p>
          <textarea
            id={`${id}-notes`}
            aria-describedby={`${id}-notes-hint`}
            value={notes}
            maxLength={400}
            rows={3}
            onChange={(e) => setNotes(e.target.value)}
            className={`${field} max-w-xl`}
          />
          <p className="mt-6 font-bold">{f.messageLabel}</p>
          <p aria-live="polite" className="mt-2 max-w-[52ch] border-l-2 border-ink pl-4 break-words whitespace-pre-line">
            {message}
          </p>
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${buttonClass} bg-ink text-white hover:bg-night`}>
                {f.whatsappLabel}
                <span className="sr-only"> {newTab}</span>
              </a>
            )}
            {email && (
              <a href={email} className={`${buttonClass} text-ink ring-2 ring-ink ring-inset hover:bg-ink hover:text-white`}>
                {f.emailLabel}
              </a>
            )}
          </div>
        </section>
      )}
    </>
  );
}

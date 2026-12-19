"use client";

import { useId, useState } from "react";
import type { Site } from "@/data/site";
import { previewHref, whatsappDigits } from "@/lib/preview";
import type { TemplateItem } from "./Templates";
import { buttonClass } from "./styles";

type Props = { items: Pick<TemplateItem, "slug" | "title" | "name" | "pitch" | "demoUrl">[]; copy: Site["linkMaker"]; newTab: string };

const field = "mt-2 w-full max-w-md rounded-lg bg-white px-4 py-3 ring-1 ring-pencil ring-inset";

/** Private tool: makes a personal preview link for a business and the first message to send with it. */
export function LinkMaker({ items, copy: c, newTab }: Props) {
  const id = useId();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [slug, setSlug] = useState(items[0]?.slug ?? "");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  // null until edited by hand; changing the business, city or demo writes it afresh
  const [edited, setEdited] = useState<string | null>(null);
  const [copied, setCopied] = useState("");

  const item = items.find((t) => t.slug === slug) ?? items[0];
  const business = name.trim();
  const link = business && item ? previewHref(item.demoUrl, business, city) : "";
  const written = link
    ? c.message
        .replace("{inCity}", () => (city.trim() ? c.inCity.replace("{city}", () => city.trim()) : ""))
        .replace("{pitch}", () => item.pitch)
        .replace("{name}", () => business)
        .replace("{link}", () => link)
    : "";
  const message = edited ?? written;
  const digits = whatsappDigits(phone);
  const whatsapp = link && digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : "";
  const subject = c.emailSubject.replace("{name}", () => business);
  const mail = link ? `mailto:${encodeURIComponent(email.trim())}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}` : "";

  async function copy(text: string, what: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      // Clipboard blocked: both are on screen and can be selected by hand
    }
  }

  return (
    <div className="mt-9 grid gap-x-14 gap-y-10 lg:grid-cols-2">
      <div>
        <label htmlFor={`${id}-name`} className="block font-bold">
          {c.businessLabel}
        </label>
        <input id={`${id}-name`} value={name} maxLength={60} onChange={(e) => { setName(e.target.value); setEdited(null); }} className={field} />
        <label htmlFor={`${id}-city`} className="mt-6 block font-bold">
          {c.cityLabel}
        </label>
        <input id={`${id}-city`} value={city} maxLength={40} onChange={(e) => { setCity(e.target.value); setEdited(null); }} className={field} />
        <label htmlFor={`${id}-demo`} className="mt-6 block font-bold">
          {c.pickLabel}
        </label>
        <select id={`${id}-demo`} value={slug} onChange={(e) => { setSlug(e.target.value); setEdited(null); }} className={`${field} cursor-pointer`}>
          {items.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.title} ({t.name})
            </option>
          ))}
        </select>
        <label htmlFor={`${id}-email`} className="mt-6 block font-bold">
          {c.emailLabel}
        </label>
        <input
          id={`${id}-email`}
          type="email"
          value={email}
          maxLength={120}
          onChange={(e) => setEmail(e.target.value)}
          className={field}
        />
        <label htmlFor={`${id}-phone`} className="mt-6 block font-bold">
          {c.phoneLabel}
        </label>
        <p id={`${id}-phone-hint`} className="text-base text-pencil">
          {c.phoneHint}
        </p>
        <input
          id={`${id}-phone`}
          aria-describedby={`${id}-phone-hint`}
          type="tel"
          inputMode="tel"
          value={phone}
          maxLength={20}
          onChange={(e) => setPhone(e.target.value)}
          className={field}
        />
      </div>

      <div aria-live="polite" className="border-l-2 border-margin pl-5 lg:pl-10">
        {link ? (
          <>
            <p className="font-bold">{c.linkLabel}</p>
            <p className="mt-2 break-all text-ink select-all">{link}</p>
            <p className="mt-2 flex flex-wrap gap-x-6">
              <button type="button" onClick={() => copy(link, "link")} className="cursor-pointer py-2 font-semibold text-ink underline decoration-2 underline-offset-4">
                {copied === "link" ? c.copied : c.copyLink}
              </button>
              <a href={link} target="_blank" rel="noopener" className="py-2 font-semibold text-ink underline decoration-2 underline-offset-4">
                {c.openPreview}
                <span className="sr-only"> {newTab}</span>
              </a>
            </p>
            <label htmlFor={`${id}-message`} className="mt-6 block font-bold">
              {c.messageLabel}
            </label>
            <p id={`${id}-message-hint`} className="text-base text-pencil">
              {c.messageHint}
            </p>
            <textarea
              id={`${id}-message`}
              aria-describedby={`${id}-message-hint`}
              value={message}
              rows={9}
              onChange={(e) => setEdited(e.target.value)}
              className={`${field} max-w-none`}
            />
            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href={mail} className={`${buttonClass} bg-ink text-white hover:bg-night`}>
                {c.openEmail}
              </a>
              <button
                type="button"
                onClick={() => copy(message, "message")}
                className={`${buttonClass} cursor-pointer text-ink ring-2 ring-ink ring-inset hover:bg-ink hover:text-white`}
              >
                {copied === "message" ? c.copied : c.copyMessage}
              </button>
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="py-2 font-semibold text-ink underline decoration-2 underline-offset-4">
                  {c.openWhatsapp}
                  <span className="sr-only"> {newTab}</span>
                </a>
              )}
            </div>
          </>
        ) : (
          <p className="text-pencil">{c.empty}</p>
        )}
      </div>
    </div>
  );
}

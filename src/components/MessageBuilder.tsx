"use client";

import { useId, useState } from "react";
import type { Site } from "@/data/site";
import { emailHref, whatsappHref } from "@/lib/links";
import { buttonClass } from "./styles";

type Props = { copy: Site["contactSection"]; contact: Site["contact"]; services: string[]; newTab: string };

/** Writes the first message for the visitor, then opens it in WhatsApp or email. */
export function MessageBuilder({ copy: c, contact, services, newTab }: Props) {
  const id = useId();
  const [service, setService] = useState("");
  const [business, setBusiness] = useState("");
  const [copied, setCopied] = useState(false);

  const message =
    (service ? c.messageNeed.replace("{service}", () => service) : c.messageOther) +
    (business.trim() ? c.messageBusiness.replace("{business}", () => business.trim()) : "");
  const whatsapp = whatsappHref(contact, message);
  const email = emailHref(contact, message);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked: the address is on the page and selects in one tap.
    }
  }

  return (
    <div className="mt-8">
      <fieldset>
        <legend className="font-bold">{c.pickLabel}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {[...services, ...c.extraOptions, ""].map((name) => (
            <label
              key={name}
              className="cursor-pointer rounded-lg px-3.5 py-2.5 text-base leading-snug ring-1 ring-pencil ring-inset hover:bg-paper has-checked:bg-marker has-checked:font-semibold has-checked:ring-2 has-checked:ring-night has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink"
            >
              <input
                type="radio"
                name={`${id}-service`}
                className="sr-only"
                checked={service === name}
                onChange={() => setService(name)}
              />
              {name || c.otherLabel}
            </label>
          ))}
        </div>
      </fieldset>
      <label htmlFor={`${id}-business`} className="mt-6 block font-bold">
        {c.businessLabel}
      </label>
      <p id={`${id}-hint`} className="text-base text-pencil">
        {c.businessHint}
      </p>
      <input
        id={`${id}-business`}
        aria-describedby={`${id}-hint`}
        value={business}
        maxLength={80}
        onChange={(e) => setBusiness(e.target.value)}
        className="mt-2 w-full max-w-md rounded-lg bg-white px-4 py-3 ring-1 ring-pencil ring-inset"
      />
      <p className="mt-6 font-bold">{c.previewLabel}</p>
      <p aria-live="polite" className="mt-2 max-w-[52ch] border-l-2 border-ink pl-4 break-words">
        {message}
      </p>
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} bg-ink text-white hover:bg-night`}
          >
            {c.whatsappLabel}
            <span className="sr-only"> {newTab}</span>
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
      {email && (
        <p className="mt-5 flex flex-wrap items-center gap-x-4">
          <span className="break-all text-pencil select-all">{contact.email}</span>
          <button
            type="button"
            onClick={copyEmail}
            className="cursor-pointer py-2 font-semibold text-ink underline decoration-2 underline-offset-4"
          >
            <span aria-live="polite">{copied ? c.copied : c.copyEmail}</span>
          </button>
        </p>
      )}
    </div>
  );
}

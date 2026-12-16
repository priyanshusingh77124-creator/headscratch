"use client";

import type { FormEvent } from "react";
import type { Site } from "@/data/site";
import { whatsappHref } from "@/lib/links";
import { buttonClass } from "./styles";

type Props = { copy: Site["hero"]["ask"]; contact: Site["contact"]; newTab: string };

/** Type the problem, and WhatsApp opens with it written. Works empty too. */
export function HeroAsk({ copy, contact, newTab }: Props) {
  const plain = whatsappHref(contact, "");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const typed = String(new FormData(e.currentTarget).get("text")).trim();
    const message = typed ? `${contact.whatsappMessage} ${typed}` : contact.whatsappMessage;
    window.open(whatsappHref(contact, message), "_blank", "noopener,noreferrer");
  }

  return (
    <form action={plain.split("?")[0]} target="_blank" rel="noopener noreferrer" onSubmit={submit} className="max-w-md">
      <label htmlFor="headache" className="font-bold">
        {copy.label}
      </label>
      <input
        id="headache"
        name="text"
        maxLength={300}
        autoComplete="off"
        placeholder={copy.placeholder}
        className="mt-1.5 w-full rounded-lg bg-white px-4 py-3 ring-2 ring-ink ring-inset placeholder:text-pencil"
      />
      <button type="submit" className={`${buttonClass} mt-2.5 w-full cursor-pointer bg-ink text-white hover:bg-night`}>
        {copy.button}
        <span className="sr-only"> {newTab}</span>
      </button>
    </form>
  );
}

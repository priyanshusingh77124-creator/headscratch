import type { Site } from "@/data/site";

type Contact = Site["contact"];

/** wa.me link with the message already started, or "" when no number is set. */
export function whatsappHref(contact: Contact, message = contact.whatsappMessage): string {
  const digits = contact.whatsapp.replace(/\D/g, "");
  return digits && `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** mailto link with a subject, or "" when no address is set. */
export function emailHref({ email, emailSubject }: Contact, body = ""): string {
  const query = `subject=${encodeURIComponent(emailSubject)}${body && `&body=${encodeURIComponent(body)}`}`;
  return email && `mailto:${email}?${query}`;
}

import { site } from "@/data/site";

/** wa.me link with the message already started, or "" when no number is set. */
export function whatsappHref(message = site.contact.whatsappMessage): string {
  const digits = site.contact.whatsapp.replace(/\D/g, "");
  return digits && `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** mailto link with a subject, or "" when no address is set. */
export function emailHref(body = ""): string {
  const { email, emailSubject } = site.contact;
  const query = `subject=${encodeURIComponent(emailSubject)}${body && `&body=${encodeURIComponent(body)}`}`;
  return email && `mailto:${email}?${query}`;
}

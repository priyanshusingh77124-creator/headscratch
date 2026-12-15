import { site } from "@/data/site";

/** wa.me link with the message already started, or "" when no number is set. */
export function whatsappHref(): string {
  const digits = site.contact.whatsapp.replace(/\D/g, "");
  return digits && `https://wa.me/${digits}?text=${encodeURIComponent(site.contact.whatsappMessage)}`;
}

/** mailto link with a subject, or "" when no address is set. */
export function emailHref(): string {
  const { email, emailSubject } = site.contact;
  return email && `mailto:${email}?subject=${encodeURIComponent(emailSubject)}`;
}

import Link from "next/link";
import { site } from "@/data/site";
import { whatsappHref } from "@/lib/links";
import { buttonClass } from "./styles";

/** Opens WhatsApp when a number is set; otherwise goes to the contact section. */
export function ContactButton({ message }: { message?: string }) {
  const href = whatsappHref(site.contact, message);
  const classes = `${buttonClass} bg-ink text-white hover:bg-night`;
  if (!href) {
    return (
      <Link href="/#contact" className={classes}>
        {site.hero.contactCta}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {site.hero.whatsappCta}
      <span className="sr-only"> {site.newTab}</span>
    </a>
  );
}

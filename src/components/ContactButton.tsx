import Link from "next/link";
import { site } from "@/data/site";
import { whatsappHref } from "@/lib/links";

export const buttonClass =
  "inline-block rounded-lg whitespace-nowrap px-6 py-3.5 text-center font-semibold transition-[background-color,color,transform] duration-150 ease-snappy active:scale-[0.97] motion-reduce:transition-none";

/** Opens WhatsApp when a number is set; otherwise goes to the contact section. */
export function ContactButton() {
  const href = whatsappHref();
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

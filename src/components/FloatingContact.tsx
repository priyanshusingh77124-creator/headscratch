"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { whatsappHref } from "@/lib/links";

/** WhatsApp button that stays in reach, except where the page already shows one. */
export function FloatingContact() {
  const pathname = usePathname();
  const [covered, setCovered] = useState(true);
  const href = whatsappHref();

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setCovered(visible.size > 0);
      // Ignore the strip hidden behind the sticky navbar
    }, { rootMargin: "-72px 0px 0px 0px" });
    document.querySelectorAll("[data-has-contact]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      inert={covered}
      className={`floating-contact fixed right-4 bottom-4 z-40 rounded-lg bg-marker px-5 py-3 font-semibold text-night ring-2 ring-night transition-[opacity,transform] duration-200 ease-snappy active:scale-[0.97] motion-reduce:transition-none sm:right-6 sm:bottom-6 ${
        covered ? "pointer-events-none translate-y-3 opacity-0" : ""
      }`}
    >
      {site.floatingCta}
      <span className="sr-only"> {site.newTab}</span>
    </a>
  );
}

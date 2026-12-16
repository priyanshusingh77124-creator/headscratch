import Link from "next/link";
import { site } from "@/data/site";

/** Links to the pages for each kind of business */
export function AudienceLinks({ label, except, dark = false }: { label: string; except?: string; dark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <p className="font-bold">{label}</p>
      <ul className="flex flex-wrap gap-2">
        {site.audiences
          .filter((a) => a.slug !== except)
          .map((a) => (
            <li key={a.slug}>
              <Link
                href={`/for/${a.slug}`}
                className={`block rounded-lg px-3.5 py-2 leading-snug ring-2 ring-inset ${dark ? "ring-white/60 hover:bg-marker hover:text-night hover:ring-marker" : "text-ink ring-ink hover:bg-ink hover:text-white"}`}
              >
                {a.label}
              </Link>
            </li>
          ))}
      </ul>
    </div>
  );
}

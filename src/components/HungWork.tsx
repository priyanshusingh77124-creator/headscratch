import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

/** How far each piece hangs below the line, and the angle it settled at. */
const hang = ["h-5 -rotate-1", "h-9 rotate-[0.8deg]", "h-4 -rotate-[0.6deg]", "h-7 rotate-1"];

/** Finished projects hanging from the straight end of the hero line. */
export function HungWork() {
  return (
    <ul aria-label={site.hero.hungLabel} className="flex gap-4 sm:gap-6 lg:gap-5">
      {site.projects.filter((p) => p.onLine).map((p, i) => {
        const [drop, tilt] = hang[i % hang.length].split(" ");
        return (
          <li key={p.slug} className="w-[38vw] max-w-40 shrink-0 sm:w-auto sm:max-w-none sm:flex-1">
            <Link href={`/work/${p.slug}`} className={`group block origin-top ${tilt} transition-transform duration-300 ease-snappy hover:rotate-0 motion-reduce:transition-none`}>
              <span aria-hidden="true" className={`mx-auto block w-[3px] bg-ink ${drop}`} />
              <span className="block overflow-hidden rounded-xl border-4 border-night bg-night">
                <Image
                  src={p.phone.src}
                  alt=""
                  sizes="(min-width: 1024px) 160px, (min-width: 640px) 23vw, 38vw"
                  loading="eager"
                  className="aspect-[5/8] w-full rounded-lg object-cover object-top"
                />
              </span>
              <span className="mt-2 block text-center text-base leading-tight text-balance font-semibold group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                {p.name}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

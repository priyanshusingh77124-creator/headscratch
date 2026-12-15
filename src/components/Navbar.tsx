import Link from "next/link";
import { site } from "@/data/site";

export function Navbar() {
  return (
    <header>
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-5 py-3 sm:px-8 sm:py-5"
      >
        <Link href="/" className="py-2 text-xl font-bold text-ink sm:text-2xl">
          {site.name}
        </Link>
        <ul className="-mr-2 flex sm:gap-4">
          {site.nav.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block px-2 py-2.5 text-base decoration-2 underline-offset-4 hover:underline sm:text-lg"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

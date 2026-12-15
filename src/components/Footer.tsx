import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <p className="mx-auto max-w-6xl px-5 py-8 text-base text-pencil sm:px-8">
        <span className="font-bold text-ink">{site.name}</span>. {site.footer}
      </p>
    </footer>
  );
}

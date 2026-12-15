import Link from "next/link";
import { site } from "@/data/site";

export default function NotFound() {
  const { heading, text, link } = site.notFound;
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <h1 className="text-5xl font-bold">{heading}</h1>
      <p className="mt-4">{text}</p>
      <Link href="/" className="mt-6 inline-block font-semibold text-ink underline underline-offset-4">
        {link}
      </Link>
    </div>
  );
}

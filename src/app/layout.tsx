import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk } from "next/font/google";
import { FloatingContact } from "@/components/FloatingContact";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { forBids, site } from "@/data/site";
import { whatsappHref } from "@/lib/links";
import "./globals.css";

const familjen = Familjen_Grotesk({ variable: "--font-familjen", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.descriptor} | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_IN" },
  // The copy for bids would only compete with the real site in search results
  ...(forBids && { robots: { index: false } }),
};

export const viewport: Viewport = { themeColor: "#f5f8fd" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  const whatsapp = whatsappHref(site.contact);
  return (
    <html lang="en-IN" className={`${familjen.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-50 bg-ink px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {site.skipLink}
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        {whatsapp && <FloatingContact href={whatsapp} label={site.floatingCta} newTab={site.newTab} />}
      </body>
    </html>
  );
}

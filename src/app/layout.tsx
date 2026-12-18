import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk } from "next/font/google";
import { FloatingContact } from "@/components/FloatingContact";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { forBids, site } from "@/data/site";
import { whatsappHref } from "@/lib/links";
import { homeDescription, openGraphFor } from "@/lib/seo";
import "./globals.css";

const familjen = Familjen_Grotesk({ variable: "--font-familjen", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.seo.title} | ${site.name}`, template: `%s | ${site.name}` },
  description: homeDescription(),
  applicationName: site.name,
  authors: [{ name: "Priyanshu", url: site.url }],
  creator: "Priyanshu",
  publisher: site.name,
  category: "technology",
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: openGraphFor("/"),
  twitter: { card: "summary_large_image" },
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

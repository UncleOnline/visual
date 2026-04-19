import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { site } from "@/lib/site";
import { Nav } from "@/components/Nav";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    url: site.url,
    locale: site.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
  authors: [{ name: site.author }],
  alternates: { canonical: site.url },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: "en",
  publisher: {
    "@type": "Organization",
    name: site.author,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <JsonLd data={websiteSchema} />
        <Nav />
        <main className="flex-1 mx-auto max-w-5xl w-full px-6 py-10">
          {children}
        </main>
        <footer className="border-t border-slate-200 mt-10">
          <div className="mx-auto max-w-5xl px-6 py-6 text-sm text-slate-500 flex justify-between">
            <span>
              © {new Date().getFullYear()} {site.author}. Learning sandbox.
            </span>
            <Link href="/llms.txt" className="hover:text-accent">
              /llms.txt
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}

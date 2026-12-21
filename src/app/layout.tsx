import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Header } from "@/components/layouts/Header";
import { Footer } from "@/components/layouts/Footer";
import { siteMetadata, socialLinks } from "@/config/site";
import { name, title, bio } from "@/config/personal";
import "./globals.css";

/* ── Fonts ──────────────────────────────────────────────── */

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

/* ── JSON-LD Structured Data ───────────────────────────── */

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  description: bio,
  url: siteMetadata.url,
  image: `${siteMetadata.url}/images/portrait.jpg`,
  sameAs: socialLinks.map((link) => link.url),
  jobTitle: title,
};

/* ── Metadata ───────────────────────────────────────────── */

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.url),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.name}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.url,
    siteName: siteMetadata.name,
    locale: siteMetadata.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
  },
  other: {
    "google-site-verification": "",
  },
};

/* ── Root Layout ────────────────────────────────────────── */

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO" className={`${archivo.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

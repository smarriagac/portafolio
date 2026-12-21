import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { notFound } from "next/navigation";
import { Header } from "@/components/layouts/Header";
import { Footer } from "@/components/layouts/Footer";
import { siteMetadata, socialLinks } from "@/config/site";
import { name, getPersonal } from "@/config/personal";
import { getDictionary } from "@/i18n/dictionaries";
import { hasLocale, localizedPath, locales } from "@/i18n/config";
import "../globals.css";

/* ── Fonts ──────────────────────────────────────────────── */

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

type LayoutParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/* ── Metadata ───────────────────────────────────────────── */

export async function generateMetadata({ params }: LayoutParams): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  const url = localizedPath(lang);

  return {
    metadataBase: new URL(siteMetadata.url),
    title: { default: meta.title, template: `%s | ${siteMetadata.name}` },
    description: meta.description,
    alternates: {
      canonical: url,
      languages: {
        es: localizedPath("es"),
        en: localizedPath("en"),
        "x-default": localizedPath("es"),
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: siteMetadata.name,
      locale: meta.ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
    other: {
      "google-site-verification": "",
    },
  };
}

/* ── Root Layout ────────────────────────────────────────── */

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode } & LayoutParams>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const personal = getPersonal(lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    description: personal.bio,
    url: siteMetadata.url + localizedPath(lang),
    image: `${siteMetadata.url}/images/portrait.jpg`,
    sameAs: socialLinks.map((link) => link.url),
    jobTitle: personal.title,
  };

  return (
    <html lang={dict.meta.htmlLang} className={`${archivo.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {dict.skipLink}
        </a>
        <Header locale={lang} />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

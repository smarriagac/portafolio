import type { Metadata } from "next";
import Script from "next/script";
import { Syne, DM_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/layouts/ThemeProvider";
import { Header } from "@/components/layouts/Header";
import { Footer } from "@/components/layouts/Footer";
import { siteMetadata, socialLinks } from "@/config/site";
import { name, title, bio } from "@/config/personal";
import "./globals.css";

/* ── Fonts ──────────────────────────────────────────────── */

const syne = Syne({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

/* ── Flash prevention script ────────────────────────────── */

const flashScript = `
try {
  var theme = localStorage.getItem('sm-theme');
  if (!theme) {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', theme);
} catch (e) {
  document.documentElement.setAttribute('data-theme', 'light');
}
`;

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
    <html
      lang="es-CO"
      className={`${syne.variable} ${dmSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col font-sans">
        <Script id="theme-flash" strategy="beforeInteractive">
          {flashScript}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

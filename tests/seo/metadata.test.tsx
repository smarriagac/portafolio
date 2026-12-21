import { describe, it, expect, vi } from "vitest";

// Mock next/font/google
vi.mock("next/font/google", () => ({
  Archivo: () => ({
    className: "mock-archivo",
    variable: "--font-archivo",
    style: { fontFamily: "Archivo, system-ui, sans-serif" },
  }),
}));

import { generateMetadata, generateStaticParams } from "@/app/[lang]/layout";
import { locales, localizedPath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const metadataFor = (lang: string) => generateMetadata({ params: Promise.resolve({ lang }) });

describe.each(locales)("Layout metadata for SEO (%s)", (locale: Locale) => {
  const { meta } = getDictionary(locale);

  it("localizes title, description and OpenGraph", async () => {
    const m = await metadataFor(locale);
    expect(m.title).toMatchObject({ default: meta.title });
    expect(m.description).toBe(meta.description);
    expect(m.openGraph).toMatchObject({
      title: meta.title,
      description: meta.description,
      url: localizedPath(locale),
      locale: meta.ogLocale,
      siteName: "Sebastian Marriaga",
      type: "website",
    });
  });

  it("uses a summary_large_image Twitter card with the localized title", async () => {
    const m = await metadataFor(locale);
    expect(m.twitter).toMatchObject({ card: "summary_large_image", title: meta.title });
  });

  it("is canonical to its own URL", async () => {
    const m = await metadataFor(locale);
    expect(m.alternates?.canonical).toBe(localizedPath(locale));
  });
});

describe("Layout metadata alternates", () => {
  it("declares hreflang alternates for every locale and x-default", async () => {
    const m = await metadataFor("en");
    expect(m.alternates?.languages).toEqual({
      es: "/",
      en: "/en",
      "x-default": "/",
    });
  });

  it("returns no metadata for an unknown locale", async () => {
    expect(await metadataFor("fr")).toEqual({});
  });

  it("pre-renders every locale", () => {
    expect(generateStaticParams()).toEqual(locales.map((lang) => ({ lang })));
  });
});

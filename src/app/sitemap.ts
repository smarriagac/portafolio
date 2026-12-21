import type { MetadataRoute } from "next";
import { siteMetadata } from "@/config/site";
import { locales, localizedPath, slugOf, type SectionKey } from "@/i18n/config";

const sections: { key: SectionKey; priority: number }[] = [
  { key: "projects", priority: 0.9 },
  { key: "skills", priority: 0.8 },
  { key: "experience", priority: 0.8 },
  { key: "contact", priority: 0.7 },
];

// The Spanish home keeps its historical URL without a trailing slash.
const absolute = (path: string) => siteMetadata.url + (path === "/" ? "" : path);

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((l) => [l, absolute(localizedPath(l))]),
  );

  return locales.flatMap((locale) => [
    {
      url: absolute(localizedPath(locale)),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 1,
      alternates: { languages },
    },
    ...sections.map(({ key, priority }) => ({
      url: `${siteMetadata.url}${localizedPath(locale)}#${slugOf(locale, key)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority,
    })),
  ]);
}

import type { MetadataRoute } from "next";
import { siteMetadata } from "@/config/site";

const sections = [
  { slug: "proyectos", priority: 0.9 },
  { slug: "habilidades", priority: 0.8 },
  { slug: "experiencia", priority: 0.8 },
  { slug: "contacto", priority: 0.7 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteMetadata.url;

  const entries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...sections.map(({ slug, priority }) => ({
      url: `${baseUrl}/#${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority,
    })),
  ];

  return entries;
}

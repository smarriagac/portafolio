export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export type Localized<T> = Record<Locale, T>;

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Spanish lives at the root; every other locale is prefixed. */
export function localizedPath(locale: Locale, path = "/"): string {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export const sectionKeys = [
  "home",
  "about",
  "apps",
  "projects",
  "experience",
  "skills",
  "contact",
] as const;
export type SectionKey = (typeof sectionKeys)[number];

/** DOM id and URL slug of each section, per locale. Spanish ids predate i18n and must not change. */
export const sectionSlugs: Record<SectionKey, Localized<string>> = {
  home: { es: "inicio", en: "home" },
  about: { es: "sobre-mi", en: "about" },
  apps: { es: "apps", en: "apps" },
  projects: { es: "proyectos", en: "projects" },
  experience: { es: "experiencia", en: "experience" },
  skills: { es: "habilidades", en: "skills" },
  contact: { es: "contacto", en: "contact" },
};

export const navKeys = ["apps", "projects", "experience", "skills", "contact"] as const;
export type NavKey = (typeof navKeys)[number];

export const slugOf = (locale: Locale, key: SectionKey) => sectionSlugs[key][locale];

/** Resolves a section slug of any locale back to its key. */
export function sectionKeyOf(slug: string): SectionKey | undefined {
  return sectionKeys.find((key) => locales.some((l) => sectionSlugs[key][l] === slug));
}

export const otherLocale = (locale: Locale): Locale => (locale === "es" ? "en" : "es");

/** Replaces `{placeholders}` in a dictionary string. */
export function fmt(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => values[k] ?? "");
}

import { defaultLocale, hasLocale, sectionSlugs, type Locale } from "./config";

export type RouteDecision =
  | { type: "next" }
  | { type: "redirect"; pathname: string }
  | { type: "rewrite"; pathname: string };

/** Pre-i18n deep link that has always resolved to the home page. */
const legacySections = ["testimonios"];

const sectionSlugsOf = (locale: Locale) => [
  ...Object.values(sectionSlugs).map((s) => s[locale]),
  ...(locale === defaultLocale ? legacySections : []),
];

const stripTrailingSlash = (path: string) => path.replace(/\/+$/, "") || "/";

/**
 * Spanish is served unprefixed by rewriting to the internal `/es` segment, other
 * locales live under their prefix. Section deep links such as `/proyectos` or
 * `/en/projects` resolve to the locale home page, which scrolls to the section.
 */
export function resolveRoute(pathname: string): RouteDecision {
  const path = stripTrailingSlash(pathname);
  const first = path.split("/")[1] ?? "";

  if (first === defaultLocale) {
    // The OG image is generated under /es/... and is requested by that URL.
    if (path.includes("opengraph-image")) return { type: "next" };
    return { type: "redirect", pathname: path.slice(first.length + 1) || "/" };
  }

  if (hasLocale(first)) {
    const rest = path.slice(first.length + 1);
    if (rest && sectionSlugsOf(first).includes(rest.slice(1))) {
      return { type: "rewrite", pathname: `/${first}` };
    }
    return { type: "next" };
  }

  if (path !== "/" && sectionSlugsOf(defaultLocale).includes(path.slice(1))) {
    return { type: "rewrite", pathname: `/${defaultLocale}` };
  }
  return { type: "rewrite", pathname: path === "/" ? `/${defaultLocale}` : `/${defaultLocale}${path}` };
}


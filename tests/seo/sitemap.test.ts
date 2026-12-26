import { describe, it, expect } from "vitest";
import sitemap from "@/app/sitemap";
import { locales, localizedPath, slugOf } from "@/i18n/config";

describe("Sitemap", () => {
  const entries = sitemap();

  it("returns entries for every locale", () => {
    expect(entries.length).toBeGreaterThanOrEqual(10);
  });

  it("each entry has an absolute url and lastModified", () => {
    for (const entry of entries) {
      expect(entry.url).toMatch(/^https?:\/\//);
      expect(entry).toHaveProperty("lastModified");
    }
  });

  it("starts with the Spanish home and includes the English home", () => {
    expect(entries[0].url).toMatch(/www\.smarriagac\.dev$/);
    expect(entries.some((e) => e.url.endsWith("/en"))).toBe(true);
  });

  it.each(locales)("includes the %s section anchors with that locale's slugs", (locale) => {
    const urls = entries.map((e) => e.url);
    for (const key of ["projects", "skills", "experience", "contact"] as const) {
      expect(
        urls.some((u) => u.endsWith(`${localizedPath(locale)}#${slugOf(locale, key)}`)),
      ).toBe(true);
    }
  });

  it("links the locales to each other from each home entry", () => {
    const homes = entries.filter((e) => !e.url.includes("#"));
    expect(homes).toHaveLength(locales.length);
    for (const home of homes) {
      expect(Object.keys(home.alternates?.languages ?? {})).toEqual([...locales]);
    }
  });
});

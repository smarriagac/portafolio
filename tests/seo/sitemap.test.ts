import { describe, it, expect } from "vitest";

describe("Sitemap", () => {
  it("exports a default function", async () => {
    const sitemap = await import("@/app/sitemap");
    expect(typeof sitemap.default).toBe("function");
  });

  it("returns an array of sitemap entries", async () => {
    const sitemap = await import("@/app/sitemap");
    const entries = await sitemap.default();
    expect(Array.isArray(entries)).toBe(true);
    expect(entries.length).toBeGreaterThanOrEqual(5);
  });

  it("each entry has url and lastModified fields", async () => {
    const sitemap = await import("@/app/sitemap");
    const entries = await sitemap.default();

    for (const entry of entries) {
      expect(entry).toHaveProperty("url");
      expect(entry).toHaveProperty("lastModified");
      expect(typeof entry.url).toBe("string");
      expect(entry.url).toMatch(/^https?:\/\//);
    }
  });

  it("includes the home page as first entry", async () => {
    const sitemap = await import("@/app/sitemap");
    const entries = await sitemap.default();
    expect(entries[0].url).toMatch(/sm-portfolio\.dev$/);
  });

  it("includes all section anchors", async () => {
    const sitemap = await import("@/app/sitemap");
    const entries = await sitemap.default();
    const urls = entries.map((e: { url: string }) => e.url);

    // Should include at least the main sections
    const sections = ["proyectos", "habilidades", "experiencia", "contacto"];
    for (const section of sections) {
      const hasSection = urls.some((u: string) => u.includes(`#${section}`));
      expect(hasSection).toBe(true);
    }
  });
});

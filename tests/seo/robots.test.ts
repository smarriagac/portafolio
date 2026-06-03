import { describe, it, expect } from "vitest";

describe("Robots", () => {
  it("exports a default function", async () => {
    const robots = await import("@/app/robots");
    expect(typeof robots.default).toBe("function");
  });

  it("allows all crawlers", async () => {
    const robots = await import("@/app/robots");
    const rules = await robots.default();
    expect(rules.rules).toBeDefined();

    const rulesArray = Array.isArray(rules.rules)
      ? rules.rules
      : [rules.rules];
    const allowAll = rulesArray.find(
      (r: { userAgent?: string }) => r.userAgent === "*",
    );
    expect(allowAll).toBeDefined();
    expect(allowAll.allow).toBe("/");
  });

  it("points to the sitemap", async () => {
    const robots = await import("@/app/robots");
    const rules = await robots.default();
    expect(rules.sitemap).toBeDefined();
    expect(rules.sitemap).toMatch(/sitemap\.xml$/);
  });
});

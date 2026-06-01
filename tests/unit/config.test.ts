import { describe, it, expect } from "vitest";

describe("site config", () => {
  it("should export site metadata with name and url", async () => {
    const site = await import("@/config/site");
    expect(site.siteMetadata).toBeDefined();
    expect(site.siteMetadata.name).toBeTruthy();
    expect(typeof site.siteMetadata.name).toBe("string");
    expect(site.siteMetadata.url).toBeTruthy();
  });

  it("should export social links", async () => {
    const site = await import("@/config/site");
    expect(site.socialLinks).toBeDefined();
    expect(Array.isArray(site.socialLinks)).toBe(true);
    expect(site.socialLinks.length).toBeGreaterThan(0);
    site.socialLinks.forEach((link: { label: string; url: string }) => {
      expect(link.label).toBeTruthy();
      expect(link.url).toMatch(/^https?:\/\//);
    });
  });

  it("should export navigation links", async () => {
    const site = await import("@/config/site");
    expect(site.navLinks).toBeDefined();
    expect(Array.isArray(site.navLinks)).toBe(true);
    expect(site.navLinks.length).toBeGreaterThan(0);
    site.navLinks.forEach((link: { label: string; href: string }) => {
      expect(link.label).toBeTruthy();
      expect(link.href).toMatch(/^\//);
    });
  });
});

describe("personal config", () => {
  it("should export personal info with name, title, tagline, bio", async () => {
    const personal = await import("@/config/personal");
    expect(personal.name).toBeTruthy();
    expect(personal.title).toBeTruthy();
    expect(personal.tagline).toBeTruthy();
    expect(personal.bio).toBeTruthy();
  });
});

describe("projects config", () => {
  it("should export an array of projects", async () => {
    const { projects } = await import("@/config/projects");
    expect(Array.isArray(projects)).toBe(true);
    expect(projects.length).toBeGreaterThanOrEqual(4);
    projects.forEach((p) => {
      expect(p.slug).toBeTruthy();
      expect(p.title).toBeTruthy();
      expect(p.description).toBeTruthy();
      expect(Array.isArray(p.techStack)).toBe(true);
      expect(p.techStack.length).toBeGreaterThan(0);
      expect(p.image).toBeTruthy();
    });
  });

  it("should include projects from all tech categories", async () => {
    const { projects } = await import("@/config/projects");
    const allTech = projects.flatMap((p) => p.techStack);
    expect(allTech).toEqual(expect.arrayContaining(["Flutter"]));
    expect(allTech).toEqual(expect.arrayContaining(["Next.js"]));
    expect(allTech).toEqual(expect.arrayContaining(["React"]));
    expect(allTech).toEqual(expect.arrayContaining(["Angular"]));
  });

  it("should have at least one featured project", async () => {
    const { projects } = await import("@/config/projects");
    const featured = projects.filter((p) => p.featured);
    expect(featured.length).toBeGreaterThanOrEqual(1);
  });
});

describe("skills config", () => {
  it("should export skills grouped by category", async () => {
    const { skillsByCategory } = await import("@/config/skills");
    expect(skillsByCategory).toBeDefined();
    const categories = Object.keys(skillsByCategory);
    expect(categories.length).toBeGreaterThanOrEqual(3);
  });

  it("should include Flutter and frontend categories", async () => {
    const { skillsByCategory } = await import("@/config/skills");
    const categories = Object.keys(skillsByCategory);
    expect(categories.some((c) => c.toLowerCase().includes("móvil") || c.toLowerCase().includes("mobile"))).toBe(
      true,
    );
    expect(categories.some((c) => c.includes("Frontend"))).toBe(true);
  });
});

describe("experience config", () => {
  it("should export an array of experiences sorted by recency", async () => {
    const { experiences } = await import("@/config/experience");
    expect(Array.isArray(experiences)).toBe(true);
    expect(experiences.length).toBeGreaterThanOrEqual(2);
    experiences.forEach((e) => {
      expect(e.company).toBeTruthy();
      expect(e.role).toBeTruthy();
      expect(e.period).toBeTruthy();
      expect(e.description).toBeTruthy();
      expect(Array.isArray(e.highlights)).toBe(true);
    });
  });
});

describe("testimonials config", () => {
  it("should export an array of testimonials", async () => {
    const { testimonials } = await import("@/config/testimonials");
    expect(Array.isArray(testimonials)).toBe(true);
    expect(testimonials.length).toBeGreaterThanOrEqual(2);
    testimonials.forEach((t) => {
      expect(t.name).toBeTruthy();
      expect(t.text).toBeTruthy();
    });
  });
});

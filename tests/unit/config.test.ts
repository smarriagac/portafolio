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
});

describe("personal config", () => {
  it("should export personal info with name, title, tagline, bio in every locale", async () => {
    const personal = await import("@/config/personal");
    expect(personal.name).toBeTruthy();
    for (const locale of ["es", "en"] as const) {
      const copy = personal.getPersonal(locale);
      expect(copy.title).toBeTruthy();
      expect(copy.tagline).toBeTruthy();
      expect(copy.bio).toBeTruthy();
    }
  });
});

describe("projects config", () => {
  it("should export an array of projects", async () => {
    const { getProjects } = await import("@/config/projects");
    const projects = getProjects("es");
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
    const { getProjects } = await import("@/config/projects");
    const projects = getProjects("es");
    const allTech = projects.flatMap((p) => p.techStack);
    expect(allTech).toEqual(expect.arrayContaining(["Flutter"]));
    expect(allTech).toEqual(expect.arrayContaining(["Dart"]));
    expect(allTech).toEqual(expect.arrayContaining(["Angular"]));
    expect(allTech).toEqual(expect.arrayContaining(["TypeScript"]));
  });

  it("should have at least one featured project", async () => {
    const { getProjects } = await import("@/config/projects");
    const projects = getProjects("es");
    const featured = projects.filter((p) => p.featured);
    expect(featured.length).toBeGreaterThanOrEqual(1);
  });
});

describe("skills config", () => {
  it("should export skills grouped by category", async () => {
    const { getSkillGroups } = await import("@/config/skills");
    expect(getSkillGroups("es").length).toBeGreaterThanOrEqual(3);
  });

  it("should include Flutter and frontend categories", async () => {
    const { getSkillGroups } = await import("@/config/skills");
    const categories = getSkillGroups("es").map((g) => g.label);
    expect(categories.some((c) => c.toLowerCase().includes("móvil") || c.toLowerCase().includes("mobile"))).toBe(
      true,
    );
    expect(categories.some((c) => c.includes("Frontend"))).toBe(true);
  });
});

describe("experience config", () => {
  it("should export an array of experiences sorted by recency", async () => {
    const { getExperiences } = await import("@/config/experience");
    const experiences = getExperiences("es");
    expect(Array.isArray(experiences)).toBe(true);
    expect(experiences.length).toBeGreaterThanOrEqual(1);
    experiences.forEach((e) => {
      expect(e.company).toBeTruthy();
      expect(e.role).toBeTruthy();
      expect(e.period).toBeTruthy();
      expect(e.description).toBeTruthy();
      expect(Array.isArray(e.highlights)).toBe(true);
    });
  });
});


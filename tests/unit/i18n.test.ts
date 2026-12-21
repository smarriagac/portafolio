import { describe, it, expect } from "vitest";
import {
  fmt,
  hasLocale,
  localizedPath,
  locales,
  otherLocale,
  sectionKeyOf,
  sectionKeys,
  sectionSlugs,
  slugOf,
} from "@/i18n/config";
import { resolveRoute } from "@/i18n/routing";
import { getDictionary } from "@/i18n/dictionaries";
import { getApps } from "@/config/apps";
import { getExperiences } from "@/config/experience";
import { getProjects } from "@/config/projects";
import { getSkillGroups } from "@/config/skills";
import { getPersonal } from "@/config/personal";

/** Flattens an object into `path -> string` pairs. */
function leaves(value: unknown, path = ""): Record<string, string> {
  if (typeof value === "string") return { [path]: value };
  return Object.entries(value as object).reduce(
    (acc, [k, v]) => ({ ...acc, ...leaves(v, path ? `${path}.${k}` : k) }),
    {},
  );
}

describe("locale helpers", () => {
  it("serves Spanish unprefixed and English under /en", () => {
    expect(localizedPath("es")).toBe("/");
    expect(localizedPath("en")).toBe("/en");
    expect(localizedPath("es", "/proyectos")).toBe("/proyectos");
    expect(localizedPath("en", "/projects")).toBe("/en/projects");
  });

  it("recognizes only supported locales", () => {
    expect(hasLocale("es")).toBe(true);
    expect(hasLocale("en")).toBe(true);
    expect(hasLocale("fr")).toBe(false);
  });

  it("keeps the Spanish section ids that predate i18n", () => {
    expect(slugOf("es", "projects")).toBe("proyectos");
    expect(slugOf("es", "skills")).toBe("habilidades");
    expect(slugOf("es", "experience")).toBe("experiencia");
    expect(slugOf("es", "contact")).toBe("contacto");
  });

  it("maps a slug of any locale back to its section", () => {
    expect(sectionKeyOf("projects")).toBe("projects");
    expect(sectionKeyOf("proyectos")).toBe("projects");
    expect(sectionKeyOf("nope")).toBeUndefined();
  });

  it("gives every section a distinct slug within a locale", () => {
    for (const locale of locales) {
      const slugs = sectionKeys.map((k) => sectionSlugs[k][locale]);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  it("switches between the two locales", () => {
    expect(otherLocale("es")).toBe("en");
    expect(otherLocale("en")).toBe("es");
  });

  it("fills {placeholders}", () => {
    expect(fmt("{a} — {b}", { a: "x", b: "y" })).toBe("x — y");
    expect(fmt("{missing}", {})).toBe("");
  });
});

describe("translations", () => {
  const keys = (value: unknown) => Object.keys(leaves(value)).sort();

  it("have the same keys in every locale", () => {
    expect(keys(getDictionary("en"))).toEqual(keys(getDictionary("es")));
  });

  it("have no empty strings", () => {
    for (const locale of locales) {
      for (const [path, text] of Object.entries(leaves(getDictionary(locale)))) {
        expect(text.trim(), `${locale}:${path}`).not.toBe("");
      }
    }
  });

  it("translate every localized content field (English differs from Spanish)", () => {
    expect(getPersonal("en").bio).not.toBe(getPersonal("es").bio);
    expect(getExperiences("en").map((e) => e.description)).not.toEqual(
      getExperiences("es").map((e) => e.description),
    );
    getProjects("en").forEach((p, i) =>
      expect(p.description).not.toBe(getProjects("es")[i].description),
    );
    getApps("en").forEach((a, i) => {
      expect(a.tagline).not.toBe(getApps("es")[i].tagline);
      a.screenshots.forEach((s, n) => expect(s.alt).not.toBe(getApps("es")[i].screenshots[n].alt));
    });
    expect(getSkillGroups("en").map((g) => g.label)).not.toEqual(
      getSkillGroups("es").map((g) => g.label),
    );
  });

  it("leave locale-neutral data untouched", () => {
    expect(getApps("en").map((a) => a.packageId)).toEqual(getApps("es").map((a) => a.packageId));
    expect(getProjects("en").map((p) => p.githubUrl)).toEqual(
      getProjects("es").map((p) => p.githubUrl),
    );
    expect(getExperiences("en").map((e) => e.company)).toEqual(
      getExperiences("es").map((e) => e.company),
    );
  });
});

describe("resolveRoute", () => {
  it("rewrites unprefixed Spanish paths to the internal /es segment", () => {
    expect(resolveRoute("/")).toEqual({ type: "rewrite", pathname: "/es" });
    expect(resolveRoute("/opengraph-image")).toEqual({ type: "rewrite", pathname: "/es/opengraph-image" });
  });

  it("resolves Spanish section deep links to the home page", () => {
    for (const slug of ["proyectos", "habilidades", "experiencia", "contacto", "apps", "testimonios"]) {
      expect(resolveRoute(`/${slug}`)).toEqual({ type: "rewrite", pathname: "/es" });
    }
  });

  it("resolves English section deep links to the English home", () => {
    for (const slug of ["projects", "skills", "experience", "contact", "apps"]) {
      expect(resolveRoute(`/en/${slug}`)).toEqual({ type: "rewrite", pathname: "/en" });
    }
  });

  it("lets /en and its assets through", () => {
    expect(resolveRoute("/en")).toEqual({ type: "next" });
    expect(resolveRoute("/en/opengraph-image")).toEqual({ type: "next" });
  });

  it("does not resolve one locale's slugs under the other", () => {
    expect(resolveRoute("/en/proyectos")).toEqual({ type: "next" });
    expect(resolveRoute("/projects")).toEqual({ type: "rewrite", pathname: "/es/projects" });
  });

  it("redirects the internal /es prefix to the canonical unprefixed URL", () => {
    expect(resolveRoute("/es")).toEqual({ type: "redirect", pathname: "/" });
    expect(resolveRoute("/es/proyectos")).toEqual({ type: "redirect", pathname: "/proyectos" });
  });

  it("keeps the generated /es OG image reachable", () => {
    expect(resolveRoute("/es/opengraph-image")).toEqual({ type: "next" });
  });

  it("ignores trailing slashes", () => {
    expect(resolveRoute("/proyectos/")).toEqual({ type: "rewrite", pathname: "/es" });
    expect(resolveRoute("/en/")).toEqual({ type: "next" });
  });

  it("sends unknown paths to the default locale so they 404 there", () => {
    expect(resolveRoute("/nope")).toEqual({ type: "rewrite", pathname: "/es/nope" });
  });
});

import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

const CSS_PATH = path.resolve(__dirname, "../../src/app/globals.css");
const cssContent = fs.readFileSync(CSS_PATH, "utf-8");

describe("CSS tokens", () => {
  describe("OKLCH variables", () => {
    const oklchVarRegex = /--[\w-]+:\s*oklch\(/g;

    it("should define OKLCH color variables in :root", () => {
      const rootSection = cssContent.split("[data-theme")[0];
      const rootVars = rootSection.match(oklchVarRegex);
      expect(rootVars).not.toBeNull();
      expect(rootVars!.length).toBeGreaterThanOrEqual(8);
    });

    it("should define OKLCH color variables in [data-theme='dark']", () => {
      const darkSection = cssContent.split("[data-theme")[1] || "";
      const darkVars = darkSection.match(oklchVarRegex);
      expect(darkVars).not.toBeNull();
      expect(darkVars!.length).toBeGreaterThanOrEqual(6);
    });

    it("should use only OKLCH for raw color values (no hex or rgb)", () => {
      // Only check lines that assign raw values (not @theme references via var())
      const assignLines = cssContent
        .split("\n")
        .filter(
          (line) =>
            (line.includes("--color-") || line.includes("--shadow-")) &&
            !line.includes("var(") &&
            !line.includes("@theme"),
        );
      const nonOklchColors = assignLines.filter(
        (line) => !line.includes("oklch"),
      );
      expect(nonOklchColors).toHaveLength(0);
    });
  });

  describe("fluid typography", () => {
    it("should use clamp() for font sizes", () => {
      const fsVars = cssContent.match(/--fs-[\w]+:\s*clamp\(/g);
      expect(fsVars).not.toBeNull();
      expect(fsVars!.length).toBeGreaterThanOrEqual(6);
    });
  });

  describe("semantic z-index", () => {
    it("should define z-index variables with semantic names", () => {
      expect(cssContent).toContain("--z-header: 100");
      expect(cssContent).toContain("--z-overlay: 200");
      expect(cssContent).toContain("--z-modal: 300");
      expect(cssContent).toContain("--z-toast: 400");
    });
  });

  describe("spacing scale", () => {
    it("should define spacing variables from --space-1 to --space-24", () => {
      expect(cssContent).toContain("--space-1: 0.25rem");
      expect(cssContent).toContain("--space-4: 1rem");
      expect(cssContent).toContain("--space-24: 6rem");
    });
  });

  describe("@theme inline block", () => {
    it("should map primary, surface, text, accent, border to CSS vars", () => {
      const themeBlock = cssContent.split("@theme inline")[1] || "";
      expect(themeBlock).toContain("--color-primary");
      expect(themeBlock).toContain("--color-surface");
      expect(themeBlock).toContain("--color-text");
      expect(themeBlock).toContain("--color-accent");
      expect(themeBlock).toContain("--color-border");
    });
  });
});

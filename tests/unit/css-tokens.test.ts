import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

const CSS_PATH = path.resolve(__dirname, "../../src/app/globals.css");
const cssContent = fs.readFileSync(CSS_PATH, "utf-8");

describe("CSS tokens", () => {
  describe("OKLCH variables", () => {
    const oklchVarRegex = /--[\w-]+:\s*oklch\(/g;

    it("should define OKLCH color variables across all sections", () => {
      const allVars = cssContent.match(oklchVarRegex);
      expect(allVars).not.toBeNull();
      expect(allVars!.length).toBeGreaterThanOrEqual(14);
    });

    it("should define OKLCH color variables in [data-theme='dark']", () => {
      const darkSection = cssContent.split("[data-theme")[1] || "";
      const darkVars = darkSection.match(oklchVarRegex);
      expect(darkVars).not.toBeNull();
      expect(darkVars!.length).toBeGreaterThanOrEqual(6);
    });

    it("should use only OKLCH for raw color values (no hex or rgb)", () => {
      const assignLines = cssContent
        .split("\n")
        .filter(
          (line) =>
            (line.includes("--color-") || line.includes("--shadow-")) &&
            !line.includes("var("),
        );
      const nonOklchColors = assignLines.filter(
        (line) => !line.includes("oklch"),
      );
      expect(nonOklchColors).toHaveLength(0);
    });
  });

  describe("@theme inline block", () => {
    it("should define primary, surface, text, accent, border in @theme inline", () => {
      expect(cssContent).toContain("--color-primary:");
      expect(cssContent).toContain("--color-surface:");
      expect(cssContent).toContain("--color-text:");
      expect(cssContent).toContain("--color-accent:");
      expect(cssContent).toContain("--color-border:");
    });
  });

  describe("dark theme overrides", () => {
    it("should override color values in [data-theme='dark']", () => {
      const darkSection = cssContent.split("[data-theme")[1] || "";
      expect(darkSection).toContain("--color-primary:");
      expect(darkSection).toContain("--color-surface:");
      expect(darkSection).toContain("--color-text:");
    });
  });
});

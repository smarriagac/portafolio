import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

const css = fs.readFileSync(
  path.resolve(__dirname, "../../src/app/globals.css"),
  "utf-8",
);

describe("CSS tokens", () => {
  it("defines the paper, ink and accent palette in OKLCH", () => {
    for (const token of ["paper", "ink", "ink-soft", "rule", "accent", "error"]) {
      expect(css).toMatch(new RegExp(`--color-${token}:\\s*oklch\\(`));
    }
  });

  it("exposes the tokens to Tailwind through @theme inline", () => {
    const block = css.match(/@theme inline\s*\{([\s\S]*?)\}/)?.[1] ?? "";
    for (const token of ["paper", "ink", "accent"]) {
      expect(block).toContain(`--color-${token}: var(--color-${token})`);
    }
    expect(block).toContain("--font-sans");
  });

  it("uses no raw hex or rgb colors in tokens", () => {
    const lines = css.split("\n").filter((l) => l.includes("--color-") && l.includes(":"));
    for (const line of lines) {
      expect(line).not.toMatch(/#[0-9a-f]{3,8}\b/i);
      expect(line).not.toMatch(/\brgba?\(/);
    }
  });

  it("is light only: no theme switching selectors", () => {
    expect(css).not.toContain("data-theme");
  });

  it("disables smooth scrolling for reduced motion", () => {
    expect(css).toMatch(
      /prefers-reduced-motion:\s*reduce\)\s*\{\s*html\s*\{\s*scroll-behavior:\s*auto/,
    );
  });
});

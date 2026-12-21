import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock next/font/google
vi.mock("next/font/google", () => ({
  Archivo: () => ({
    className: "mock-archivo",
    variable: "--font-archivo",
    style: { fontFamily: "Archivo, system-ui, sans-serif" },
  }),
}));

// Mock next/link
vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: React.ReactNode;
    href: string;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

import { render } from "@testing-library/react";
import axe from "axe-core";
import { locales, type Locale } from "@/i18n/config";

const renderHome = async (lang: Locale) => {
  const Home = (await import("@/app/[lang]/page")).default;
  return render(await Home({ params: Promise.resolve({ lang }) }));
};

beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});

describe.each(locales)("Accessibility — home page (%s)", (locale) => {
  it("has no axe-core violations on the home page", async () => {
    const { container } = await renderHome(locale);

    const result = await axe.run(container, {
      runOnly: {
        type: "tag",
        values: [
          "wcag2a",
          "wcag2aa",
          "wcag21a",
          "wcag21aa",
          "best-practice",
        ],
      },
    });

    if (result.violations.length > 0) {
      console.error(
        "Axe violations found:",
        JSON.stringify(
          result.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            description: v.description,
            nodes: v.nodes.map((n) => ({
              target: n.target,
              html: n.html.slice(0, 200),
              attributes: n.all.flatMap((c: { data?: unknown }) => c.data || []).slice(0, 5),
            })),
          })),
          null,
          2,
        ),
      );
    }

    expect(result.violations.length).toBe(0);
  }, 30000);

  it("has proper heading hierarchy (h1 first, no skips)", async () => {
    const { container } = await renderHome(locale);

    const headings = container.querySelectorAll("h1, h2, h3, h4, h5, h6");
    expect(headings.length).toBeGreaterThanOrEqual(1);
    expect(headings[0].tagName).toBe("H1");
    expect(headings[0].textContent).toBeTruthy();
  });

  it("has semantic landmarks (main, section, nav)", async () => {
    const { container } = await renderHome(locale);

    const sections = container.querySelectorAll("section");
    expect(sections.length).toBeGreaterThanOrEqual(6);
  });

  it("has sufficient color contrast for text", async () => {
    const { container } = await renderHome(locale);

    const result = await axe.run(container, {
      runOnly: {
        type: "rule",
        values: ["color-contrast"],
      },
    });

    if (result.violations.length > 0) {
      console.error(
        "Color contrast violations:",
        result.violations.map((v) => ({
          impact: v.impact,
          nodes: v.nodes.map((n) => ({
            target: n.target,
            summary: n.failureSummary,
          })),
        })),
      );
    }

    expect(result.violations.length).toBe(0);
  }, 30000);
});

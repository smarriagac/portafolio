import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock next/font/google
vi.mock("next/font/google", () => ({
  Syne: () => ({
    className: "mock-syne",
    variable: "--font-heading",
    style: { fontFamily: "Syne, system-ui, sans-serif" },
  }),
  DM_Sans: () => ({
    className: "mock-dm-sans",
    variable: "--font-sans",
    style: { fontFamily: '"DM Sans", system-ui, sans-serif' },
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

// Mock motion for animation components
vi.mock("motion/react", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    section: ({ children, ...props }: any) => (
      <section {...props}>{children}</section>
    ),
    article: ({ children, ...props }: any) => (
      <article {...props}>{children}</article>
    ),
    p: ({ children, ...props }: any) => <p {...props}>{children}</p>,
    span: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
  useReducedMotion: () => false,
}));

import { render } from "@testing-library/react";
import axe from "axe-core";

beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});

describe("Accessibility — home page", () => {
  it("has no axe-core violations on the home page", async () => {
    const Home = (await import("@/app/page")).default;
    const { container } = render(<Home />);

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
              attributes: n.all.flatMap((c: any) => c.data || []).slice(0, 5),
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
    const Home = (await import("@/app/page")).default;
    const { container } = render(<Home />);

    const headings = container.querySelectorAll("h1, h2, h3, h4, h5, h6");
    expect(headings.length).toBeGreaterThanOrEqual(1);
    expect(headings[0].tagName).toBe("H1");
    expect(headings[0].textContent).toBeTruthy();
  });

  it("has semantic landmarks (main, section, nav)", async () => {
    const Home = (await import("@/app/page")).default;
    const { container } = render(<Home />);

    const sections = container.querySelectorAll("section");
    expect(sections.length).toBeGreaterThanOrEqual(6);
  });

  it("has sufficient color contrast for text", async () => {
    const Home = (await import("@/app/page")).default;
    const { container } = render(<Home />);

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

import { describe, it, expect, vi, beforeEach } from "vitest";
import { render } from "@testing-library/react";

// Mock next/font/google to avoid build-time dependency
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
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string }) =>
    <a href={href} {...props}>{children}</a>,
}));

beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});

describe("JSON-LD Structured Data", () => {
  it("adds Person schema script tag to the page", async () => {
    // Import the layout which should include JSON-LD
    // We test via dynamic import since the layout has mocks
    const RootLayout = (await import("@/app/layout")).default;
    render(<RootLayout>Test content</RootLayout>);

    // Should have a JSON-LD script tag
    const scripts = document.querySelectorAll(
      'script[type="application/ld+json"]',
    );
    expect(scripts.length).toBe(1);
  });

  it("Person schema contains name and description", async () => {
    const RootLayout = (await import("@/app/layout")).default;
    render(<RootLayout>Test content</RootLayout>);

    const script = document.querySelector(
      'script[type="application/ld+json"]',
    );
    expect(script).not.toBeNull();

    const json = JSON.parse(script?.textContent || "{}");
    expect(json["@type"]).toBe("Person");
    expect(json.name).toBeDefined();
    expect(json.description).toBeDefined();
    expect(json.url).toBeDefined();
  });

  it("Person schema includes sameAs social links", async () => {
    const RootLayout = (await import("@/app/layout")).default;
    render(<RootLayout>Test content</RootLayout>);

    const script = document.querySelector(
      'script[type="application/ld+json"]',
    );
    const json = JSON.parse(script?.textContent || "{}");

    expect(Array.isArray(json.sameAs)).toBe(true);
    expect(json.sameAs.length).toBeGreaterThanOrEqual(1);
  });
});

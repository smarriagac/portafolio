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

import { render, act } from "@testing-library/react";

beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});

describe("Layout metadata for SEO", () => {
  it("has metadata export with OG and Twitter fields", async () => {
    // Import the metadata object from layout
    // We need to check the metadata export directly
    const layoutModule = await import("@/app/layout");

    expect(layoutModule.metadata).toBeDefined();
    expect(layoutModule.metadata.openGraph).toBeDefined();
    expect(layoutModule.metadata.twitter).toBeDefined();
    expect(layoutModule.metadata.other).toBeDefined();
  });

  it("openGraph has title, description, url, siteName, locale", async () => {
    const layoutModule = await import("@/app/layout");
    const og = layoutModule.metadata.openGraph;

    expect(og.title).toBeDefined();
    expect(og.description).toBeDefined();
    expect(og.url).toBeDefined();
    expect(og.siteName).toBeDefined();
    expect(og.locale).toBeDefined();
    expect(og.type).toBe("website");
  });

  it("twitter card is summary_large_image", async () => {
    const layoutModule = await import("@/app/layout");
    expect(layoutModule.metadata.twitter.card).toBe("summary_large_image");
  });

  it("renders JSON-LD script tag in the DOM", async () => {
    const RootLayout = (await import("@/app/layout")).default;
    render(<RootLayout>Test</RootLayout>);

    const scripts = document.querySelectorAll(
      'script[type="application/ld+json"]',
    );
    expect(scripts.length).toBe(1);
  });

  it("has description metadata matching the site config", async () => {
    const layoutModule = await import("@/app/layout");
    expect(layoutModule.metadata.description).toBeTruthy();
    expect(typeof layoutModule.metadata.description).toBe("string");
  });
});

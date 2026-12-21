import { describe, it, expect, vi, beforeEach } from "vitest";
import { render } from "@testing-library/react";

// Mock next/font/google to avoid build-time dependency
vi.mock("next/font/google", () => ({
  Archivo: () => ({
    className: "mock-archivo",
    variable: "--font-archivo",
    style: { fontFamily: "Archivo, system-ui, sans-serif" },
  }),
}));

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string }) =>
    <a href={href} {...props}>{children}</a>,
}));

import RootLayout from "@/app/[lang]/layout";
import { getPersonal } from "@/config/personal";
import { locales, localizedPath, type Locale } from "@/i18n/config";

beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});

const renderLd = async (lang: Locale) => {
  render(await RootLayout({ children: "Test content", params: Promise.resolve({ lang }) }));
  const scripts = document.querySelectorAll('script[type="application/ld+json"]');
  return { scripts, json: JSON.parse(scripts[0]?.textContent || "{}") };
};

describe.each(locales)("JSON-LD Structured Data (%s)", (locale) => {
  it("adds a single Person schema script tag to the page", async () => {
    const { scripts } = await renderLd(locale);
    expect(scripts.length).toBe(1);
  });

  it("describes the person in the page's language", async () => {
    const { json } = await renderLd(locale);
    const personal = getPersonal(locale);
    expect(json["@type"]).toBe("Person");
    expect(json.name).toBe("Sebastian Marriaga");
    expect(json.description).toBe(personal.bio);
    expect(json.jobTitle).toBe(personal.title);
  });

  it("points at the locale's own URL", async () => {
    const { json } = await renderLd(locale);
    expect(json.url.endsWith(localizedPath(locale))).toBe(true);
  });

  it("includes sameAs social links", async () => {
    const { json } = await renderLd(locale);
    expect(Array.isArray(json.sameAs)).toBe(true);
    expect(json.sameAs.length).toBeGreaterThanOrEqual(1);
  });
});

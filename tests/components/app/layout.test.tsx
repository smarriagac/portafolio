import { describe, it, expect, vi } from "vitest";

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

import { render, screen, within } from "@testing-library/react";
import RootLayout from "@/app/[lang]/layout";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const renderLayout = async (lang: Locale, children: React.ReactNode = "Test") =>
  render(await RootLayout({ children, params: Promise.resolve({ lang }) }));

describe.each(locales)("Root layout (%s)", (locale) => {
  const dict = getDictionary(locale);

  it("renders children wrapped in layout structure", async () => {
    await renderLayout(locale, "Contenido de prueba");
    expect(screen.getByText("Contenido de prueba")).toBeInTheDocument();
  });

  it("renders Header with the locale's navigation", async () => {
    await renderLayout(locale);
    const nav = screen.getByRole("navigation", { name: dict.nav.label });
    expect(within(nav).getByText(dict.nav.projects)).toBeInTheDocument();
  });

  it("renders Footer with social links", async () => {
    await renderLayout(locale);
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByRole("link", { name: "GitHub" })).toBeInTheDocument();
  });

  it("provides a localized skip link to the main content", async () => {
    await renderLayout(locale);
    expect(screen.getByRole("link", { name: dict.skipLink })).toHaveAttribute(
      "href",
      "#contenido",
    );
    expect(screen.getByRole("main")).toHaveAttribute("id", "contenido");
  });

  it("is a light-only page with no theme attribute", async () => {
    await renderLayout(locale);
    expect(document.documentElement.getAttribute("data-theme")).toBeNull();
  });
});

describe("Root layout with an unknown locale", () => {
  it("responds with not found", async () => {
    await expect(
      RootLayout({ children: "x", params: Promise.resolve({ lang: "fr" }) }),
    ).rejects.toThrow();
  });
});

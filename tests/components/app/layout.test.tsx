import { describe, it, expect, vi, beforeEach } from "vitest";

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
import RootLayout from "@/app/layout";

describe("Root layout", () => {
  it("renders children wrapped in layout structure", () => {
    render(<RootLayout>Contenido de prueba</RootLayout>);

    // Should render children content
    expect(screen.getByText("Contenido de prueba")).toBeInTheDocument();
  });

  it("renders Header with navigation links", () => {
    render(<RootLayout>Test</RootLayout>);
    const nav = screen.getByRole("navigation", { name: "Principal" });
    expect(within(nav).getByText("Proyectos")).toBeInTheDocument();
  });

  it("renders Footer with social links", () => {
    render(<RootLayout>Test</RootLayout>);
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByRole("link", { name: "GitHub" })).toBeInTheDocument();
  });

  it("provides a skip link to the main content", () => {
    render(<RootLayout>Test</RootLayout>);
    expect(screen.getByRole("link", { name: /saltar al contenido/i })).toHaveAttribute(
      "href",
      "#contenido",
    );
    expect(screen.getByRole("main")).toHaveAttribute("id", "contenido");
  });

  it("is a light-only page with no theme attribute", () => {
    render(<RootLayout>Test</RootLayout>);
    expect(document.documentElement.getAttribute("data-theme")).toBeNull();
  });
});

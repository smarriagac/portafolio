import { describe, it, expect, vi, beforeEach } from "vitest";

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

import { render, screen, act, waitFor } from "@testing-library/react";
import RootLayout from "@/app/layout";

// Mock matchMedia for ThemeProvider
beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});

describe("Root layout", () => {
  it("renders children wrapped in layout structure", () => {
    render(<RootLayout>Contenido de prueba</RootLayout>);

    // Should render children content
    expect(screen.getByText("Contenido de prueba")).toBeInTheDocument();
  });

  it("renders Header with navigation links", () => {
    render(<RootLayout>Test</RootLayout>);
    expect(screen.getByText(/Sebastian Marriaga/i)).toBeInTheDocument();
    expect(screen.getByText("Proyectos")).toBeInTheDocument();
  });

  it("renders Footer with back-to-top button", () => {
    render(<RootLayout>Test</RootLayout>);
    const backBtn = screen.getByRole("button", { name: /volver arriba/i });
    expect(backBtn).toBeInTheDocument();
  });

  it("sets data-theme attribute via ThemeProvider", async () => {
    render(<RootLayout>Test</RootLayout>);
    // ThemeProvider sets data-theme on mount via useEffect
    await waitFor(() => {
      expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    });
  });
});

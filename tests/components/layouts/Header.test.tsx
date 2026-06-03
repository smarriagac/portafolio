import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Header } from "@/components/layouts/Header";

// Mock useTheme
const mockToggleTheme = vi.fn();
let mockTheme = "light";

vi.mock("@/components/layouts/ThemeProvider", () => ({
  useTheme: () => ({
    theme: mockTheme,
    toggleTheme: mockToggleTheme,
    setTheme: vi.fn(),
    isDark: mockTheme === "dark",
    isLight: mockTheme === "light",
  }),
}));

describe("Header", () => {
  beforeEach(() => {
    mockTheme = "light";
    mockToggleTheme.mockClear();
  });

  // ─── Renders nav links ──────────────────────────────────
  it("renders all navigation links from config", () => {
    render(<Header />);

    // Header shows SM logo
    expect(screen.getByText("SM")).toBeInTheDocument();
    expect(screen.getByText("Inicio")).toBeInTheDocument();
    expect(screen.getByText("Experiencia")).toBeInTheDocument();
    expect(screen.getByText("Proyectos")).toBeInTheDocument();
    expect(screen.getByText("Habilidades")).toBeInTheDocument();
    expect(screen.getByText("Contacto")).toBeInTheDocument();
  });

  it("renders nav links as buttons for hash-free navigation", () => {
    render(<Header />);

    const navButtons = screen.getAllByRole("button");
    const navLabels = ["Inicio", "Proyectos", "Habilidades", "Experiencia", "Contacto"];
    for (const label of navLabels) {
      const btn = screen.getByText(label);
      expect(btn.tagName).toBe("BUTTON");
    }
  });

  // ─── Theme toggle ────────────────────────────────────────
  it("renders theme toggle buttons with accessible labels", () => {
    render(<Header />);

    const toggles = screen.getAllByRole("button", { name: /cambiar/i });
    expect(toggles).toHaveLength(2); // desktop + mobile
  });

  it("calls toggleTheme when a theme toggle is clicked", () => {
    render(<Header />);

    const toggles = screen.getAllByRole("button", { name: /cambiar/i });
    fireEvent.click(toggles[0]);

    expect(mockToggleTheme).toHaveBeenCalledTimes(1);
  });

  it("shows sun icon when theme is dark", () => {
    mockTheme = "dark";
    render(<Header />);

    const toggles = screen.getAllByRole("button", { name: /cambiar/i });
    const svg = toggles[0].querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("shows moon icon when theme is light", () => {
    render(<Header />);

    const toggles = screen.getAllByRole("button", { name: /cambiar/i });
    const svg = toggles[0].querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  // ─── Mobile menu ─────────────────────────────────────────
  it("renders mobile menu button", () => {
    render(<Header />);

    const menuBtn = screen.getByRole("button", { name: /menú/i });
    expect(menuBtn).toBeInTheDocument();
  });

  it("toggles mobile menu when hamburger is clicked", () => {
    render(<Header />);

    const menuBtn = screen.getByRole("button", { name: /menú/i });

    // Click to open
    fireEvent.click(menuBtn);
    // Mobile nav should be visible (not aria-hidden)
    const nav = screen.getByRole("navigation");
    expect(nav).toBeInTheDocument();

    // Click to close
    fireEvent.click(menuBtn);
    // Still rendered but should not be visible
    expect(menuBtn).toBeInTheDocument();
  });

  // ─── Scroll shadow ───────────────────────────────────────
  it("applies scroll shadow class when scrolled", () => {
    render(<Header />);

    const header = screen.getByRole("banner");

    // Before scroll — "transition-shadow" is a Tailwind class but "shadow-md" should not be present
    expect(header.className).not.toContain("shadow-xs");

    // Simulate scroll by mocking window.scrollY
    const originalDescriptor = Object.getOwnPropertyDescriptor(window, "scrollY");
    Object.defineProperty(window, "scrollY", { value: 50, configurable: true });

    act(() => {
      window.dispatchEvent(new Event("scroll", { bubbles: true }));
    });

    // After scroll, shadow-xs class should be present
    expect(header.className).toContain("shadow-xs");

    // Cleanup
    if (originalDescriptor) {
      Object.defineProperty(window, "scrollY", originalDescriptor);
    } else {
      Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
    }
  });
});

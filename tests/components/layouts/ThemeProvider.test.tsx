import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, renderHook, act } from "@testing-library/react";
import { ThemeProvider, useTheme } from "@/components/layouts/ThemeProvider";

const STORAGE_KEY = "sm-theme";

describe("ThemeProvider", () => {
  const originalMatchMedia = window.matchMedia;
  let mediaQueryListeners: Array<(e: MediaQueryListEvent) => void> = [];

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    mediaQueryListeners = [];

    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: (_event: string, listener: (e: MediaQueryListEvent) => void) => {
        mediaQueryListeners.push(listener);
      },
      removeEventListener: vi.fn(),
    }));
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  // ── System preference ────────────────────────────────────
  it("reads light system preference when no localStorage value exists", () => {
    // matchMedia returns { matches: false } → prefers-color-scheme: light
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });

  it("reads dark system preference when no localStorage value exists", () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("dark"),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("theme")).toHaveTextContent("dark");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  // ── localStorage persistence ─────────────────────────────
  it("reads stored preference from localStorage", () => {
    localStorage.setItem(STORAGE_KEY, "dark");

    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("theme")).toHaveTextContent("dark");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  it("stores preference to localStorage on toggle", async () => {
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>,
    );
    // Initially light (matchMedia returns { matches: false })
    expect(screen.getByTestId("theme")).toHaveTextContent("light");

    await act(async () => {
      screen.getByTestId("toggle-theme").click();
    });

    expect(screen.getByTestId("theme")).toHaveTextContent("dark");
    expect(localStorage.getItem(STORAGE_KEY)).toBe("dark");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  // ── useTheme hook ────────────────────────────────────────
  it("exposes isDark and isLight from useTheme hook", () => {
    localStorage.setItem(STORAGE_KEY, "dark");
    const { result } = renderHook(() => useTheme(), {
      wrapper: ({ children }) => <ThemeProvider>{children}</ThemeProvider>,
    });

    expect(result.current.theme).toBe("dark");
    expect(result.current.isDark).toBe(true);
    expect(result.current.isLight).toBe(false);
  });

  it("exposes setTheme to change theme directly", () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ({ children }) => <ThemeProvider>{children}</ThemeProvider>,
    });

    expect(result.current.theme).toBe("light");

    act(() => {
      result.current.setTheme("dark");
    });

    expect(result.current.theme).toBe("dark");
    expect(localStorage.getItem(STORAGE_KEY)).toBe("dark");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  // ── localStorage blocked (incognito / private mode) ──────
  it("does not throw when localStorage is blocked", () => {
    const getItem = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("localStorage blocked");
    });
    const setItem = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("localStorage blocked");
    });

    expect(() =>
      render(
        <ThemeProvider>
          <TestConsumer />
        </ThemeProvider>,
      ),
    ).not.toThrow();

    // Falls back to system preference (light)
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");

    getItem.mockRestore();
    setItem.mockRestore();
  });

  // ── System preference change listener ────────────────────
  it("updates theme when system preference changes and no localStorage", () => {
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("theme")).toHaveTextContent("light");

    // Simulate system switching to dark
    act(() => {
      mediaQueryListeners.forEach((listener) => {
        listener({ matches: true } as MediaQueryListEvent);
      });
    });

    expect(screen.getByTestId("theme")).toHaveTextContent("dark");
    // Should NOT persist to localStorage (system preference, not user choice)
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  // ── Error boundary: useTheme outside provider ────────────
  it("throws when useTheme is used outside ThemeProvider", () => {
    // Suppress console.error for expected error
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => renderHook(() => useTheme())).toThrow();

    consoleSpy.mockRestore();
  });
});

// ── Test helper ──────────────────────────────────────────
function TestConsumer() {
  const { theme, toggleTheme, isDark, isLight, setTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <span data-testid="is-dark">{String(isDark)}</span>
      <span data-testid="is-light">{String(isLight)}</span>
      <button data-testid="toggle-theme" onClick={toggleTheme}>
        Toggle
      </button>
      <button data-testid="set-dark" onClick={() => setTheme("dark")}>
        Set Dark
      </button>
    </div>
  );
}

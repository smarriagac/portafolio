"use client";

import {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useState,
  type ReactNode,
} from "react";

/* ── Types ──────────────────────────────────────────────── */

export type Theme = "light" | "dark";

export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
  isLight: boolean;
}

/* ── Constants ──────────────────────────────────────────── */

const STORAGE_KEY = "sm-theme";

/* ── Context ────────────────────────────────────────────── */

const ThemeContext = createContext<ThemeContextValue | null>(null);

/* ── Hook ───────────────────────────────────────────────── */

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

/* ── Provider ───────────────────────────────────────────── */

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  // On mount: read preference
  useEffect(() => {
    const stored = safeReadStorage();
    if (stored === "light" || stored === "dark") {
      applyTheme(stored);
      setThemeState(stored);
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;
      const resolved: Theme = prefersDark ? "dark" : "light";
      applyTheme(resolved);
      setThemeState(resolved);
    }
    setMounted(true);
  }, []);

  // Listen for system preference changes (only when no stored preference)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");

    const handler = (e: MediaQueryListEvent) => {
      // Only react to system changes if user hasn't explicitly chosen
      if (!safeReadStorage()) {
        const resolved: Theme = e.matches ? "dark" : "light";
        applyTheme(resolved);
        setThemeState(resolved);
      }
    };

    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const applyAndPersist = useCallback((newTheme: Theme) => {
    applyTheme(newTheme);
    safeWriteStorage(newTheme);
    setThemeState(newTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    applyAndPersist(theme === "dark" ? "light" : "dark");
  }, [theme, applyAndPersist]);

  const value: ThemeContextValue = {
    theme,
    toggleTheme,
    setTheme: applyAndPersist,
    isDark: theme === "dark",
    isLight: theme === "light",
  };

  return (
    <ThemeContext.Provider value={value}>
      {/* Render children immediately; avoid hydration mismatch by
          rendering normally since the inline flash script already
          set data-theme before React hydration */}
      {children}
    </ThemeContext.Provider>
  );
}

/* ── Helpers ────────────────────────────────────────────── */

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

function safeReadStorage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function safeWriteStorage(value: string) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // localStorage blocked — silently ignore
  }
}

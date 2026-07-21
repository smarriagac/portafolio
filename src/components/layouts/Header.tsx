"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/components/layouts/ThemeProvider";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";
import { Sun, Moon, Sparkles } from "lucide-react";

export function Header() {
  const { toggleTheme, isDark } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const path = window.location.pathname;
    if (path === "/") return;
    const id = path.replace("/", "");
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
    });
  }, []);

  useEffect(() => {
    const sectionIds = navLinks
      .map((l) => l.href.replace("/", ""))
      .filter(Boolean);

    const onScroll = () => {
      const offset = 120;
      let current = "";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop - offset <= window.scrollY) {
          current = id;
        }
      }

      setActiveSection(current);

      const url = current ? `/${current}` : "/";
      if (window.location.pathname !== url) {
        history.replaceState(null, "", url);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const sectionId = href === "/" ? "" : href.replace("/", "");
    if (href === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
    history.replaceState(null, "", href);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
    }
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300 py-4",
        scrolled ? "px-4 sm:px-8 shadow-xs" : "px-6 md:px-12"
      )}
    >
      <nav
        role="navigation"
        aria-label="Navegación principal"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between transition-all duration-300 rounded-2xl px-6 py-3",
          scrolled
            ? "border border-border bg-surface/90 backdrop-blur-xl shadow-lg"
            : "border border-border/60 bg-surface/70 backdrop-blur-md"
        )}
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="group relative flex items-center gap-2 font-heading text-xl font-black tracking-wider text-text"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white shadow-md">
            <Sparkles className="h-4 w-4" />
          </div>
          <span>
            SM<span className="text-primary font-extrabold">.dev</span>
          </span>
        </Link>

        {/* Desktop Nav Pills */}
        <div className="hidden items-center gap-2 md:flex">
          <div className="flex items-center gap-1.5 rounded-full border border-border bg-surface-alt p-1.5 backdrop-blur-md">
            {navLinks.map((link) => {
              const sectionId = link.href === "/" ? "" : link.href.replace("/", "");
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-all duration-200",
                    isActive
                      ? "bg-primary text-white shadow-md"
                      : "text-text-secondary hover:text-text hover:bg-surface"
                  )}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <span className="mx-2 h-4 w-px bg-border" />

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-text transition-all hover:border-primary hover:text-primary"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-primary" />}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-text"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-primary" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-text"
          >
            <span
              className={cn(
                "absolute block h-0.5 w-4 bg-current transition-all duration-300",
                mobileOpen ? "rotate-45" : "-translate-y-1"
              )}
            />
            <span
              className={cn(
                "absolute block h-0.5 w-4 bg-current transition-all duration-300",
                mobileOpen ? "-rotate-45" : "translate-y-1"
              )}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="mt-2 mx-4 rounded-2xl border border-border bg-surface/95 p-4 backdrop-blur-2xl md:hidden space-y-2 shadow-xl">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNavClick(link.href)}
              className="w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-text transition-colors hover:bg-surface-alt"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

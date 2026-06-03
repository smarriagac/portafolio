"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/components/layouts/ThemeProvider";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";

/* ── Icons ──────────────────────────────────────────────── */

function SunIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" /><path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" /><path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

/* ── Component ──────────────────────────────────────────── */

export function Header() {
  const { theme, toggleTheme, isDark } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll to section from initial URL (direct access or refresh)
  useEffect(() => {
    const path = window.location.pathname;
    if (path === "/") return;

    const id = path.replace("/", "");
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
    });
  }, []);

  // Track active section on scroll + update URL path (no hash)
  useEffect(() => {
    const sectionIds = navLinks
      .map((l) => l.href.replace("/", ""))
      .filter(Boolean);

    const onScroll = () => {
      const offset = 120; // header height + breathing room
      let current = "";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop - offset <= window.scrollY) {
          current = id;
        }
      }

      setActiveSection(current);

      // Update URL path without triggering scroll
      const url = current ? `/${current}` : "/";
      if (window.location.pathname !== url) {
        history.replaceState(null, "", url);
      }
    };

    onScroll(); // initial check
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
        "fixed top-0 right-0 left-0 z-50",
        "transition-all duration-300",
        scrolled
          ? "bg-surface/75 backdrop-blur-xl shadow-xs"
          : "bg-transparent",
      )}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-8 lg:px-10"
        role="navigation"
        aria-label="Navegación principal"
      >
        {/* Logo */}
        <Link
          href="/"
          className="group relative font-heading text-xl font-bold tracking-tight text-text"
        >
          SM
          <span className="ml-px inline-block h-[0.15em] w-[0.15em] rounded-full bg-primary transition-all duration-300 group-hover:scale-150" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const sectionId = link.href === "/" ? "" : link.href.replace("/", "");
            const isActive = activeSection === sectionId;
            return (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className={cn(
                  "relative rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-text"
                    : "text-text-secondary/70 hover:text-text",
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
          <span className="mx-2 h-4 w-px bg-border" />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            className="rounded-lg p-2 text-text-secondary/50 transition-colors hover:bg-surface-alt hover:text-text"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            className="rounded-lg p-2 text-text-secondary/50 transition-colors hover:bg-surface-alt hover:text-text"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-text-secondary/70 transition-colors hover:bg-surface-alt hover:text-text"
          >
            <span className={cn(
              "absolute block h-px w-5 rounded-full bg-current transition-all duration-300",
              mobileOpen ? "rotate-45" : "-translate-y-1.5",
            )} />
            <span className={cn(
              "absolute block h-px w-5 rounded-full bg-current transition-all duration-300",
              mobileOpen ? "opacity-0" : "",
            )} />
            <span className={cn(
              "absolute block h-px w-5 rounded-full bg-current transition-all duration-300",
              mobileOpen ? "-rotate-45" : "translate-y-1.5",
            )} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="absolute top-full right-0 left-0 border-b border-border bg-surface/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1 px-6 pb-8 pt-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="w-full rounded-lg px-3 py-3 text-left text-base font-medium text-text-secondary/70 transition-colors hover:bg-surface-alt hover:text-text"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

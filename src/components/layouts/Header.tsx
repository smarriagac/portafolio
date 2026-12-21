"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { name } from "@/config/personal";
import { cn } from "@/lib/utils";
import { ScrollTrigger } from "@/lib/gsap";
import {
  navKeys,
  otherLocale,
  localizedPath,
  sectionKeyOf,
  slugOf,
  locales,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/** Section slug of a pathname such as `/proyectos` or `/en/projects`. */
function slugFromPath(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length && (locales as readonly string[]).includes(parts[0])) parts.shift();
  return parts[0] ?? "";
}

const setPageScrollLocked = (locked: boolean) => {
  document.body.style.overflow = locked ? "hidden" : "";
};

export function Header({ locale }: { locale: Locale }) {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const dict = getDictionary(locale);
  const links = navKeys.map((key) => {
    const slug = slugOf(locale, key);
    return { key, slug, label: dict.nav[key], href: localizedPath(locale, `/${slug}`) };
  });

  // Deep links such as /proyectos are rewritten to the locale home by the proxy,
  // so the matching section is scrolled into view on load.
  useEffect(() => {
    const id = slugFromPath(window.location.pathname);
    if (!id) return;
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" }),
    );
  }, []);

  // Highlight the section currently under the header.
  useEffect(() => {
    const triggers = navKeys.map((key) => {
      const id = slugOf(locale, key);
      const el = document.getElementById(id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => {
          setActive((prev) => (self.isActive ? id : prev === id ? "" : prev));
        },
      });
    });
    return () => triggers.forEach((t) => t?.kill());
  }, [locale]);

  const go = (e: React.MouseEvent, slug: string, href: string) => {
    const target = slug ? document.getElementById(slug) : null;
    if (!slug) {
      e.preventDefault();
      window.scrollTo({ top: 0 });
      history.replaceState(null, "", localizedPath(locale));
      return;
    }
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView();
    history.replaceState(null, "", href);
  };

  // The language switch lands on the same section of the other locale.
  const other = otherLocale(locale);
  const activeKey = sectionKeyOf(active);
  const switchHref = localizedPath(
    other,
    activeKey ? `/${slugOf(other, activeKey)}` : "/",
  );

  // Mobile menu: lock page scroll, close on Escape or when the viewport grows
  // past the breakpoint, and hand focus back to the button that opened it.
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 40rem)");
    const onWide = () => wide.matches && setOpen(false);
    setPageScrollLocked(true);
    dialog.current?.querySelector<HTMLElement>("button")?.focus();
    wide.addEventListener("change", onWide);
    const button = menuButton.current;
    return () => {
      setPageScrollLocked(false);
      wide.removeEventListener("change", onWide);
      button?.focus();
    };
  }, [open]);

  const onDialogKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key !== "Tab") return;
    const items = dialog.current?.querySelectorAll<HTMLElement>("a[href], button");
    if (!items?.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const goFromMenu = (e: React.MouseEvent, slug: string, href: string) => {
    // Unlock the page before scrolling: a locked body would swallow the jump.
    setPageScrollLocked(false);
    setOpen(false);
    go(e, slug, href);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-sm">
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-4 sm:gap-6">
          <Link
            href={localizedPath(locale)}
            onClick={(e) => go(e, "", localizedPath(locale))}
            aria-label={name}
            className="text-sm font-bold tracking-tight"
          >
            <span aria-hidden="true" className="sm:hidden">
              SM
            </span>
            <span className="hidden sm:inline">{name}</span>
          </Link>
          <nav aria-label={dict.nav.label} className="hidden sm:block">
            <ul className="flex items-center justify-end gap-8 text-sm font-medium">
              {links.map((l) => {
                const current = active === l.slug;
                return (
                  <li key={l.key}>
                    <a
                      href={l.href}
                      onClick={(e) => go(e, l.slug, l.href)}
                      aria-current={current ? "true" : undefined}
                      className={cn("link", current ? "text-accent" : "text-ink")}
                    >
                      {l.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          {/* A plain anchor: switching locale swaps the whole document, so it must be a full navigation. */}
          <a
            href={switchHref}
            hrefLang={other}
            lang={other}
            aria-label={dict.nav.switchLabel}
            className="link hidden shrink-0 text-sm font-bold text-ink sm:block"
          >
            {dict.nav.switchText}
          </a>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="link -my-3 py-3 text-sm font-bold text-ink sm:hidden"
          >
            {dict.nav.menu}
          </button>
        </div>
      </header>

      {/* Outside the header: its backdrop-filter would become the containing block of a fixed child. */}
      {open && (
        <div
          id="mobile-menu"
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label={dict.nav.menu}
          onKeyDown={onDialogKeyDown}
          className="fixed inset-0 z-50 flex flex-col bg-paper sm:hidden"
        >
          <div className="wrap flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-rule">
            <span aria-hidden="true" className="text-sm font-bold tracking-tight">
              SM
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="link -my-3 py-3 text-sm font-bold text-ink"
            >
              {dict.nav.close}
            </button>
          </div>
          <ul className="wrap flex flex-1 flex-col justify-center gap-2">
            {links.map((l) => {
              const current = active === l.slug;
              return (
                <li key={l.key}>
                  <a
                    href={l.href}
                    onClick={(e) => goFromMenu(e, l.slug, l.href)}
                    aria-current={current ? "true" : undefined}
                    className={cn(
                      "block py-2 text-[clamp(2.25rem,11vw,3.5rem)] font-bold leading-none tracking-tight",
                      current ? "text-accent" : "text-ink",
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="wrap shrink-0 border-t border-rule py-6">
            <a
              href={switchHref}
              hrefLang={other}
              lang={other}
              aria-label={dict.nav.switchLabel}
              className="link inline-block py-2 text-lg font-bold text-ink"
            >
              {dict.nav.switchText}
            </a>
          </div>
        </div>
      )}
    </>
  );
}

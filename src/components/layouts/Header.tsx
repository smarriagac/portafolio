"use client";

import { useEffect, useState } from "react";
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

export function Header({ locale }: { locale: Locale }) {
  const [active, setActive] = useState("");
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

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-sm">
      <div className="wrap flex h-[var(--header-h)] flex-wrap content-center items-center justify-between gap-x-4 gap-y-2 sm:flex-nowrap sm:gap-6">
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
        <nav aria-label={dict.nav.label} className="order-last w-full sm:order-none sm:w-auto">
          <ul className="flex items-center justify-between gap-3 text-xs font-medium sm:justify-end sm:gap-8 sm:text-sm">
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
          className="link shrink-0 text-xs font-bold sm:text-sm"
        >
          {dict.nav.switchText}
        </a>
      </div>
    </header>
  );
}

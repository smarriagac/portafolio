"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { navLinks } from "@/config/site";
import { name } from "@/config/personal";
import { cn } from "@/lib/utils";
import { ScrollTrigger } from "@/lib/gsap";

function sectionId(href: string) {
  return href.replace("/", "");
}

export function Header() {
  const [active, setActive] = useState("");

  // Deep links such as /proyectos are rewritten to "/" by the middleware,
  // so the matching section is scrolled into view on load.
  useEffect(() => {
    const id = sectionId(window.location.pathname);
    if (!id) return;
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" }),
    );
  }, []);

  // Highlight the section currently under the header.
  useEffect(() => {
    const triggers = navLinks
      .filter((l) => l.href !== "/")
      .map((l) => {
        const id = sectionId(l.href);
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
  }, []);

  const go = (e: React.MouseEvent, href: string) => {
    const id = sectionId(href);
    const target = id ? document.getElementById(id) : null;
    if (!id) {
      e.preventDefault();
      window.scrollTo({ top: 0 });
      history.replaceState(null, "", "/");
      return;
    }
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView();
    history.replaceState(null, "", href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-sm">
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link
          href="/"
          onClick={(e) => go(e, "/")}
          className="hidden text-sm font-bold tracking-tight sm:block"
        >
          {name}
        </Link>
        <nav aria-label="Principal" className="w-full sm:w-auto">
          <ul className="flex items-center justify-between gap-5 text-[0.8125rem] font-medium sm:justify-end sm:gap-8 sm:text-sm">
            {navLinks
              .filter((l) => l.href !== "/")
              .map((l) => {
                const current = active === sectionId(l.href);
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={(e) => go(e, l.href)}
                      aria-current={current ? "true" : undefined}
                      className={cn(
                        "link",
                        current ? "text-accent" : "text-ink",
                      )}
                    >
                      {l.label}
                    </a>
                  </li>
                );
              })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

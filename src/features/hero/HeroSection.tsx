"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { AnimatedHero } from "@/components/animations/AnimatedHero";
import { name, title, tagline } from "@/config/personal";

/* ── Props ──────────────────────────────────────────────── */

export interface HeroSectionProps extends HTMLAttributes<HTMLElement> {
  showScrollIndicator?: boolean;
}

/* ── Component ──────────────────────────────────────────── */

export const HeroSection = forwardRef<HTMLElement, HeroSectionProps>(
  ({ className, showScrollIndicator = true, ...props }, ref) => {
    const firstName = name.split(" ")[0];
    const lastName = name.split(" ").slice(1).join(" ");

    return (
      <section
        ref={ref}
        className={cn(
          "relative flex min-h-screen flex-col items-center justify-center overflow-hidden",
          className,
        )}
        {...props}
      >
        {/* ── Ambient glow layers ─────────────────────────── */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* Coral glow — top */}
          <div className="absolute -top-64 -right-32 h-[600px] w-[600px] rounded-full bg-glow-primary blur-3xl" />
          {/* Green glow — bottom left */}
          <div className="absolute -bottom-48 -left-32 h-[450px] w-[450px] rounded-full bg-glow-accent blur-3xl" />
          {/* Gold glow — center right */}
          <div className="absolute top-1/3 -right-48 h-[350px] w-[350px] rounded-full bg-glow-gold blur-3xl" />
          {/* Dots grid */}
          <div
            className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, var(--color-text) 1px, transparent 0)",
              backgroundSize: "36px 36px",
            }}
          />
        </div>

        {/* ── Content ─────────────────────────────────────── */}
        <AnimatedHero className="relative z-10 flex w-full max-w-6xl flex-col items-center px-6 md:px-8 lg:px-10">
          {/* Small label */}
          <div className="mb-8 flex items-center gap-3 self-start md:self-center">
            <span className="inline-block h-px w-10 bg-primary/50" />
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-text-secondary/60">
              {title}
            </span>
          </div>

          {/* Massive name */}
          <h1 className="self-start md:self-center text-left md:text-center font-heading text-[clamp(2.5rem,12vw,7rem)] font-bold leading-[0.9] tracking-[-0.03em] text-text">
            <span>{firstName}</span>
            <br />
            <span className="text-primary">{lastName}</span>
          </h1>

          {/* Tagline + CTA row */}
          <div className="mt-8 flex w-full flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-balance text-center text-base leading-relaxed text-text-secondary/80 sm:text-left sm:text-lg">
              {tagline}
            </p>

            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => {
                  document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" });
                  history.replaceState(null, "", "/proyectos");
                }}
                className="group relative inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-white transition-all hover:bg-primary-hover"
              >
                Ver proyectos
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
                  history.replaceState(null, "", "/contacto");
                }}
                className="group inline-flex items-center gap-2 rounded-full border border-border px-7 py-3 text-sm font-medium text-text-secondary/80 transition-all hover:border-text-secondary/30 hover:text-text"
              >
                Contactar
              </button>
            </div>
          </div>
        </AnimatedHero>

        {/* ── Scroll indicator ────────────────────────────── */}
        {showScrollIndicator && (
          <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2">
            <div className="flex flex-col items-center gap-3">
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-text-secondary/30">
                Scroll
              </span>
              <div className="h-10 w-px bg-gradient-to-b from-text-secondary/30 to-transparent" />
            </div>
          </div>
        )}
      </section>
    );
  },
);

HeroSection.displayName = "HeroSection";

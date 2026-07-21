"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { AnimatedHero } from "@/components/animations/AnimatedHero";
import { HeroCanvas3D } from "@/components/3d/HeroCanvas3D";
import { name, title, tagline } from "@/config/personal";

export interface HeroSectionProps extends HTMLAttributes<HTMLElement> {
  showScrollIndicator?: boolean;
}

export const HeroSection = forwardRef<HTMLElement, HeroSectionProps>(
  ({ className, showScrollIndicator = true, ...props }, ref) => {
    const firstName = name.split(" ")[0];
    const lastName = name.split(" ").slice(1).join(" ");

    return (
      <section
        ref={ref}
        className={cn(
          "relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-32 pb-16 sm:pt-36 lg:py-0",
          className
        )}
        {...props}
      >
        {/* ── Cyber ambient glow layers ─────────────────── */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* Cyan glow — top right */}
          <div className="absolute -top-40 -right-20 h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,var(--color-glow-primary)_0%,transparent_70%)] blur-3xl" />
          {/* Emerald glow — bottom left */}
          <div className="absolute -bottom-40 -left-20 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,var(--color-glow-accent)_0%,transparent_70%)] blur-3xl" />
        </div>

        {/* ── Main Content Grid ────────────────────────────── */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            
            {/* Left Column: Text & CTA */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <AnimatedHero>
                {/* Tech Badge with generous top breathing room */}
                <div className="mb-6 sm:mb-8 inline-flex items-center gap-2.5 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 backdrop-blur-md">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                  </span>
                  <span className="text-xs font-bold tracking-wider text-primary uppercase">
                    {title} • Ingeniero Electrónico
                  </span>
                </div>

                {/* Main Headline */}
                <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-text">
                  <span>{firstName}</span>{" "}
                  <span className="text-gradient-cyan">{lastName}</span>
                </h1>

                {/* Subtitle / Tagline */}
                <p className="mt-6 max-w-xl text-lg text-text-secondary leading-relaxed font-medium">
                  {tagline}
                </p>

                {/* Tech Stack Pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Flutter", "Dart", "Clean Architecture", "IoT & Embedded", "State Management"].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border bg-surface-alt px-3 py-1 text-xs font-mono font-semibold text-text-secondary shadow-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" });
                      history.replaceState(null, "", "#proyectos");
                    }}
                    className="group relative inline-flex items-center gap-3 rounded-xl bg-primary hover:bg-primary-hover px-8 py-4 text-sm font-bold text-white transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.02]"
                  >
                    Ver proyectos
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
                      history.replaceState(null, "", "#contacto");
                    }}
                    className="group inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-7 py-4 text-sm font-bold text-text transition-all duration-300 hover:border-primary hover:text-primary backdrop-blur-md shadow-xs"
                  >
                    Contactar
                  </button>
                </div>
              </AnimatedHero>
            </div>

            {/* Right Column: 3D Canvas Scene */}
            <div className="lg:col-span-5 flex justify-center">
              <HeroCanvas3D />
            </div>

          </div>
        </div>

        {/* ── Scroll indicator ────────────────────────────── */}
        {showScrollIndicator && (
          <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
            <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-text-secondary">
                Scroll Down
              </span>
              <div className="h-8 w-[2px] bg-gradient-to-b from-primary via-accent to-transparent animate-pulse" />
            </div>
          </div>
        )}
      </section>
    );
  }
);

HeroSection.displayName = "HeroSection";

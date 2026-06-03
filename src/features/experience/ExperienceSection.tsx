"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { FadeInView } from "@/components/animations/FadeInView";
import { experiences } from "@/config/experience";

/* ── Props ──────────────────────────────────────────────── */

export interface ExperienceSectionProps extends HTMLAttributes<HTMLElement> {}

/* ── Component ──────────────────────────────────────────── */

export const ExperienceSection = forwardRef<
  HTMLElement,
  ExperienceSectionProps
>(({ className, ...props }, ref) => {
  return (
    <Section
      ref={ref}
      id="experiencia"
      title="Experiencia"
      subtitle="Trayectoria profesional"
      number="03"
      className={cn(className)}
      {...props}
    >
      <FadeInView>
        <div className="relative">
          {/* Timeline line — gradient */}
          <div className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-[2px] bg-gradient-to-b from-primary/40 via-accent/20 to-transparent md:left-1/2 md:-translate-x-px" />

          <ol className="space-y-16">
            {experiences.map((exp, i) => (
              <li key={i} className="relative">
                <div className="flex flex-col md:flex-row md:items-start">
                  {/* Left side: dot + period */}
                  <div className="relative z-10 flex items-center gap-6 pb-2 md:w-1/2 md:flex-row-reverse md:pb-0">
                    {/* Dot */}
                    <div className="relative flex h-[18px] w-[18px] shrink-0 items-center justify-center">
                      <span className="absolute inline-block h-[18px] w-[18px] rounded-full border-[3px] border-primary bg-surface transition-transform duration-300 group-hover:scale-125" />
                      <span className="inline-block h-2 w-2 rounded-full bg-primary/60" />
                    </div>

                    {/* Period */}
                    <span
                      className={cn(
                        "text-[11px] font-medium uppercase tracking-[0.2em] text-text-secondary/50",
                        i % 2 === 0 ? "md:text-right md:w-full" : "md:text-left md:w-full md:order-first",
                      )}
                    >
                      {exp.period}
                    </span>
                  </div>

                  {/* Right side: content */}
                  <div
                    className={cn(
                      "relative ml-[34px] rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:shadow-lg md:ml-0 md:w-1/2",
                      i % 2 === 0 ? "md:pl-10" : "md:pr-10",
                    )}
                  >
                    {/* Hover glow accent */}
                    <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 hover:opacity-100">
                      <div className="absolute top-0 left-0 h-full w-[3px] rounded-l-2xl bg-gradient-to-b from-primary/40 to-accent/20" />
                    </div>

                    <h3 className="font-heading text-lg font-semibold tracking-tight">
                      {exp.company}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {exp.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary/80">
                      {exp.description}
                    </p>

                    {exp.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {exp.highlights.map((h, j) => (
                          <li key={j} className="flex items-start gap-3 text-sm text-text-secondary/70">
                            <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-primary/50" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </FadeInView>
    </Section>
  );
});

ExperienceSection.displayName = "ExperienceSection";

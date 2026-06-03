"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

/* ── Props ──────────────────────────────────────────────── */

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  subtitle?: string;
  /** Section number for editorial numbering (e.g. "01") */
  number?: string;
  padding?: "compact" | "default" | "spacious";
  bgColor?: string;
}

/* ── Padding ────────────────────────────────────────────── */

const paddingStyles: Record<string, string> = {
  compact: "py-12 md:py-16",
  default: "py-16 md:py-24",
  spacious: "py-20 md:py-32",
};

/* ── Component ──────────────────────────────────────────── */

export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      className,
      title,
      subtitle,
      number,
      padding = "default",
      bgColor,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <section
        ref={ref}
        className={cn(paddingStyles[padding], bgColor, className)}
        {...props}
      >
        <div className="mx-auto max-w-6xl px-6 md:px-8 lg:px-10">
          {/* Editorial header */}
          <div className="mb-12 md:mb-16">
            <div className="flex flex-col items-start gap-2 md:flex-row md:items-center md:gap-4">
              {number && (
                <span className="font-heading text-[clamp(2.5rem,8vw,5rem)] font-bold leading-none text-border/50 select-none">
                  {number}
                </span>
              )}
              <div className="w-full md:flex-1">
                {subtitle && (
                  <p className="mb-2 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-text-secondary/50">
                    {subtitle}
                  </p>
                )}
                {title && (
                  <h2 className="font-heading text-[clamp(1.5rem,4vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.02em] text-text">
                    {title}
                  </h2>
                )}
              </div>
            </div>
            {/* Decorative rule */}
            {number && (
              <div className="mt-4 h-px w-full max-w-[100px] bg-primary/30" />
            )}
          </div>
          {children}
        </div>
      </section>
    );
  },
);

Section.displayName = "Section";

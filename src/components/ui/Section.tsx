"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  subtitle?: string;
  number?: string;
  padding?: "compact" | "default" | "spacious";
  bgColor?: string;
}

const paddingStyles: Record<string, string> = {
  compact: "py-12 md:py-16",
  default: "py-20 md:py-28",
  spacious: "py-24 md:py-36",
};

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
    ref
  ) => {
    return (
      <section
        ref={ref}
        className={cn(paddingStyles[padding], bgColor, className)}
        {...props}
      >
        <div className="mx-auto max-w-6xl px-6 md:px-8 lg:px-10">
          {(title || subtitle || number) && (
            <div className="mb-12 md:mb-16">
              <div className="flex flex-col items-start gap-3 md:flex-row md:items-end md:gap-6">
                {number && (
                  <span className="font-heading text-5xl sm:text-7xl font-black leading-none text-text/30 select-none tracking-tighter">
                    {number}
                  </span>
                )}
                <div className="w-full md:flex-1">
                  {subtitle && (
                    <p className="mb-2 text-xs font-mono font-bold uppercase tracking-[0.25em] text-primary">
                      <span className="opacity-70" aria-hidden="true">// </span>
                      {subtitle}
                    </p>
                  )}
                  {title && (
                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-text">
                      {title}
                    </h2>
                  )}
                </div>
              </div>
              <div className="mt-4 h-0.5 w-28 bg-gradient-to-r from-primary to-accent" />
            </div>
          )}
          {children}
        </div>
      </section>
    );
  }
);

Section.displayName = "Section";

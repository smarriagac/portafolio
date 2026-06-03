"use client";

import {
  useState,
  useEffect,
  useCallback,
  type HTMLAttributes,
  forwardRef,
} from "react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { FadeInView } from "@/components/animations/FadeInView";
import { testimonials } from "@/config/testimonials";

/* ── Props ──────────────────────────────────────────────── */

export interface TestimonialsSectionProps
  extends HTMLAttributes<HTMLElement> {}

/* ── Component ──────────────────────────────────────────── */

export const TestimonialsSection = forwardRef<
  HTMLElement,
  TestimonialsSectionProps
>(({ className, ...props }, ref) => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = testimonials.length;

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-advance every 5s (only when more than 1 and not paused)
  useEffect(() => {
    if (total <= 1 || isPaused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [total, isPaused, next]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        prev();
      } else if (e.key === "ArrowRight") {
        next();
      }
    },
    [prev, next],
  );

  if (total === 0) return null;

  return (
    <Section
      ref={ref}
      id="testimonios"
      title="Testimonios"
      subtitle="Lo que dicen de mí"
      className={cn(className)}
      {...props}
    >
      <FadeInView>
        <div
          className="relative mx-auto max-w-3xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="region"
          aria-label="Testimonios de clientes"
          aria-roledescription="carousel"
        >
          {/* Cards */}
          <div className="relative min-h-[220px]">
            {testimonials.map((t, i) => (
              <div
                key={i}
                role="group"
                aria-roledescription="slide"
                aria-label={`Testimonio ${i + 1} de ${total}`}
                aria-hidden={i !== current}
                className={cn(
                  "rounded-lg border border-border bg-surface p-6 shadow-sm transition-all duration-300 md:p-8",
                  i === current
                    ? "relative z-10 opacity-100"
                    : "pointer-events-none absolute inset-0 opacity-0",
                )}
              >
                {/* Quote */}
                <blockquote>
                  <p className="text-lg leading-relaxed italic text-foreground">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </blockquote>

                {/* Author */}
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                    {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-text-secondary">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-center gap-4">
            {/* Previous */}
            <button
              type="button"
              aria-label="Testimonio anterior"
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-surface-alt"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2" role="tablist">
              {testimonials.map((t, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Testimonio ${i + 1}: ${t.name}`}
                  onClick={() => setCurrent(i)}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-200",
                    i === current
                      ? "w-8 bg-primary"
                      : "w-2.5 bg-border hover:bg-text-secondary",
                  )}
                />
              ))}
            </div>

            {/* Next */}
            <button
              type="button"
              aria-label="Siguiente testimonio"
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-surface-alt"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </FadeInView>
    </Section>
  );
});

TestimonialsSection.displayName = "TestimonialsSection";

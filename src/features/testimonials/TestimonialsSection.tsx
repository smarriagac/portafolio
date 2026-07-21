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
import { Card3DTilt } from "@/components/3d/Card3DTilt";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export interface TestimonialsSectionProps
  extends HTMLAttributes<HTMLElement> {}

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

  useEffect(() => {
    if (total <= 1 || isPaused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [total, isPaused, next]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        prev();
      } else if (e.key === "ArrowRight") {
        next();
      }
    },
    [prev, next]
  );

  if (total === 0) return null;

  return (
    <Section
      ref={ref}
      id="testimonios"
      title="Testimonios"
      subtitle="Lo que dicen de mí"
      className={cn("relative z-10", className)}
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
        >
          {/* Carousel Card Container */}
          <Card3DTilt maxTilt={6} scale={1.01} glare={true}>
            <div className="relative min-h-[260px] rounded-2xl border border-border bg-surface-alt/90 p-8 backdrop-blur-xl shadow-md">
              <Quote className="absolute top-6 right-6 h-10 w-10 text-primary/20" />

              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className={cn(
                    "transition-all duration-500",
                    i === current
                      ? "relative z-10 opacity-100 translate-y-0"
                      : "pointer-events-none absolute inset-0 opacity-0 p-8 translate-y-4"
                  )}
                >
                  <blockquote>
                    <p className="text-lg leading-relaxed italic text-text font-medium">
                      &ldquo;{t.text}&rdquo;
                    </p>
                  </blockquote>

                  <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-sm font-bold text-white shadow-md">
                      {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-base font-bold text-text">{t.name}</p>
                      <p className="text-xs text-text-secondary font-medium">
                        {t.role} <span className="text-primary">•</span> {t.company}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card3DTilt>

          {/* Navigation Controls */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-text transition-all hover:bg-primary/20 hover:border-primary"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrent(i)}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-300",
                    i === current
                      ? "w-8 bg-primary"
                      : "w-2.5 bg-border hover:bg-text-secondary"
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-text transition-all hover:bg-primary/20 hover:border-primary"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </FadeInView>
    </Section>
  );
});

TestimonialsSection.displayName = "TestimonialsSection";

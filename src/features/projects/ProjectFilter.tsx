"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

/* ── Props ──────────────────────────────────────────────── */

export interface ProjectFilterProps extends HTMLAttributes<HTMLDivElement> {
  categories: string[];
  active: string;
  onFilterChange: (category: string) => void;
}

/* ── Component ──────────────────────────────────────────── */

export const ProjectFilter = forwardRef<HTMLDivElement, ProjectFilterProps>(
  ({ categories, active, onFilterChange, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex flex-wrap gap-2", className)}
        role="group"
        aria-label="Filtrar proyectos por tecnología"
        {...props}
      >
        {categories.map((category) => {
          const isActive = category === active;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => onFilterChange(category)}
              className={cn(
                "rounded-xl border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all duration-200",
                isActive
                  ? "border-primary bg-primary text-white shadow-sm"
                  : "border-border bg-transparent text-text-secondary/60 hover:border-text-secondary/30 hover:text-text",
              )}
            >
              {category}
            </button>
          );
        })}
      </div>
    );
  },
);

ProjectFilter.displayName = "ProjectFilter";

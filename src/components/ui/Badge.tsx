"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

/* ── Props ──────────────────────────────────────────────── */

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "success" | "neutral";
  size?: "sm" | "md";
  dot?: boolean;
}

/* ── Variants ───────────────────────────────────────────── */

const variantStyles: Record<string, string> = {
  default: "bg-surface-alt text-text-secondary",
  primary: "border border-primary/30 bg-primary/5 text-primary",
  success: "border border-accent/30 bg-accent/5 text-accent",
  neutral: "border border-border bg-surface-alt/50 text-text-secondary/70",
};

const sizeStyles: Record<string, string> = {
  sm: "px-3 py-1 text-[11px] uppercase tracking-wider",
  md: "px-3.5 py-1.5 text-xs font-medium",
};

/* ── Component ──────────────────────────────────────────── */

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", size = "md", dot = false, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full font-medium",
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              "inline-block h-1.5 w-1.5 rounded-full",
              variant === "primary" && "bg-primary",
              variant === "success" && "bg-accent",
              variant === "neutral" && "bg-text-secondary",
              variant === "default" && "bg-text-secondary",
            )}
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    );
  },
);

Badge.displayName = "Badge";

"use client";

import { forwardRef, type ElementRef, type ComponentPropsWithoutRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

const variantStyles: Record<string, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-hover focus-visible:ring-primary shadow-sm hover:shadow-md hover:shadow-primary/20",
  secondary:
    "bg-surface-alt text-text hover:bg-border focus-visible:ring-border",
  outline:
    "border border-border bg-transparent text-text-secondary/80 hover:bg-surface-alt hover:text-text focus-visible:ring-border",
  ghost:
    "bg-transparent text-text-secondary/70 hover:bg-surface-alt hover:text-text focus-visible:ring-border",
};

const sizeStyles: Record<string, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-sm",
};

function Spinner() {
  return (
    <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

export interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  fullWidth?: boolean;
  asChild?: boolean;
}

export const Button = forwardRef<ElementRef<"button">, ButtonProps>(
  (
    { className, variant = "primary", size = "md", loading = false, fullWidth = false, disabled, asChild = false, children, type = "button", ...props },
    ref,
  ) => {
    const isDisabled = disabled || loading;
    const baseClassName = cn(
      "inline-flex items-center justify-center gap-2 rounded-xl font-medium",
      "transition-all duration-200",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-40",
      variantStyles[variant],
      sizeStyles[size],
      fullWidth && "w-full",
      className,
    );

    if (asChild) {
      return <Slot ref={ref} className={baseClassName} {...props}>{children}</Slot>;
    }

    return (
      <button ref={ref} disabled={isDisabled} type={type} className={baseClassName} {...props}>
        {loading && <Spinner />}
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";

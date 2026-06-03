"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "bordered" | "interactive";
}

const variantStyles: Record<string, string> = {
  default: "bg-surface",
  elevated: "bg-surface shadow-lg",
  bordered: "bg-surface border border-border",
  interactive:
    "bg-surface border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 cursor-pointer transition-all duration-300",
};

const CardRoot = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-2xl p-6 md:p-7",
          variantStyles[variant],
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

CardRoot.displayName = "Card";

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("mb-4 font-heading text-lg font-semibold tracking-tight", className)} {...props}>
        {children}
      </div>
    );
  },
);

CardHeader.displayName = "Card.Header";

export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {}

const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("mb-4 last:mb-0 text-sm text-text-secondary/80", className)} {...props}>
        {children}
      </div>
    );
  },
);

CardBody.displayName = "Card.Body";

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("mt-auto flex items-center gap-3 pt-4 border-t border-border/50", className)} {...props}>
        {children}
      </div>
    );
  },
);

CardFooter.displayName = "Card.Footer";

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
});

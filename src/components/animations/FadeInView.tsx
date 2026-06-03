"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

/* ── Props ──────────────────────────────────────────────── */

export interface FadeInViewProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  /** @ignore */
  "data-testid"?: string;
}

/* ── Component ──────────────────────────────────────────── */

export function FadeInView({ children, duration = 0.6, className, "data-testid": dataTestId }: FadeInViewProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className} data-testid={dataTestId}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      data-testid={dataTestId}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

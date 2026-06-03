"use client";

import {
  type ReactNode,
  Children,
  isValidElement,
} from "react";
import { motion, useReducedMotion } from "motion/react";

/* ── Props ──────────────────────────────────────────────── */

export interface AnimatedHeroProps {
  children: ReactNode;
  className?: string;
  /** @ignore Forwarded DOM props (motion-safe subset) */
  id?: string;
  style?: React.CSSProperties;
  "data-testid"?: string;
}

/* ── Component ──────────────────────────────────────────── */

export function AnimatedHero({
  children,
  className,
  id,
  style,
  "data-testid": dataTestId,
}: AnimatedHeroProps) {
  const prefersReduced = useReducedMotion();
  const sharedProps = { className, id, style, "data-testid": dataTestId };

  // When reduced motion is preferred, render as a plain section
  if (prefersReduced) {
    return <section {...sharedProps}>{children}</section>;
  }

  // Animate each child with staggered entrance
  const childArray = Children.toArray(children);

  return (
    <motion.section
      {...sharedProps}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
          },
        },
      }}
    >
      {childArray.map((child, i) => {
        if (!isValidElement(child)) return child;

        return (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
          >
            {child}
          </motion.div>
        );
      })}
    </motion.section>
  );
}

"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

interface SplitHeadingProps {
  as?: ElementType;
  id?: string;
  className?: string;
  children: ReactNode;
}

/** Heading whose lines rise out of a mask when it scrolls into view. */
export function SplitHeading({
  as: Tag = "h2",
  id,
  className,
  children,
}: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        let split: SplitText | undefined;
        let alive = true;
        document.fonts.ready.then(() => {
          if (!alive || !ref.current) return;
          split = SplitText.create(ref.current, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.1,
                ease: "expo.out",
                stagger: 0.09,
                scrollTrigger: {
                  trigger: ref.current,
                  start: "top 88%",
                  once: true,
                },
              }),
          });
        });
        return () => {
          alive = false;
          split?.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={cn("t-title", className)}>
      {children}
    </Tag>
  );
}

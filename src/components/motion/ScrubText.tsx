"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

/** Paragraph whose words darken one by one as the reader scrolls through it. */
export function ScrubText({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        let split: SplitText | undefined;
        let alive = true;
        document.fonts.ready.then(() => {
          if (!alive || !ref.current) return;
          split = SplitText.create(ref.current, { type: "words" });
          gsap.fromTo(
            split.words,
            { opacity: 0.16 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.12,
              scrollTrigger: {
                trigger: ref.current,
                start: "top 82%",
                end: "bottom 45%",
                scrub: 0.6,
              },
            },
          );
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
    <p ref={ref} className={cn("t-lead", className)}>
      {children}
    </p>
  );
}

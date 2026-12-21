"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { name, getPersonal } from "@/config/personal";
import { getExperiences } from "@/config/experience";
import { slugOf, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const WIDE = 125;
const NARROW = 62;

export function HeroSection({ locale }: { locale: Locale }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const [firstName, ...rest] = name.split(" ");
  const lastName = rest.join(" ");
  const current = getExperiences(locale)[0];
  const { tagline } = getPersonal(locale);
  const { hero } = getDictionary(locale);

  useGSAP(
    () => {
      const h1 = heading.current;
      if (!h1) return;
      const lines = Array.from(h1.querySelectorAll<HTMLElement>(".hero-line"));

      /**
       * Measures the name at `stretch`: the font size (px) at which the widest line
       * spans the container, and each line's size (em) that brings it to that width.
       */
      const measure = (stretch: number) => {
        const prevSize = h1.style.fontSize;
        const prevStretch = h1.style.fontStretch;
        // The entrance tween pins a stretch on each line; measure without it.
        const lineStretch = lines.map((l) => l.style.fontStretch);
        const lineSize = lines.map((l) => l.style.fontSize);
        lines.forEach((l) => {
          l.style.fontStretch = "";
          l.style.fontSize = "";
        });
        h1.style.fontSize = "100px";
        h1.style.fontStretch = `${stretch}%`;
        const widths = lines.map((l) => l.getBoundingClientRect().width);
        const widest = Math.max(...widths);
        const size = (h1.getBoundingClientRect().width / widest) * 100;
        h1.style.fontSize = prevSize;
        h1.style.fontStretch = prevStretch;
        lines.forEach((l, i) => {
          l.style.fontStretch = lineStretch[i];
          l.style.fontSize = lineSize[i];
        });
        return { size, scales: widths.map((w) => widest / w) };
      };

      const setScales = (scales: number[]) =>
        lines.forEach((l, i) => (l.style.fontSize = `${scales[i]}em`));

      const applyBase = () => {
        if (window.scrollY < 8) {
          const { size, scales } = measure(WIDE);
          h1.style.fontStretch = `${WIDE}%`;
          h1.style.fontSize = `${size}px`;
          setScales(scales);
        }
      };

      let split: SplitText | undefined;
      let alive = true;
      const onResize = () => requestAnimationFrame(applyBase);
      window.addEventListener("resize", onResize);

      document.fonts.ready.then(() => {
        if (!alive) return;
        applyBase();

        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
          split = SplitText.create(lines, {
            type: "chars",
            mask: "chars",
            charsClass: "hero-char",
          });
          // Splitting drops kerning, so the fit has to be measured on the split text.
          applyBase();

          // Entrance: letters rise while the face opens from narrow to wide.
          gsap
            .timeline({ defaults: { ease: "expo.out" } })
            .from(split.chars, { yPercent: 110, duration: 1.4, stagger: 0.035 }, 0)
            .fromTo(
              lines,
              { fontStretch: `${NARROW}%` },
              { fontStretch: `${WIDE}%`, duration: 1.8, clearProps: "fontStretch" },
              0,
            )
            .from(".hero-meta > *", { y: 16, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.7);

          // Scroll: the pinned name condenses and grows to keep spanning the width.
          // Width is not linear in (size x stretch), so the fitting size is sampled
          // along the stretch range and interpolated instead of tweened blindly.
          const STEPS = 12;
          let samples: ReturnType<typeof measure>[] = [];
          const sample = () => {
            samples = Array.from({ length: STEPS + 1 }, (_, i) =>
              measure(WIDE + ((NARROW - WIDE) * i) / STEPS),
            );
          };
          const render = (p: number) => {
            const t = p * STEPS;
            const i = Math.min(Math.floor(t), STEPS - 1);
            const f = t - i;
            const [a, b] = [samples[i], samples[i + 1]];
            h1.style.fontStretch = `${WIDE + (NARROW - WIDE) * p}%`;
            h1.style.fontSize = `${a.size + (b.size - a.size) * f}px`;
            setScales(a.scales.map((v, n) => v + (b.scales[n] - v) * f));
          };

          const progress = { p: 0 };
          gsap.to(progress, {
            p: 1,
            ease: "none",
            onUpdate: () => render(progress.p),
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "+=50%",
              scrub: true,
              pin: stage.current,
              anticipatePin: 1,
              refreshPriority: 1,
              onRefreshInit: () => {
                sample();
                render(progress.p);
              },
            },
          });

          gsap.to(".hero-meta", {
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "+=40%",
              scrub: true,
            },
          });
        });
        ScrollTrigger.refresh();
      });

      return () => {
        alive = false;
        window.removeEventListener("resize", onResize);
        split?.revert();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id={slugOf(locale, "home")} aria-label={hero.label}>
      <div
        ref={stage}
        className="flex h-svh flex-col justify-between pt-[var(--header-h)]"
      >
        <div className="wrap flex flex-1 items-center">
          <h1
            ref={heading}
            className="t-display w-full overflow-hidden"
            style={{
              fontSize: "calc((100vw - 2 * var(--gutter)) / 7.4)",
              fontStretch: `${WIDE}%`,
            }}
          >
            <span className="hero-line block w-max whitespace-nowrap">
              {firstName}
            </span>
            <span className="hero-line block w-max whitespace-nowrap">
              {lastName}
            </span>
          </h1>
        </div>

        <div className="hero-meta wrap grid gap-6 border-t border-rule py-6 sm:grid-cols-12 sm:items-end">
          <p className="max-w-[34ch] text-lg font-medium leading-snug tracking-tight sm:col-span-6 sm:text-xl">
            {tagline}
          </p>
          <p className="text-sm text-ink-soft sm:col-span-3">
            {current.role}
            <br />
            {current.company} · {current.period}
          </p>
          <ul className="flex gap-6 text-sm font-semibold sm:col-span-3 sm:justify-end">
            <li>
              <a href={`#${slugOf(locale, "projects")}`} className="link">
                {hero.viewProjects}
              </a>
            </li>
            <li>
              <a href={`#${slugOf(locale, "contact")}`} className="link">
                {hero.contact}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

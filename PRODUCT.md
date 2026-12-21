# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two equal audiences: recruiters and companies hiring for Senior / Technical Lead mobile roles (Flutter), and freelance clients who want an app built. Both skim fast, judge craft and seniority from the first screen, and need an obvious way to make contact.

## Product Purpose

Personal portfolio of Sebastian Marriaga, Electronic Engineer and mobile developer (Flutter / Dart, plus Angular and web). It exists to turn a visit into a contact: a job conversation or a freelance project.

## Positioning

An electronic engineer who became a technical lead: embedded and IoT roots, six years of shipped Flutter apps (Play Store, App Store, AppGallery), team leadership since Feb 2025.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind 4. Site copy is Spanish (es-CO).
- Content lives in `src/config/` (personal, projects, experience, skills, site). Six projects, four experience entries, contact form at `src/app/api/contact/route.ts`.
- Animation library: GSAP (ScrollTrigger, SplitText). `motion` and Three.js are being removed.
- Skill "level" percentages in `skills.ts` are self-rated and are not to be shown as precise metrics.

## Brand Commitments

Name: Sebastian Marriaga. User-pinned visual direction for the redesign: minimalist, typographic, light; a full break from the previous cyan/emerald cyber-dark look.

## Evidence on Hand

Real: six GitHub projects with links, four roles with highlights, GitHub / LinkedIn / Twitter links, email. Absent and not to be fabricated: testimonials (`testimonials.ts` is empty), project screenshots (only placeholder SVGs), live demo URLs, a portrait photo (`/images/portrait.jpg` does not exist), metrics.

## Product Principles

1. Seniority is shown through restraint and precision, not through effects.
2. Every section ends in an easy path to contact.
3. Nothing is claimed that the repository cannot back up.
4. Motion serves reading order and respects reduced-motion.

## Accessibility & Inclusion

WCAG AA contrast; full keyboard navigation; `prefers-reduced-motion` disables scroll-driven choreography; content visible without JavaScript animation.

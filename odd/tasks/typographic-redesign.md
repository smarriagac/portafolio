# Typographic redesign + GSAP
Objective: full redesign, minimalist/typographic/light; advanced GSAP animation replacing motion + Three.js.
Branch: feat/typographic-redesign. Delivery: ask-on-risk. Test runner: vitest (unit/components), playwright (e2e).

## Specs
S1 "un redisenhio completo" — minimalist, typographic, light ("rompé con todo, algo minimalista y tipográfico"). No cyan/emerald cyber-dark.
S2 "animaciones avanzadas con gsap" — ScrollTrigger + SplitText; reduced-motion respected.
S3 Remove `motion`, `three`, `@types/three`, 3D components, ThemeProvider/dark toggle.
S4 Keep all real content (projects, experience, skills, socials) and the contact form + /api/contact behaviour. No fabricated testimonials/screenshots/metrics.
S5 Update tests to the new UI; lint, tests, build must pass.

## Tasks
T1 S1,S3 tokens, fonts, layout, Header/Footer; delete 3D/theme/motion — inline — done
T2 S1,S2 Hero + intro + GSAP foundation (provider, SplitText, scroll width axis) — inline — done
T3 S1,S2,S4 Projects, Experience, Skills, Contact sections — inline — done
T4 S5 tests updated, lint/test/build green, visual check — inline — done

## Log
L1 (2026-12-20) "analiza mi portafolio, quiero mejorarlom agrgarle animaciones avanzadas con gsap ? ... quisiera un redisenhio completo tambien"
L2 (2026-12-20) "rompé con todo, algo minimalista y tipográfico"
L3 (2026-12-20) audience: "Ambos por igual" (recruiters + freelance clients)
L4 (2026-12-20) verified: eslint 0 errors, vitest 97/97, playwright e2e 9/9 (prod build, local chromium), impeccable detect [] . Formal finish-reviewer not run.

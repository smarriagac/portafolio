# English version under /en

Objective: add an English version of the portfolio at `/en`; Spanish stays at `/`.
Branch: feat/i18n-en (from main 8ca7573). Delivery: ask-on-risk, one PR. Test runner: vitest (unit), playwright (e2e, needs chromium-1243 executablePath locally).

## Specs

- S1. Routing: "la 1, con rutas /en" — Spanish at `/`, English at `/en`. Section deep links per locale: `/proyectos` (es), `/en/projects` (en); both resolve to the locale home and scroll to the section. Unknown paths 404 in the locale they were requested in. Assumption: no automatic redirect by `Accept-Language`.
- S2. Content: every visible string exists in both languages: hero, about, apps and platforms, projects, experience, skills categories, contact form (labels, validation errors, status messages), header, footer, skip link, loading, error, 404, OG image text. Names, company names, tech names, URLs and package ids are not translated.
- S3. A language switcher in the header links to the other locale (to the equivalent section when one is active). Shows `EN` on Spanish pages and `ES` on English pages.
- S4. SEO: `<html lang>` per locale (`es-CO`, `en`), localized title/description/OG/Twitter/JSON-LD, canonical + `hreflang` alternates (`es`, `en`, `x-default`) and both locales in the sitemap.
- S5. No regression on Spanish: same URLs, same ids (`proyectos`, `habilidades`…), same content; `/api/contact` unchanged.
- S6. Checks: eslint 0 errors, vitest green, `next build` OK, e2e green for both locales.

## Tasks

- [x] T1 (S2) i18n core: `src/i18n` (locales, helpers, dictionaries) + localized content in `src/config/*` — inline — commit: see Log
- [x] T2 (S1, S4, S5) routing: `app/[lang]`, `proxy.ts`, layout metadata/JSON-LD, special pages, OG, sitemap — inline — commit: see Log
- [x] T3 (S2, S3) components take `locale`; header switcher — inline — commit: see Log
- [x] T4 (S6) tests, e2e, visual check, PR — inline — commit: pending

Route declaration: all inline. No writer trigger holds (units depend on each other: types → routing → components share one type surface). No high-risk item: no data, auth, public API or deploy config changes (the old `middleware.ts` becomes `proxy.ts`; URL behavior for Spanish is pinned by tests).

## Log

- L1 (user, 2026-12-21): "metele idioma ingles ?"
- L2 (user, 2026-12-21): "la 1, con rutas /en"
- L3 (evidence): vitest 183/183, eslint 0 errors, `next build` OK, e2e 22/22 (11 new in tests/e2e/i18n.spec.ts), `tsc` 2 errors both pre-existing in tests/seo/robots.test.ts.
- L4 (finding): a root layout under a top-level dynamic segment cannot use `not-found.tsx` (the response fell back to Next's default page). Fixed with `experimental.globalNotFound` + `app/global-not-found.tsx`, bilingual because no locale is known there. `loading.tsx` removed: it turned notFound() into streamed 200 responses (soft 404) and never shows on a static page.
- L5 (differential, Spanish URLs vs main): `/`, `/proyectos`, `/habilidades`, `/testimonios` stay 200; unknown paths stay 404; robots.txt identical; sitemap keeps the same Spanish entries (`/#proyectos`...) and adds the `/en` ones. `/api/contact` untouched.
- L6 (decision): the contact form shows localized messages and ignores the server's Spanish `error` text; the API contract is unchanged.
- Risk: none (requested change; Spanish URL behavior pinned by unit and e2e tests, diffed above). Open caveat: `globalNotFound` is an experimental Next flag.

# Implementation Plan: Personal Software Developer Portfolio

**Branch**: `001-developer-portfolio` | **Date**: 2026-12-14 | **Spec**: [spec.md](./spec.md)  
**Supporting Research**: [research.md](./research.md) *(Part I: Authoritative `F004` Project Curation Decisions; Part II: Phase 0 Technical Architecture Research)*

**Input**: Feature specification from `/specs/001-developer-portfolio/spec.md` and governance rules from `.specify/memory/constitution.md`.

---

## Summary

Build a static, bilingual (`es` / `en`), minimalist personal software developer portfolio showcasing curated, repository-verified software engineering projects using **Astro 5 (SSG)**, **Tailwind CSS v4** (`@tailwindcss/vite`), **TypeScript (`strict: true`)**, and **Vercel** static hosting.

The architecture strictly separates structured content (`src/content/projects/*.yaml` via Astro 5 Content Layer, `src/data/profile.ts`, and centralized typed i18n dictionaries in `src/i18n/`) from presentation (shared, non-duplicated `.astro` layouts/components) and minimal client logic (a zero-FOUC inline theme initializer and lightweight toggle script). No component frameworks (React/Vue/Svelte), backend services, databases, or CMS platforms are introduced. Exact visual identity decisions (color palette values, typography selection, spacing scale, and final visual details) are **intentionally deferred** to the dedicated design implementation feature behind a clean semantic CSS custom property contract.

---

## Technical Context

**Language/Version**: TypeScript (`strict: true`, extending `astro/tsconfigs/strict`) on Node.js 22 LTS  
**Primary Dependencies**: `astro` (5.x, static output), `tailwindcss` (4.x), `@tailwindcss/vite`, `@astrojs/sitemap` (runtime/build); `@astrojs/check`, `typescript`, `vitest`, `@playwright/test`, `@axe-core/playwright` (dev/quality)  
**Storage**: Static file-based repository content only — Astro Content Collection YAML records (`src/content/projects/*.yaml`), local image assets (`src/assets/projects/`), typed profile module (`src/data/profile.ts`), and `localStorage` (optional client-side theme preference only). No database, backend, or CMS.  
**Testing**: `astro check` + `tsc --noEmit` (static type/template checks), `vitest` (schema invariants, i18n parity, route/SEO utilities, Astro Container component rendering), `@playwright/test` + `@axe-core/playwright` (E2E routing, theme zero-FOUC & persistence, WCAG 2.1 AA accessibility, responsive viewports, keyboard navigation, reduced-motion, no-JS fallback, SEO/sitemap verification)  
**Target Platform**: Evergreen desktop and mobile web browsers, statically generated (`dist/`) and hosted on Vercel CDN  
**Project Type**: Static bilingual web application (SSG)  
**Performance Goals**: Primary content visible < 1.0s desktop broadband / < 1.5s standard mobile (`SC-009`), negligible CLS via Astro optimized `<Image />` dimensions, zero UI framework JS bundle, `< 1 KB` total client JS (theme toggle only)  
**Constraints**: Pure SSG (`output: 'static'`), zero backend/DB/CMS/auth/analytics, zero UI frameworks, WCAG 2.1 AA contrast in Light & Dark themes, 100% Spanish/English parity, strict content integrity (`Constitution VI` — zero fabricated claims, zero exposed private repo URLs), exact visual design tokens deferred to design feature  
**Scale/Scope**: 6 developer-approved curated projects initially (2 excluded), 2 locales (`es`, `en`), 6 primary route patterns (`/es/`, `/en/`, `/es/projects/`, `/en/projects/`, `/es/projects/[slug]/`, `/en/projects/[slug]/`) + root redirect `/`, custom `/404.html`, `/robots.txt`, and `/sitemap-index.xml`

---

## Constitution Check

*GATE: Evaluated pre-design (before Phase 0) and re-evaluated post-design (after Phase 1 artifacts).*

| Principle / Gate | Pre-Design Status | Post-Design Verification & Architectural Alignment |
|---|---|---|
| **I. Code Quality & Maintainability** | PASS | Strict TypeScript (`astro/tsconfigs/strict`), explicit separation of content (`src/content/`, `src/data/`, `src/i18n/`), presentation (`src/layouts/`, `src/components/`, `src/styles/`), and logic (`src/utils/`, `src/scripts/`). Reusable components limited strictly to concrete shared UI blocks (`BaseLayout`, `SeoHead`, `Header`, `Footer`, `LanguageSwitcher`, `ThemeToggle`, `ProjectCard`, `ProjectLinks`, `ProjectScreenshots`). |
| **II. Static-First Astro Architecture** | PASS | Astro 5 `output: 'static'` + Tailwind CSS v4 (`@tailwindcss/vite`) + native Content Layer `glob()` & `image()` + built-in `i18n` + `@astrojs/sitemap`. Zero backend, database, CMS, auth, or React/UI frameworks. |
| **III. Minimalist Visual Design** | PASS | Semantic CSS custom property layer prepared for Light/Dark themes and responsive mobile/tablet/desktop grids with `prefers-reduced-motion` compliance; zero decorative clutter or animation libraries. Final palette/typography/spacing intentionally deferred to the design implementation feature. |
| **IV. Bilingual Internationalization** | PASS | Full `es` and `en` support via dynamic `src/pages/[lang]/` templates (zero duplicated pages or layouts), centralized typed dictionaries (`src/i18n/`), bilingual project YAML records, and compile-time + test-time parity checks. |
| **V. Accessibility & Performance** | PASS | Semantic HTML landmarks, single `<h1>` per page, native `<a>`/`<button>` controls, skip-to-content link, keyboard focus indicators, WCAG 2.1 AA automated (`axe-core`) + manual verification in both themes, `prefers-reduced-motion`, Astro `<Image />` optimization, and `< 1 KB` JS with full no-JS readability. |
| **VI. Content Integrity (NON-NEGOTIABLE)** | PASS | Zod schema strictly enforces verified URLs, forbids `githubUrl` on private projects (*Similar Game*), forbids `demoNote` without verified `productionUrl`, and excludes unpublished/rejected projects (*MythosTCG*, *The Binding of Isaac in Wollok*). Missing developer profile details and pending screenshots are explicitly tracked as open items — zero fabricated data. |
| **VII. Agent Boundaries (NON-NEGOTIABLE)** | PASS | Scope strictly matches approved routes and `spec.md` features (`F001`–`F010`). Every dependency has written justification below. No application code or `tasks.md` generated during planning. |
| **VIII. Testing & Verification** | PASS | Outcome-driven verification covering `astro check`, `tsc --noEmit`, `astro build`, Vitest schema/i18n/container tests, Playwright + `axe-core` WCAG 2.1 AA, Light/Dark theme, responsive viewports, keyboard nav, no-JS, and SEO/sitemap validation. |

**Gate Result**: **PASS** (zero constitution violations pre-design or post-design).

---

## Technical Architecture

### Architectural Overview

The system is a **zero-backend Static Site Generation (SSG)** pipeline built on Astro 5:

```text
[Build Time (Static Generation)]
  src/content/projects/*.yaml ──┐
  src/assets/projects/**     ──┼─► Astro Content Layer (src/content.config.ts + Zod + image())
  src/data/profile.ts        ──┤          │
  src/i18n/{es,en}.ts        ──┘          ▼
                               Shared Pages (src/pages/[lang]/**) + Components (src/components/**)
                                          │
                                          ▼
                               Static Output (dist/):
                                 ├── index.html (root -> /es/ fallback redirect)
                                 ├── es/ & en/ (landing, projects/, projects/[slug]/)
                                 ├── 404.html
                                 ├── robots.txt
                                 ├── sitemap-index.xml & sitemap-0.xml
                                 └── _astro/ (Tailwind v4 CSS, optimized WebP/AVIF images, <1KB theme script)

[Runtime (Browser + Vercel CDN)]
  - Vercel CDN serves immutable static HTML/CSS/images + edge 307 redirect on `/` -> `/es/`
  - Inline <head> script resolves Light/Dark theme before first paint (0 FOUC)
  - Tiny client toggle script updates data-theme + safe localStorage + live OS theme listener
  - ZERO runtime API calls, ZERO GitHub scraping, ZERO UI framework hydration
```

### Core Architectural Principles

1. **Strict Layer Separation**:
   - **Content Layer** (`src/content/projects/`, `src/data/`, `src/i18n/`, `src/assets/`): Holds all curated project records, verified profile copy, bilingual UI dictionaries, and approved images. Updating or removing a project never requires touching `.astro` layouts or components (`FR-015`).
   - **Presentation Layer** (`src/layouts/`, `src/components/`, `src/pages/`, `src/styles/`): Stateless, locale-agnostic `.astro` templates consuming typed props and semantic CSS custom properties.
   - **Logic Layer** (`src/utils/`, `src/scripts/`): Pure TypeScript helpers for querying/filtering published projects, resolving localized routes and SEO metadata, plus the minimal theme script.
2. **Development-Time Curation Only (`FR-016`)**:
   - Repository inspection and editorial selection remain offline development activities documented in [research.md](./research.md). The deployed site makes zero external API calls.
3. **Fail-Fast Build Validation (`FR-017`)**:
   - Invalid URLs, missing translations, accidental `githubUrl` entries on private projects, or broken local image paths fail `astro check` and `astro build` before any artifact can deploy.

---

## Project Structure

### Documentation (this feature)

```text
specs/001-developer-portfolio/
├── plan.md                              # This technical implementation plan
├── research.md                          # Part I: Curation audit; Part II: Phase 0 technical decisions
├── data-model.md                        # Typed schemas, validation invariants, optional-field matrix
├── quickstart.md                        # Runnable verification commands & end-to-end scenarios
├── contracts/
│   ├── routes-and-seo.md                # Public URLs, redirects, switcher fallback, SEO/sitemap contract
│   └── content-and-ui-contracts.md      # YAML entry contract, component boundaries, theme token contract
└── tasks.md                             # Phase 2 output (/speckit-tasks)
```

### Source Code (repository root)

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml                       # PR & main validation workflow (check, unit, build, E2E/a11y)
├── public/
│   └── favicon.svg                      # Static root assets not requiring Astro image pipeline
├── src/
│   ├── assets/
│   │   └── projects/                    # Approved local project screenshots (optimized by Astro <Image />)
│   │       └── <slug>/
│   ├── components/
│   │   ├── Footer.astro                 # Minimal landmark footer
│   │   ├── Header.astro                 # Primary navigation, LanguageSwitcher, ThemeToggle
│   │   ├── LanguageSwitcher.astro       # Native <a> switcher preserving page/slug context
│   │   ├── ProjectCard.astro            # Reusable catalog/featured card with clean fallbacks
│   │   ├── ProjectLinks.astro           # Conditional GitHub (public only) & verified Live Demo links
│   │   ├── ProjectScreenshots.astro     # Optional optimized screenshot gallery (omitted when empty)
│   │   ├── SeoHead.astro                # Title, description, canonical, hreflang, Open Graph tags
│   │   └── ThemeToggle.astro            # Accessible keyboard-operable Light/Dark toggle button
│   ├── content/
│   │   └── projects/                    # Curated approved project records (1 bilingual YAML per project)
│   │       ├── football-token-marketplace.yaml
│   │       ├── blockrent.yaml
│   │       ├── similar-game.yaml
│   │       ├── knn-mnist.yaml
│   │       ├── palabras-encadenadas.yaml
│   │       └── extraescolar.yaml
│   ├── content.config.ts                # Astro 5 Content Layer definition (glob loader + Zod + image())
│   ├── data/
│   │   └── profile.ts                   # Typed bilingual DeveloperProfile (developer-verified inputs)
│   ├── i18n/
│   │   ├── config.ts                    # Supported locales ('es', 'en') & defaultLocale ('es')
│   │   ├── types.ts                     # Strict UiDictionary interface
│   │   ├── es.ts                        # Spanish UI dictionary (satisfies UiDictionary)
│   │   ├── en.ts                        # English UI dictionary (satisfies UiDictionary)
│   │   └── utils.ts                     # getDictionary(), t(), getLocalizedPath(), getAlternateUrl()
│   ├── layouts/
│   │   └── BaseLayout.astro             # HTML shell, inline anti-FOUC script, SeoHead, skip-link, landmarks
│   ├── pages/
│   │   ├── index.astro                  # Explicit static noindex redirect fallback `/` -> `/es/`
│   │   ├── [lang]/
│   │   │   ├── index.astro              # /es/ and /en/ (Hero, Featured Projects, #about, #contact)
│   │   │   └── projects/
│   │   │       ├── index.astro          # /es/projects/ and /en/projects/ (Full curated catalog)
│   │   │       └── [slug].astro         # /es/projects/[slug]/ and /en/projects/[slug]/ (Detail view)
│   │   ├── 404.astro                    # Custom bilingual 404 page (minimal chrome, noindex)
│   │   └── robots.txt.ts                # Static endpoint generating robots.txt with dynamic sitemap URL
│   ├── scripts/
│   │   └── theme.ts                     # Minimal client toggle & OS preference change listener
│   ├── styles/
│   │   ├── tokens.css                   # Semantic Light/Dark CSS custom properties (values deferred to design)
│   │   └── global.css                   # @import "tailwindcss"; @theme inline mappings; base a11y & reduced-motion
│   └── utils/
│       ├── projects.ts                  # getPublishedProjects(), getFeaturedProjects(), getProjectBySlug()
│       ├── schemas.ts                   # createProjectSchema() & developerProfileSchema using astro/zod
│       └── seo.ts                       # Canonical, bidirectional hreflang, and Open Graph metadata builders
├── tests/
│   ├── unit/
│   │   ├── project-schema.test.ts       # Validates required fields, private repo rule, URLs, omission cases
│   │   ├── i18n-parity.test.ts          # Validates es/en key parity, non-empty strings, route switcher logic
│   │   ├── seo.test.ts                  # Validates canonical, hreflang (es, en, x-default), OG builders
│   │   └── components.test.ts           # Astro Container API tests for ProjectCard/ProjectLinks omissions
│   └── e2e/
│       ├── fixtures.ts                  # Shared Playwright + AxeBuilder (WCAG 2.1 AA) fixture
│       ├── routing-i18n.spec.ts         # Root redirect, all 6 routes, slug-preserving switching, 404
│       ├── theme.spec.ts                # OS default, zero-FOUC, persistence, blocked storage, no-JS
│       ├── accessibility.spec.ts        # axe-core WCAG 2.1 AA (Light & Dark), keyboard nav, reduced-motion
│       ├── responsive.spec.ts           # 375px / 768px / 1280px overflow & operability verification
│       └── seo.spec.ts                  # Unique meta, canonical, hreflang, robots.txt, sitemap completeness
├── astro.config.mjs                     # Static output, trailingSlash: 'always', i18n, Tailwind v4, sitemap
├── playwright.config.ts                 # Runs against `astro preview` on built `dist/`
├── tsconfig.json                        # Extends `astro/tsconfigs/strict`
├── vercel.json                          # `"trailingSlash": true` + `/` -> `/es/` edge 307 redirect
├── vitest.config.ts                     # `getViteConfig()` from `astro/config`
└── package.json                         # Scripts: dev, build, preview, check, test:unit, test:e2e, validate
```

**Structure Decision**: Single-project Astro static layout following Astro 5 conventions (`src/content.config.ts`, `src/pages/[lang]/`, `src/styles/`, `src/i18n/`, `src/utils/`). Keeping a `createProjectSchema(imageSchema?)` factory (importing `z` from `astro/zod`) in `src/utils/schemas.ts` allows both `src/content.config.ts` (extending with Astro `image()` fields before applying `.superRefine()`) and Vitest unit tests to validate the exact production Zod schemas directly without adding a standalone `zod` or YAML parser dependency.

---

## Content Schema

Full field definitions, invariants, optional-field omission guarantees, and curation mapping are specified in [data-model.md](./data-model.md) and [contracts/content-and-ui-contracts.md](./contracts/content-and-ui-contracts.md).

### Key Design Choices

1. **Single Bilingual Record per Project (`src/content/projects/<slug>.yaml`)**:
   - Loaded via Astro 5's `glob({ pattern: '**/*.yaml', base: './src/content/projects' })`.
   - Enforces compile-time Spanish/English parity on every project (`name`, `shortDescription`, `description`, `problem`, `features`, `architecture`, `technicalDecisions`, optional `role`, optional `demoNote`, and image `alt`/`caption`) while keeping shared technical metadata (`slug`, `published`, `featured`, `order`, `technologies`, `repositoryVisibility`, `githubUrl`, `productionUrl`, `coverImage`, `screenshots`) in one authoritative place.
2. **Strict Editorial Guardrails (Zod `.superRefine()`)**:
   - `repositoryVisibility: 'public'` **requires** a valid `https://github.com/...` URL in `githubUrl`.
   - `repositoryVisibility: 'private'` **prohibits** `githubUrl` (guaranteeing *Similar Game*'s private repositories can never be linked or leaked).
   - `productionUrl` is optional; when provided it MUST be a valid `https://` URL. `demoNote` is permitted **only** when `productionUrl` is present (allowing visitor self-registration context on *Football Player Token Marketplace* and cold-start context on *Similar Game*, while preventing misleading demo copy on *Palabras Encadenadas*).
   - `published: boolean` ensures only explicitly approved projects enter `getPublishedProjects()`, page generation, and sitemap output.
3. **Graceful Optional-Field Omission**:
   - Every optional field (`role`, `githubUrl` for private repos, `productionUrl`, `demoNote`, `coverImage`, `screenshots`) is handled conditionally in `ProjectCard`, `ProjectLinks`, and `ProjectScreenshots` so omitting any combination produces clean semantic HTML with zero empty containers, zero broken `<img>` tags, and zero disabled placeholder buttons (`FR-005`, `FR-006`, `FR-009`, `FR-010`).

---

## Routing Strategy

Full route map and HTTP/SEO contracts are documented in [contracts/routes-and-seo.md](./contracts/routes-and-seo.md).

1. **Astro Built-in i18n Configuration (`astro.config.mjs`)**:
   - `output: 'static'`
   - `trailingSlash: 'always'`
   - `build: { format: 'directory' }`
   - `i18n: { defaultLocale: 'es', locales: ['es', 'en'], routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false } }` (paired with explicit `src/pages/index.astro` so `dist/index.html` deterministically emits `<meta name="robots" content="noindex, nofollow">` + meta-refresh/link redirect to `/es/` across both local preview and static hosting)
2. **Non-Duplicated Dynamic `[lang]` Routes**:
   - `src/pages/[lang]/index.astro` generates `/es/` and `/en/` (Hero + Featured Projects Showcase with primary visual dominance + concise `#about` section + `#contact` section).
   - `src/pages/[lang]/projects/index.astro` generates `/es/projects/` and `/en/projects/` (complete curated catalog; renders clean localized empty-state if zero projects are published).
   - `src/pages/[lang]/projects/[slug].astro` generates `/es/projects/[slug]/` and `/en/projects/[slug]/` strictly from `getPublishedProjects()`.
   - Pages read active locale explicitly from `Astro.params.lang` (validated against `Locales`) rather than relying solely on `Astro.currentLocale` during static pre-rendering.
3. **Root Redirect & Vercel Static Hosting Alignment**:
   - An explicit minimal `src/pages/index.astro` generates `dist/index.html` with `<meta name="robots" content="noindex, nofollow">`, an immediate `<meta http-equiv="refresh" content="0;url=/es/">`, and a fallback `<a href="/es/">` link (ensuring local `astro preview` and Playwright tests validate `/` cleanly with `noindex`).
   - `vercel.json` declares `"trailingSlash": true` (matching Astro's `trailingSlash: 'always'`) and a non-permanent edge redirect `{ "source": "/", "destination": "/es/", "permanent": false }` (`HTTP 307`) so production root hits redirect immediately at the edge without locking a permanent `308` before launch.
   - No `@astrojs/vercel` adapter is required for pure static `dist/` delivery.
4. **Custom 404 Handling**:
   - `src/pages/404.astro` builds `dist/404.html` in a clean bilingual shell (minimal brand header + theme toggle, omitting single-locale Spanish-only nav chrome and omitting canonical/`hreflang` tags while emitting `noindex, nofollow`), automatically served by Vercel and `astro preview` with HTTP `404` for unknown routes and excluded/rejected project slugs. Displays clear Spanish and English recovery navigation even when JavaScript is disabled.

---

## Internationalization Strategy

1. **Centralized Typed Dictionaries (`src/i18n/`)**:
   - `src/i18n/types.ts` defines the canonical `UiDictionary` interface covering navigation, hero actions, project section headings, about/contact headings (including `languagesTitle` and `locationLabel`), theme/language switcher ARIA labels, footer, and 404 copy.
   - `src/i18n/es.ts` and `src/i18n/en.ts` implement `UiDictionary` using `satisfies UiDictionary`. Missing or mistyped keys fail TypeScript strict checks immediately.
   - A dedicated Vitest parity test recursively compares keys across `es` and `en` and verifies every leaf string is non-empty.
2. **Shared Locale-Aware Components**:
   - Every layout and component receives `locale: Locale` and resolves copy via `getDictionary(locale)` / `t(locale, key)` and project text via `project.data.<field>[locale]`. Zero per-language component duplication (`Constitution IV`).
3. **Context-Preserving Language Switcher (`FR-020`)**:
   - Rendered as a native `<a href={alternateUrl} hreflang={targetLocale}>` inside `Header.astro` (fully functional with JavaScript disabled).
   - `getAlternateUrl(currentPath, targetLocale, options)` maps `/es/` ↔ `/en/`, `/es/projects/` ↔ `/en/projects/`, and `/es/projects/<slug>/` ↔ `/en/projects/<slug>/`.
   - Defense-in-depth fallback: if a project translation were ever flagged unavailable (`targetExists === false`), `getAlternateUrl()` falls back to `/<targetLocale>/projects/` (for project routes) or `/<targetLocale>/` instead of emitting a broken URL.

---

## Theme Implementation Strategy

> [!IMPORTANT]
> **Visual Identity Intentionally Deferred**: Exact hex/OKLCH palette values, font family selection, type scale, and spacing scale are **not** finalized in this plan. They will be defined during the dedicated design implementation feature. This plan establishes only the theme architecture, CSS variable contract, and zero-FOUC persistence mechanism.

1. **Semantic CSS Variables + Tailwind CSS v4 (`src/styles/tokens.css`, `src/styles/global.css`)**:
   - Define distinct source custom properties in `tokens.css` (`--bg`, `--surface`, `--surface-subtle`, `--text`, `--text-muted`, `--border`, `--border-strong`, `--accent`, `--accent-contrast`, `--focus-ring`, `--font-body`, `--font-code`, `--transition-fast`) and bind them into Tailwind CSS v4 utilities via `@theme inline` in `global.css` (`--color-bg: var(--bg)`, ..., `--color-muted: var(--text-muted)`, `--font-sans: var(--font-body)`, `--font-mono: var(--font-code)`), avoiding circular CSS variable references and ensuring runtime theme overrides cascade cleanly.
   - `:root` sets Light defaults (`color-scheme: light`); `@media (prefers-color-scheme: dark)` applies Dark tokens when `:root:not([data-theme="light"])` (enabling zero-JS OS-theme compliance); explicit `[data-theme="light"]` and `[data-theme="dark"]` selectors override OS preference when set.
   - `@media (prefers-reduced-motion: reduce)` zeroes non-essential transitions globally (`NFR-003`).
2. **Zero-FOUC Inline Initialization (`BaseLayout.astro`)**:
   - A tiny `<script is:inline>` placed at the top of `<head>` (before body paint) executes synchronously:
     1. Reads `localStorage.getItem('theme')` inside `try { ... } catch {}` (safe under strict privacy / blocked storage).
     2. If `'light'` or `'dark'`, applies `document.documentElement.dataset.theme = saved`.
     3. Otherwise evaluates `window.matchMedia('(prefers-color-scheme: dark)').matches` and applies `'dark'` or `'light'`.
     4. Synchronizes `document.documentElement.style.colorScheme`.
3. **Minimal Interactive Toggle & Live OS Sync (`src/scripts/theme.ts`)**:
   - Binds the native `<button>` in `ThemeToggle.astro`, toggles `data-theme`, updates `aria-pressed` and localized `aria-label`, and saves the explicit override to `localStorage` inside `try { ... } catch {}`.
   - Listens to `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)` and updates the active theme live **only** when no explicit preference is saved in storage (`US5 AC4`).
   - When JavaScript is disabled, the site remains 100% readable and follows OS `prefers-color-scheme` cleanly via CSS.

---

## Testing & Quality Strategy

Verification prioritizes real user-facing quality attributes (`Constitution VIII`, `SC-001`–`SC-010`) across four layers (runnable scenarios detailed in [quickstart.md](./quickstart.md)):

| Layer | Tooling | Scope & Verifiable Assertions |
|---|---|---|
| **1. Static Analysis & Type Safety** | `astro check` (`@astrojs/check`) + `tsc --noEmit` | Strict TypeScript checking (`strict: true`), Astro template prop types, Content Collection schema type generation. |
| **2. Production Build Validation** | `astro build` | Verifies Content Layer Zod parsing, local image resolution/optimization, static route generation (`/es/`, `/en/`, `/projects/`, `/projects/[slug]/`, `/404.html`), `robots.txt`, and `@astrojs/sitemap` output. |
| **3. Unit, Schema, i18n & Component Tests** | `vitest` (+ Astro Container API) | • Project Zod schema invariants via TypeScript fixtures + on-disk YAML filename/exclusion checks (YAML parsing validated by `astro sync && astro build` with zero extra parser dependency): public requires GitHub URL, private forbids GitHub URL, `demoNote` requires `productionUrl`, malformed URLs fail, missing ES/EN fails.<br>• Bilingual UI dictionary key parity & non-empty values.<br>• Route switcher & graceful fallback helpers.<br>• SEO metadata builder (canonical, bidirectional `hreflang`, `x-default`, OG tags, `noindex` omission of canonical/`hreflang`).<br>• Astro Container rendering of `ProjectCard`, `ProjectLinks`, `ProjectScreenshots` verifying both clean optional-field omissions AND positive fixture `<Image />` rendering + empty-catalog state. |
| **4. E2E, Accessibility, Responsive & SEO Verification** | `@playwright/test` + `@axe-core/playwright` (against `astro preview` on `dist/`) | • **Routing & i18n**: `/` → `/es/`, all 6 route patterns, slug-preserving language switching, 404 on unknown/rejected slugs.<br>• **Theme**: OS dark/light cold load with zero FOUC, persistence across navigation & language switches, blocked `localStorage` resilience, no-JS readability.<br>• **Accessibility (`SC-006`)**: `axe-core` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`) with 0 critical/serious violations across all routes in **both Light and Dark themes**; keyboard-only Tab traversal & visible focus indicators; single `<h1>` & sequential headings; `prefers-reduced-motion: reduce`.<br>• **Responsive (`SC-007`)**: Zero horizontal overflow (`scrollWidth <= innerWidth`) and visible interactive controls at `375px` (mobile), `768px` (tablet), and `1280px` (desktop) in both locales and themes.<br>• **SEO (`SC-008`)**: Unique `<title>` & `<meta name="description">`, self-referencing canonical, bidirectional `hreflang` + `x-default`, Open Graph tags, `robots.txt` referencing sitemap, and sitemap covering 100% of published localized pages and 0 excluded/unpublished/404 routes. |

*(Manual visual polish and Core Web Vitals / Lighthouse spot-check will be executed during the design implementation and pre-launch phases.)*

---

## CI/CD Strategy

### 1. GitHub Actions Validation Workflow (`.github/workflows/ci.yml`)

Triggered on every `pull_request` targeting `main` and every `push` to `main`:

1. **Checkout & Runtime Setup**: `actions/checkout@v4` + `actions/setup-node@v4` (`node-version: 22`, `cache: 'npm'`).
2. **Deterministic Install**: `npm ci`.
3. **Type Checking & Astro Validation**: `npm run check` (`astro check && tsc --noEmit`).
4. **Unit & Schema Tests**: `npm run test:unit` (`vitest run`).
5. **Production Static Build**: `npm run build` (`astro build`) — fails immediately on broken content entries, missing assets, or invalid routes.
6. **Browser E2E, Accessibility, Responsive & SEO Suite**: Install Chromium (`npx playwright install --with-deps chromium`, with Playwright browser cache) and run `npm run test:e2e` against `astro preview` serving `dist/`. Upload Playwright failure report/traces as workflow artifacts on failure only.

*Optional concurrency rule*: Cancel redundant in-progress runs on the same PR branch (`concurrency: { group: ci-${{ github.ref }}, cancel-in-progress: true }`).

### 2. Deployment Strategy — Vercel Native Git Integration

- **Confirmed Hosting Platform**: **Vercel** is the sole approved hosting and deployment platform for this portfolio. Do **not** introduce another hosting platform.
- **Approach**: Connect the GitHub repository directly to **Vercel's native Git integration** (no custom Vercel deploy action in GitHub Actions).
  - **Production Branch (`main`)**: `main` is the production deployment branch. Merging an approved PR (after GitHub Actions CI passes via branch protection rules) triggers Vercel's automatic production deployment from `main`.
  - **Preview Deployments**: Enable **Vercel Preview Deployments** for pull requests and non-production branches according to the repository workflow, generating isolated preview URLs for visual and editorial review.
- **Production Domain & `SITE_URL` Strategy**:
  - The final custom domain has **not** been decided yet; do **not** invent or hardcode a custom domain.
  - Initially, the project may deploy to and serve from the Vercel-provided `*.vercel.app` production domain.
  - Keep Astro's `site` setting in `astro.config.mjs` wired to `process.env.SITE_URL ?? (process.env.VERCEL_URL ? \`https://${process.env.VERCEL_URL}\` : 'http://localhost:4321')` so Production always uses the explicit `SITE_URL` (initially the real `*.vercel.app` production URL, and later a custom domain without code refactoring) while Vercel Preview Deployments emit their real preview origin instead of `localhost:4321`.
  - **SEO Origin Requirement**: Canonical URLs, bidirectional `hreflang` links (`es`, `en`, `x-default`), `@astrojs/sitemap` entries, and `robots.txt` (`Sitemap:` directive) MUST always emit the actual final production URL.
- **Vercel Configuration**:
  - Framework Preset: `Astro` (auto-detected)
  - Build Command: `npm run build`
  - Output Directory: `dist`
  - `vercel.json`: `"trailingSlash": true` and `/` → `/es/` temporary redirect (`307`).
- **Why Native Git Integration over Custom GitHub Actions Deploy**:
  - Zero Vercel API tokens or org/project secrets to rotate in GitHub Secrets.
  - Built-in PR/branch preview URLs, atomic deployments, instant rollbacks, and zero maintenance overhead for a static portfolio.
  - Guarded cleanly by GitHub branch protection requiring the `ci.yml` status check to succeed before merging to `main`.

---

## Dependency Justification

Per **Constitution Principle VII (Agent Boundaries)** and the **Dependency Policy**, every package is explicitly justified below:

### Runtime / Build Dependencies (`dependencies`)

| Package | Why Necessary | Functionality Provided | Can a Native Capability Replace It? |
|---|---|---|---|
| `astro` | Approved primary framework (`Constitution II`). | Static Site Generation (SSG), file-based `[lang]` routing, Content Layer (`glob`, `astro/zod`), built-in `i18n`, `<Image />` optimization. | No — core approved framework. |
| `tailwindcss` | Approved styling system (`Constitution II`). | Utility-first CSS framework integrated with semantic CSS variable `@theme` tokens. | No — core approved styling system. |
| `@tailwindcss/vite` | Official Tailwind CSS v4 integration mechanism for Astro 5.2+ (replaces deprecated `@astrojs/tailwind`). | Compiles Tailwind CSS v4 directly inside Astro's Vite build pipeline with zero JS config boilerplate. | No — native Astro CSS does not compile Tailwind directives. |
| `@astrojs/sitemap` | Official Astro integration required by `FR-031` & `SC-008`. | Automatically generates `/sitemap-index.xml` and localized `xhtml:link` alternates strictly from built static routes, excluding `404` and root redirect. | Building a custom sitemap XML generator is error-prone and duplicates an official, zero-runtime-overhead Astro integration. |

### Development & Verification Dependencies (`devDependencies`)

| Package | Why Necessary | Functionality Provided | Can a Native Capability Replace It? |
|---|---|---|---|
| `typescript` | Required by `Constitution I` (`strict: true`). | Static type checker (`tsc --noEmit`) and language service for `.ts` and `.astro` files. | No — core approved language. |
| `@astrojs/check` | Official Astro CLI diagnostic engine. | Powers `astro check` to type-check `.astro` templates, frontmatter, and Content Collection schemas. | No — `tsc` alone cannot parse `.astro` single-file components. |
| `vitest` | Fast, native Vite-compatible test runner aligned with Astro's Vite stack (`Constitution VIII`). | Runs unit tests (Zod schema invariants, i18n parity, SEO utilities) and Astro Container API component rendering tests. | Node's built-in `node:test` lacks Vite/Astro module transforms needed for Astro Container API and TypeScript/ESM seamless execution. |
| `@playwright/test` | Real-browser verification required by `SC-005`, `SC-006`, `SC-007`, `SC-008`. | Executes headless browser tests against `astro preview` for zero-FOUC theme loading, `localStorage` persistence, no-JS mode, viewport overflow (`375px`/`768px`/`1280px`), keyboard navigation, and rendered SEO DOM. | No — static tests cannot verify real browser paint timing, CSS overflow, media queries, or keyboard focus behavior. |
| `@axe-core/playwright` | Automated WCAG 2.1 AA auditing required by `Constitution V` & `SC-006`. | Runs Deque `axe-core` accessibility & color-contrast checks on every rendered page in Light and Dark themes inside Playwright. | No — Playwright alone does not include a WCAG 2.1 AA ruleset or contrast calculator. |

### Explicitly Excluded Dependencies (Not Installed)

- **UI Frameworks** (`react`, `preact`, `vue`, `svelte`, `@astrojs/react`): Excluded per Architectural Requirement #8; Astro + ~30 lines of vanilla JS cover all interactive needs.
- **Legacy `@astrojs/tailwind`**: Replaced by official `@tailwindcss/vite` for Tailwind v4.
- **Deployment Adapter (`@astrojs/vercel`)**: Unnecessary for pure static `dist/` hosting on Vercel.
- **Third-Party i18n / SEO / Theme Libraries** (`i18next`, `astro-seo`, `next-themes`, icon packs with heavy bundles): Replaced cleanly by native TypeScript modules, small `.astro` components, and inline SVG icons where needed.
- **Backend / CMS / Analytics / Animation Libraries** (databases, headless CMS SDKs, Framer Motion, tracking scripts): Explicitly out of scope per `spec.md` and `Constitution II`/`III`.

---

## Risks & Unresolved Decisions

### Technical & Operational Risks

| Risk | Impact | Likelihood | Mitigation |
|---|---|---|---|
| **Astro `site` URL mismatch across Preview vs. Production** | Canonical URLs, `hreflang`, `robots.txt`, and sitemap emit wrong origin if `site` is unset, points to a preview URL, or uses an invented domain. | Medium | Drive Astro `site` from `SITE_URL` configured to the actual production URL (initially the real `*.vercel.app` URL, later the custom domain if chosen) and assert canonical/`hreflang`/sitemap/`robots.txt` origin consistency in Playwright SEO tests. |
| **Trailing-slash mismatch between Astro and Vercel** | Duplicate URLs or extra redirect hops between `/es/projects` and `/es/projects/` harm SEO and canonicals. | Low | Explicitly align `trailingSlash: 'always'` in `astro.config.mjs` with `"trailingSlash": true` in `vercel.json` and assert canonical matches `page.url()` in E2E tests. |
| **Accidental leakage of private repo details (*Similar Game*)** | Violates `Constitution VI` and developer's strict private-repository policy. | Low | Enforce `repositoryVisibility === 'private'` → `githubUrl === undefined` at schema build time, plus an E2E assertion verifying zero GitHub links appear on the *Similar Game* card/detail page. |
| **FOUC regression during later design/font implementation** | Wrong color scheme or web-font swap flashes on cold load (`SC-005`). | Medium | Keep inline blocking theme script before stylesheets in `BaseLayout.astro` and enforce automated dark/light initial-paint Playwright assertions in CI. |
| **`astro check` / Tailwind v4 / Vitest version compatibility** | Minor peer/plugin incompatibilities during initial scaffolding. | Low | Pin tested Astro 5.x + Tailwind 4.x + Vitest versions in `package.json` with committed `package-lock.json` and verify immediately in CI. |
| **Playwright browser download time in GitHub Actions** | Slower PR CI runs. | Medium | Install only `chromium` (`npx playwright install --with-deps chromium`) and cache Playwright browsers in `ci.yml` keyed by `package-lock.json`. |

### Confirmed Deployment & Profile Decisions

- **Hosting & Deployment Platform (`CONFIRMED`)**: **Vercel** is confirmed as the sole hosting and deployment platform (do not introduce another hosting platform). Production deploys from `main`, and Vercel Preview Deployments are enabled for pull requests and non-production branches according to the repository workflow.
- **Developer Profile & Contact Copy (`CONFIRMED`)**: Approved bilingual hero/about copy, location (`Buenos Aires, Argentina`), UNQ education status (4-year technical degree with 2 subjects remaining + Licenciatura in progress), technical interests, languages, GitHub (`https://github.com/salvanescki`), LinkedIn (`https://www.linkedin.com/in/salvanesckinicolas/`), emails (`nicolas_salvanescki@hotmail.com`, `salvanescki.unq@gmail.com`), and strict exclusions (no AWS/unverified cloud claims, no UBA, no high school, no `github.com/Nikkocai`, no personal phone number) are registered in [research.md](./research.md).

### Unresolved Decisions & Open Pre-Publication Items

These items are **explicitly tracked** (zero fabrication per `Constitution VI`) and must be resolved prior to or during the relevant upcoming phase:

1. **Visual Identity & Design Tokens (`DEFERRED BY DESIGN`)**: Exact color palette (Light & Dark WCAG 2.1 AA pairs), typography families, type scale, spacing scale, and card fallback geometry will be finalized in the upcoming **design implementation feature**. Initial scaffolding will use neutral accessible placeholder token values strictly until design sign-off. Production Launch (`T058` `[MANUAL]`) may either deploy a functional minimalist v1 first or wait until the design feature is merged (developer's decision at merge time).
2. **Custom Production Domain (`OPEN — INITIAL *.vercel.app ALLOWED`)**: The final custom domain has not yet been decided and must not be invented. Initially, the project may launch on the Vercel-provided `*.vercel.app` production domain, keeping Astro's `site` configuration and `SITE_URL` environment/configuration strategy ready to adopt the actual final production URL so canonical URLs, `hreflang`, sitemap, and `robots.txt` always use the final production URL.
3. **Approved Project Screenshots (`PENDING EDITORIAL ASSET`)**: Real, non-destructive, non-sensitive screenshots for the 6 approved projects remain optional and have not yet been captured or approved by the developer (`research.md` Section 4). The schema and UI cleanly support omitting `coverImage` and `screenshots` until approved captures are added.
4. **Default Entry Locale Confirmation (`ASSUMED: /es/`)**: Root `/` redirects to `/es/` per `spec.md` Assumptions. Isolated in `src/i18n/config.ts`, `astro.config.mjs`, and `vercel.json` so switching to `/en/` before launch is a 3-line configuration change if preferred.
5. **Package Manager Confirmation (`ASSUMED: npm`)**: Plan defaults to `npm` (`package-lock.json`, `npm ci`) provided it remains consistent with the repository's lockfile; can switch to `pnpm` before project initialization if preferred.
6. **Optional Factual Polish Items from Curation (`research.md` Open Items #2–#5)**:
   - Optional extraction and developer verification of `Informe.pdf` benchmarks for *K-NN over MNIST* (omit quantitative metrics otherwise).
   - Keep *Football Player Token Marketplace* copy aligned with verified repository evidence and the approved broad summary without unsupported sole-ownership claims.
   - Keep *Extraescolar* copy scoped to the public frontend repo and verified stats/metrics dashboard contribution.

---

## Complexity Tracking

No Constitution Check violations exist; no complexity exceptions are required.

# Tasks: Personal Software Developer Portfolio

**Input**: Approved governance and design documents from `/specs/001-developer-portfolio/` and `/.specify/memory/`  
**Prerequisites**:
- [constitution.md](../../.specify/memory/constitution.md) *(Governance & non-negotiable principles)*
- [spec.md](./spec.md) *(Functional requirements `FR-001`–`FR-032`, `NFR-001`–`NFR-006`, user stories `US1`–`US7`, success criteria `SC-001`–`SC-010`)*
- [plan.md](./plan.md) *(Astro 5 SSG, Tailwind CSS v4, TypeScript strict, testing, CI/CD, Vercel deployment)*
- [data-model.md](./data-model.md) *(Schemas, field constraints, validation invariants, omission guarantees)*
- [contracts/routes-and-seo.md](./contracts/routes-and-seo.md) & [contracts/content-and-ui-contracts.md](./contracts/content-and-ui-contracts.md)
- [research.md](./research.md) *(Authoritative `F004` development-time project curation decisions & verified developer profile)*
- [quickstart.md](./quickstart.md) *(Verification commands & end-to-end test scenarios)*

**Tests**: Included in Phase 7 per `Constitution VIII`, `plan.md`, and `quickstart.md` (Vitest unit/schema/i18n/Container tests + Playwright/`@axe-core/playwright` E2E, WCAG 2.1 AA, responsive, theme, and SEO suites).

**Organization**: Organized into 8 incremental, independently verifiable phases preserving strict Spec-Kit checklist traceability (`[ID] [P?] [MANUAL?] [US#?] Description with file path`) to User Stories `US1`–`US7` and functional requirements `FR-001`–`FR-032`. Core i18n (`Phase 3`) is intentionally scheduled before Application Layout (`Phase 4`) so every shared component is authored once with typed `Locale` and `UiDictionary` props (zero forward type dependencies or multi-file rewrites).

## Format: `- [ ] [TaskID] [P?] [MANUAL?] [Story?] Description with file path`

- **[P]**: Genuinely independent task (different files, no dependency on incomplete sibling tasks) safe for parallel execution.
- **[MANUAL]**: External SaaS, operational, or human-verified release gate (Vercel dashboard, GitHub branch protection, PR preview, Production launch, Lighthouse/comprehension check).
- **[US#]**: Maps task to its User Story in [spec.md](./spec.md) (`US1`–`US7`). Omitted for purely foundational/setup or release/deployment tasks.
- Every task includes explicit **Spec Refs**, **Depends on**, **Expected Outcome**, and **Verification** criteria.

## Path Conventions

- Single Astro static project at repository root (`src/`, `public/`, `tests/`, `.github/workflows/`).
- No UI frameworks (React/Vue/Svelte), no backend/DB/CMS/auth/analytics, no `@astrojs/vercel`, no legacy `@astrojs/tailwind`, no standalone `zod` or YAML parser dependency.
- Visual identity note (`plan.md`): Final palette values, font family selection, and type/spacing scale are deferred to the dedicated design implementation feature behind the semantic CSS custom property contract in `src/styles/tokens.css`.

---

## Phase 1: Project Foundation

**Purpose**: Initialize Astro 5 (static output), strict TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), npm validation scripts, and the approved repository directory structure.

**⚠️ CRITICAL**: Must complete before any design system, i18n, layout, or feature work begins.

- [ ] T001 Initialize Astro 5 static project and install approved dependencies in `package.json` and `package-lock.json`
  - **Spec Refs**: `Constitution II`, `Constitution VII`, `NFR-005`, `plan.md` (Dependency Justification, `TD-001`, `TD-009`)
  - **Depends on**: None
  - **Expected Outcome**: `package.json` (ESM `"type": "module"`, Node 22 LTS baseline) and committed `package-lock.json` containing strictly the approved dependencies (`astro`, `tailwindcss`, `@tailwindcss/vite`, `@astrojs/sitemap`) and devDependencies (`typescript`, `@astrojs/check`, `vitest`, `@playwright/test`, `@axe-core/playwright`) with zero unapproved UI frameworks or third-party bloat.
  - **Verification**: Run `npm ci` and confirm exit code `0`; inspect `package.json` to confirm only approved packages are listed.

- [ ] T002 [P] Configure Astro 5 static output, Tailwind CSS v4 Vite plugin, and `SITE_URL` / Preview URL resolution in `astro.config.mjs`
  - **Spec Refs**: `Constitution II`, `TD-001`, `TD-002`, `plan.md` (Production Domain & `SITE_URL` Strategy)
  - **Depends on**: T001
  - **Expected Outcome**: `astro.config.mjs` sets `output: 'static'`, `build: { format: 'directory' }`, `trailingSlash: 'always'`, registers `@tailwindcss/vite` in `vite.plugins`, and resolves `site` via `process.env.SITE_URL ?? (process.env.VERCEL_URL ? \`https://${process.env.VERCEL_URL}\` : 'http://localhost:4321')` so Production always uses explicit `SITE_URL`, Vercel Previews use their real preview origin, and local dev/preview falls back cleanly without inventing a custom domain.
  - **Verification**: Run `npx astro info` and confirm Astro 5 static configuration loads without syntax or plugin errors.

- [ ] T003 [P] Configure strict TypeScript compiler settings in `tsconfig.json`
  - **Spec Refs**: `Constitution I` (`strict: true`), `TD-001`
  - **Depends on**: T001
  - **Expected Outcome**: `tsconfig.json` extends `astro/tsconfigs/strict`, enforces `strict: true` (preventing implicit `any`), and includes `.astro/types.d.ts`, `src/**/*`, and `tests/**/*`.
  - **Verification**: Run `npx tsc --noEmit` and confirm exit code `0`.

- [ ] T004 Configure npm workflow and validation scripts in `package.json`
  - **Spec Refs**: `Constitution VIII`, `quickstart.md` (Section 2)
  - **Depends on**: T001, T002, T003
  - **Expected Outcome**: `package.json` defines `dev` (`astro dev`), `build` (`astro build`), `preview` (`astro preview`), `check` (`astro check && tsc --noEmit`), `test:unit` (`vitest run`), `test:e2e` (`playwright test`), and `validate` (`npm run check && npm run test:unit && npm run build && npm run test:e2e`).
  - **Verification**: Run `npm run check` and confirm both `astro check` and `tsc --noEmit` execute and exit `0`.

- [ ] T005 [P] Establish initial repository directory structure and minimalist favicon in `public/favicon.svg` and `src/`
  - **Spec Refs**: `Constitution I`, `plan.md` (Project Structure)
  - **Depends on**: T001
  - **Expected Outcome**: Approved directories (`src/assets/projects/`, `src/components/`, `src/content/projects/`, `src/data/`, `src/i18n/`, `src/layouts/`, `src/pages/[lang]/projects/`, `src/scripts/`, `src/styles/`, `src/utils/`, `tests/unit/`, `tests/e2e/`, `public/`) exist cleanly, and `public/favicon.svg` provides a valid, sober minimalist SVG icon.
  - **Verification**: Verify directory tree matches `plan.md` Project Structure and inspect `public/favicon.svg` for valid SVG markup.

**Checkpoint (Phase 1)**: Astro 5 + TypeScript (`strict`) + Tailwind CSS v4 + validation scripts are initialized and `npm run check` passes cleanly.

---

## Phase 2: Design System

**Purpose**: Define the semantic typography and Light/Dark color token contract, Tailwind CSS v4 `@theme inline` integration (free of circular CSS variable references), responsive layout & accessibility conventions, minimal reusable CSS primitives, and the client-side Light/Dark theme switching script (`US5`).

**Note**: Per `plan.md` and `contracts/content-and-ui-contracts.md`, final brand palette and font choices remain intentionally deferred to the design feature; this phase uses neutral, WCAG 2.1 AA-compliant placeholder values behind semantic custom properties.

- [ ] T006 Define semantic typography, motion, and Light/Dark source tokens in `src/styles/tokens.css`
  - **Spec Refs**: `Constitution III`, `Constitution V`, `FR-022`, `FR-024`, `NFR-001`, `NFR-003`, `contracts/content-and-ui-contracts.md` (Section 4)
  - **Depends on**: T002, T005
  - **Expected Outcome**: `src/styles/tokens.css` defines all 13 source CSS custom properties (`--bg`, `--surface`, `--surface-subtle`, `--text`, `--text-muted`, `--border`, `--border-strong`, `--accent`, `--accent-contrast`, `--focus-ring`, `--font-body`, `--font-code`, `--transition-fast`) with neutral WCAG 2.1 AA-compliant placeholder values (≥ 4.5:1 normal text, ≥ 3:1 large text and UI components) across `:root` (Light default, `color-scheme: light`), `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }` (zero-JS OS dark-mode support), `:root[data-theme="dark"]`, and `:root[data-theme="light"]`.
  - **Verification**: Verify all 13 source tokens are defined in both Light and Dark blocks, confirm foreground-background contrast ratios meet ≥ 4.5:1 (`--text`, `--text-muted` on `--bg`/`--surface`) and ≥ 3:1 (`--border-strong`, `--focus-ring`), and confirm valid CSS syntax.

- [ ] T007 [P] Configure Tailwind CSS v4 `@theme inline` mappings, responsive conventions, reduced-motion rules, no-JS control hiding, and minimal UI primitives in `src/styles/global.css`
  - **Spec Refs**: `Constitution I`, `Constitution III`, `Constitution V`, `FR-028`, `NFR-001`, `NFR-003`, `TD-002`, `contracts/content-and-ui-contracts.md` (Section 4)
  - **Depends on**: T006
  - **Expected Outcome**: `src/styles/global.css` imports `"tailwindcss"` and `"./tokens.css"`, binds source tokens via `@theme inline` (`--color-bg: var(--bg)`, `--color-surface: var(--surface)`, `--color-surface-subtle: var(--surface-subtle)`, `--color-text: var(--text)`, `--color-muted: var(--text-muted)`, `--color-border: var(--border)`, `--color-border-strong: var(--border-strong)`, `--color-accent: var(--accent)`, `--color-accent-contrast: var(--accent-contrast)`, `--color-focus-ring: var(--focus-ring)`, `--font-sans: var(--font-body)`, `--font-mono: var(--font-code)`) with zero circular CSS variable references; establishes base typography hierarchy, global `:focus-visible` outlines, skip-to-content styling, responsive container/spacing conventions (`375px`, `768px`, `1280px+` without horizontal overflow), lean reusable CSS primitives (technology tags, action links/buttons, card surface styling), CSS hiding of `[data-theme-toggle]` under `.no-js` and `@media (scripting: none)` so no inert button renders without JS, and `@media (prefers-reduced-motion: reduce)` setting `--transition-fast: 0ms` and disabling smooth scrolling/animations.
  - **Verification**: Inspect `src/styles/global.css` to confirm `@theme inline` maps distinct source tokens without circular references, includes `:focus-visible`, `.no-js` / `@media (scripting: none)` rules, and `prefers-reduced-motion` overrides; verify `npm run check` exits `0`.

- [ ] T008 [P] [US5] Implement client-side theme toggle and live OS preference synchronization script in `src/scripts/theme.ts`
  - **Spec Refs**: `US5` (AC2, AC3, AC4), `FR-023`, `FR-024`, `FR-025`, `FR-032`, `data-model.md` (Section 5), `TD-006`
  - **Depends on**: T003, T006
  - **Expected Outcome**: Minimal vanilla TypeScript module (`< 1 KB` gzipped bundled) exporting theme state helpers using storage key `'theme'` (`'light' | 'dark'`, ignoring invalid values), guarding all `localStorage` access inside `try { ... } catch {}` (resilient under strict privacy/blocked storage), toggling `document.documentElement.dataset.theme` and `style.colorScheme`, syncing button `aria-pressed` and localized `aria-label`, and subscribing to `window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)` to adapt live ONLY when no explicit user override is saved in storage.
  - **Verification**: Run `npm run check` to verify strict TypeScript compliance (zero `any` or suppressions) and confirm zero external dependencies are imported.

**Checkpoint (Phase 2)**: Semantic CSS token architecture (`tokens.css` + `@theme inline` in `global.css`), responsive/a11y/no-JS CSS conventions, and Light/Dark theme script compile cleanly and satisfy `Constitution III` & `V`.

---

## Phase 3: Internationalization Core (User Story 4 - Navigate Seamlessly in Spanish and English)

**Goal**: Deliver centralized strictly typed Spanish/English dictionaries, explicit root `/` → `/es/` `noindex` redirect fallback, route-preserving URL & language-switcher utilities, native no-JS `LanguageSwitcher`, and per-language SEO metadata utilities before authoring shared layout components.

**Independent Test**: Verify `es`/`en` dictionaries compile with 100% key parity under `strict: true`, `npm run build` outputs `dist/index.html` with `<meta name="robots" content="noindex, nofollow">` redirecting to `/es/`, and route/SEO helpers resolve canonical, `hreflang`, and fallback URLs accurately.

- [ ] T009 [US4] Define locale configuration and canonical `UiDictionary` interface in `src/i18n/config.ts` and `src/i18n/types.ts`
  - **Spec Refs**: `Constitution IV`, `FR-018`, `FR-019`, `FR-021`, `data-model.md` (Section 1 & Section 4), `TD-005`
  - **Depends on**: T003, T005
  - **Expected Outcome**: `src/i18n/config.ts` exports `LOCALES = ['es', 'en'] as const`, `Locale`, `DEFAULT_LOCALE = 'es'`, and `isLocale()` type guard; `src/i18n/types.ts` exports strict `UiDictionary` covering all required namespaces (`site`, `nav`, `hero`, `projects`, `about` including `languagesTitle`, `contact` including `locationLabel`, `languageSwitcher`, `theme`, `footer`, `notFound`) without unused `status.*` keys.
  - **Verification**: Run `npm run check` and confirm exported types compile cleanly under `strict: true`.

- [ ] T010 [P] [US4] Author complete Spanish UI translation dictionary in `src/i18n/es.ts`
  - **Spec Refs**: `US4` (AC3), `FR-021`, `Constitution IV`, `data-model.md` (Section 4)
  - **Depends on**: T009
  - **Expected Outcome**: `src/i18n/es.ts` implements all `UiDictionary` keys using `satisfies UiDictionary` with sober, professional Spanish copy and accessibility labels (`ariaLabel`, `skipToContent`, `switchToEn`, `switchToDark`, `switchToLight`, `languagesTitle`, `locationLabel`, empty-state notice, 404 copy).
  - **Verification**: Run `npm run check` and confirm zero missing keys or empty strings.

- [ ] T011 [P] [US4] Author complete English UI translation dictionary in `src/i18n/en.ts`
  - **Spec Refs**: `US4` (AC3), `FR-021`, `Constitution IV`, `data-model.md` (Section 4)
  - **Depends on**: T009
  - **Expected Outcome**: `src/i18n/en.ts` implements all `UiDictionary` keys using `satisfies UiDictionary` with exact structural parity to `src/i18n/es.ts`, natural English copy, and accessibility labels.
  - **Verification**: Run `npm run check` and confirm zero missing keys or empty strings.

- [ ] T012 [P] [US4] Configure Astro built-in i18n routing in `astro.config.mjs` and create explicit `noindex` root redirect fallback in `src/pages/index.astro`
  - **Spec Refs**: `US4` (AC1), `FR-018`, `FR-019`, `TD-004`, `contracts/routes-and-seo.md` (Sections 1 & 3)
  - **Depends on**: T002, T009
  - **Expected Outcome**: `astro.config.mjs` adds `i18n: { defaultLocale: 'es', locales: ['es', 'en'], routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false } }`, and `src/pages/index.astro` outputs a minimal static redirect page (`dist/index.html`) containing `<meta name="robots" content="noindex, nofollow">`, `<meta http-equiv="refresh" content="0;url=/es/">`, and an accessible fallback `<a href="/es/">` link with zero canonical/`hreflang` tags.
  - **Verification**: Run `npm run build` and verify `dist/index.html` contains `<meta name="robots" content="noindex, nofollow">` and redirects cleanly to `/es/`.

- [ ] T013 [US4] Implement dictionary lookup and route-preserving URL utilities in `src/i18n/utils.ts`
  - **Spec Refs**: `US4` (AC2, AC4), `FR-020`, `FR-021`, `contracts/routes-and-seo.md` (Section 2), `TD-005`
  - **Depends on**: T010, T011
  - **Expected Outcome**: `src/i18n/utils.ts` exports `getDictionary(locale)`, `getOtherLocale(locale)`, `getLocalizedPath(locale, path)` (normalizing trailing slashes while preserving `#hash` anchors), and `getAlternateUrl(currentPath, targetLocale, options?: { targetExists?: boolean })` mapping `/es/` ↔ `/en/`, `/es/projects/` ↔ `/en/projects/`, `/es/projects/<slug>/` ↔ `/en/projects/<slug>/`, and falling back gracefully to `/<targetLocale>/projects/` (for project routes) or `/<targetLocale>/` when `targetExists === false`.
  - **Verification**: Run `npm run check` and verify edge-case handling for paths with/without trailing slashes and missing target translations.

- [ ] T014 [P] [US4] Create native anchor language selector component in `src/components/LanguageSwitcher.astro`
  - **Spec Refs**: `US4` (AC2), `FR-020`, `NFR-002`, `NFR-003`, `contracts/routes-and-seo.md` (Section 2)
  - **Depends on**: T007, T013
  - **Expected Outcome**: `src/components/LanguageSwitcher.astro` renders an accessible native `<a href={targetUrl} hreflang={targetLocale} lang={targetLocale} aria-label={...}>` (zero JavaScript required) allowing visitors to switch between Spanish and English directly on any localized page.
  - **Verification**: Run `npm run check` and inspect markup to confirm native `<a>` with `hreflang`, `lang`, localized `aria-label`, and visible focus state.

- [ ] T015 [P] [US4] Implement per-language SEO metadata builder utility in `src/utils/seo.ts`
  - **Spec Refs**: `FR-029`, `FR-030`, `SC-008`, `data-model.md` (Section 6), `contracts/routes-and-seo.md` (Section 3)
  - **Depends on**: T009, T013
  - **Expected Outcome**: `src/utils/seo.ts` exports `PageSeoMetadata` and `buildPageSeo(...)` generating unique localized `title`/`description`, `ogType`, `og:locale` (`es_ES` / `en_US`) and `og:locale:alternate`, optional `ogImage`, optional `noindex`, and—when `noindex !== true`—normalized trailing-slash `canonicalUrl` resolved against `site` plus absolute bidirectional `alternates` (`es`, `en`, and `xDefault` pointing to `/es/...`). When `noindex === true`, `canonicalUrl` and `alternates` are omitted cleanly.
  - **Verification**: Run `npm run check` and confirm strict typing against `PageSeoMetadata`.

**Checkpoint (Phase 3)**: Bilingual routing config, explicit `noindex` root redirect (`dist/index.html`), strictly typed `es`/`en` dictionaries, `LanguageSwitcher`, and `seo.ts` compile and build cleanly.

---

## Phase 4: Application Layout

**Purpose**: Build the shared, non-duplicated application layout shell (`ThemeToggle`, `SeoHead`, `Footer`, `Header`, `BaseLayout`, and bilingual custom `404.astro`) directly wired to `src/i18n/` and `src/utils/seo.ts`, with semantic HTML landmarks and synchronous pre-paint zero-FOUC theme initialization.

- [ ] T016 [P] [US5] Create accessible keyboard-operable theme toggle component in `src/components/ThemeToggle.astro`
  - **Spec Refs**: `US5` (AC2), `FR-023`, `NFR-002`, `NFR-003`, `contracts/content-and-ui-contracts.md` (Section 3)
  - **Depends on**: T007, T008, T013
  - **Expected Outcome**: `src/components/ThemeToggle.astro` accepts `locale: Locale`, resolves localized labels via `getDictionary(locale)`, renders a native `<button type="button" data-theme-toggle>` wired to `src/scripts/theme.ts` with `aria-pressed`, localized `aria-label`, visible keyboard focus indicator, and minimalist inline SVG icon (`aria-hidden="true"`), and is hidden cleanly via CSS (`.no-js` / `@media (scripting: none)`) when JavaScript is disabled so no inert button appears.
  - **Verification**: Run `npm run check` and inspect markup to confirm native `<button>`, `locale` prop matching `contracts/content-and-ui-contracts.md`, valid ARIA attributes, and zero third-party icon dependencies.

- [ ] T017 [P] [US7] Create shared SEO head component in `src/components/SeoHead.astro`
  - **Spec Refs**: `FR-029`, `FR-030`, `data-model.md` (Section 6), `contracts/routes-and-seo.md` (Section 3)
  - **Depends on**: T015
  - **Expected Outcome**: `src/components/SeoHead.astro` accepts `seo: PageSeoMetadata` and emits `<title>`, `<meta name="description">`, Open Graph tags (`og:type`, `og:title`, `og:description`, `og:locale`, `og:locale:alternate`, `og:url` when `canonicalUrl` is present, conditional `og:image` + `og:image:alt` only when defined), `<link rel="canonical">` + bidirectional `<link rel="alternate" hreflang="es" | "en" | "x-default">` ONLY on indexed pages (`!noindex`), and `<meta name="robots" content="noindex, nofollow">` ONLY when `noindex === true`.
  - **Verification**: Run `npm run check` and inspect conditional branches to confirm zero canonical/`hreflang` tags emit when `noindex === true` and zero empty `og:image` tags emit when `ogImage` is omitted.

- [ ] T018 [P] [US4] Create minimal landmark footer component in `src/components/Footer.astro`
  - **Spec Refs**: `Constitution III`, `Constitution IV`, `NFR-001`, `NFR-002`, `contracts/content-and-ui-contracts.md` (Section 3)
  - **Depends on**: T007, T013
  - **Expected Outcome**: `src/components/Footer.astro` accepts `locale: Locale` and optional verified profile links (`githubUrl`, `linkedinUrl`), renders a semantic `<footer>` landmark with localized copyright text from `getDictionary(locale)` and restrained external links (`rel="noopener noreferrer"`), with clean mobile-to-desktop wrapping and zero hardcoded copy.
  - **Verification**: Run `npm run check` and inspect markup to confirm semantic `<footer>`, zero hardcoded UI strings, and accessible link attributes.

- [ ] T019 [P] [US4] Create responsive localized header and navigation component in `src/components/Header.astro`
  - **Spec Refs**: `Constitution IV`, `FR-003`, `FR-020`, `FR-028`, `NFR-002`, `NFR-003`, `contracts/content-and-ui-contracts.md` (Section 3)
  - **Depends on**: T007, T013, T014, T016
  - **Expected Outcome**: `src/components/Header.astro` accepts `locale: Locale`, `currentPath: string`, and optional `alternatePath?: string`; renders a semantic `<header>` containing the brand home link (`/<locale>/`), primary `<nav aria-label={dict.nav.ariaLabel}>` with localized links (`/<locale>/projects/`, `/<locale>/#about`, `/<locale>/#contact`), `LanguageSwitcher`, and `ThemeToggle`. Adapts cleanly across `375px`, `768px`, and `1280px+` without JS-dependent menu frameworks, horizontal overflow, or clipped interactive targets.
  - **Verification**: Run `npm run check` and confirm semantic `<header>` + `<nav>`, zero hardcoded UI strings, and responsive Tailwind flex/wrap classes.

- [ ] T020 [US5] Create main layout shell with inline zero-FOUC theme initialization in `src/layouts/BaseLayout.astro`
  - **Spec Refs**: `US5` (AC1, AC3), `FR-024`, `FR-025`, `NFR-002`, `NFR-003`, `SC-005`, `TD-006`, `contracts/content-and-ui-contracts.md` (Section 3)
  - **Depends on**: T007, T017, T018, T019
  - **Expected Outcome**: `src/layouts/BaseLayout.astro` outputs `<!doctype html>`, `<html lang={locale} class="no-js">`, `<head>` starting with charset/viewport/favicon and a synchronous blocking `<script is:inline>` before stylesheets (removing `.no-js`, reading `localStorage.getItem('theme')` inside `try/catch`, falling back to `matchMedia('(prefers-color-scheme: dark)').matches`, applying `document.documentElement.dataset.theme` and `style.colorScheme`), followed by `SeoHead`, `src/styles/global.css`, accessible localized skip-to-content link targeting `#main-content`, `Header` (or clean minimal bilingual chrome when `minimalChrome === true` for `404.astro`), `<main id="main-content"><slot /></main>`, and `Footer` (forwarding optional verified profile links).
  - **Verification**: Run `npm run check` and verify the inline theme script sits in `<head>` prior to body paint, removes `.no-js`, and guards `localStorage` with `try/catch`.

- [ ] T021 [US4] Create custom bilingual 404 error page in `src/pages/404.astro`
  - **Spec Refs**: `spec.md` (Edge Cases: Rejected or non-existent project URLs), `contracts/routes-and-seo.md` (Sections 2, 3 & 5)
  - **Depends on**: T013, T015, T020
  - **Expected Outcome**: `src/pages/404.astro` uses `BaseLayout` with `minimalChrome: true` (clean bilingual shell without single-locale Spanish-only nav chrome) and `seo` with `noindex: true` (emitting `<meta name="robots" content="noindex, nofollow">` and **zero** canonical/`hreflang` tags); consumes `getDictionary('es').notFound` and `getDictionary('en').notFound` to render clear Spanish and English error messages with direct no-JS recovery links to `/es/`, `/en/`, `/es/projects/`, and `/en/projects/`, plus minimal progressive enhancement placing the English block first when `window.location.pathname.startsWith('/en/')`.
  - **Verification**: Run `npm run build` and verify `dist/404.html` contains `<meta name="robots" content="noindex, nofollow">`, zero `<link rel="canonical">` or `hreflang` tags, and valid recovery links to `/es/` and `/en/`.

**Checkpoint (Phase 4)**: Complete localized layout shell (`ThemeToggle`, `SeoHead`, `Footer`, `Header`, `BaseLayout`, `404.astro`) compiles and builds cleanly with zero hardcoded UI strings and zero FOUC script issues.

---

## Phase 5: Project System (User Stories 1, 2 & 3 - Content Collections, Catalog, Cards, Detail Pages, Links & Screenshots)

**Goal**: Implement Astro 5 Content Collections with strict Zod validation guardrails (`US3`), publish the 6 developer-approved curated bilingual YAML entries individually for clean `Constitution VI` diff review, build reusable project cards and the localized project catalog (`US1`), and deliver evidence-based individual project detail pages with conditional GitHub/production links and optional optimized screenshots (`US2`).

**Independent Test**: Run `npm run check && npm run build` to verify Zod schema enforcement, inspect `/es/projects/`, `/en/projects/`, and all 12 `/<lang>/projects/<slug>/` pages for exact approved copy, conditional link omissions (*Similar Game* private repo, undeployed/degraded demos), clean visual fallbacks, and complete absence of excluded projects (*MythosTCG*, *The Binding of Isaac in Wollok*).

- [ ] T022 [US3] Define shared Zod schema factory and profile schema in `src/utils/schemas.ts`
  - **Spec Refs**: `US3`, `FR-015`, `FR-017`, `Constitution VI`, `SC-010`, `data-model.md` (Sections 1, 2.1, 2.2, 3)
  - **Depends on**: T003, T009
  - **Expected Outcome**: `src/utils/schemas.ts` imports `z` from `astro/zod` (zero standalone `zod` dependency) and exports:
    - `localizedStringSchema` (`{ es, en }` non-empty after `.trim()`), `localizedStringListSchema` (each ≥ 1 non-empty trimmed string), `slugSchema` (`^[a-z0-9]+(?:-[a-z0-9]+)*$`), `repositoryVisibilitySchema` (`'public' | 'private'`).
    - `createProjectSchema(imageSchema?)` factory constructing the `.strict()` object schema (`published` default `false`, `featured` default `false`, `order` int ≥ 1, `name`, `shortDescription`, `description`, `problem`, optional `role`, `technologies` min 1 non-empty trimmed string, `features`, `architecture`, `technicalDecisions`, `repositoryVisibility`, optional `githubUrl`, optional `productionUrl`, optional `demoNote`, plus optional `coverImage` & `screenshots` when `imageSchema` is supplied—no unused `status` field) and applying `.superRefine()` last to enforce: (1) `public` requires valid `^https://github\.com/[^/]+/[^/]+/?$`; (2) `private` prohibits `githubUrl`; (3) `productionUrl` must be `https://`; (4) `demoNote` requires `productionUrl`.
    - `projectBaseSchema = createProjectSchema()` for Vitest unit tests.
    - `developerProfileSchema`: `name`, `roleTitle`, `heroCopy` (single verbatim bilingual Hero Copy matching `research.md` Section 7), `about: { intro, education, interests, languages? }`, `contact: { emails (≥ 1 valid emails), githubUrl (https://), linkedinUrl (https://), location? }`.
  - **Verification**: Run `npm run check` and confirm schemas and inferred types (`ProjectData`, `DeveloperProfile`) compile cleanly under `strict: true`.

- [ ] T023 [US3] Configure Astro 5 Content Layer `projects` collection in `src/content.config.ts`
  - **Spec Refs**: `US3`, `Constitution II`, `FR-015`, `FR-017`, `TD-003`, `data-model.md` (Section 2)
  - **Depends on**: T022
  - **Expected Outcome**: `src/content.config.ts` defines the `projects` collection using `glob({ pattern: '**/*.yaml', base: './src/content/projects' })` and `schema: ({ image }) => createProjectSchema(image())`, preserving `.strict()` and `.superRefine()` invariants alongside native Astro `image()` validation for optional `coverImage` and `screenshots`.
  - **Verification**: Run `npx astro sync && npm run check` and confirm `.astro/types.d.ts` generates typed `projects` collection definitions.

- [ ] T024 [P] [US3] Implement project query and publication-gate helpers in `src/utils/projects.ts`
  - **Spec Refs**: `US3` (AC3, AC4), `FR-004`, `FR-014`, `FR-015`, `contracts/content-and-ui-contracts.md` (Section 1)
  - **Depends on**: T023
  - **Expected Outcome**: `src/utils/projects.ts` wraps `getCollection('projects')` and exports `getPublishedProjects()` (`entry.data.published === true`, sorted by `order` ascending), `getFeaturedProjects()` (`published === true && featured === true`, sorted by `order` ascending), and `getProjectBySlug(slug)` (returns published entry matching `entry.id === slug` or `undefined`).
  - **Verification**: Run `npm run check` and verify return types and deterministic ascending sort order.

- [ ] T025 [P] [US3] Author approved bilingual YAML entry for *Football Player Token Marketplace* in `src/content/projects/football-token-marketplace.yaml`
  - **Spec Refs**: `Constitution VI`, `US2` (AC5), `US3` (AC3), `FR-010`, `FR-011`, `data-model.md` (Section 2.4), `research.md` (Part I)
  - **Depends on**: T023
  - **Expected Outcome**: Strictly code-verified bilingual YAML (`published: true`, `featured: true`, `order: 1`, `repositoryVisibility: public`, `githubUrl: "https://github.com/salvanescki/dapps2026GrupoQ"`, `productionUrl: "https://dapps2026-grupo-q.vercel.app/"`, localized `demoNote` explaining visitors may register their own account with zero invented credentials or preconfigured demo accounts, approved role summary without unsupported sole-ownership claims, zero unverified numeric claims such as `"2,600+"`, `coverImage`/`screenshots` omitted until approved).
  - **Verification**: Run `npx astro sync && npm run check` and audit copy against `research.md` Individual Repository Audit #1.

- [ ] T026 [P] [US3] Author approved bilingual YAML entry for *BlockRent* in `src/content/projects/blockrent.yaml`
  - **Spec Refs**: `Constitution VI`, `US2` (AC5), `US3` (AC3), `FR-010`, `FR-011`, `data-model.md` (Section 2.4), `research.md` (Part I)
  - **Depends on**: T023
  - **Expected Outcome**: Strictly code-verified bilingual YAML (`published: true`, `featured: true`, `order: 2`, `repositoryVisibility: public`, `githubUrl: "https://github.com/CrisIanBech/unq-blockchain"`, NO `productionUrl`, NO `demoNote`, approved role summary `"Integración backend/frontend y servicios Web3."` + EN equivalent without sole-authorship claims on Solidity contracts, `coverImage`/`screenshots` omitted until approved).
  - **Verification**: Run `npx astro sync && npm run check` and audit copy against `research.md` Individual Repository Audit #2.

- [ ] T027 [P] [US3] Author approved bilingual YAML entry for *Similar Game* in `src/content/projects/similar-game.yaml`
  - **Spec Refs**: `Constitution VI`, `US2` (AC5), `US3` (AC3), `FR-010`, `FR-011`, `data-model.md` (Section 2.4), `research.md` (Part I Policy #1)
  - **Depends on**: T023
  - **Expected Outcome**: Strictly verified bilingual YAML (`published: true`, `featured: true`, `order: 3`, `repositoryVisibility: private`, **NO `githubUrl`**, `productionUrl: "https://similar-web-app-production.up.railway.app/"`, optional localized cold-start `demoNote`, role strictly scoped to `"Pipeline NLP, procesamiento paralelo, Redis y optimización."` + EN equivalent without claiming frontend/web-API authorship). Explicitly redacts private repository names (`similar-core-api`, `similar-web-api`, `similar-web-app`), private URLs, internal file paths, and Redis key patterns while presenting high-level architecture accurately (`coverImage`/`screenshots` omitted until approved).
  - **Verification**: Run `npx astro sync && npm run check` and verify `similar-game.yaml` contains zero `github.com` URLs, zero private repo names, and zero internal key/file paths.

- [ ] T028 [P] [US3] Author approved bilingual YAML entry for *K-NN over MNIST* in `src/content/projects/knn-mnist.yaml`
  - **Spec Refs**: `Constitution VI`, `US2` (AC5), `US3` (AC3), `FR-010`, `FR-011`, `data-model.md` (Section 2.4), `research.md` (Part I)
  - **Depends on**: T023
  - **Expected Outcome**: Strictly code-verified bilingual YAML (`published: true`, `featured: true`, `order: 4`, `repositoryVisibility: public`, `githubUrl: "https://github.com/salvanescki/tpProgConcurrente"`, NO `productionUrl`, approved role summary `"Concurrencia, estructuras de datos y algoritmo K-NN."` + EN equivalent, zero unverified `Informe.pdf` quantitative benchmark claims, `coverImage`/`screenshots` omitted until approved).
  - **Verification**: Run `npx astro sync && npm run check` and audit copy against `research.md` Individual Repository Audit #7.

- [ ] T029 [P] [US3] Author approved bilingual YAML entry for *Palabras Encadenadas (Words)* in `src/content/projects/palabras-encadenadas.yaml`
  - **Spec Refs**: `Constitution VI`, `US2` (AC5), `US3` (AC3), `FR-010`, `FR-011`, `data-model.md` (Section 2.4), `research.md` (Part I)
  - **Depends on**: T023
  - **Expected Outcome**: Strictly code-verified bilingual YAML (`published: true`, `featured: false`, `order: 5`, `repositoryVisibility: public`, `githubUrl: "https://github.com/salvanescki/unq-ui-nicolas-salvanescki-trabajo-final"`, **NO `productionUrl`**, NO `demoNote`—preserving the `HTTP 402 DEPLOYMENT_DISABLED` dictionary API exclusion without claiming a fix or inventing a demo—framed accurately as a 100% solo project, `coverImage`/`screenshots` omitted until approved).
  - **Verification**: Run `npx astro sync && npm run check` and confirm zero `productionUrl` or live demo references exist in `palabras-encadenadas.yaml`.

- [ ] T030 [P] [US3] Author approved bilingual YAML entry for *Extraescolar* in `src/content/projects/extraescolar.yaml`
  - **Spec Refs**: `Constitution VI`, `US2` (AC5), `US3` (AC3), `FR-010`, `FR-011`, `FR-014`, `data-model.md` (Section 2.4), `research.md` (Part I)
  - **Depends on**: T023
  - **Expected Outcome**: Strictly code-verified bilingual YAML (`published: true`, `featured: false`, `order: 6`, `repositoryVisibility: public`, `githubUrl: "https://github.com/sd-extraescolar/extraescolar-web-app"`, NO `productionUrl`, Nerdearla Vibeathon 2025 framing + code-verified stats/metrics dashboard contribution only—no attendance/OAuth/unavailable backend claims and no live email notification claims—`coverImage`/`screenshots` omitted until approved). Confirm zero YAML files exist for excluded projects (*MythosTCG*, *The Binding of Isaac in Wollok*).
  - **Verification**: Run `npx astro sync && npm run check` and verify `ls src/content/projects/` lists strictly the 6 approved YAML files.

- [ ] T031 [P] [US2] Create conditional GitHub and verified live-demo links component in `src/components/ProjectLinks.astro`
  - **Spec Refs**: `US1` (AC3, AC4, AC5), `US2` (AC4), `FR-005`, `FR-006`, `FR-010`, `data-model.md` (Section 2.3), `contracts/content-and-ui-contracts.md` (Section 3)
  - **Depends on**: T013, T022
  - **Expected Outcome**: `src/components/ProjectLinks.astro` renders a verified public GitHub repository link ONLY when `repositoryVisibility === 'public' && Boolean(githubUrl)`, renders a verified Live Demo link ONLY when `Boolean(productionUrl)`, and renders localized `demoNote` ONLY when both `productionUrl` and `demoNote` are provided. Emits zero disabled buttons, zero placeholders, and zero private-repo wording; uses `target="_blank" rel="noopener noreferrer"` and localized accessible labels.
  - **Verification**: Run `npm run check` and verify conditional branches handle all 4 combinations (`public+demo`, `public-only`, `private+demo`, `private-only`) cleanly.

- [ ] T032 [P] [US2] Create optional optimized project screenshots gallery component in `src/components/ProjectScreenshots.astro`
  - **Spec Refs**: `US2` (AC2, AC3), `FR-009`, `FR-032`, `NFR-002`, `NFR-004`, `data-model.md` (Section 2.3), `research.md` (Section 4)
  - **Depends on**: T007, T013, T023
  - **Expected Outcome**: `src/components/ProjectScreenshots.astro` accepts `screenshots` and `locale`; when `screenshots` is undefined or empty, renders nothing (omitting section, heading, and containers cleanly per `FR-009`). When local screenshots are provided, renders responsive `<figure>` items using Astro's `<Image />` (optimized modern formats, explicit width/height preventing CLS, `loading="lazy"`) with meaningful localized `alt` and optional localized `<figcaption>`.
  - **Verification**: Run `npm run check` and verify empty/undefined `screenshots` returns no HTML output and non-empty lists use `astro:assets` `<Image />`.

- [ ] T033 [US1] Create reusable project card component in `src/components/ProjectCard.astro`
  - **Spec Refs**: `US1` (AC3, AC4, AC5), `FR-005`, `FR-006`, `FR-028`, `NFR-001`, `data-model.md` (Section 2.3), `contracts/content-and-ui-contracts.md` (Section 3)
  - **Depends on**: T007, T013, T024, T031
  - **Expected Outcome**: `src/components/ProjectCard.astro` renders semantic `<article>` card displaying localized project name, localized `shortDescription`, Astro `<Image />` `coverImage` with localized `alt` OR a sober minimalist typographic/geometric visual fallback (zero broken `<img>` tags, zero CLS) when `coverImage` is absent, wrapped `technologies` tags (handling dense tag lists without container overflow), `ProjectLinks` (compact mode), and clear navigation link to `/<locale>/projects/<slug>/`.
  - **Verification**: Run `npm run check` and inspect markup for clean optional omissions, semantic structure, and text/tag wrapping classes.

- [ ] T034 [P] [US1] Build localized project catalog page in `src/pages/[lang]/projects/index.astro`
  - **Spec Refs**: `US1` (AC3–AC6), `FR-004`, `FR-005`, `FR-006`, `FR-018`, `FR-029`, `FR-030`, `spec.md` (Edge Cases: Zero published projects), `contracts/routes-and-seo.md` (Sections 1 & 3)
  - **Depends on**: T015, T020, T024, T025, T026, T027, T028, T029, T030, T033
  - **Expected Outcome**: `src/pages/[lang]/projects/index.astro` generates `/es/projects/` and `/en/projects/` via `getStaticPaths()`, reads active locale explicitly from `Astro.params.lang`, queries `getPublishedProjects()`, renders a single `<h1>` and responsive multi-column grid of `ProjectCard` items (or a clean localized empty-state message when zero projects are published), and passes unique localized SEO metadata (`ogType: 'website'`, canonical, bidirectional `hreflang`) via `buildPageSeo()` to `BaseLayout`.
  - **Verification**: Run `npm run build` and verify `dist/es/projects/index.html` and `dist/en/projects/index.html` list all 6 approved projects, 0 excluded projects, and complete `<head>` SEO tags.

- [ ] T035 [P] [US2] Build localized individual project detail page in `src/pages/[lang]/projects/[slug].astro`
  - **Spec Refs**: `US2` (AC1–AC5), `FR-007`, `FR-008`, `FR-009`, `FR-010`, `FR-011`, `FR-020`, `FR-029`, `FR-030`, `contracts/routes-and-seo.md` (Sections 1–3)
  - **Depends on**: T015, T020, T024, T025, T026, T027, T028, T029, T030, T031, T032
  - **Expected Outcome**: `src/pages/[lang]/projects/[slug].astro` generates `/es/projects/<slug>/` and `/en/projects/<slug>/` strictly from `getPublishedProjects()` (`getStaticPaths()`). Displays back-to-catalog link, single `<h1>` project name, `ProjectLinks` (with optional `demoNote`), localized `description`, `problem`, optional `role` section (omitted cleanly when absent), `features` list, `technologies` stack, `architecture`, `technicalDecisions` list, and optional `ProjectScreenshots` (omitted when empty). Passes unique `ogType: 'article'` SEO metadata via `buildPageSeo()` and slug-preserving `LanguageSwitcher` URLs to `BaseLayout`.
  - **Verification**: Run `npm run build` and verify all 12 static detail pages exist in `dist/{es,en}/projects/<slug>/index.html`, *Similar Game* has zero GitHub links, *Palabras Encadenadas*/*BlockRent*/*K-NN*/*Extraescolar* have zero live demo links, excluded slugs generate no files, and every detail page emits unique canonical/`hreflang`/OG tags.

**Checkpoint (Phase 5)**: Complete Content Collection pipeline, all 6 curated approved project YAML records, catalog pages (`/es/projects/`, `/en/projects/`), and all 12 individual project detail pages build cleanly and pass `npm run check && npm run build`.

---

## Phase 6: Personal Sections (User Stories 1 & 6 - Landing Page, About & Contact)

**Goal**: Populate verified bilingual developer profile data (`Constitution VI`) and build the localized landing pages (`/es/`, `/en/`) featuring a concise professional hero, visually dominant curated project showcase (`US1`), concise subordinate `#about` section, and direct no-form `#contact` section (`US6`).

**Independent Test**: Open `/es/` and `/en/` in `astro preview`, confirm verbatim approved developer intro, working GitHub/LinkedIn/contact links, strong visual dominance of the curated project showcase immediately after Hero and above `#about`, concise UNQ education, technical interests & languages in `#about`, working `mailto:`/profile links in `#contact` with no backend form, and zero excluded personal claims.

- [ ] T036 [US6] Populate verified bilingual developer profile module in `src/data/profile.ts`
  - **Spec Refs**: `Constitution VI`, `FR-001`, `FR-002`, `FR-026`, `FR-027`, `NFR-006`, `data-model.md` (Section 3), `research.md` (Resolved Editorial Decision #7)
  - **Depends on**: T022
  - **Expected Outcome**: `src/data/profile.ts` exports `developerProfile` conforming to `DeveloperProfile` populated strictly with the developer-approved verbatim bilingual copy and verified links from `research.md` (`Nicolás Salvanescki`, `Buenos Aires, Argentina`, approved ES/EN `roleTitle`, verbatim single `heroCopy`, approved `about.intro`, UNQ `about.education`—4-year technical degree with 2 subjects remaining + Licenciatura in progress, `about.interests`, `about.languages` `Español (Nativo)` / `Inglés (B2)`, GitHub `https://github.com/salvanescki`, LinkedIn `https://www.linkedin.com/in/salvanesckinicolas/`, emails `nicolas_salvanescki@hotmail.com` and `salvanescki.unq@gmail.com`). Explicitly omits AWS, Azure, UBA, high school, `github.com/Nikkocai`, and personal phone number.
  - **Verification**: Run `npm run check` and audit `src/data/profile.ts` line-by-line against `research.md` Section 7 to verify verbatim fidelity and zero excluded items.

- [ ] T037 [US1] Build localized landing page hero and featured project showcase in `src/pages/[lang]/index.astro`
  - **Spec Refs**: `US1` (AC1, AC2), `FR-001`, `FR-002`, `FR-003`, `FR-018`, `FR-029`, `FR-030`, `SC-001`, `spec.md` (Edge Cases: Zero published projects), `contracts/routes-and-seo.md` (Sections 1 & 3)
  - **Depends on**: T015, T020, T024, T033, T036
  - **Expected Outcome**: `src/pages/[lang]/index.astro` generates `/es/` and `/en/` via `getStaticPaths()` reading `Astro.params.lang`. Renders a concise Hero section (single `<h1>` name + `roleTitle` + verbatim `heroCopy`, primary CTA to `#projects` / `/<lang>/projects/`, direct links to GitHub, LinkedIn, and `#contact`), immediately followed by the visually prominent `<section id="projects">` Featured Projects Showcase rendering `getFeaturedProjects()` via `ProjectCard` (with a clean localized empty-state fallback if zero projects are featured/published) and a prominent link to the full project catalog (`/<lang>/projects/`). Passes unique localized `ogType: 'website'` SEO metadata via `buildPageSeo()` to `BaseLayout`.
  - **Verification**: Run `npm run build` and inspect `dist/es/index.html` and `dist/en/index.html` to verify Hero links, Featured Projects placement immediately after Hero, unique SEO tags, and zero duplicated layout markup.

- [ ] T038 [US6] Implement concise localized `#about` section in `src/pages/[lang]/index.astro`
  - **Spec Refs**: `US6` (AC1, AC3), `FR-003`, `FR-026`, `Constitution VI`, `TD-004`
  - **Depends on**: T036, T037
  - **Expected Outcome**: Adds semantic `<section id="about" aria-labelledby="about-heading">` below the Featured Projects Showcase on `src/pages/[lang]/index.astro`, presenting approved bilingual `about.intro`, UNQ `about.education`, `about.interests`, and `about.languages` (labeled with `dict.about.languagesTitle`) from `src/data/profile.ts`, visually compact and subordinate to the project showcase.
  - **Verification**: Run `npm run check && npm run build` and verify `#about` renders after `#projects` in both `/es/` and `/en/` with sequential `<h2>`/`<h3>` headings and zero unverified claims.

- [ ] T039 [US6] Implement localized `#contact` section in `src/pages/[lang]/index.astro` and connect verified profile links to `Footer`
  - **Spec Refs**: `US6` (AC2), `FR-002`, `FR-027`, `Constitution II`, `spec.md` (Out of Scope: no backend contact forms)
  - **Depends on**: T036, T038
  - **Expected Outcome**: Adds semantic `<section id="contact" aria-labelledby="contact-heading">` on `src/pages/[lang]/index.astro` exposing both verified `mailto:` email links (primary `nicolas_salvanescki@hotmail.com` and university `salvanescki.unq@gmail.com` listed clearly), GitHub profile link, LinkedIn profile link, and `contact.location` (labeled with `dict.contact.locationLabel`) from `src/data/profile.ts` without any `<form>` or backend submission; ensures `BaseLayout` passes verified `developerProfile.contact` links to `Footer.astro`.
  - **Verification**: Run `npm run check && npm run build`, inspect rendered HTML for valid `mailto:` and HTTPS profile links in `#contact` and `<footer>`, and confirm zero `<form>` elements exist anywhere on the site.

**Checkpoint (Phase 6)**: All public user-facing pages (`/`, `/es/`, `/en/`, `/es/projects/`, `/en/projects/`, all 12 `/<lang>/projects/<slug>/`, `/404.html`) are fully populated, bilingual, SEO-complete, and pass `npm run check && npm run build`.

---

## Phase 7: Quality (User Story 7 - SEO Discovery, Accessibility, Responsive, Performance & Automated Tests)

**Goal**: Deliver sitemap and `robots.txt` discovery files and verify every functional and non-functional quality attribute (`SC-001`–`SC-010`) via Vitest unit/schema/Container tests, Playwright + `@axe-core/playwright` E2E/WCAG 2.1 AA/responsive/theme/SEO suites, and static content-decoupling audits.

**Independent Test**: Execute `npm run validate` (`astro check && tsc --noEmit`, `vitest run`, `astro build`, `playwright test`) and confirm 100% pass across all unit, schema, i18n, routing, theme, WCAG 2.1 AA (Light & Dark), responsive (`375px`/`768px`/`1280px`), SEO, sitemap, `robots.txt`, and performance/asset assertions.

- [ ] T040 [US7] Configure `@astrojs/sitemap` with bilingual alternates and exclusion filter in `astro.config.mjs`
  - **Spec Refs**: `US7` (AC3), `FR-014`, `FR-031`, `SC-003`, `SC-008`, `TD-007`, `contracts/routes-and-seo.md` (Section 1)
  - **Depends on**: T012, T034, T035, T037
  - **Expected Outcome**: `astro.config.mjs` registers `@astrojs/sitemap` with `i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } }` and a `filter` excluding `/404` and root redirect `/` so `dist/sitemap-index.xml` + `dist/sitemap-0.xml` list 100% of published localized pages (16 routes initially: 2 landing + 2 catalog + 12 project detail pages) and 0 excluded, unpublished, root, or 404 routes.
  - **Verification**: Run `npm run build` and inspect `dist/sitemap-index.xml` and `dist/sitemap-0.xml` to verify exact URL count (16), trailing slashes, `xhtml:link` alternates, and absence of `/`, `/404`, or excluded slugs.

- [ ] T041 [US7] Implement static `robots.txt` endpoint in `src/pages/robots.txt.ts`
  - **Spec Refs**: `US7` (AC3), `FR-031`, `SC-008`, `TD-007`, `contracts/routes-and-seo.md` (Section 4)
  - **Depends on**: T002, T040
  - **Expected Outcome**: `src/pages/robots.txt.ts` exports a static `GET` handler returning `User-agent: *\nAllow: /\n\nSitemap: <site>/sitemap-index.xml\n` resolved dynamically from `Astro.site` with `Content-Type: text/plain; charset=utf-8`.
  - **Verification**: Run `npm run build` and inspect `dist/robots.txt` to confirm valid directives and accurate `Sitemap:` URL.

- [ ] T042 [P] Configure Vitest test runner for Astro and TypeScript in `vitest.config.ts`
  - **Spec Refs**: `Constitution VIII`, `TD-008`, `plan.md` (Project Structure)
  - **Depends on**: T001, T004
  - **Expected Outcome**: `vitest.config.ts` uses `getViteConfig()` from `astro/config` targeting `tests/unit/**/*.test.ts`, supporting both pure TypeScript unit tests and Astro Container API component rendering tests.
  - **Verification**: Run `npm run test:unit -- --passWithNoTests` and confirm Vitest starts and exits `0`.

- [ ] T043 [P] Configure Playwright E2E runner and WCAG 2.1 AA `axe-core` fixture in `playwright.config.ts` and `tests/e2e/fixtures.ts`
  - **Spec Refs**: `Constitution V`, `Constitution VIII`, `SC-006`, `TD-008`, `quickstart.md`
  - **Depends on**: T001, T004
  - **Expected Outcome**: `playwright.config.ts` configures Chromium project and `webServer` launching `npm run preview` against built `dist/` (`http://127.0.0.1:4321`), and `tests/e2e/fixtures.ts` exports a reusable `makeAxeBuilder(page)` fixture configured with `.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])`.
  - **Verification**: Run `npx playwright test --list` and confirm Playwright parses the configuration without errors.

- [ ] T044 [P] [US3] Write unit tests for Zod schemas, on-disk project inventory, and profile integrity in `tests/unit/project-schema.test.ts`
  - **Spec Refs**: `US3`, `FR-014`, `FR-017`, `Constitution VI`, `SC-002`, `SC-003`, `SC-010`, `quickstart.md` (Scenario A)
  - **Depends on**: T022, T025, T026, T027, T028, T029, T030, T036, T042
  - **Expected Outcome**: Vitest suite (using TypeScript fixtures + Node `fs` checks — zero extra YAML parser dependency, with YAML parsing validated by `astro sync && astro build`) asserting: (1) public projects missing `githubUrl` or using non-GitHub URLs fail; (2) private projects containing `githubUrl` fail; (3) `demoNote` without `productionUrl` fails; (4) non-HTTPS `productionUrl` fails; (5) missing ES/EN required fields or unknown extra keys fail; (6) `src/content/projects/` contains strictly the 6 approved kebab-case `.yaml` filenames (zero files for *MythosTCG* or *Isaac*) and `similar-game.yaml` raw text contains zero `github.com` URLs or private repo names; (7) `src/data/profile.ts` validates against `developerProfileSchema` and contains none of the explicitly excluded terms (`AWS`, `Azure`, `UBA`, `Nikkocai`, or phone-number patterns).
  - **Verification**: Run `npx vitest run tests/unit/project-schema.test.ts` and confirm 100% pass.

- [ ] T045 [P] [US4] Write unit tests for bilingual UI dictionary parity and language-switcher fallback in `tests/unit/i18n-parity.test.ts`
  - **Spec Refs**: `US4`, `FR-020`, `FR-021`, `SC-004`, `quickstart.md` (Scenario A)
  - **Depends on**: T010, T011, T013, T042
  - **Expected Outcome**: Vitest suite recursively verifying identical key trees across `src/i18n/es.ts` and `src/i18n/en.ts`, zero empty or whitespace-only leaf strings, exact `/es/` ↔ `/en/` route/slug mapping in `getAlternateUrl()`, and graceful fallback to `/<targetLocale>/projects/` or `/<targetLocale>/` when `targetExists: false`.
  - **Verification**: Run `npx vitest run tests/unit/i18n-parity.test.ts` and confirm 100% pass.

- [ ] T046 [P] [US7] Write unit tests for SEO metadata builder in `tests/unit/seo.test.ts`
  - **Spec Refs**: `FR-029`, `FR-030`, `SC-008`, `contracts/routes-and-seo.md` (Section 3)
  - **Depends on**: T015, T042
  - **Expected Outcome**: Vitest suite validating trailing-slash canonical normalization, absolute URL resolution against configured `site`, bidirectional `hreflang` (`es`, `en`, `xDefault` → `/es/...`), `og:locale` / `og:locale:alternate`, conditional `ogImage`, and omission of `canonicalUrl` & `alternates` when `noindex === true`.
  - **Verification**: Run `npx vitest run tests/unit/seo.test.ts` and confirm 100% pass.

- [ ] T047 [P] [US2] Write Astro Container API component tests for optional-field omissions, `<Image />` rendering, and empty states in `tests/unit/components.test.ts`
  - **Spec Refs**: `US1` (AC4, AC5), `US2` (AC2, AC3, AC4), `FR-005`, `FR-006`, `FR-009`, `FR-010`, `FR-032`, `SC-010`, `spec.md` (Edge Cases: Zero published projects), `data-model.md` (Section 2.3)
  - **Depends on**: T031, T032, T033, T034, T042
  - **Expected Outcome**: Vitest tests using `experimental_AstroContainer` verifying: (1) private project renders zero GitHub links/buttons; (2) project without `productionUrl` renders zero live demo links or placeholder buttons; (3) `ProjectCard` without `coverImage` renders minimalist fallback with zero `<img>` tags; (4) `ProjectScreenshots` with empty/undefined screenshots renders empty HTML; (5) positive rendering with a synthetic fixture image in `ProjectCard` and `ProjectScreenshots` emits optimized `<img>` with explicit `width`/`height`, localized `alt`, and optional `<figcaption>`; (6) empty-catalog rendering displays the localized empty-state notice cleanly.
  - **Verification**: Run `npx vitest run tests/unit/components.test.ts` and confirm 100% pass.

- [ ] T048 [P] [US4] Write E2E routing, bilingual switching, visual hierarchy, editorial integrity, and 404 tests in `tests/e2e/routing-i18n.spec.ts`
  - **Spec Refs**: `US1` (AC1–AC6), `US2`, `US4`, `FR-003`, `FR-018`–`FR-021`, `SC-003`, `SC-004`, `SC-010`, `quickstart.md` (Scenarios B & D)
  - **Depends on**: T021, T034, T035, T039, T043
  - **Expected Outcome**: Playwright tests asserting: `/` redirects to `/es/`; all 6 route patterns return `HTTP 200`; landing page DOM/visual order places `#projects` immediately after Hero and above `#about` and `#contact`; language switcher preserves exact route & project slug across `/es/` ↔ `/en/`, `/es/projects/` ↔ `/en/projects/`, and `/es/projects/<slug>/` ↔ `/en/projects/<slug>/`; `<html lang>` and UI labels switch completely; unknown and excluded slugs (`/es/projects/mythos-tcg/`, `/en/projects/isaac-wollok/`) return `HTTP 404` with bilingual recovery links and no single-locale Spanish nav chrome; *Similar Game* renders zero GitHub links while linking its Railway demo; *Palabras Encadenadas*, *BlockRent*, *K-NN*, and *Extraescolar* render zero live demo links.
  - **Verification**: Run `npm run build && npx playwright test tests/e2e/routing-i18n.spec.ts` and confirm 100% pass.

- [ ] T049 [P] [US5] Write E2E zero-FOUC theme, persistence, restricted-storage, and no-JS tests in `tests/e2e/theme.spec.ts`
  - **Spec Refs**: `US5` (AC1–AC4), `FR-022`–`FR-025`, `SC-005`, `quickstart.md` (Scenario C)
  - **Depends on**: T039, T043
  - **Expected Outcome**: Playwright tests asserting: fresh sessions with `colorScheme: 'dark'` and `'light'` apply matching `data-theme` before first paint (zero FOUC); toggling updates theme immediately and persists across page navigation, language switches, and reloads; OS `colorScheme` change updates theme live when no explicit override is saved; blocked `localStorage` (`SecurityError`) still toggles current page cleanly with zero uncaught console errors; `javaScriptEnabled: false` keeps all pages readable, navigable, and responsive to OS `prefers-color-scheme`, while cleanly hiding `[data-theme-toggle]`.
  - **Verification**: Run `npm run build && npx playwright test tests/e2e/theme.spec.ts` and confirm 100% pass.

- [ ] T050 [P] [US7] Write E2E WCAG 2.1 AA accessibility, keyboard navigation, and reduced-motion tests in `tests/e2e/accessibility.spec.ts`
  - **Spec Refs**: `US7` (AC2, AC5, AC6), `Constitution V`, `NFR-002`, `NFR-003`, `SC-006`, `quickstart.md` (Scenario E)
  - **Depends on**: T034, T035, T039, T043
  - **Expected Outcome**: Playwright + `@axe-core/playwright` suite auditing all published localized routes in **both Light and Dark themes** asserting 0 critical or serious WCAG 2.1 AA violations (including contrast), single `<h1>` and sequential heading hierarchy, keyboard-only Tab operability with visible focus indicators (skip link, nav, language switcher, theme toggle, project cards/links), and `reducedMotion: 'reduce'` resolving non-essential transitions to `0ms`.
  - **Verification**: Run `npm run build && npx playwright test tests/e2e/accessibility.spec.ts` and confirm 100% pass.

- [ ] T051 [P] [US7] Write E2E responsive layout verification tests across mobile, tablet, and desktop viewports in `tests/e2e/responsive.spec.ts`
  - **Spec Refs**: `US7` (AC1), `FR-028`, `SC-007`, `quickstart.md` (Scenario E)
  - **Depends on**: T034, T035, T039, T043
  - **Expected Outcome**: Playwright tests inspecting all published localized routes across `375x812` (mobile), `768x1024` (tablet), and `1280x800` (desktop) in both locales and themes, asserting zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`), visible/operable navigation, language switcher, and theme toggle, and clean wrapping of dense technology tag lists.
  - **Verification**: Run `npm run build && npx playwright test tests/e2e/responsive.spec.ts` and confirm 100% pass.

- [ ] T052 [P] [US7] Write E2E SEO, `noindex`, sitemap, `robots.txt`, and performance/asset efficiency tests in `tests/e2e/seo.spec.ts`
  - **Spec Refs**: `US7` (AC3, AC4), `FR-016`, `FR-029`–`FR-032`, `SC-008`, `SC-009`, `quickstart.md` (Scenario F)
  - **Depends on**: T040, T041, T043
  - **Expected Outcome**: Playwright tests asserting: unique localized `<title>` and `<meta name="description">` per indexed route, valid self-referencing canonical URL, bidirectional `hreflang` (`es`, `en`, `x-default`), Open Graph tags; `dist/index.html` and `dist/404.html` emit `<meta name="robots" content="noindex, nofollow">` with zero canonical/`hreflang` tags; `robots.txt` references `sitemap-index.xml`; sitemap lists 100% of published localized pages (16) and 0 excluded/unpublished/404/root routes; zero external runtime API requests on page load; explicit dimensions on any rendered `<img>` elements; and total client JS bundle under strict minimalist budget (`< 2 KB` uncompressed / `< 1 KB` gzipped).
  - **Verification**: Run `npm run build && npx playwright test tests/e2e/seo.spec.ts` and confirm 100% pass.

- [ ] T053 [US7] Run full local quality gate and static content-decoupling / no-runtime-curation audit via `npm run validate`
  - **Spec Refs**: `Constitution VIII`, `FR-015`, `FR-016`, `SC-001`–`SC-010`, `quickstart.md` (Sections 2 & 3)
  - **Depends on**: T044, T045, T046, T047, T048, T049, T050, T051, T052
  - **Expected Outcome**: Complete local quality gate (`npm run check`, `npm run test:unit`, `npm run build`, `npm run test:e2e`) passes with zero warnings/errors; static source audit confirms zero hardcoded project slugs or project-specific conditionals in `src/components/` and `src/pages/` (`SC-003`) and zero GitHub API calls or runtime repository-fetching code anywhere in `src/` (`FR-016`).
  - **Verification**: Run `npm run validate` (exit code `0`) and run source grep checks across `src/components/`, `src/pages/`, and `src/` confirming zero hardcoded slugs or `api.github.com` references.

**Checkpoint (Phase 7)**: Sitemap, `robots.txt`, per-page SEO, accessibility, responsive layout, performance/asset checks, decoupling/no-runtime-curation audit, and all Vitest & Playwright suites pass 100% locally.

---

## Phase 8: Deployment

**Purpose**: Automate CI validation in GitHub Actions, configure Vercel static hosting (`vercel.json` + native Git integration + `SITE_URL`), validate Preview Deployment on PR, execute Production Deployment on `main` (per developer release timing preference), and perform final live verification & Lighthouse/comprehension checks.

- [ ] T054 [P] Create GitHub Actions CI validation workflow in `.github/workflows/ci.yml`
  - **Spec Refs**: `Constitution VIII`, `plan.md` (CI/CD Strategy Section 1), `TD-008`
  - **Depends on**: T053
  - **Expected Outcome**: `.github/workflows/ci.yml` triggers on `pull_request` (targeting `main`) and `push` to `main` with concurrency cancellation (`group: ci-${{ github.ref }}`, `cancel-in-progress: true`); runs `actions/checkout@v4`, `actions/setup-node@v4` (Node 22, npm cache), `npm ci`, `npm run check`, `npm run test:unit`, `npm run build`, cached Chromium install (`npx playwright install --with-deps chromium`), `npm run test:e2e`, and uploads Playwright report/traces on failure only. Contains no custom Vercel deploy action.
  - **Verification**: Validate YAML syntax and workflow structure; confirm every step matches `quickstart.md` and `plan.md` CI/CD Strategy.

- [ ] T055 [P] Configure Vercel static routing and root edge redirect in `vercel.json`
  - **Spec Refs**: `FR-019`, `plan.md` (Routing Strategy & Vercel Configuration), `contracts/routes-and-seo.md` (Section 1)
  - **Depends on**: T012, T053
  - **Expected Outcome**: `vercel.json` defines `"trailingSlash": true` (matching Astro's `trailingSlash: 'always'`) and non-permanent edge redirect `redirects: [{ "source": "/", "destination": "/es/", "permanent": false }]` (`HTTP 307`), preserving pure static `dist/` hosting without `@astrojs/vercel`.
  - **Verification**: Validate JSON syntax (`node -e "JSON.parse(require('fs').readFileSync('vercel.json','utf8'))"`) and confirm exact match with `contracts/routes-and-seo.md`.

- [ ] T056 [MANUAL] Configure Vercel native Git integration, `SITE_URL` environment variable, and GitHub `main` branch protection
  - **Spec Refs**: `FR-030`, `FR-031`, `plan.md` (CI/CD Strategy Section 2 & Confirmed Deployment Decisions)
  - **Depends on**: T054, T055
  - **Expected Outcome**: GitHub repository is connected to Vercel via native Git integration (sole approved hosting platform; Framework Preset: `Astro`, Build Command: `npm run build`, Output Directory: `dist`, Production Branch: `main`, Preview Deployments enabled for PRs and non-production branches); Vercel Production environment sets `SITE_URL` to the actual production URL (initially the real `*.vercel.app` production URL, without inventing a custom domain, ready to switch cleanly to a custom domain later); GitHub branch protection on `main` requires the `ci.yml` status check to pass before merge.
  - **Verification**: Confirm Vercel project dashboard reflects `main` production branch, Preview Deployments enabled, `SITE_URL` configured for Production, and GitHub branch protection enforces `ci.yml`.

- [ ] T057 [MANUAL] Trigger and verify Vercel Preview Deployment on pull request
  - **Spec Refs**: `plan.md` (CI/CD Strategy Section 2), `SC-004`, `SC-005`, `SC-007`
  - **Depends on**: T056
  - **Expected Outcome**: Pull request targeting `main` triggers both GitHub Actions `ci.yml` (green) and an isolated Vercel Preview Deployment URL. Preview URL serves `/` → `/es/` (`307`), `/es/`, `/en/`, `/es/projects/`, `/en/projects/`, `/es/projects/<slug>/`, `/en/projects/<slug>/`, and custom `404.html` cleanly across desktop and mobile without theme flash or console errors, and emits the real Preview origin (via `VERCEL_URL`, not `localhost:4321`) in `<head>` and discovery files.
  - **Verification**: Confirm `ci.yml` check passes on the PR; open the Vercel Preview URL and verify root redirect, language switching on a project page, Light/Dark theme persistence across reload, non-localhost origin in `robots.txt`, and `HTTP 404` on `/es/projects/mythos-tcg/`.

- [ ] T058 [MANUAL] Execute Production Deployment on `main` and perform live HTTP/SEO/editorial verification
  - **Spec Refs**: `SC-002`–`SC-008`, `SC-010`, `plan.md` (CI/CD Strategy Section 2 & Visual Identity Deferral), `quickstart.md` (Scenarios B–F)
  - **Depends on**: T057
  - **Expected Outcome**: Once the developer decides to launch (either shipping functional minimalist v1 with neutral WCAG AA placeholder tokens first, or after merging the follow-up visual design feature), merging the approved PR into `main` triggers Vercel's automatic Production Deployment. Live production site passes HTTP/SEO/editorial verification: `HTTP 307` on `/` → `/es/`, all 16 localized public routes return `HTTP 200`, unknown/excluded slugs return `HTTP 404`, canonical/`hreflang`/`robots.txt`/`sitemap-index.xml` emit the exact Production `SITE_URL`, Light/Dark zero-FOUC theme works, zero private repo links appear on *Similar Game*, and zero broken demo links appear on undeployed/degraded projects.
  - **Verification**: Run live HTTP checks (`curl -I https://<production-url>/`, `curl https://<production-url>/robots.txt`, `curl https://<production-url>/sitemap-index.xml`) and inspect `<head>` canonical/`hreflang` tags on `/es/` and `/en/projects/football-token-marketplace/`.

- [ ] T059 [MANUAL] Run live Lighthouse / Core Web Vitals & `SC-001` comprehension walkthrough on Production
  - **Spec Refs**: `SC-001`, `SC-006`, `SC-008`, `SC-009`, `plan.md` (Testing & Quality Strategy)
  - **Depends on**: T058
  - **Expected Outcome**: Live production site passes measurable performance, accessibility, SEO, and usability checks: Lighthouse desktop LCP < 1.0s, mobile LCP < 1.5s, CLS ≤ 0.1, Accessibility ≥ 95 (0 critical/serious WCAG 2.1 AA violations), SEO ≥ 95, zero browser console errors, and manual walkthrough confirms a first-time visitor identifies the developer's role, locates the project catalog, and opens a project detail page in under 15 seconds on both desktop and mobile.
  - **Verification**: Run Lighthouse (mobile & desktop) against Production `/es/`, `/en/`, and `/es/projects/football-token-marketplace/`, record LCP/CLS/Accessibility/SEO scores, and complete the desktop/mobile `SC-001` walkthrough.

**Checkpoint (Phase 8)**: CI pipeline, Vercel Preview and Production deployments, `SITE_URL` SEO origin alignment, and final live performance/usability verification are complete and signed off.

---

## Dependencies & Execution Order

### Phase Dependencies

```text
Phase 1 (Project Foundation: T001–T005)
   │
   ▼
Phase 2 (Design System: T006–T008)
   │
   ▼
Phase 3 (Internationalization Core: T009–T015)
   │
   ▼
Phase 4 (Application Layout: T016–T021)
   │
   ▼
Phase 5 (Project System: T022–T035)
   │
   ▼
Phase 6 (Personal Sections: T036–T039)   [Note: T036 depends only on T022]
   │
   ▼
Phase 7 (Quality & Automated Tests: T040–T053)
   │
   ▼
Phase 8 (Deployment & Final Verification: T054–T059)
```

### User Story Traceability Summary

| User Story | Priority | Mapped Tasks | Independent Verification Gate |
|---|---|---|---|
| **Setup / Foundation** | Prerequisite | `T001`–`T007` | `npm run check` passes on Astro 5 + TypeScript strict + Tailwind v4 `@theme inline` tokens |
| **US1 — Discover Developer & Browse Project Catalog** | P1 (MVP) | `T033`, `T034`, `T037` | Landing hero + featured projects dominance immediately after hero + catalog cards & conditional links |
| **US2 — Evaluate Technical Depth on Project Pages** | P2 | `T031`, `T032`, `T035`, `T047` | All 12 localized detail pages with verified sections, conditional links & clean screenshot omission/rendering |
| **US3 — Curate Projects at Development Time** | P2 | `T022`–`T030`, `T044` *(Note: `FR-012` & `FR-013` were completed pre-implementation at development time in [research.md](./research.md) Part I and are never implemented at runtime per `FR-016`)* | Zod schema factory guardrails pass; 6 approved YAMLs published individually; 2 excluded absent; decoupled from UI |
| **US4 — Navigate Seamlessly in Spanish & English** | P3 | `T009`–`T015`, `T018`, `T019`, `T021`, `T045`, `T048` | `/` → `/es/` (`noindex`), 100% ES/EN dictionary parity, slug-preserving switcher, bilingual 404 |
| **US5 — Customize Visual Theme Without Flash** | P3 | `T008`, `T016`, `T020`, `T049` | Zero-FOUC cold loads (Light & Dark), persistence, live OS sync, blocked-storage & no-JS resilience |
| **US6 — Learn Background & Contact Developer** | P4 | `T036`, `T038`, `T039` | Verbatim `heroCopy`, concise verified `#about` & `#contact` sections without backend form or excluded claims |
| **US7 — Accessible, Responsive & Discoverable Pages** | P4 | `T017`, `T040`, `T041`, `T046`, `T050`–`T053` | WCAG 2.1 AA (Light & Dark), `375px`/`768px`/`1280px` zero overflow, SEO/sitemap/`robots.txt`, performance & decoupling audit |
| **Release / Deployment** | Final | `T042`, `T043`, `T054`–`T059` | GitHub Actions CI green, Vercel Preview & Production verified against live `SITE_URL` + Lighthouse targets |

---

## Parallel Execution Examples

Genuinely independent tasks (`[P]`) that can run concurrently within each phase:

```bash
# Phase 1 (after T001 completes):
T002 (astro.config.mjs) | T003 (tsconfig.json) | T005 (dirs + public/favicon.svg)
# Then T004 (package.json scripts & npm run check) after T002 & T003

# Phase 2 (after T006 completes):
T007 (src/styles/global.css) | T008 (src/scripts/theme.ts)

# Phase 3 (after T009 completes):
T010 (src/i18n/es.ts) | T011 (src/i18n/en.ts) | T012 (astro.config.mjs i18n + src/pages/index.astro)
# Then after T013 completes:
T014 (src/components/LanguageSwitcher.astro) | T015 (src/utils/seo.ts)

# Phase 4 (after Phase 3 completes):
T016 (ThemeToggle.astro) | T017 (SeoHead.astro) | T018 (Footer.astro)
# Then T019 (Header.astro) -> T020 (BaseLayout.astro) -> T021 (404.astro)

# Phase 5 (after T023 completes):
T024 (projects.ts) | T025..T030 (6 curated project YAMLs) | T031 (ProjectLinks.astro) | T032 (ProjectScreenshots.astro)
# Then after T033 completes:
T034 (src/pages/[lang]/projects/index.astro) | T035 (src/pages/[lang]/projects/[slug].astro)

# Phase 7 (test infrastructure & test authoring):
T042 (vitest.config.ts) | T043 (playwright.config.ts + fixtures.ts)
# After T042:
T044 (project-schema.test.ts) | T045 (i18n-parity.test.ts) | T046 (seo.test.ts) | T047 (components.test.ts)
# After T043 & T040/T041:
T048 (routing-i18n.spec.ts) | T049 (theme.spec.ts) | T050 (accessibility.spec.ts) | T051 (responsive.spec.ts) | T052 (seo.spec.ts)

# Phase 8 (after T053 completes):
T054 (.github/workflows/ci.yml) | T055 (vercel.json)
```

---

## Implementation Strategy

### Incremental Delivery & Suggested MVP Scope

1. **Foundation + Design System + i18n + Core Shell (Phases 1–4)**: Establishes Astro 5 SSG, strict TypeScript, Tailwind CSS v4 `@theme inline` semantic tokens, Light/Dark zero-FOUC theming, bilingual `es`/`en` dictionaries & explicit `noindex` root redirect, and shared semantic layout (zero rewrite churn).
2. **Core MVP Increment (Phase 5 + T036–T037 of Phase 6)**: Delivers the primary value of the portfolio (`US1`, `US2`, `US3`, `US4`, `US5`) — localized landing page (`/es/`, `/en/`) with verbatim Hero Copy and visually dominant Featured Projects showcase, full curated Project Catalog (`/es/projects/`, `/en/projects/`), and all 12 verified Individual Project Pages (`/es/projects/[slug]/`, `/en/projects/[slug]/`) backed by strict Zod Content Collections. **Stop and validate** with `npm run check && npm run build` and local `npm run preview` review.
3. **Complete Personal Sections (T038–T039 of Phase 6)**: Adds verified `#about` (with UNQ education, interests, and languages) and `#contact` (with both verified emails, GitHub, LinkedIn, and location) sections (`US6`).
4. **Full Quality Verification (Phase 7)**: Adds `@astrojs/sitemap`, `robots.txt`, Vitest unit/schema/Container suites, Playwright + `axe-core` E2E/WCAG 2.1 AA/responsive/theme/SEO verification, and static decoupling/no-runtime-curation checks (`US7`).
5. **Automated CI & Production Launch (Phase 8)**: Adds GitHub Actions CI, `vercel.json`, and `[MANUAL]` Vercel native Git integration, Preview validation, `main` Production launch, and live Lighthouse/comprehension verification.

---

## Notes & Pre-Publication Reminders

- **Zero Fabrication (`Constitution VI`)**: Never invent metrics, credentials, deployment URLs, or personal details. Keep `src/data/profile.ts` and `src/content/projects/*.yaml` strictly aligned with [research.md](./research.md).
- **Private Repository Protection**: *Similar Game* (`src/content/projects/similar-game.yaml`) MUST keep `repositoryVisibility: private`, omit `githubUrl`, and redact private repo names (`similar-core-api`, `similar-web-api`, `similar-web-app`), file paths, and internal Redis keys.
- **Development-Time Curation Only (`FR-016`)**: `FR-012` and `FR-013` are already completed offline in [research.md](./research.md) Part I; never add automated GitHub API calls or live repository analysis to the deployed application.
- **Pending Screenshots (`research.md` Section 4)**: Real screenshots remain pending developer capture and approval. Do not fabricate or mock visuals; `ProjectCard` and `ProjectScreenshots` handle omitted images cleanly until approved local captures are added under `src/assets/projects/<slug>/`.
- **Visual Design Deferral (`plan.md`)**: Phase 2 establishes neutral WCAG 2.1 AA placeholder tokens in `src/styles/tokens.css`; final visual design tokens will be applied in the dedicated design implementation feature without refactoring component markup.
- **No Unapproved Scope**: Do not introduce backend APIs, databases, CMS, auth, analytics, React/Vue/Svelte, `@astrojs/vercel`, `@astrojs/tailwind`, standalone `zod`, YAML parsers, or contact forms.

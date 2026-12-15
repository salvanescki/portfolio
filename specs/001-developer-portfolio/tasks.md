# Tasks: Personal Software Developer Portfolio

**Input**: Approved governance and design documents from `/specs/001-developer-portfolio/` and `/.specify/memory/`  
**Prerequisites**:
- [constitution.md](../../.specify/memory/constitution.md) *(Governance & non-negotiable principles)*
- [spec.md](./spec.md) *(Functional requirements `FR-001`–`FR-032`, `NFR-001`–`NFR-006`, user stories `US1`–`US7`, success criteria `SC-001`–`SC-010`)*
- [plan.md](./plan.md) *(Astro 5 SSG, Tailwind CSS v4, TypeScript strict, testing, CI/CD, Vercel deployment)*
- [data-model.md](./data-model.md) *(Schemas, field constraints, validation invariants, omission guarantees)*
- [contracts/routes-and-seo.md](./contracts/routes-and-seo.md) & [contracts/content-and-ui-contracts.md](./contracts/content-and-ui-contracts.md)
- [research.md](./research.md) *(Authoritative `F004` project curation decisions & verified developer profile)*
- [quickstart.md](./quickstart.md) *(Verification commands & end-to-end test scenarios)*

**Tests**: Included in Phase 7 per `Constitution VIII`, `plan.md`, and `quickstart.md` (Vitest unit/schema/i18n/Container tests + Playwright/`@axe-core/playwright` E2E, WCAG 2.1 AA, responsive, theme, and SEO suites).

**Organization**: Organized into 8 incremental, verifiable implementation phases matching the approved roadmap while preserving strict Spec-Kit checklist traceability (`[ID] [P?] [US#?] Description with file path`) to User Stories `US1`–`US7` and functional requirements `FR-001`–`FR-032`.

## Format: `- [ ] [TaskID] [P?] [Story?] Description with file path`

- **[P]**: Genuinely independent task (different files, no dependency on incomplete sibling tasks) safe for parallel execution.
- **[US#]**: Maps task to its User Story in [spec.md](./spec.md) (`US1`–`US7`). Omitted for purely foundational/setup or release/deployment tasks.
- Every task includes explicit **Spec Refs**, **Depends on**, **Expected Outcome**, and **Verification** criteria.

## Path Conventions

- Single Astro static project at repository root (`src/`, `public/`, `tests/`, `.github/workflows/`).
- No UI frameworks (React/Vue/Svelte), no backend/DB/CMS/auth/analytics, no `@astrojs/vercel`, no legacy `@astrojs/tailwind`.
- Visual identity note (`plan.md`): Final palette values, font family selection, and type/spacing scale are deferred to the dedicated design implementation feature behind the semantic CSS custom property contract in `src/styles/tokens.css`.

---

## Phase 1: Project Foundation

**Purpose**: Initialize Astro 5 (static output), strict TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), npm validation scripts, and the approved repository directory structure.

**⚠️ CRITICAL**: Must complete before any design system, layout, i18n, or feature work begins.

- [ ] T001 Initialize Astro 5 static project and install approved dependencies in `package.json` and `package-lock.json`
  - **Spec Refs**: `Constitution II`, `Constitution VII`, `NFR-005`, `plan.md` (Dependency Justification, `TD-001`, `TD-009`)
  - **Depends on**: None
  - **Expected Outcome**: `package.json` (ESM `"type": "module"`, Node 22 LTS baseline) and committed `package-lock.json` containing strictly the approved dependencies (`astro`, `tailwindcss`, `@tailwindcss/vite`, `@astrojs/sitemap`) and devDependencies (`typescript`, `@astrojs/check`, `vitest`, `@playwright/test`, `@axe-core/playwright`) with zero unapproved UI frameworks or third-party bloat.
  - **Verification**: Run `npm ci` and confirm exit code `0`; inspect `package.json` to confirm only approved packages are listed.

- [ ] T002 [P] Configure Astro 5 static output, Tailwind CSS v4 Vite plugin, and `SITE_URL` resolution in `astro.config.mjs`
  - **Spec Refs**: `Constitution II`, `TD-001`, `TD-002`, `plan.md` (Production Domain & `SITE_URL` Strategy)
  - **Depends on**: T001
  - **Expected Outcome**: `astro.config.mjs` sets `output: 'static'`, `build: { format: 'directory' }`, `trailingSlash: 'always'`, registers `@tailwindcss/vite` in `vite.plugins`, and sets `site` from `process.env.SITE_URL` with a local development fallback (`http://localhost:4321`) without inventing or hardcoding a custom production domain.
  - **Verification**: Run `npx astro info` and confirm Astro 5 static configuration loads without syntax or plugin errors.

- [ ] T003 [P] Configure strict TypeScript compiler settings in `tsconfig.json`
  - **Spec Refs**: `Constitution I` (`strict: true`), `TD-001`
  - **Depends on**: T001
  - **Expected Outcome**: `tsconfig.json` extends `astro/tsconfigs/strict`, enforces `strict: true` (preventing implicit `any`), and includes `.astro/types.d.ts`, `src/**/*`, and `tests/**/*`.
  - **Verification**: Run `npx tsc --noEmit` and confirm exit code `0`.

- [ ] T004 [P] Configure npm workflow and validation scripts in `package.json`
  - **Spec Refs**: `Constitution VIII`, `quickstart.md` (Section 2)
  - **Depends on**: T001
  - **Expected Outcome**: `package.json` defines `dev` (`astro dev`), `build` (`astro build`), `preview` (`astro preview`), `check` (`astro check && tsc --noEmit`), `test:unit` (`vitest run`), `test:e2e` (`playwright test`), and `validate` (`npm run check && npm run test:unit && npm run build && npm run test:e2e`).
  - **Verification**: Run `npm run check` and confirm both `astro check` and `tsc --noEmit` execute and exit `0`.

- [ ] T005 [P] Establish initial repository directory structure and minimalist favicon in `public/favicon.svg` and `src/`
  - **Spec Refs**: `Constitution I`, `plan.md` (Project Structure)
  - **Depends on**: T001
  - **Expected Outcome**: Approved directories (`src/assets/projects/`, `src/components/`, `src/content/projects/`, `src/data/`, `src/i18n/`, `src/layouts/`, `src/pages/[lang]/projects/`, `src/scripts/`, `src/styles/`, `src/utils/`, `tests/unit/`, `tests/e2e/`, `public/`) exist cleanly, and `public/favicon.svg` provides a sober minimalist SVG icon.
  - **Verification**: Verify directory tree matches `plan.md` Project Structure and run `npm run build` to confirm static build succeeds cleanly.

**Checkpoint (Phase 1)**: Astro 5 + TypeScript (`strict`) + Tailwind CSS v4 + validation scripts are initialized and `npm run check && npm run build` pass cleanly.

---

## Phase 2: Design System

**Purpose**: Define the semantic typography and Light/Dark color token contract, Tailwind CSS v4 `@theme` integration, responsive layout & accessibility conventions, minimal reusable CSS primitives, and the client-side Light/Dark theme switching mechanism (`US5`).

**Note**: Per `plan.md` and `contracts/content-and-ui-contracts.md`, final brand palette and font choices remain intentionally deferred to the design feature; this phase uses neutral, WCAG 2.1 AA-compliant placeholder values behind semantic custom properties.

- [ ] T006 Define semantic typography, motion, and Light/Dark color tokens in `src/styles/tokens.css`
  - **Spec Refs**: `Constitution III`, `Constitution V`, `FR-022`, `FR-024`, `NFR-001`, `NFR-003`, `contracts/content-and-ui-contracts.md` (Section 4)
  - **Depends on**: T002, T005
  - **Expected Outcome**: `src/styles/tokens.css` defines all contract tokens (`--color-bg`, `--color-surface`, `--color-surface-subtle`, `--color-text`, `--color-text-muted`, `--color-border`, `--color-border-strong`, `--color-accent`, `--color-accent-contrast`, `--color-focus-ring`, `--font-sans`, `--font-mono`, `--transition-fast`) with neutral WCAG 2.1 AA-compliant placeholder values (≥ 4.5:1 normal text, ≥ 3:1 large text and UI components) across `:root` (Light default, `color-scheme: light`), `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }` (zero-JS OS dark-mode support), `:root[data-theme="dark"]`, and `:root[data-theme="light"]`.
  - **Verification**: Verify all 13 contract CSS custom properties are defined in both Light and Dark blocks, calculate/check foreground-background contrast ratios meet ≥ 4.5:1 (`--color-text` and `--color-text-muted` on `--color-bg`/`--color-surface`) and ≥ 3:1 (`--color-border-strong`, `--color-focus-ring`), and confirm `npm run build` compiles CSS cleanly.

- [ ] T007 [P] Configure Tailwind CSS v4 `@theme` mappings, responsive conventions, reduced-motion rules, and minimal UI primitives in `src/styles/global.css`
  - **Spec Refs**: `Constitution I`, `Constitution III`, `Constitution V`, `FR-028`, `NFR-001`, `NFR-003`, `TD-002`
  - **Depends on**: T006
  - **Expected Outcome**: `src/styles/global.css` imports `"tailwindcss"` and `"./tokens.css"`, maps semantic CSS variables via `@theme` (`--color-bg`, `--color-surface`, `--color-surface-subtle`, `--color-text`, `--color-muted`, `--color-border`, `--color-border-strong`, `--color-accent`, `--color-accent-contrast`, `--color-focus-ring`, `--font-sans`, `--font-mono`), establishes base typography hierarchy, global `:focus-visible` outlines, skip-to-content styling, responsive container/spacing conventions (clean mobile `375px`, tablet `768px`, desktop `1280px+` without horizontal overflow), lean reusable CSS primitives (technology tags, action links/buttons, card surface styling — avoiding unnecessary single-use component wrappers), and `@media (prefers-reduced-motion: reduce)` setting `--transition-fast: 0ms` and disabling smooth scrolling/animations.
  - **Verification**: Run `npm run check && npm run build` and confirm compiled CSS in `dist/_astro/` includes `@theme` utilities, `:focus-visible` rules, and `prefers-reduced-motion` overrides with zero Tailwind CSS v4 warnings.

- [ ] T008 [P] [US5] Implement client-side theme toggle and live OS preference synchronization script in `src/scripts/theme.ts`
  - **Spec Refs**: `US5` (AC2, AC3, AC4), `FR-023`, `FR-024`, `FR-025`, `FR-032`, `data-model.md` (Section 5), `TD-006`
  - **Depends on**: T003, T006
  - **Expected Outcome**: Minimal vanilla TypeScript module (`< 1 KB` bundled) exporting theme state helpers using storage key `'theme'` (`'light' | 'dark'`, ignoring invalid values), guarding all `localStorage` access inside `try { ... } catch {}` (resilient under strict privacy/blocked storage), toggling `document.documentElement.dataset.theme` and `style.colorScheme`, syncing button `aria-pressed` and localized `aria-label`, and subscribing to `window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)` to adapt live ONLY when no explicit user override is saved in storage.
  - **Verification**: Run `npm run check` to verify strict TypeScript compliance (zero `any` or suppressions) and confirm zero external dependencies are imported.

- [ ] T009 [US5] Create accessible keyboard-operable theme toggle component in `src/components/ThemeToggle.astro`
  - **Spec Refs**: `US5` (AC2), `FR-023`, `NFR-002`, `NFR-003`, `contracts/content-and-ui-contracts.md` (Section 3)
  - **Depends on**: T007, T008
  - **Expected Outcome**: `src/components/ThemeToggle.astro` renders a native `<button type="button">` with typed label props (`toggleLabel`, `switchToDark`, `switchToLight`), `data-theme-toggle` hook wired to `src/scripts/theme.ts`, `aria-pressed`, visible keyboard focus indicator, minimalist inline SVG icon (`aria-hidden="true"`), and non-blocking graceful behavior when JavaScript is disabled.
  - **Verification**: Run `npm run check` and inspect markup to confirm native `<button>`, valid ARIA attributes, and zero third-party icon dependencies.

**Checkpoint (Phase 2)**: Semantic CSS token architecture, Tailwind v4 `@theme` utilities, responsive/a11y base conventions, and Light/Dark theme toggle logic compile cleanly and satisfy `Constitution III` & `V`.

---

## Phase 3: Application Layout

**Purpose**: Build the shared, non-duplicated application layout shell (`BaseLayout`, `SeoHead`, `Header` with responsive navigation, `Footer`, and bilingual custom `404.astro`) with semantic HTML landmarks and synchronous pre-paint zero-FOUC theme initialization.

- [ ] T010 [P] Create shared SEO head component in `src/components/SeoHead.astro`
  - **Spec Refs**: `FR-029`, `FR-030`, `data-model.md` (Section 6), `contracts/routes-and-seo.md` (Section 3)
  - **Depends on**: T003, T005
  - **Expected Outcome**: `src/components/SeoHead.astro` accepts typed `PageSeoMetadata` (`locale`, `title`, `description`, `canonicalUrl`, `alternates: { es, en, xDefault }`, `ogType: 'website' | 'article'`, optional `ogImage: { url, alt }`, optional `noindex`) and emits `<title>`, `<meta name="description">`, `<link rel="canonical">`, bidirectional `<link rel="alternate" hreflang="es" | "en" | "x-default">`, Open Graph tags (`og:type`, `og:title`, `og:description`, `og:url`, `og:locale`, `og:locale:alternate`, conditional `og:image` + `og:image:alt` only when defined), and conditional `<meta name="robots" content="noindex, nofollow">` only when `noindex === true`.
  - **Verification**: Run `npm run check` and verify strict prop typing and absence of empty `og:image` tags when `ogImage` is omitted.

- [ ] T011 [P] Create minimal landmark footer component in `src/components/Footer.astro`
  - **Spec Refs**: `Constitution III`, `NFR-001`, `NFR-002`, `contracts/content-and-ui-contracts.md` (Section 3)
  - **Depends on**: T007
  - **Expected Outcome**: `src/components/Footer.astro` renders a semantic `<footer>` landmark with localized copyright text and essential external profile links passed via typed props, with restrained spacing and clean mobile-to-desktop wrapping.
  - **Verification**: Run `npm run check` and inspect markup to confirm semantic `<footer>` landmark and accessible link semantics (`rel="noopener noreferrer"` on external targets).

- [ ] T012 [P] Create responsive header and navigation component in `src/components/Header.astro`
  - **Spec Refs**: `FR-003`, `FR-028`, `NFR-002`, `NFR-003`, `contracts/content-and-ui-contracts.md` (Section 3)
  - **Depends on**: T007, T009
  - **Expected Outcome**: `src/components/Header.astro` renders a semantic `<header>` containing the developer brand home link, primary `<nav aria-label="...">` with links (`Projects`, `About`, `Contact`), a dedicated slot/prop mount for the language switcher, and `ThemeToggle`. Navigation adapts cleanly across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) viewports without JS-dependent menu frameworks, horizontal overflow, or clipped interactive targets.
  - **Verification**: Run `npm run check` and confirm semantic `<header>` + `<nav>`, keyboard-focusable links/controls, and responsive Tailwind flex/wrap layout classes.

- [ ] T013 Create main layout shell with inline zero-FOUC theme initialization in `src/layouts/BaseLayout.astro`
  - **Spec Refs**: `US5` (AC1, AC3), `FR-024`, `FR-025`, `NFR-002`, `NFR-003`, `SC-005`, `TD-006`
  - **Depends on**: T007, T010, T011, T012
  - **Expected Outcome**: `src/layouts/BaseLayout.astro` outputs `<!doctype html>`, `<html lang={locale}>`, `<head>` starting with charset/viewport/favicon and a synchronous blocking `<script is:inline>` before stylesheets (reading `localStorage.getItem('theme')` inside `try/catch`, falling back to `matchMedia('(prefers-color-scheme: dark)').matches`, applying `document.documentElement.dataset.theme` and `style.colorScheme`), followed by `SeoHead`, `src/styles/global.css`, accessible skip-to-content link targeting `#main-content`, `Header`, `<main id="main-content"><slot /></main>`, and `Footer`.
  - **Verification**: Run `npm run check` and verify the inline theme script sits in `<head>` prior to body paint and guards `localStorage` with `try/catch`.

- [ ] T014 Create custom bilingual 404 error page in `src/pages/404.astro`
  - **Spec Refs**: `spec.md` (Edge Cases: Rejected or non-existent project URLs), `contracts/routes-and-seo.md` (Section 5)
  - **Depends on**: T013
  - **Expected Outcome**: `src/pages/404.astro` builds `dist/404.html` with `noindex: true`, clear Spanish and English error headings/messages, direct no-JS recovery links to `/es/`, `/en/`, `/es/projects/`, and `/en/projects/`, and minimal progressive enhancement emphasizing the English section first when `window.location.pathname.startsWith('/en/')`.
  - **Verification**: Run `npm run build` and verify `dist/404.html` is generated with `<meta name="robots" content="noindex, nofollow">` and valid links to `/es/` and `/en/`.

**Checkpoint (Phase 3)**: Shared document shell (`BaseLayout`, `SeoHead`, `Header`, `Footer`, `404.astro`) builds cleanly with semantic landmarks, responsive header layout, and zero-FOUC inline theme script.

---

## Phase 4: Internationalization (User Story 4 - Navigate Seamlessly in Spanish and English)

**Goal**: Deliver complete bilingual (`es` / `en`) routing, centralized strictly typed UI dictionaries, a native no-JS-safe language selector preserving page/project-slug context with graceful fallback, language-aware navigation, and per-language SEO metadata utilities.

**Independent Test**: Verify `/` redirects to `/es/`, dictionaries enforce 100% ES/EN key parity at compile time, switching languages preserves route and project slug context (and falls back gracefully when target translation is flagged absent), and every route receives accurate localized metadata and bidirectional `hreflang` URLs.

- [ ] T015 [US4] Define locale configuration and canonical `UiDictionary` interface in `src/i18n/config.ts` and `src/i18n/types.ts`
  - **Spec Refs**: `Constitution IV`, `FR-018`, `FR-019`, `FR-021`, `data-model.md` (Section 1 & Section 4), `TD-005`
  - **Depends on**: T003, T005
  - **Expected Outcome**: `src/i18n/config.ts` exports `LOCALES = ['es', 'en'] as const`, `Locale`, `DEFAULT_LOCALE = 'es'`, and `isLocale()` type guard; `src/i18n/types.ts` exports strict `UiDictionary` covering all namespaces (`site`, `nav`, `hero`, `projects` including `status.active | completed | archived | prototype`, `about`, `contact`, `languageSwitcher`, `theme`, `footer`, `notFound`).
  - **Verification**: Run `npm run check` and confirm exported types compile cleanly under `strict: true`.

- [ ] T016 [P] [US4] Author complete Spanish UI translation dictionary in `src/i18n/es.ts`
  - **Spec Refs**: `US4` (AC3), `FR-021`, `Constitution IV`, `data-model.md` (Section 4)
  - **Depends on**: T015
  - **Expected Outcome**: `src/i18n/es.ts` implements all `UiDictionary` keys using `satisfies UiDictionary` with sober, professional Spanish copy and accessibility labels (`ariaLabel`, `skipToContent`, `switchToEn`, `switchToDark`, `switchToLight`, empty-state notice, 404 copy).
  - **Verification**: Run `npm run check` and confirm zero missing keys or empty strings.

- [ ] T017 [P] [US4] Author complete English UI translation dictionary in `src/i18n/en.ts`
  - **Spec Refs**: `US4` (AC3), `FR-021`, `Constitution IV`, `data-model.md` (Section 4)
  - **Depends on**: T015
  - **Expected Outcome**: `src/i18n/en.ts` implements all `UiDictionary` keys using `satisfies UiDictionary` with exact structural parity to `src/i18n/es.ts`, natural English copy, and accessibility labels.
  - **Verification**: Run `npm run check` and confirm zero missing keys or empty strings.

- [ ] T018 [P] [US4] Configure Astro built-in i18n routing and root `/` → `/es/` redirect in `astro.config.mjs`
  - **Spec Refs**: `US4` (AC1), `FR-018`, `FR-019`, `TD-004`, `contracts/routes-and-seo.md` (Section 1)
  - **Depends on**: T002, T015
  - **Expected Outcome**: `astro.config.mjs` adds `i18n: { defaultLocale: 'es', locales: ['es', 'en'], routing: { prefixDefaultLocale: true, redirectToDefaultLocale: true } }`, ensuring static builds generate `dist/index.html` redirecting `/` to `/es/`.
  - **Verification**: Run `npm run build` and verify `dist/index.html` contains a redirect targeting `/es/`.

- [ ] T019 [US4] Implement dictionary lookup and route-preserving URL utilities in `src/i18n/utils.ts`
  - **Spec Refs**: `US4` (AC2, AC4), `FR-020`, `FR-021`, `contracts/routes-and-seo.md` (Section 2), `TD-005`
  - **Depends on**: T016, T017
  - **Expected Outcome**: `src/i18n/utils.ts` exports `getDictionary(locale)`, `getOtherLocale(locale)`, `getLocalizedPath(locale, path)` (normalizing trailing slashes while preserving `#hash` anchors), and `getAlternateUrl(currentPath, targetLocale, options?: { targetExists?: boolean })` mapping `/es/` ↔ `/en/`, `/es/projects/` ↔ `/en/projects/`, `/es/projects/<slug>/` ↔ `/en/projects/<slug>/`, and falling back gracefully to `/<targetLocale>/projects/` (for project routes) or `/<targetLocale>/` when `targetExists === false`.
  - **Verification**: Run `npm run check` and verify edge-case handling for paths with/without trailing slashes and missing target translations.

- [ ] T020 [P] [US4] Create native anchor language selector component in `src/components/LanguageSwitcher.astro`
  - **Spec Refs**: `US4` (AC2), `FR-020`, `NFR-002`, `NFR-003`, `contracts/routes-and-seo.md` (Section 2)
  - **Depends on**: T019
  - **Expected Outcome**: `src/components/LanguageSwitcher.astro` renders an accessible native `<a href={targetUrl} hreflang={targetLocale} lang={targetLocale} aria-label={...}>` (zero JavaScript required) allowing visitors to switch between Spanish and English directly on any page.
  - **Verification**: Run `npm run check` and inspect markup to confirm native `<a>` with `hreflang`, `lang`, localized `aria-label`, and visible focus state.

- [ ] T021 [P] [US4] Implement per-language SEO metadata builder utility in `src/utils/seo.ts`
  - **Spec Refs**: `FR-029`, `FR-030`, `SC-008`, `data-model.md` (Section 6), `contracts/routes-and-seo.md` (Section 3)
  - **Depends on**: T010, T019
  - **Expected Outcome**: `src/utils/seo.ts` exports `buildPageSeo(...)` generating normalized trailing-slash `canonicalUrl` resolved against `site`, absolute bidirectional `alternates` (`es`, `en`, and `xDefault` pointing to `/es/...`), `og:locale` (`es_ES` / `en_US`) and `og:locale:alternate`, unique localized `title`/`description`, `ogType`, optional `ogImage`, and optional `noindex`.
  - **Verification**: Run `npm run check` and confirm strict typing against `PageSeoMetadata`.

- [ ] T022 [US4] Wire centralized i18n dictionaries and language-aware navigation into `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/ThemeToggle.astro`, `src/layouts/BaseLayout.astro`, and `src/pages/404.astro`
  - **Spec Refs**: `Constitution IV`, `US4` (AC2, AC3), `FR-020`, `FR-021`, `contracts/content-and-ui-contracts.md` (Section 1)
  - **Depends on**: T013, T014, T019, T020
  - **Expected Outcome**: All shared layout components accept `locale: Locale` and consume `getDictionary(locale)`, `getLocalizedPath()`, and `LanguageSwitcher` (with `alternatePaths` override support in `BaseLayout.astro`). Navigation links resolve to `/<locale>/projects/`, `/<locale>/#about`, and `/<locale>/#contact`, with zero hardcoded UI strings remaining in presentation components.
  - **Verification**: Run `npm run check && npm run build` and audit `src/components/` and `src/layouts/` to verify zero hardcoded Spanish/English UI copy.

**Checkpoint (Phase 4)**: Bilingual routing config, strictly typed `es`/`en` dictionaries, context-preserving `LanguageSwitcher`, language-aware navigation, and per-language SEO builders are integrated and compile cleanly.

---

## Phase 5: Project System (User Stories 1, 2 & 3 - Content Collections, Catalog, Cards, Detail Pages, Links & Screenshots)

**Goal**: Implement Astro 5 Content Collections with strict Zod validation guardrails (`US3`), publish the 6 developer-approved curated bilingual YAML entries (`Constitution VI`), build reusable project cards and the localized project catalog (`US1`), and deliver evidence-based individual project detail pages with conditional GitHub/production links and optional optimized screenshots (`US2`).

**Independent Test**: Run `npm run check && npm run build` to verify Zod schema enforcement, inspect `/es/projects/`, `/en/projects/`, and all 12 `/<lang>/projects/<slug>/` pages for exact approved copy, conditional link omissions (*Similar Game* private repo, undeployed/degraded demos), clean visual fallbacks, and complete absence of excluded projects (*MythosTCG*, *The Binding of Isaac in Wollok*).

- [ ] T023 [US3] Define shared Zod project and profile validation schemas in `src/utils/schemas.ts`
  - **Spec Refs**: `US3`, `FR-015`, `FR-017`, `Constitution VI`, `SC-010`, `data-model.md` (Sections 1, 2.1, 2.2, 3)
  - **Depends on**: T003, T015
  - **Expected Outcome**: `src/utils/schemas.ts` exports reusable Zod schemas (shared by `src/content.config.ts` and Vitest) enforcing verbatim `data-model.md` constraints:
    - `localizedStringSchema`: `{ es: string; en: string }`, both non-empty after `.trim()`.
    - `localizedStringListSchema`: `{ es: string[]; en: string[] }`, each containing ≥ 1 non-empty trimmed string.
    - `slugSchema`: lowercase kebab-case matching `^[a-z0-9]+(?:-[a-z0-9]+)*$`.
    - `projectStatusSchema`: enum `'active' | 'completed' | 'archived' | 'prototype'` (optional).
    - `repositoryVisibilitySchema`: enum `'public' | 'private'`.
    - `projectBaseSchema` using `.strict()` with: `published: boolean` (default `false`), `featured: boolean` (default `false`), `order: number` (int ≥ 1), optional `status`, `name`, `shortDescription`, `description`, `problem`, optional `role`, `technologies: string[]` (min 1 non-empty trimmed item), `features`, `architecture`, `technicalDecisions`, `repositoryVisibility`, optional `githubUrl`, optional `productionUrl`, optional `demoNote`.
    - `.superRefine()` cross-field invariants: (1) if `repositoryVisibility === 'public'`, `githubUrl` MUST be defined and match `^https://github\.com/[^/]+/[^/]+/?$`; (2) if `repositoryVisibility === 'private'`, `githubUrl` MUST be `undefined`; (3) if `productionUrl` is defined, it MUST be a valid `https://` URL; (4) if `demoNote` is defined, `productionUrl` MUST also be defined.
    - `developerProfileSchema`: `name`, `roleTitle`, `headline`, `shortBio`, `about: { intro, education, interests, languages? }`, `contact: { emails (≥ 1 valid emails), githubUrl (https://), linkedinUrl (https://), location? }`.
  - **Verification**: Run `npm run check` and confirm schemas export cleanly with inferred TypeScript types (`ProjectData`, `DeveloperProfile`).

- [ ] T024 [US3] Configure Astro 5 Content Layer `projects` collection in `src/content.config.ts`
  - **Spec Refs**: `US3`, `Constitution II`, `FR-015`, `FR-017`, `TD-003`, `data-model.md` (Section 2)
  - **Depends on**: T023
  - **Expected Outcome**: `src/content.config.ts` defines the `projects` collection using `glob({ pattern: '**/*.yaml', base: './src/content/projects' })` and `schema: ({ image }) => ...` extending `src/utils/schemas.ts` with Astro `image()` validation for optional `coverImage: { image: image(), alt: localizedStringSchema }` and optional `screenshots: Array<{ image: image(), alt: localizedStringSchema, caption?: localizedStringSchema }>`, preserving `.strict()` and `.superRefine()` invariants.
  - **Verification**: Run `npx astro sync && npm run check` and confirm `.astro/types.d.ts` generates typed `projects` collection definitions.

- [ ] T025 [P] [US3] Implement project query and publication-gate helpers in `src/utils/projects.ts`
  - **Spec Refs**: `US3` (AC3, AC4), `FR-004`, `FR-014`, `FR-015`, `contracts/content-and-ui-contracts.md` (Section 1)
  - **Depends on**: T024
  - **Expected Outcome**: `src/utils/projects.ts` wraps `getCollection('projects')` and exports `getPublishedProjects()` (`entry.data.published === true`, sorted by `order` ascending), `getFeaturedProjects()` (`published === true && featured === true`, sorted by `order` ascending), and `getProjectBySlug(slug)` (returns published entry matching `entry.id === slug` or `undefined`).
  - **Verification**: Run `npm run check` and verify return types and deterministic ascending sort order.

- [ ] T026 [P] [US3] Author approved bilingual YAML entries for flagship projects in `src/content/projects/football-token-marketplace.yaml`, `src/content/projects/blockrent.yaml`, and `src/content/projects/similar-game.yaml`
  - **Spec Refs**: `Constitution VI`, `US2` (AC5), `US3` (AC3), `FR-010`, `FR-011`, `FR-014`, `data-model.md` (Section 2.4), `research.md` (Part I)
  - **Depends on**: T024
  - **Expected Outcome**: Three strictly verified bilingual YAML records (`published: true`, `featured: true`, `order: 1..3`) faithfully reflecting `research.md` Part I:
    - `football-token-marketplace.yaml`: `repositoryVisibility: public`, `githubUrl: "https://github.com/salvanescki/dapps2026GrupoQ"`, `productionUrl: "https://dapps2026-grupo-q.vercel.app/"`, localized `demoNote` stating visitors may register their own account (zero invented credentials or preconfigured demo accounts), approved role summary without unsupported sole-ownership claims.
    - `blockrent.yaml`: `repositoryVisibility: public`, `githubUrl: "https://github.com/CrisIanBech/unq-blockchain"`, NO `productionUrl`, approved role summary (`"Integración backend/frontend y servicios Web3."` + EN equivalent).
    - `similar-game.yaml`: `repositoryVisibility: private`, **NO `githubUrl`** (zero private URLs or non-public internals exposed), `productionUrl: "https://similar-web-app-production.up.railway.app/"`, optional localized cold-start `demoNote`, role strictly scoped to core NLP/parallel/Redis pipeline without claiming `similar-web-api`/`similar-web-app` authorship.
    - `coverImage` and `screenshots` omitted until developer approves real captures.
  - **Verification**: Run `npx astro sync && npm run check` to verify Astro Content Layer Zod parsing passes with zero errors; inspect `similar-game.yaml` to confirm zero GitHub/private repo URLs.

- [ ] T027 [P] [US3] Author approved bilingual YAML entries for supporting projects in `src/content/projects/knn-mnist.yaml`, `src/content/projects/palabras-encadenadas.yaml`, and `src/content/projects/extraescolar.yaml`
  - **Spec Refs**: `Constitution VI`, `US2` (AC5), `US3` (AC3), `FR-010`, `FR-011`, `FR-014`, `data-model.md` (Section 2.4), `research.md` (Part I)
  - **Depends on**: T024
  - **Expected Outcome**: Three strictly verified bilingual YAML records (`published: true`, `order: 4..6`) faithfully reflecting `research.md` Part I:
    - `knn-mnist.yaml` (`order: 4`, `featured: true`): `repositoryVisibility: public`, `githubUrl: "https://github.com/salvanescki/tpProgConcurrente"`, NO `productionUrl`, approved role summary (`"Concurrencia, estructuras de datos y algoritmo K-NN."` + EN equivalent), zero unverified `Informe.pdf` benchmark metrics.
    - `palabras-encadenadas.yaml` (`order: 5`, `featured: false`): `repositoryVisibility: public`, `githubUrl: "https://github.com/salvanescki/unq-ui-nicolas-salvanescki-trabajo-final"`, **NO `productionUrl`** (preserving `HTTP 402 DEPLOYMENT_DISABLED` exclusion without claiming fix or inventing demo), framed accurately as 100% solo project.
    - `extraescolar.yaml` (`order: 6`, `featured: false`): `repositoryVisibility: public`, `githubUrl: "https://github.com/sd-extraescolar/extraescolar-web-app"`, NO `productionUrl`, Nerdearla Vibeathon 2025 framing + code-verified stats/metrics dashboard contribution only (no attendance/OAuth/unavailable backend claims, no live email notification claims).
    - Confirm zero YAML files exist for excluded projects (*MythosTCG*, *The Binding of Isaac in Wollok*).
  - **Verification**: Run `npx astro sync && npm run check` and confirm `ls src/content/projects/` lists strictly the 6 approved YAML files.

- [ ] T028 [P] [US2] Create conditional GitHub and verified live-demo links component in `src/components/ProjectLinks.astro`
  - **Spec Refs**: `US1` (AC3, AC4, AC5), `US2` (AC4), `FR-005`, `FR-006`, `FR-010`, `data-model.md` (Section 2.3), `contracts/content-and-ui-contracts.md` (Section 3)
  - **Depends on**: T019, T023
  - **Expected Outcome**: `src/components/ProjectLinks.astro` renders a verified public GitHub repository link ONLY when `repositoryVisibility === 'public' && Boolean(githubUrl)`, renders a verified Live Demo link ONLY when `Boolean(productionUrl)`, and renders localized `demoNote` ONLY when both `productionUrl` and `demoNote` are provided. Emits zero disabled buttons, zero placeholders, and zero private-repo wording; uses `target="_blank" rel="noopener noreferrer"` and localized accessible labels.
  - **Verification**: Run `npm run check` and verify conditional branches handle all 4 combinations (`public+demo`, `public-only`, `private+demo`, `private-only`) cleanly.

- [ ] T029 [P] [US2] Create optional optimized project screenshots gallery component in `src/components/ProjectScreenshots.astro`
  - **Spec Refs**: `US2` (AC2, AC3), `FR-009`, `FR-032`, `NFR-002`, `NFR-004`, `data-model.md` (Section 2.3), `research.md` (Section 4)
  - **Depends on**: T007, T019, T024
  - **Expected Outcome**: `src/components/ProjectScreenshots.astro` accepts `screenshots` and `locale`; when `screenshots` is undefined or empty, renders nothing (omitting section, heading, and containers cleanly per `FR-009`). When developer-approved local screenshots under `src/assets/projects/<slug>/` are provided, renders responsive `<figure>` items using Astro's `<Image />` (optimized modern formats, explicit width/height preventing CLS, `loading="lazy"`) with meaningful localized `alt` and optional localized `<figcaption>`.
  - **Verification**: Run `npm run check` and verify empty/undefined `screenshots` returns no HTML output and non-empty lists use `astro:assets` `<Image />`.

- [ ] T030 [US1] Create reusable project card component in `src/components/ProjectCard.astro`
  - **Spec Refs**: `US1` (AC3, AC4, AC5), `FR-005`, `FR-006`, `FR-028`, `NFR-001`, `data-model.md` (Section 2.3), `contracts/content-and-ui-contracts.md` (Section 3)
  - **Depends on**: T007, T019, T025, T028
  - **Expected Outcome**: `src/components/ProjectCard.astro` renders semantic `<article>` card displaying localized project name, localized `shortDescription`, optional localized `status` badge (omitted cleanly if absent), Astro `<Image />` `coverImage` with localized `alt` OR a sober minimalist typographic/geometric visual fallback (zero broken `<img>` tags, zero CLS) when `coverImage` is absent, wrapped `technologies` tags (handling dense tag lists without container overflow), `ProjectLinks` (compact mode), and clear navigation link to `/<locale>/projects/<slug>/`.
  - **Verification**: Run `npm run check` and inspect markup for clean optional omissions, semantic structure, and text/tag wrapping classes.

- [ ] T031 [P] [US1] Build localized project catalog page in `src/pages/[lang]/projects/index.astro`
  - **Spec Refs**: `US1` (AC3–AC6), `FR-004`, `FR-005`, `FR-006`, `FR-018`, `spec.md` (Edge Cases: Zero published projects), `contracts/routes-and-seo.md` (Section 1)
  - **Depends on**: T021, T022, T025, T026, T027, T030
  - **Expected Outcome**: `src/pages/[lang]/projects/index.astro` generates `/es/projects/` and `/en/projects/` via `getStaticPaths()`, reads active locale explicitly from `Astro.params.lang`, queries `getPublishedProjects()`, renders a single `<h1>` and responsive multi-column grid of `ProjectCard` items (or a clean localized empty-state message when zero projects are published), and passes unique localized SEO metadata (`ogType: 'website'`) to `BaseLayout`.
  - **Verification**: Run `npm run build` and verify `dist/es/projects/index.html` and `dist/en/projects/index.html` list all 6 approved projects and 0 excluded projects.

- [ ] T032 [P] [US2] Build localized individual project detail page in `src/pages/[lang]/projects/[slug].astro`
  - **Spec Refs**: `US2` (AC1–AC5), `FR-007`, `FR-008`, `FR-009`, `FR-010`, `FR-011`, `FR-020`, `contracts/routes-and-seo.md` (Sections 1–3)
  - **Depends on**: T021, T022, T025, T026, T027, T028, T029
  - **Expected Outcome**: `src/pages/[lang]/projects/[slug].astro` generates `/es/projects/<slug>/` and `/en/projects/<slug>/` strictly from `getPublishedProjects()` (`getStaticPaths()`). Displays back-to-catalog link, single `<h1>` project name, optional `status`, `ProjectLinks` (with optional `demoNote`), localized `description`, `problem`, optional `role` section (omitted cleanly when absent), `features` list, `technologies` stack, `architecture`, `technicalDecisions` list, and optional `ProjectScreenshots` (omitted when empty). Passes unique `ogType: 'article'` SEO metadata and slug-preserving `LanguageSwitcher` URLs to `BaseLayout`.
  - **Verification**: Run `npm run build` and verify all 12 static detail pages exist in `dist/{es,en}/projects/<slug>/index.html`, *Similar Game* has zero GitHub links, *Palabras Encadenadas*/*BlockRent*/*K-NN*/*Extraescolar* have zero live demo links, and excluded slugs generate no files.

**Checkpoint (Phase 5)**: Complete Content Collection pipeline, all 6 curated approved project YAML records, catalog pages (`/es/projects/`, `/en/projects/`), and all 12 individual project detail pages build cleanly and pass `npm run check && npm run build`.

---

## Phase 6: Personal Sections (User Stories 1 & 6 - Landing Page, About & Contact)

**Goal**: Populate verified bilingual developer profile data (`Constitution VI`) and build the localized landing pages (`/es/`, `/en/`) featuring a concise professional hero, visually dominant curated project showcase (`US1`), concise subordinate `#about` section, and direct no-form `#contact` section (`US6`).

**Independent Test**: Open `/es/` and `/en/` in `astro preview`, confirm approved developer intro, working GitHub/LinkedIn/contact links, strong visual dominance of the curated project showcase over biography, concise UNQ education & technical interests in `#about`, working `mailto:`/profile links in `#contact` with no backend form, and zero excluded personal claims.

- [ ] T033 [US6] Populate verified bilingual developer profile module in `src/data/profile.ts`
  - **Spec Refs**: `Constitution VI`, `FR-001`, `FR-002`, `FR-026`, `FR-027`, `NFR-006`, `data-model.md` (Section 3), `research.md` (Resolved Editorial Decision #7)
  - **Depends on**: T023
  - **Expected Outcome**: `src/data/profile.ts` exports `developerProfile` conforming to `DeveloperProfile` populated strictly with the developer-approved verbatim bilingual copy and verified links from `research.md` (`Nicolás Salvanescki`, `Buenos Aires, Argentina`, approved ES/EN role/hero headline/shortBio, approved About intro, UNQ education — 4-year technical degree with 2 subjects remaining + Licenciatura in progress, technical interests, languages `Español (Nativo)` / `Inglés (B2)`, GitHub `https://github.com/salvanescki`, LinkedIn `https://www.linkedin.com/in/salvanesckinicolas/`, emails `nicolas_salvanescki@hotmail.com` and `salvanescki.unq@gmail.com`). Explicitly omits AWS/unverified cloud claims, UBA, high school, `github.com/Nikkocai`, and personal phone number.
  - **Verification**: Run `npm run check` and inspect `src/data/profile.ts` to verify 100% alignment with `research.md` Section 7 and zero excluded items.

- [ ] T034 [US1] Build localized landing page hero and featured project showcase in `src/pages/[lang]/index.astro`
  - **Spec Refs**: `US1` (AC1, AC2), `FR-001`, `FR-002`, `FR-003`, `FR-018`, `SC-001`, `contracts/routes-and-seo.md` (Section 1)
  - **Depends on**: T021, T022, T025, T030, T033
  - **Expected Outcome**: `src/pages/[lang]/index.astro` generates `/es/` and `/en/` via `getStaticPaths()` reading `Astro.params.lang`. Renders a concise Hero section (single `<h1>`, approved professional headline/shortBio, primary CTA to `#projects` / `/<lang>/projects/`, direct links to GitHub, LinkedIn, and `#contact`), immediately followed by the visually prominent `<section id="projects">` Featured Projects Showcase rendering `getFeaturedProjects()` via `ProjectCard` and a prominent link to the full project catalog (`/<lang>/projects/`). Passes unique localized `ogType: 'website'` SEO metadata to `BaseLayout`.
  - **Verification**: Run `npm run build` and inspect `dist/es/index.html` and `dist/en/index.html` to verify Hero links, Featured Projects prominence, and zero duplicated layout markup.

- [ ] T035 [US6] Implement concise localized `#about` section in `src/pages/[lang]/index.astro`
  - **Spec Refs**: `US6` (AC1, AC3), `FR-003`, `FR-026`, `Constitution VI`, `TD-004`
  - **Depends on**: T033, T034
  - **Expected Outcome**: Adds semantic `<section id="about" aria-labelledby="about-heading">` below the Featured Projects Showcase on `src/pages/[lang]/index.astro`, presenting approved bilingual `about.intro`, UNQ `about.education`, `about.interests`, and `about.languages` from `src/data/profile.ts`, visually compact and subordinate to the project showcase.
  - **Verification**: Run `npm run check && npm run build` and verify `#about` renders in both `/es/` and `/en/` with sequential `<h2>`/`<h3>` headings and zero unverified claims.

- [ ] T036 [US6] Implement localized `#contact` section in `src/pages/[lang]/index.astro` and connect verified profile links in `src/components/Footer.astro`
  - **Spec Refs**: `US6` (AC2), `FR-002`, `FR-027`, `Constitution II`, `spec.md` (Out of Scope: no backend contact forms)
  - **Depends on**: T033, T035
  - **Expected Outcome**: Adds semantic `<section id="contact" aria-labelledby="contact-heading">` on `src/pages/[lang]/index.astro` exposing verified `mailto:` email links, GitHub profile link, LinkedIn profile link, and location from `src/data/profile.ts` without any `<form>` or backend submission; updates `src/components/Footer.astro` to source its profile links from `src/data/profile.ts`.
  - **Verification**: Run `npm run check && npm run build`, inspect rendered HTML for valid `mailto:` and HTTPS profile links, and confirm zero `<form>` elements exist anywhere on the site.

**Checkpoint (Phase 6)**: All public user-facing pages (`/`, `/es/`, `/en/`, `/es/projects/`, `/en/projects/`, all 12 `/<lang>/projects/<slug>/`, `/404.html`) are fully populated, bilingual, and pass `npm run check && npm run build`.

---

## Phase 7: Quality (User Story 7 - SEO Discovery, Accessibility, Responsive, Performance & Automated Tests)

**Goal**: Deliver sitemap and `robots.txt` discovery files, finalize per-page SEO metadata, and verify every functional and non-functional quality attribute (`SC-001`–`SC-010`) via Vitest unit/schema/Container tests and Playwright + `@axe-core/playwright` E2E, WCAG 2.1 AA, responsive, theme, and performance suites.

**Independent Test**: Execute `npm run validate` (`astro check && tsc --noEmit`, `vitest run`, `astro build`, `playwright test`) and confirm 100% pass across all unit, schema, i18n, routing, theme, WCAG 2.1 AA (Light & Dark), responsive (`375px`/`768px`/`1280px`), SEO, sitemap, `robots.txt`, and performance/asset assertions.

- [ ] T037 [US7] Configure `@astrojs/sitemap` with bilingual alternates and exclusion filter in `astro.config.mjs`
  - **Spec Refs**: `US7` (AC3), `FR-014`, `FR-031`, `SC-003`, `SC-008`, `TD-007`, `contracts/routes-and-seo.md` (Section 1)
  - **Depends on**: T018, T031, T032, T034
  - **Expected Outcome**: `astro.config.mjs` registers `@astrojs/sitemap` with `i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } }` and a `filter` excluding `/404` and root redirect `/` so `dist/sitemap-index.xml` + `dist/sitemap-0.xml` list 100% of published localized pages (16 routes initially: 2 landing + 2 catalog + 12 project detail pages) and 0 excluded, unpublished, root, or 404 routes.
  - **Verification**: Run `npm run build` and inspect `dist/sitemap-index.xml` and `dist/sitemap-0.xml` to verify exact URL count, trailing slashes, `xhtml:link` alternates, and absence of `/404` or excluded slugs.

- [ ] T038 [US7] Implement static `robots.txt` endpoint in `src/pages/robots.txt.ts`
  - **Spec Refs**: `US7` (AC3), `FR-031`, `SC-008`, `TD-007`, `contracts/routes-and-seo.md` (Section 4)
  - **Depends on**: T002, T037
  - **Expected Outcome**: `src/pages/robots.txt.ts` exports a static `GET` handler returning `User-agent: *\nAllow: /\n\nSitemap: <site>/sitemap-index.xml\n` resolved dynamically from `Astro.site` with `Content-Type: text/plain; charset=utf-8`.
  - **Verification**: Run `npm run build` and inspect `dist/robots.txt` to confirm valid directives and accurate `Sitemap:` URL.

- [ ] T039 [US7] Audit and finalize per-page localized metadata across `src/components/SeoHead.astro`, `src/pages/[lang]/index.astro`, `src/pages/[lang]/projects/index.astro`, `src/pages/[lang]/projects/[slug].astro`, and `src/pages/404.astro`
  - **Spec Refs**: `US7` (AC3), `FR-029`, `FR-030`, `SC-008`, `contracts/routes-and-seo.md` (Section 3)
  - **Depends on**: T031, T032, T036, T037, T038
  - **Expected Outcome**: Every indexed localized page emits unique localized `<title>` and `<meta name="description">`, matching `<html lang>`, self-referencing `<link rel="canonical">`, bidirectional `hreflang="es"`, `hreflang="en"`, and `hreflang="x-default"` (pointing to `/es/...`), complete Open Graph tags (`og:type`, `og:title`, `og:description`, `og:url`, `og:locale`, `og:locale:alternate`, conditional `og:image` only when verified image exists), and `noindex, nofollow` exclusively on `404.html`.
  - **Verification**: Run `npm run build` and verify `<head>` tags in built HTML across `/es/`, `/en/`, `/es/projects/`, `/en/projects/`, `/es/projects/blockrent/`, `/en/projects/blockrent/`, and `/404.html`.

- [ ] T040 [P] Configure Vitest test runner for Astro and TypeScript in `vitest.config.ts`
  - **Spec Refs**: `Constitution VIII`, `TD-008`, `plan.md` (Project Structure)
  - **Depends on**: T001, T004
  - **Expected Outcome**: `vitest.config.ts` uses `getViteConfig()` from `astro/config` targeting `tests/unit/**/*.test.ts`, supporting both pure TypeScript unit tests and Astro Container API component rendering tests.
  - **Verification**: Run `npm run test:unit -- --passWithNoTests` and confirm Vitest starts and exits `0`.

- [ ] T041 [P] Configure Playwright E2E runner and WCAG 2.1 AA `axe-core` fixture in `playwright.config.ts` and `tests/e2e/fixtures.ts`
  - **Spec Refs**: `Constitution V`, `Constitution VIII`, `SC-006`, `TD-008`, `quickstart.md`
  - **Depends on**: T001, T004
  - **Expected Outcome**: `playwright.config.ts` configures Chromium project and `webServer` launching `npm run preview` against built `dist/` (`http://127.0.0.1:4321`), and `tests/e2e/fixtures.ts` exports a reusable `makeAxeBuilder(page)` fixture configured with `.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])`.
  - **Verification**: Run `npx playwright test --list` and confirm Playwright parses the configuration without errors.

- [ ] T042 [P] [US3] Write unit tests for project/profile Zod schemas and curated content integrity in `tests/unit/project-schema.test.ts`
  - **Spec Refs**: `US3`, `FR-014`, `FR-017`, `Constitution VI`, `SC-002`, `SC-003`, `SC-010`, `quickstart.md` (Scenario A)
  - **Depends on**: T023, T026, T027, T033, T040
  - **Expected Outcome**: Vitest suite asserting: (1) public projects missing `githubUrl` or using non-GitHub URLs fail; (2) private projects containing `githubUrl` fail; (3) `demoNote` without `productionUrl` fails; (4) non-HTTPS `productionUrl` fails; (5) missing ES/EN required fields or unknown extra keys fail; (6) all YAML files in `src/content/projects/` parse cleanly with unique `order` values, valid kebab-case slugs, and zero excluded projects (*MythosTCG*, *Isaac*); (7) `src/data/profile.ts` validates against `developerProfileSchema` and contains none of the explicitly excluded terms (`AWS`, `UBA`, `Nikkocai`).
  - **Verification**: Run `npx vitest run tests/unit/project-schema.test.ts` and confirm 100% pass.

- [ ] T043 [P] [US4] Write unit tests for bilingual UI dictionary parity and language-switcher fallback in `tests/unit/i18n-parity.test.ts`
  - **Spec Refs**: `US4`, `FR-020`, `FR-021`, `SC-004`, `quickstart.md` (Scenario A)
  - **Depends on**: T016, T017, T019, T040
  - **Expected Outcome**: Vitest suite recursively verifying identical key trees across `src/i18n/es.ts` and `src/i18n/en.ts`, zero empty or whitespace-only leaf strings, exact `/es/` ↔ `/en/` route/slug mapping in `getAlternateUrl()`, and graceful fallback to `/<targetLocale>/projects/` or `/<targetLocale>/` when `targetExists: false`.
  - **Verification**: Run `npx vitest run tests/unit/i18n-parity.test.ts` and confirm 100% pass.

- [ ] T044 [P] [US7] Write unit tests for SEO metadata builder in `tests/unit/seo.test.ts`
  - **Spec Refs**: `FR-029`, `FR-030`, `SC-008`, `contracts/routes-and-seo.md` (Section 3)
  - **Depends on**: T021, T040
  - **Expected Outcome**: Vitest suite validating trailing-slash canonical normalization, absolute URL resolution against configured `site`, bidirectional `hreflang` (`es`, `en`, `xDefault` → `/es/...`), `og:locale` / `og:locale:alternate`, conditional `ogImage`, and `noindex` propagation.
  - **Verification**: Run `npx vitest run tests/unit/seo.test.ts` and confirm 100% pass.

- [ ] T045 [P] [US2] Write Astro Container API component tests for optional-field omissions in `tests/unit/components.test.ts`
  - **Spec Refs**: `US1` (AC4, AC5), `US2` (AC3, AC4), `FR-005`, `FR-006`, `FR-009`, `FR-010`, `SC-010`, `data-model.md` (Section 2.3)
  - **Depends on**: T028, T029, T030, T040
  - **Expected Outcome**: Vitest tests using `experimental_AstroContainer` rendering `ProjectCard`, `ProjectLinks`, and `ProjectScreenshots` to prove: (1) private project renders zero GitHub links/buttons; (2) project without `productionUrl` renders zero live demo links or placeholder buttons; (3) `ProjectCard` without `coverImage` renders minimalist fallback with zero `<img>` tags; (4) `ProjectScreenshots` with empty/undefined screenshots renders empty HTML.
  - **Verification**: Run `npx vitest run tests/unit/components.test.ts` and confirm 100% pass.

- [ ] T046 [P] [US4] Write E2E routing, bilingual switching, editorial integrity, and 404 tests in `tests/e2e/routing-i18n.spec.ts`
  - **Spec Refs**: `US1`, `US2`, `US4`, `FR-018`–`FR-021`, `SC-003`, `SC-004`, `SC-010`, `quickstart.md` (Scenarios B & D)
  - **Depends on**: T031, T032, T036, T041
  - **Expected Outcome**: Playwright tests asserting: `/` redirects to `/es/`; all 6 route patterns return `HTTP 200`; language switcher preserves exact route & project slug across `/es/` ↔ `/en/`, `/es/projects/` ↔ `/en/projects/`, and `/es/projects/<slug>/` ↔ `/en/projects/<slug>/`; `<html lang>` and UI labels switch completely; unknown and excluded slugs (`/es/projects/mythos-tcg/`, `/en/projects/isaac-wollok/`) return `HTTP 404` with working recovery links; *Similar Game* renders zero GitHub links while linking its Railway demo; *Palabras Encadenadas*, *BlockRent*, *K-NN*, and *Extraescolar* render zero live demo links.
  - **Verification**: Run `npm run build && npx playwright test tests/e2e/routing-i18n.spec.ts` and confirm 100% pass.

- [ ] T047 [P] [US5] Write E2E zero-FOUC theme, persistence, restricted-storage, and no-JS tests in `tests/e2e/theme.spec.ts`
  - **Spec Refs**: `US5` (AC1–AC4), `FR-022`–`FR-025`, `SC-005`, `quickstart.md` (Scenario C)
  - **Depends on**: T036, T041
  - **Expected Outcome**: Playwright tests asserting: fresh sessions with `colorScheme: 'dark'` and `'light'` apply matching `data-theme` before first paint (zero FOUC); toggling updates theme immediately and persists across page navigation, language switches, and reloads; OS `colorScheme` change updates theme live when no explicit override is saved; blocked `localStorage` (`SecurityError`) still toggles current page cleanly with zero uncaught console errors; `javaScriptEnabled: false` keeps all pages readable, navigable, and responsive to OS `prefers-color-scheme`.
  - **Verification**: Run `npm run build && npx playwright test tests/e2e/theme.spec.ts` and confirm 100% pass.

- [ ] T048 [P] [US7] Write E2E WCAG 2.1 AA accessibility, keyboard navigation, and reduced-motion tests in `tests/e2e/accessibility.spec.ts`
  - **Spec Refs**: `US7` (AC2, AC5, AC6), `Constitution V`, `NFR-002`, `NFR-003`, `SC-006`, `quickstart.md` (Scenario E)
  - **Depends on**: T031, T032, T036, T041
  - **Expected Outcome**: Playwright + `@axe-core/playwright` suite auditing all published localized routes in **both Light and Dark themes** asserting 0 critical or serious WCAG 2.1 AA violations (including contrast), single `<h1>` and sequential heading hierarchy, keyboard-only Tab operability with visible focus indicators (skip link, nav, language switcher, theme toggle, project cards/links), and `reducedMotion: 'reduce'` resolving non-essential transitions to `0ms`.
  - **Verification**: Run `npm run build && npx playwright test tests/e2e/accessibility.spec.ts` and confirm 100% pass.

- [ ] T049 [P] [US7] Write E2E responsive layout verification tests across mobile, tablet, and desktop viewports in `tests/e2e/responsive.spec.ts`
  - **Spec Refs**: `US7` (AC1), `FR-028`, `SC-007`, `quickstart.md` (Scenario E)
  - **Depends on**: T031, T032, T036, T041
  - **Expected Outcome**: Playwright tests inspecting all published localized routes across `375x812` (mobile), `768x1024` (tablet), and `1280x800` (desktop) in both locales and themes, asserting zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`), visible/operable navigation, language switcher, and theme toggle, and clean wrapping of dense technology tag lists.
  - **Verification**: Run `npm run build && npx playwright test tests/e2e/responsive.spec.ts` and confirm 100% pass.

- [ ] T050 [P] [US7] Write E2E SEO, sitemap, `robots.txt`, and performance/asset efficiency tests in `tests/e2e/seo.spec.ts`
  - **Spec Refs**: `US7` (AC3, AC4), `FR-016`, `FR-029`–`FR-032`, `SC-008`, `SC-009`, `quickstart.md` (Scenario F)
  - **Depends on**: T039, T041
  - **Expected Outcome**: Playwright tests asserting: unique localized `<title>` and `<meta name="description">` per route, valid self-referencing canonical URL, bidirectional `hreflang` (`es`, `en`, `x-default`), Open Graph tags, `robots.txt` referencing `sitemap-index.xml`, sitemap listing 100% of published localized pages and 0 excluded/unpublished/404/root routes, zero external runtime API requests on page load, explicit dimensions on any rendered `<img>` elements, and total client JS bundle under strict minimalist budget (`< 2 KB` uncompressed / `< 1 KB` gzipped).
  - **Verification**: Run `npm run build && npx playwright test tests/e2e/seo.spec.ts` and confirm 100% pass.

- [ ] T051 [US7] Run full local quality gate and performance/accessibility verification via `npm run validate`
  - **Spec Refs**: `Constitution VIII`, `SC-001`–`SC-010`, `quickstart.md` (Sections 2 & 3)
  - **Depends on**: T042, T043, T044, T045, T046, T047, T048, T049, T050
  - **Expected Outcome**: Complete local quality gate (`npm run check`, `npm run test:unit`, `npm run build`, `npm run test:e2e`) passes with zero warnings/errors; manual check confirms primary content loads cleanly with zero console errors, zero external runtime API calls, and minimal JS payload in `dist/_astro/`.
  - **Verification**: Run `npm run validate` and confirm exit code `0` across all 4 stages.

**Checkpoint (Phase 7)**: Sitemap, `robots.txt`, per-page SEO, accessibility, responsive layout, performance/asset checks, and all Vitest & Playwright suites pass 100% locally.

---

## Phase 8: Deployment

**Purpose**: Automate CI validation in GitHub Actions, configure Vercel static hosting (`vercel.json` + native Git integration + `SITE_URL`), validate Preview Deployment on PR, execute Production Deployment on `main`, and perform final live verification.

- [ ] T052 [P] Create GitHub Actions CI validation workflow in `.github/workflows/ci.yml`
  - **Spec Refs**: `Constitution VIII`, `plan.md` (CI/CD Strategy Section 1), `TD-008`
  - **Depends on**: T051
  - **Expected Outcome**: `.github/workflows/ci.yml` triggers on `pull_request` (targeting `main`) and `push` to `main` with concurrency cancellation (`group: ci-${{ github.ref }}`, `cancel-in-progress: true`); runs `actions/checkout@v4`, `actions/setup-node@v4` (Node 22, npm cache), `npm ci`, `npm run check`, `npm run test:unit`, `npm run build`, cached Chromium install (`npx playwright install --with-deps chromium`), `npm run test:e2e`, and uploads Playwright report/traces on failure only. Contains no custom Vercel deploy action.
  - **Verification**: Validate YAML syntax and workflow structure; confirm every step matches `quickstart.md` and `plan.md` CI/CD Strategy.

- [ ] T053 [P] Configure Vercel static routing and root edge redirect in `vercel.json`
  - **Spec Refs**: `FR-019`, `plan.md` (Routing Strategy & Vercel Configuration), `contracts/routes-and-seo.md` (Section 1)
  - **Depends on**: T018, T051
  - **Expected Outcome**: `vercel.json` defines `"trailingSlash": true` (matching Astro's `trailingSlash: 'always'`) and non-permanent edge redirect `redirects: [{ "source": "/", "destination": "/es/", "permanent": false }]` (`HTTP 307`), preserving pure static `dist/` hosting without `@astrojs/vercel`.
  - **Verification**: Validate JSON syntax (`node -e "JSON.parse(require('fs').readFileSync('vercel.json','utf8'))"`) and confirm exact match with `contracts/routes-and-seo.md`.

- [ ] T054 Configure Vercel native Git integration, `SITE_URL` environment variable, and GitHub `main` branch protection
  - **Spec Refs**: `plan.md` (CI/CD Strategy Section 2 & Confirmed Deployment Decisions)
  - **Depends on**: T052, T053
  - **Expected Outcome**: GitHub repository is connected to Vercel via native Git integration (sole approved hosting platform; Framework Preset: `Astro`, Build Command: `npm run build`, Output Directory: `dist`, Production Branch: `main`, Preview Deployments enabled for PRs and non-production branches); Vercel Production environment sets `SITE_URL` to the actual production URL (initially the real `*.vercel.app` production URL, without inventing a custom domain, ready to switch cleanly to a custom domain later); GitHub branch protection on `main` requires the `ci.yml` status check to pass before merge.
  - **Verification**: Confirm Vercel project dashboard reflects `main` production branch, Preview Deployments enabled, `SITE_URL` configured, and GitHub branch protection enforces `ci.yml`.

- [ ] T055 Trigger and verify Vercel Preview Deployment on pull request
  - **Spec Refs**: `plan.md` (CI/CD Strategy Section 2), `SC-004`, `SC-005`, `SC-007`
  - **Depends on**: T054
  - **Expected Outcome**: Pull request targeting `main` triggers both GitHub Actions `ci.yml` (green) and an isolated Vercel Preview Deployment URL. Preview URL serves `/` → `/es/` (`307`), `/es/`, `/en/`, `/es/projects/`, `/en/projects/`, `/es/projects/<slug>/`, `/en/projects/<slug>/`, and custom `404.html` cleanly across desktop and mobile without theme flash or console errors.
  - **Verification**: Confirm `ci.yml` check passes on the PR; open the Vercel Preview URL and verify root redirect, language switching on a project page, Light/Dark theme persistence across reload, and `HTTP 404` on `/es/projects/mythos-tcg/`.

- [ ] T056 Execute Production Deployment on `main` and perform final live verification
  - **Spec Refs**: `SC-001`–`SC-010`, `plan.md` (CI/CD Strategy Section 2), `quickstart.md` (Scenarios B–F)
  - **Depends on**: T055
  - **Expected Outcome**: Approved PR is merged into `main`, triggering Vercel's automatic Production Deployment. Live production site passes final end-to-end verification: `HTTP 307` on `/` → `/es/`, all 16 localized public routes return `HTTP 200`, unknown/excluded slugs return `HTTP 404`, canonical/`hreflang`/`robots.txt`/`sitemap-index.xml` emit the exact actual production URL (`SITE_URL`), Light/Dark zero-FOUC theme works, zero private repo links appear on *Similar Game*, zero broken demo links appear on undeployed/degraded projects, and desktop/mobile performance spot-check (Lighthouse / Core Web Vitals) confirms `SC-009` compliance.
  - **Verification**: Run live HTTP checks (`curl -I https://<production-url>/`, `curl https://<production-url>/robots.txt`, `curl https://<production-url>/sitemap-index.xml`), inspect `<head>` canonical/`hreflang` tags on `/es/` and `/en/projects/football-token-marketplace/`, and confirm Lighthouse Performance/Accessibility/SEO scores meet `SC-006`, `SC-008`, and `SC-009`.

**Checkpoint (Phase 8)**: CI pipeline, Vercel Preview and Production deployments, `SITE_URL` SEO origin alignment, and final live verification are complete and signed off.

---

## Dependencies & Execution Order

### Phase Dependencies

```text
Phase 1 (Project Foundation: T001–T005)
   │
   ▼
Phase 2 (Design System: T006–T009)
   │
   ▼
Phase 3 (Application Layout: T010–T014)
   │
   ▼
Phase 4 (Internationalization: T015–T022)
   │
   ▼
Phase 5 (Project System: T023–T032)
   │
   ▼
Phase 6 (Personal Sections: T033–T036)   [Note: T033 depends only on T023]
   │
   ▼
Phase 7 (Quality & Automated Tests: T037–T051)
   │
   ▼
Phase 8 (Deployment & Final Verification: T052–T056)
```

### User Story Traceability Summary

| User Story | Priority | Mapped Tasks | Independent Verification Gate |
|---|---|---|---|
| **Setup / Foundation** | Prerequisite | `T001`–`T007`, `T010`–`T014` | `npm run check && npm run build` passes on shared layout shell |
| **US1 — Discover Developer & Browse Project Catalog** | P1 (MVP) | `T030`, `T031`, `T034` | Landing hero + featured projects dominance + catalog cards & conditional links |
| **US2 — Evaluate Technical Depth on Project Pages** | P2 | `T028`, `T029`, `T032`, `T045` | All 12 localized detail pages with verified sections, conditional links & clean screenshot omission |
| **US3 — Curate Projects at Development Time** | P2 | `T023`, `T024`, `T025`, `T026`, `T027`, `T042` | Zod schema guardrails pass; 6 approved YAMLs published; 2 excluded absent; decoupled from UI |
| **US4 — Navigate Seamlessly in Spanish & English** | P3 | `T015`–`T022`, `T043`, `T046` | `/` → `/es/`, 100% ES/EN dictionary parity, slug-preserving switcher & fallback |
| **US5 — Customize Visual Theme Without Flash** | P3 | `T008`, `T009`, `T047` (+ inline `<head>` in `T013`) | Zero-FOUC cold loads (Light & Dark), persistence, live OS sync, blocked-storage & no-JS resilience |
| **US6 — Learn Background & Contact Developer** | P4 | `T033`, `T035`, `T036` | Concise verified `#about` & `#contact` sections without backend form or excluded claims |
| **US7 — Accessible, Responsive & Discoverable Pages** | P4 | `T037`–`T039`, `T044`, `T048`–`T051` | WCAG 2.1 AA (Light & Dark), `375px`/`768px`/`1280px` zero overflow, SEO/sitemap/`robots.txt`, performance |
| **Release / Deployment** | Final | `T040`, `T041`, `T052`–`T056` | GitHub Actions CI green, Vercel Preview & Production verified against live `SITE_URL` |

---

## Parallel Execution Examples

Genuinely independent tasks (`[P]`) that can run concurrently within each phase:

```bash
# Phase 1 (after T001 completes):
T002 (astro.config.mjs) | T003 (tsconfig.json) | T004 (package.json scripts) | T005 (dirs + public/favicon.svg)

# Phase 2 (after T006 completes):
T007 (src/styles/global.css) | T008 (src/scripts/theme.ts)

# Phase 3 (after Phase 2 completes):
T010 (src/components/SeoHead.astro) | T011 (src/components/Footer.astro) | T012 (src/components/Header.astro)

# Phase 4 (after T015 completes):
T016 (src/i18n/es.ts) | T017 (src/i18n/en.ts) | T018 (astro.config.mjs i18n)
# Then after T019 completes:
T020 (src/components/LanguageSwitcher.astro) | T021 (src/utils/seo.ts)

# Phase 5 (after T024 completes):
T025 (src/utils/projects.ts) | T026 (flagship YAMLs) | T027 (supporting YAMLs) | T028 (ProjectLinks.astro) | T029 (ProjectScreenshots.astro)
# Then after T030 completes:
T031 (src/pages/[lang]/projects/index.astro) | T032 (src/pages/[lang]/projects/[slug].astro)

# Phase 7 (test infrastructure & test authoring):
T040 (vitest.config.ts) | T041 (playwright.config.ts + fixtures.ts)
# After T040:
T042 (project-schema.test.ts) | T043 (i18n-parity.test.ts) | T044 (seo.test.ts) | T045 (components.test.ts)
# After T041 & Phase 6/T039:
T046 (routing-i18n.spec.ts) | T047 (theme.spec.ts) | T048 (accessibility.spec.ts) | T049 (responsive.spec.ts) | T050 (seo.spec.ts)

# Phase 8 (after T051 completes):
T052 (.github/workflows/ci.yml) | T053 (vercel.json)
```

---

## Implementation Strategy

### Incremental Delivery & Suggested MVP Scope

1. **Foundation + Core Shell (Phases 1–4)**: Establishes Astro 5 SSG, strict TypeScript, Tailwind CSS v4 semantic tokens, Light/Dark zero-FOUC theming, shared semantic layout, and bilingual `es`/`en` routing & dictionaries.
2. **Core MVP Increment (Phase 5 + T033–T034 of Phase 6)**: Delivers the primary value of the portfolio (`US1`, `US2`, `US3`, `US4`, `US5`) — localized landing page (`/es/`, `/en/`) with Hero and visually prominent Featured Projects showcase, full curated Project Catalog (`/es/projects/`, `/en/projects/`), and all 12 verified Individual Project Pages (`/es/projects/[slug]/`, `/en/projects/[slug]/`) backed by strict Zod Content Collections. **Stop and validate** with `npm run check && npm run build` and local `npm run preview` review.
3. **Complete Personal Sections (T035–T036 of Phase 6)**: Adds verified `#about` and `#contact` sections (`US6`).
4. **Full Quality Verification (Phase 7)**: Adds `@astrojs/sitemap`, `robots.txt`, finalized SEO metadata, Vitest unit/schema/Container suites, and Playwright + `axe-core` E2E/WCAG 2.1 AA/responsive/theme/SEO verification (`US7`).
5. **Automated CI & Production Launch (Phase 8)**: Adds GitHub Actions CI, `vercel.json`, Vercel native Git integration, Preview validation, and `main` Production launch.

---

## Notes & Pre-Publication Reminders

- **Zero Fabrication (`Constitution VI`)**: Never invent metrics, credentials, deployment URLs, or personal details. Keep `src/data/profile.ts` and `src/content/projects/*.yaml` strictly aligned with [research.md](./research.md).
- **Private Repository Protection**: *Similar Game* (`src/content/projects/similar-game.yaml`) MUST keep `repositoryVisibility: private` and omit `githubUrl`; never expose private repository URLs or non-public internals.
- **Pending Screenshots (`research.md` Section 4)**: Real screenshots remain pending developer capture and approval. Do not fabricate or mock visuals; `ProjectCard` and `ProjectScreenshots` handle omitted images cleanly until approved local captures are added under `src/assets/projects/<slug>/`.
- **Visual Design Deferral (`plan.md`)**: Phase 2 establishes neutral WCAG 2.1 AA placeholder tokens in `src/styles/tokens.css`; final visual design tokens will be applied in the dedicated design implementation feature without refactoring component markup.
- **No Unapproved Scope**: Do not introduce backend APIs, databases, CMS, auth, analytics, React/Vue/Svelte, `@astrojs/vercel`, `@astrojs/tailwind`, or contact forms.

# Data Model: Personal Software Developer Portfolio

**Feature Branch**: `001-developer-portfolio`  
**Date**: 2026-12-14  
**References**: [spec.md](./spec.md) | [research.md](./research.md) | [plan.md](./plan.md)

This document defines the typed domain entities, Astro Content Collection schema, bilingual structures, validation invariants, and graceful-omission guarantees for the static developer portfolio.

---

## 1. Shared Primitives

| Type | Definition | Validation Rules |
|---|---|---|
| `Locale` | `'es' \| 'en'` | Exhaustive union matching `astro.config.mjs` `i18n.locales`. Default locale: `'es'`. |
| `LocalizedString` | `{ es: string; en: string }` | Both `es` and `en` MUST be non-empty strings after `.trim()`. |
| `LocalizedStringList` | `{ es: string[]; en: string[] }` | Both `es` and `en` MUST contain at least 1 non-empty trimmed string. |
| `Slug` | `string` | Lowercase kebab-case (`^[a-z0-9]+(?:-[a-z0-9]+)*$`), unique across all entries, shared identically across `/es/projects/[slug]/` and `/en/projects/[slug]/`. |
| `ProjectStatus` | `'active' \| 'completed' \| 'archived' \| 'prototype'` | Optional lifecycle badge; UI label resolved via `UiDictionary` (`status.<value>`). |
| `RepositoryVisibility` | `'public' \| 'private'` | Controls strict build-time validation of `githubUrl` (`FR-005`, `FR-010`, `FR-017`). |

---

## 2. Entity: `Project` (Astro Content Collection)

**Storage**: `src/content/projects/<slug>.yaml`  
**Collection Definition**: `src/content.config.ts` using Astro 5's built-in `glob({ pattern: '**/*.yaml', base: './src/content/projects' })` loader and `schema: ({ image }) => ...` context.  
**Assets**: Local project images stored under `src/assets/projects/<slug>/` and referenced via relative paths in YAML so Astro's `image()` schema helper validates file existence and emits optimized `ImageMetadata`.

### 2.1 Field Specification

| Field | Type | Required | Description & Mapping |
|---|---|---|---|
| `id` (derived slug) | `Slug` | **Yes** (from filename) | Unique URL identifier (e.g., `football-token-marketplace`). Validated kebab-case; deterministically maps `/es/projects/<id>/` ↔ `/en/projects/<id>/`. |
| `published` | `boolean` | **Yes** (default `false`) | Publication gate. Only entries with `published: true` are rendered in catalog, detail pages, navigation, and sitemap. Rejected projects are never committed to `src/content/projects/`. |
| `featured` | `boolean` | **Yes** (default `false`) | Marks flagship projects highlighted on `/es/` and `/en/` landing pages (`F001`). |
| `order` | `number` (int ≥ 1) | **Yes** | Explicit deterministic display priority (ascending) for catalog and featured showcase ordering. |
| `status` | `ProjectStatus` | Optional | Optional lifecycle status (`active`, `completed`, `archived`, `prototype`). Omitted cleanly when absent. |
| `name` | `LocalizedString` | **Yes** | Project title in Spanish and English. |
| `shortDescription` | `LocalizedString` | **Yes** | Concise card summary for `/es/`, `/en/`, `/es/projects/`, `/en/projects/` (`FR-005`). |
| `description` | `LocalizedString` | **Yes** | Full project overview for the individual project page (`FR-008`). |
| `problem` | `LocalizedString` | **Yes** | Specific engineering or domain problem addressed by the project (`FR-008`). |
| `role` | `LocalizedString` | Optional | Developer-approved personal contribution summary (`research.md` Section 3), preserving accurate team-contribution boundaries. Omitted cleanly if not applicable. |
| `technologies` | `string[]` (min 1) | **Yes** | Main technologies list rendered as tags/chips on catalog cards and project detail pages (`FR-005`, `FR-008`). |
| `features` | `LocalizedStringList` | **Yes** | Code-verified main features in Spanish and English (`FR-008`). |
| `architecture` | `LocalizedString` | **Yes** | Evidence-based architectural overview in Spanish and English (`FR-008`). |
| `technicalDecisions` | `LocalizedStringList` | **Yes** | Relevant technical decisions and trade-offs in Spanish and English (`FR-008`). |
| `repositoryVisibility` | `RepositoryVisibility` | **Yes** | `'public'` or `'private'`. Enforces whether `githubUrl` is required or prohibited. |
| `githubUrl` | `string` (HTTPS URL) | **Conditional** | Verified public GitHub repository URL (`https://github.com/...`). **Required** when `repositoryVisibility === 'public'`; **forbidden** when `repositoryVisibility === 'private'`. |
| `productionUrl` | `string` (HTTPS URL) | Optional | Verified working live production URL (`https://...`). Omitted cleanly when no working deployment exists (`FR-006`, `FR-010`). |
| `demoNote` | `LocalizedString` | Optional | Transparent visitor context for verified demos (e.g., registration required for *Football Player Token Marketplace*, brief cold start for *Similar Game*). Allowed **only** when `productionUrl` is present. |
| `coverImage` | `{ image: ImageMetadata; alt: LocalizedString }` | Optional | Representative card visual validated via Astro `image()`. When omitted, `ProjectCard` renders a clean minimalist typographic/geometric fallback (`FR-005`). |
| `screenshots` | `Array<{ image: ImageMetadata; alt: LocalizedString; caption?: LocalizedString }>` | Optional | Ordered list of developer-approved real screenshots for the project detail page. When omitted or empty, the screenshot section is omitted cleanly (`FR-009`). |

### 2.2 Validation Rules & Cross-Field Invariants (Build-Time Failure Gate)

All rules below MUST execute during `astro check`, `astro build`, and automated schema tests (`FR-017`, `SC-010`):

1. **Strict Object Schema**: Use `.strict()` on the project Zod object so typos or unapproved ad-hoc keys fail validation immediately.
2. **Public vs. Private Repository Guardrail**:
   - If `repositoryVisibility === 'public'`: `githubUrl` MUST be defined, valid HTTPS URL, and match `^https://github\.com/[^/]+/[^/]+/?$`.
   - If `repositoryVisibility === 'private'`: `githubUrl` MUST be `undefined`. Providing any URL for a private project fails validation so private repository URLs can never leak into static output (`research.md` Policy #1).
3. **Production URL & Demo Note Coupling**:
   - If `productionUrl` is defined, it MUST be a valid `https://` URL (no `http://`, no relative paths, no `javascript:` URIs).
   - If `demoNote` is defined, `productionUrl` MUST also be defined.
4. **Bilingual Parity & Non-Empty Copy**:
   - Every `LocalizedString` (`name`, `shortDescription`, `description`, `problem`, `architecture`, plus optional `role`, `demoNote`, image `alt`, screenshot `caption`) MUST provide non-empty trimmed strings for both `es` and `en`.
   - Every `LocalizedStringList` (`features`, `technicalDecisions`) MUST contain ≥ 1 non-empty trimmed item in both `es` and `en`.
5. **No Duplicate Display Order / Slugs**:
   - Astro guarantees unique entry `id`s per file path; unit tests additionally assert unique `order` values among `published: true` projects and kebab-case `id` conformance.
6. **Asset Integrity**:
   - Any referenced `coverImage.image` or `screenshots[i].image` MUST resolve to an existing local image file under `src/` validated by Astro's `image()` helper. Broken paths fail the build.

### 2.3 Optional-Field Graceful Omission Guarantees

| Optional Field | Behavior When Omitted / Empty | Affected UI Components |
|---|---|---|
| `status` | Status badge element is not rendered; card/header spacing remains balanced. | `ProjectCard`, `ProjectDetailHeader` |
| `role` | Personal contribution block is not rendered. | `ProjectDetail` |
| `githubUrl` (`repositoryVisibility: 'private'`) | Repository link is completely omitted; no disabled button, no private URL, no public-repo implication (`FR-005`, `FR-010`). | `ProjectCard`, `ProjectLinks` |
| `productionUrl` | Live demo link is completely omitted; no disabled button or "coming soon" placeholder (`FR-006`, `FR-010`). | `ProjectCard`, `ProjectLinks` |
| `demoNote` | No contextual demo notice is rendered. | `ProjectLinks` / `ProjectDetail` |
| `coverImage` | `ProjectCard` renders a sober minimalist typographic/geometric visual fallback (zero broken `<img>` tags, zero CLS). | `ProjectCard` |
| `screenshots` | Entire screenshot gallery section and its heading are omitted cleanly (no empty frames or broken containers) (`FR-009`). | `ProjectScreenshots` |

### 2.4 Curation Alignment Matrix (6 Approved Projects from `research.md`)

| Approved Project | Planned Slug | `repositoryVisibility` | `githubUrl` | `productionUrl` | `demoNote` | `screenshots` (Current) |
|---|---|---|---|---|---|---|
| Football Player Token Marketplace | `football-token-marketplace` | `'public'` | Public repo (`salvanescki/dapps2026GrupoQ`) | Verified Vercel URL | Self-registration required | Pending developer review (omitted until approved) |
| BlockRent | `blockrent` | `'public'` | Public repo (`CrisIanBech/unq-blockchain`) | Omitted | Omitted | Pending developer review |
| Similar Game | `similar-game` | `'private'` | **Omitted (enforced)** | Verified Railway URL | Optional cold-start note | Pending developer review |
| K-NN over MNIST | `knn-mnist` | `'public'` | Public repo (`salvanescki/tpProgConcurrente`) | Omitted | Omitted | Pending developer review (omission allowed) |
| Palabras Encadenadas (Words) | `palabras-encadenadas` | `'public'` | Public repo (`salvanescki/unq-ui-nicolas-salvanescki-trabajo-final`) | **Omitted** (API 402) | Omitted | Pending developer review |
| Extraescolar | `extraescolar` | `'public'` | Public repo (`sd-extraescolar/extraescolar-web-app`) | Omitted | Omitted | Pending developer review |

*(Excluded projects — **MythosTCG** and **The Binding of Isaac in Wollok** — MUST NOT have files in `src/content/projects/`.)*

---

## 3. Entity: `DeveloperProfile`

**Storage**: `src/data/profile.ts` (singleton typed configuration validated against a Zod schema in unit tests; zero fabrication — populated strictly from developer-provided inputs per `Constitution VI` and `spec.md` Assumptions).

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | `string` | **Yes** | Developer's verified display name. |
| `roleTitle` | `LocalizedString` | **Yes** | Concise professional title (e.g., Software Developer / Desarrollador de Software). |
| `headline` | `LocalizedString` | **Yes** | Concise landing introduction (`FR-001`). |
| `shortBio` | `LocalizedString` | **Yes** | Brief developer description shown in hero (`FR-001`). |
| `about` | `{ intro: LocalizedString; education: LocalizedString; interests: LocalizedStringList; languages?: LocalizedStringList }` | **Yes** | Concise About section data derived strictly from developer-provided information (`FR-026`). |
| `contact` | `{ emails: string[]; githubUrl: string; linkedinUrl: string; location?: LocalizedString }` | **Yes** | Verified direct contact (`mailto:` email addresses, ≥ 1) and professional profile links (`FR-002`, `FR-027`). No backend form. |

---

## 4. Entity: `UiDictionary` (Centralized Translations)

**Storage**:
- `src/i18n/types.ts` — canonical `UiDictionary` interface
- `src/i18n/es.ts` — Spanish dictionary (`satisfies UiDictionary`)
- `src/i18n/en.ts` — English dictionary (`satisfies UiDictionary`)
- `src/i18n/utils.ts` — typed lookup helpers

### Top-Level Namespaces

| Namespace | Purpose | Example Keys |
|---|---|---|
| `site` | Site-level metadata & brand labels | `name`, `defaultDescription`, `skipToContent` |
| `nav` | Header & landmark navigation | `home`, `projects`, `about`, `contact`, `ariaLabel` |
| `hero` | Landing hero actions | `viewProjects`, `contactMe`, `githubLabel`, `linkedinLabel` |
| `projects` | Catalog & detail section headings/actions | `featuredTitle`, `catalogTitle`, `viewAll`, `viewDetails`, `backToCatalog`, `emptyState`, `repositoryLink`, `liveDemoLink`, `problemTitle`, `roleTitle`, `featuresTitle`, `stackTitle`, `architectureTitle`, `decisionsTitle`, `screenshotsTitle`, `status.active`, `status.completed`, `status.archived`, `status.prototype` |
| `about` | About section headings | `title`, `educationTitle`, `interestsTitle` |
| `contact` | Contact section headings & link labels | `title`, `description`, `emailLabel`, `githubLabel`, `linkedinLabel` |
| `languageSwitcher` | Language switching accessibility labels | `ariaLabel`, `switchToEs`, `switchToEn` |
| `theme` | Theme switcher accessibility labels | `toggleLabel`, `switchToDark`, `switchToLight` |
| `footer` | Minimal footer copy | `copyright` |
| `notFound` | 404 error page copy | `title`, `heading`, `message`, `backHome` |

**Parity Invariant**: TypeScript strict compilation (`satisfies UiDictionary`) PLUS a Vitest parity test comparing deep key sets and asserting zero empty strings across `es` and `en` guarantees 100% UI translation parity (`FR-021`, `SC-004`).

---

## 5. Entity: `ThemePreference` & State Transitions

**Domain**: `'light' | 'dark'`  
**Storage Key**: `localStorage.getItem('theme')` (values strictly `'light'` or `'dark'`; any unrecognized value is ignored).

### State Resolution & Transitions

```text
Initial Page Load (inline blocking <head> script before first paint):
  1. Try reading localStorage['theme']:
     - If 'light' or 'dark' -> apply data-theme="<saved>", source = 'explicit'
     - If absent/invalid or storage throws -> evaluate matchMedia('(prefers-color-scheme: dark)')
         - true  -> apply data-theme="dark",  source = 'system'
         - false -> apply data-theme="light", source = 'system'
  2. If JS is disabled:
     - No data-theme attribute is present.
     - CSS :root defaults to Light tokens; @media (prefers-color-scheme: dark) applies Dark tokens automatically.

Runtime Transitions:
  - User clicks Theme Toggle:
      current === 'dark' ? next = 'light' : next = 'dark'
      -> Set html[data-theme = next] + style.colorScheme = next + button aria-pressed/aria-label
      -> Try localStorage.setItem('theme', next) (catch SecurityError/QuotaExceededError silently)
      -> source becomes 'explicit'
  - OS color-scheme media query fires 'change' event:
      -> Check whether valid explicit preference exists in localStorage (guarded try/catch)
      -> If NO explicit override is stored -> update html[data-theme] to match new OS preference (US5 AC4)
      -> If explicit override IS stored -> ignore OS change and preserve user's choice (US5 AC3)
```

---

## 6. Entity: `PageSeoMetadata`

Generated per route and passed to `BaseLayout.astro` → `SeoHead.astro`:

| Field | Type | Required | Rules |
|---|---|---|---|
| `locale` | `Locale` | **Yes** | Sets `<html lang={locale}>` and `og:locale` (`es_ES` / `en_US`). |
| `title` | `string` | **Yes** | Unique per route and locale (`FR-029`). |
| `description` | `string` | **Yes** | Unique concise localized meta description (`FR-029`). |
| `canonicalPath` | `string` | **Yes** | Normalized path with trailing slash (e.g., `/es/projects/blockrent/`), resolved against `Astro.site` for `<link rel="canonical">` (`FR-030`). |
| `alternates` | `{ es: string; en: string; xDefault: string }` | **Yes** | Absolute URLs for bidirectional `<link rel="alternate" hreflang="...">` (`x-default` points to the `/es/` equivalent) (`FR-030`). |
| `ogType` | `'website' \| 'article'` | **Yes** | `'website'` for landing/catalog, `'article'` for individual project pages. |
| `ogImage` | `{ url: string; alt: string }` | Optional | Resolved absolute image URL when a verified project cover or site OG image exists; cleanly omitted if unavailable. |
| `noindex` | `boolean` | Optional | `true` exclusively on `/404.html` and static redirect fallback pages. |

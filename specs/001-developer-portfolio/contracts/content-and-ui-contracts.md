# Contract: Content Layer, Component Boundaries & Theme Tokens

**Feature Branch**: `001-developer-portfolio`  
**References**: [spec.md](../spec.md) | [data-model.md](../data-model.md) | [constitution.md](../../../.specify/memory/constitution.md)

---

## 1. Content-to-Presentation Decoupling Contract (`FR-015`, Constitution I & IV)

Presentation components (`src/components/**`, `src/layouts/**`) MUST NEVER hardcode project data, personal bio prose, or UI copy strings. Instead:

- **Project data** flows exclusively from `src/utils/projects.ts` (wrapping `getCollection('projects')`) filtered by `entry.data.published === true` and sorted ascending by `entry.data.order`.
- **Developer profile data** flows exclusively from `src/data/profile.ts`.
- **UI copy** flows exclusively from `src/i18n/` (`getDictionary(locale)` / `t(locale, key)`).
- Adding, editing, translating, or removing an approved project requires changing **only** files in `src/content/projects/` (and optional images in `src/assets/projects/`) with zero edits to `.astro` components or layouts.

### Core Query Helper Contract (`src/utils/projects.ts`)

| Function | Signature | Behavior |
|---|---|---|
| `getPublishedProjects()` | `() => Promise<ProjectEntry[]>` | Returns all projects where `published === true`, sorted by `order` ascending. Excludes any `published: false` entries. |
| `getFeaturedProjects()` | `() => Promise<ProjectEntry[]>` | Returns `published === true && featured === true` projects sorted by `order` ascending. |
| `getProjectBySlug(slug)` | `(slug: string) => Promise<ProjectEntry \| undefined>` | Returns the published project matching `entry.id === slug`, or `undefined`. |

---

## 2. Project YAML Entry Contract (`src/content/projects/<slug>.yaml`)

Minimal structural contract illustrating required vs. optional keys (data values remain subject to `Constitution VI` verification):

```yaml
published: true
featured: true
order: 1
status: completed # optional: active | completed | archived | prototype
name:
  es: "<Verified Spanish Name>"
  en: "<Verified English Name>"
shortDescription:
  es: "<Concise verified Spanish card summary>"
  en: "<Concise verified English card summary>"
description:
  es: "<Verified Spanish full overview>"
  en: "<Verified English full overview>"
problem:
  es: "<Verified problem addressed (ES)>"
  en: "<Verified problem addressed (EN)>"
role: # optional
  es: "<Approved personal contribution summary (ES)>"
  en: "<Approved personal contribution summary (EN)>"
technologies:
  - "<Verified Tech 1>"
features:
  es:
    - "<Verified feature (ES)>"
  en:
    - "<Verified feature (EN)>"
architecture:
  es: "<Verified architecture summary (ES)>"
  en: "<Verified architecture summary (EN)>"
technicalDecisions:
  es:
    - "<Verified technical decision (ES)>"
  en:
    - "<Verified technical decision (EN)>"
repositoryVisibility: public # public | private
githubUrl: "https://github.com/<owner>/<repo>" # REQUIRED if public; FORBIDDEN if private
productionUrl: "https://<verified-deployment>" # optional
demoNote: # optional; ALLOWED ONLY if productionUrl is set
  es: "<Verified demo access note (ES)>"
  en: "<Verified demo access note (EN)>"
coverImage: # optional
  image: "../../assets/projects/<slug>/cover.png"
  alt:
    es: "<Descriptive alt text (ES)>"
    en: "<Descriptive alt text (EN)>"
screenshots: # optional
  - image: "../../assets/projects/<slug>/screen-1.png"
    alt:
      es: "<Descriptive alt text (ES)>"
      en: "<Descriptive alt text (EN)>"
    caption: # optional
      es: "<Short caption (ES)>"
      en: "<Short caption (EN)>"
```

---

## 3. Shared Component Boundaries (`src/components/`)

Components are introduced only where concrete reuse or structural clarity justifies them (Constitution Principle I):

| Component | Responsibility | Required Props | Optional / Conditional Rendering |
|---|---|---|---|
| `BaseLayout.astro` | Document shell (`<html lang>`, inline anti-FOUC script, `SeoHead`, skip-to-content link, `Header`, `<main>`, `Footer`). | `locale`, `seo`, `currentPath` | `alternatePaths` override for fallback-safe language switching. |
| `SeoHead.astro` | Emits `<title>`, meta description, canonical, bidirectional `hreflang`, and Open Graph tags. | `seo: PageSeoMetadata` | `ogImage` omitted cleanly if absent; `noindex` emitted only when `true`. |
| `Header.astro` | Sticky/top landmark header containing brand link, primary nav (`Projects`, `About`, `Contact`), `LanguageSwitcher`, and `ThemeToggle`. | `locale`, `currentPath` | Mobile-accessible responsive layout without overflow. |
| `LanguageSwitcher.astro` | Accessible `<nav>` / link control switching between `/es/...` and `/en/...` preserving active page context. | `locale`, `targetUrl`, `targetLocale` | Uses `hreflang` attribute on anchor and localized `aria-label`. |
| `ThemeToggle.astro` | Accessible native `<button>` toggling Light/Dark theme with `aria-pressed` and localized label. | `locale` | Works via keyboard (`Enter`/`Space`); gracefully hidden or non-blocking if JS disabled. |
| `ProjectCard.astro` | Displays one project in featured showcase or catalog grid. | `project`, `locale` | Renders `coverImage` via `<Image />` or clean minimalist fallback; renders `githubUrl` only if public; renders `productionUrl` only if verified; renders `status` only if defined. |
| `ProjectLinks.astro` | Renders verified external links (GitHub repository, Live Demo) and optional `demoNote`. | `locale`, `repositoryVisibility`, `githubUrl?`, `productionUrl?`, `demoNote?` | Strictly omits unavailable links with zero placeholder/disabled buttons. |
| `ProjectScreenshots.astro` | Renders optimized project screenshots with localized `alt` and optional `caption`. | `screenshots`, `locale` | Component is NOT rendered at all when `screenshots` is undefined or empty (`FR-009`). |
| `Footer.astro` | Minimal landmark footer with copyright and essential profile links. | `locale` | Zero decorative clutter. |

---

## 4. Theme CSS Variable Token Contract (Visual Identity Deferred)

> [!IMPORTANT]
> **Design Deferral Notice**: Per the project directive, exact color values, typography choices, font scale, and spacing scale are **intentionally NOT finalized** in this architecture plan. They will be defined during the dedicated design implementation feature. This contract establishes only the **semantic CSS custom property names and switching mechanism** so components remain decoupled from concrete palette values.

### 4.1 Semantic Token Interface (`src/styles/tokens.css`)

| Token Category | Semantic CSS Variables | Purpose |
|---|---|---|
| Surfaces | `--color-bg`, `--color-surface`, `--color-surface-subtle` | Page background, elevated card surface, subtle panel/fallback surface |
| Typography Colors | `--color-text`, `--color-text-muted` | Primary copy and secondary metadata/labels (MUST satisfy ≥ 4.5:1 WCAG 2.1 AA contrast in both Light and Dark themes) |
| Borders & Dividers | `--color-border`, `--color-border-strong` | Hairline structural separators and card boundaries |
| Interactive & Focus | `--color-accent`, `--color-accent-contrast`, `--color-focus-ring` | Links, primary actions, and visible keyboard focus indicators (MUST satisfy ≥ 3:1 UI contrast and ≥ 4.5:1 text contrast) |
| Typography Families | `--font-sans`, `--font-mono` | Primary readable body/heading stack and technical/code stack (final selection deferred to design feature) |
| Motion | `--transition-fast` | Subtle functional transitions, automatically set to `0ms` under `@media (prefers-reduced-motion: reduce)` |

### 4.2 Theme Switching Cascade Contract

1. `:root` defines Light theme default values and `color-scheme: light`.
2. `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }` provides zero-JS OS dark-mode support (`Edge Cases`: scripting disabled).
3. `:root[data-theme="dark"]` explicitly activates Dark theme tokens and `color-scheme: dark`.
4. `:root[data-theme="light"]` explicitly activates Light theme tokens and `color-scheme: light`.
5. Tailwind CSS v4 `@theme` maps semantic utilities (e.g., `bg-bg`, `bg-surface`, `text-text`, `text-muted`, `border-border`, `text-accent`) directly to these CSS variables so components never hardcode light/dark hex colors.
6. `@media (prefers-reduced-motion: reduce)` disables non-essential transitions and smooth scrolling globally (`NFR-003`).

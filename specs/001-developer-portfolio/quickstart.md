# Quickstart & Validation Guide: Personal Software Developer Portfolio

**Feature Branch**: `001-developer-portfolio`  
**References**: [plan.md](./plan.md) | [data-model.md](./data-model.md) | [routes-and-seo.md](./contracts/routes-and-seo.md) | [content-and-ui-contracts.md](./contracts/content-and-ui-contracts.md)

This guide defines the commands and end-to-end verification scenarios required to validate the static Astro portfolio locally and in CI once implementation is completed.

---

## 1. Prerequisites

- **Node.js**: `22.x` LTS (or newer Astro 5-supported LTS)
- **Package Manager**: `npm` (matching committed `package-lock.json`)
- **Playwright Browsers** (for E2E, responsive, and accessibility verification): installed once via `npx playwright install chromium`

---

## 2. Standard Verification Commands

```bash
# 1. Install dependencies reproducibly
npm ci

# 2. TypeScript strict check + Astro template/content collection diagnostics
npm run check            # runs: astro check && tsc --noEmit

# 3. Unit, schema invariant, i18n parity, and Astro Container component tests
npm run test:unit        # runs: vitest run

# 4. Production static site build (validates Content Collections, images, sitemap, robots.txt)
npm run build            # runs: astro build

# 5. End-to-end, theme, responsive, SEO, and WCAG 2.1 AA accessibility checks against dist/
npm run test:e2e         # runs: playwright test (starts `astro preview` on built dist/)

# 6. Full local quality gate (mirrors GitHub Actions CI)
npm run validate         # runs: check -> test:unit -> build -> test:e2e
```

---

## 3. End-to-End Validation Scenarios

### Scenario A — Static Validation & Content Schema Integrity (`SC-002`, `SC-003`, `SC-010`)
1. Run `npm run check && npm run test:unit && npm run build`.
2. **Expected Outcomes**:
   - Zero TypeScript errors (`strict: true`) and zero `astro check` diagnostics.
   - Schema tests prove that:
     - Public projects missing `githubUrl` or using non-GitHub URLs fail validation.
     - Private-repository projects (`repositoryVisibility: 'private'`) containing a `githubUrl` fail validation.
     - Projects with `demoNote` but no `productionUrl` fail validation.
     - Projects missing Spanish or English required fields fail validation.
     - `es` and `en` UI dictionaries have identical key sets and zero empty strings.
   - Only `published: true` approved projects exist in `dist/es/projects/` and `dist/en/projects/`; excluded projects (*MythosTCG*, *The Binding of Isaac in Wollok*) have zero generated pages or sitemap entries.

### Scenario B — Bilingual Routing & Context-Preserving Language Switching (`SC-004`)
1. Serve the built site via `npm run preview` (or Playwright `webServer`).
2. Visit `/` → verify clean redirect to `/es/`.
3. Navigate to `/es/`, `/es/projects/`, and each `/es/projects/<slug>/` page; activate the language switcher on every route.
4. **Expected Outcomes**:
   - `/es/` ↔ `/en/`, `/es/projects/` ↔ `/en/projects/`, and `/es/projects/<slug>/` ↔ `/en/projects/<slug>/` switch directly to the exact equivalent page without falling back to the landing page.
   - `<html lang>`, navigation, headings, project copy, image `alt` text, and page titles all match the active locale with zero untranslated UI strings.
   - Visiting `/es/projects/non-existent-slug/` returns HTTP `404` and renders the custom 404 page with recovery links.

### Scenario C — Flicker-Free Theme Persistence & Edge Cases (`SC-005`)
1. Open fresh browser contexts with `colorScheme: 'dark'` and `colorScheme: 'light'` (no saved `localStorage`).
2. Verify `document.documentElement.dataset.theme` matches OS preference prior to first paint (zero theme flash).
3. Toggle the theme selector, navigate across pages and switch languages, and reload.
4. Simulate blocked `localStorage` (`SecurityError`) and verify toggling still updates the current page without uncaught console errors.
5. Disable JavaScript and verify all pages remain readable, navigable, and responsive to OS `prefers-color-scheme`.

### Scenario D — Optional-Field Omission & Editorial Integrity (`SC-002`, `SC-010`)
1. Inspect *Similar Game* card and detail page → verify **zero** GitHub repository links, private URLs, or disabled repo buttons are rendered, while the verified Railway demo link renders cleanly.
2. Inspect *Palabras Encadenadas (Words)*, *BlockRent*, *K-NN over MNIST*, and *Extraescolar* → verify **zero** live demo links or placeholder buttons are rendered, while verified public GitHub links work.
3. Inspect any project without `screenshots` or `coverImage` → verify screenshot gallery section is cleanly omitted and catalog card renders its minimalist fallback with zero broken `<img>` elements.

### Scenario E — Accessibility, Keyboard, Reduced Motion & Responsive Layout (`SC-006`, `SC-007`)
1. Run Playwright + `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`) across all generated routes in **both Light and Dark themes**.
2. Verify across `375x812` (mobile), `768x1024` (tablet), and `1280x800` (desktop):
   - Zero critical or serious axe violations (including color contrast).
   - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - Full keyboard tab order and visible focus indicators across skip link, nav, language switcher, theme toggle, and project cards/links.
   - Single `<h1>` per page with sequential heading levels (`h1` → `h2` → `h3`).
   - Under `reducedMotion: 'reduce'`, non-essential transitions resolve to `0ms`.

### Scenario F — SEO, Sitemap, `robots.txt` & Asset Optimization (`SC-008`, `SC-009`)
1. Inspect `<head>` on every generated localized route:
   - Unique `<title>` and `<meta name="description">`.
   - Valid self-referencing `<link rel="canonical">`.
   - Bidirectional `<link rel="alternate" hreflang="es" | "en" | "x-default">`.
   - Valid Open Graph tags (`og:title`, `og:description`, `og:url`, `og:type`, `og:locale`).
2. Inspect `dist/robots.txt` and `dist/sitemap-index.xml` (+ `dist/sitemap-0.xml`):
   - `robots.txt` references `<site>/sitemap-index.xml`.
   - Sitemap lists 100% of published localized pages and 0 unpublished, rejected, root redirect, or 404 routes.
3. Verify generated images in `dist/_astro/` are emitted in optimized formats with explicit `width` and `height` attributes preventing layout shift, and confirm minimal client-side JS payload.

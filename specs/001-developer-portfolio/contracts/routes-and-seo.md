# Contract: Public Routes, Redirects & SEO Metadata

**Feature Branch**: `001-developer-portfolio`  
**References**: [spec.md](../spec.md) (`FR-018`–`FR-021`, `FR-029`–`FR-031`) | [data-model.md](../data-model.md)

---

## 1. Public Route Map

All public content routes MUST use trailing slashes (`trailingSlash: 'always'` in `astro.config.mjs`, `"trailingSlash": true` in `vercel.json`) and static directory output (`build.format: 'directory'`).

| Route Pattern | Source Template | Static Output Path | HTTP Status | Indexed in Sitemap | Purpose |
|---|---|---|---|---|---|
| `/` | `src/pages/index.astro` (explicit `noindex` fallback redirect) + `vercel.json` redirect | `dist/index.html` + Vercel edge `307` | `307` (Vercel) / `200` meta-refresh (local preview) | **No** | Redirects visitors to default locale `/es/` (`FR-019`) with `<meta name="robots" content="noindex, nofollow">` and fallback link. |
| `/es/` | `src/pages/[lang]/index.astro` | `dist/es/index.html` | `200` | **Yes** | Spanish landing page (Hero, Featured Projects, `#about`, `#contact`). |
| `/en/` | `src/pages/[lang]/index.astro` | `dist/en/index.html` | `200` | **Yes** | English landing page (Hero, Featured Projects, `#about`, `#contact`). |
| `/es/projects/` | `src/pages/[lang]/projects/index.astro` | `dist/es/projects/index.html` | `200` | **Yes** | Spanish curated Project Catalog (`F002`). |
| `/en/projects/` | `src/pages/[lang]/projects/index.astro` | `dist/en/projects/index.html` | `200` | **Yes** | English curated Project Catalog (`F002`). |
| `/es/projects/[slug]/` | `src/pages/[lang]/projects/[slug].astro` | `dist/es/projects/<slug>/index.html` | `200` | **Yes** (only `published: true`) | Spanish individual Project Detail page (`F003`). |
| `/en/projects/[slug]/` | `src/pages/[lang]/projects/[slug].astro` | `dist/en/projects/<slug>/index.html` | `200` | **Yes** (only `published: true`) | English individual Project Detail page (`F003`). |
| `/404.html` (unmatched URLs) | `src/pages/404.astro` | `dist/404.html` | `404` | **No** | Clean 404 page with navigation back to `/es/` and `/en/` (no-JS safe + progressive path-locale enhancement). |
| `/robots.txt` | `src/pages/robots.txt.ts` | `dist/robots.txt` | `200` | **No** | Allows indexing of public localized routes and declares `Sitemap: <site>/sitemap-index.xml`. |
| `/sitemap-index.xml` (+ `sitemap-0.xml`) | `@astrojs/sitemap` | `dist/sitemap-index.xml` | `200` | N/A | Lists 100% of published localized routes with `xhtml:link` alternates; 0 unpublished/rejected/404/root routes. |

---

## 2. Language Switcher Resolution Contract (`FR-020`)

The language switcher MUST be rendered as native `<a href="...">` links (never JS-only buttons) so switching languages works even when JavaScript is disabled.

| Current Route | Target Locale | Expected Destination (Translation Exists) | Graceful Fallback (If Target Translation Missing) |
|---|---|---|---|
| `/es/` | `en` | `/en/` | `/en/` |
| `/en/` | `es` | `/es/` | `/es/` |
| `/es/projects/` | `en` | `/en/projects/` | `/en/projects/` |
| `/en/projects/` | `es` | `/es/projects/` | `/es/projects/` |
| `/es/projects/<slug>/` | `en` | `/en/projects/<slug>/` | `/en/projects/` |
| `/en/projects/<slug>/` | `es` | `/es/projects/<slug>/` | `/es/projects/` |
| `/404.html` | `es` / `en` | Direct links to `/es/` and `/en/` | `/es/` or `/en/` |

**Preservation Guarantee**: Switching languages performs standard navigation; the inline `<head>` theme script reads saved `localStorage['theme']` prior to first paint, preserving the active theme with zero flash (`SC-005`).

---

## 3. Per-Page SEO `<head>` Contract (`FR-029`, `FR-030`, `SC-008`)

Every indexed page (`/es/`, `/en/`, `/es/projects/`, `/en/projects/`, `/es/projects/[slug]/`, `/en/projects/[slug]/`) MUST emit:

1. `<html lang="es">` or `<html lang="en">` matching the route locale.
2. Unique localized `<title>` (e.g., `<Project Name> | <Developer Name>` on detail pages).
3. Unique localized `<meta name="description" content="...">`.
4. Self-referencing `<link rel="canonical" href="https://<domain>/<lang>/...">`.
5. Bidirectional `hreflang` links using absolute URLs:
   - `<link rel="alternate" hreflang="es" href="https://<domain>/es/...">`
   - `<link rel="alternate" hreflang="en" href="https://<domain>/en/...">`
   - `<link rel="alternate" hreflang="x-default" href="https://<domain>/es/...">`
6. Open Graph metadata:
   - `og:type` (`website` or `article`)
   - `og:title`
   - `og:description`
   - `og:url` (matching `canonical`)
   - `og:locale` (`es_ES` or `en_US`)
   - `og:locale:alternate` (`en_US` or `es_ES`)
   - `og:image` + `og:image:alt` (only when a verified image asset exists; never an empty or placeholder URL)

Non-indexed pages (`/404.html`, static root redirect `/`):
- Emit `<meta name="robots" content="noindex, nofollow">`, MUST omit `<link rel="canonical">` and `<link rel="alternate" hreflang="...">`, and MUST be excluded from `@astrojs/sitemap`.

---

## 4. `robots.txt` Contract (`FR-031`)

Generated at build time from `Astro.site`:

```text
User-agent: *
Allow: /

Sitemap: https://<configured-production-domain>/sitemap-index.xml
```

---

## 5. Custom 404 Contract (Edge Cases)

- Unmatched paths (including slugs of rejected/excluded projects such as `/es/projects/mythos-tcg/` or `/en/projects/isaac-wollok/`) MUST return HTTP `404` and serve `dist/404.html`.
- `404.html` renders in a clean bilingual shell (minimal brand header + theme toggle, without single-locale Spanish-only nav chrome) and omits canonical/`hreflang` tags while emitting `<meta name="robots" content="noindex, nofollow">`.
- Without JavaScript, `404.html` displays clear Spanish and English messaging with direct links to `/es/`, `/en/`, `/es/projects/`, and `/en/projects/`.
- With minimal progressive enhancement, if `window.location.pathname` starts with `/en/`, the page may emphasize the English block first (or vice versa for `/es/`) without hiding recovery links.

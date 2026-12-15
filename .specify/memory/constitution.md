<!--
Sync Impact Report
- Version change: template (unversioned) -> 1.0.0
- Modified principles:
  - Template Principle 1 -> I. Code Quality and Maintainability
  - Template Principle 2 -> II. Static-First Astro Architecture
  - Template Principle 3 -> III. Minimalist Visual Design
  - Template Principle 4 -> IV. Bilingual Internationalization
  - Template Principle 5 -> V. Accessibility and Performance
- Added principles:
  - VI. Content Integrity (NON-NEGOTIABLE)
  - VII. Agent Boundaries (NON-NEGOTIABLE)
  - VIII. Testing and Verification
- Added sections:
  - Technical Constraints & Baselines (from Template Section 2)
  - Development Workflow & Quality Gates (from Template Section 3)
- Removed sections: None
- Follow-up TODOs: None
-->

# Personal Developer Portfolio Constitution

This constitution governs the design, architecture, content, and maintenance of a sober,
professional, and minimalist personal software developer portfolio whose primary purpose is to
showcase the developer's software projects and technical capabilities.

## Core Principles

### I. Code Quality and Maintainability

- All source code MUST use TypeScript with strict type checking enabled (`strict: true`), avoiding
  implicit `any` and unjustified type assertions or suppressions.
- Components MUST be made reusable only when concrete reuse or structural clarity justifies the
  abstraction; premature or single-use wrappers MUST be avoided.
- Content (structured data, copy, and localization dictionaries), presentation (layouts, UI
  components, and styles), and logic (utilities, helpers, and minimal client scripts) MUST remain
  clearly separated.
- Solutions MUST favor directness and readability over unnecessary abstractions, speculative
  extensibility, or overengineering.
- *Rationale*: A disciplined, low-complexity codebase stays easy to audit and maintain over time.

### II. Static-First Astro Architecture

- Astro MUST be used as the primary framework configured for static site generation (SSG).
- Tailwind CSS MUST be used as the styling system.
- Backend services, databases, authentication systems, and CMS platforms MUST NOT be added unless
  explicitly approved via a constitution amendment or documented specification exception.
- Native Astro capabilities (file-based routing, content collections, built-in i18n, and image
  optimization) MUST be preferred over third-party dependencies.
- *Rationale*: Static generation minimizes operational surface area, dependency churn, and hosting
  complexity while delivering fast page loads.

### III. Minimalist Visual Design

- The visual language MUST be sober, professional, restrained, and minimalist, keeping emphasis on
  projects and technical capabilities.
- Both light and dark themes MUST be supported with cohesive palettes and clean user/system
  preference handling.
- All pages and components MUST implement responsive layouts that render cleanly across mobile,
  tablet, and desktop viewports.
- Typography, spacing, and visual hierarchy MUST remain consistent across the site through shared
  tokens or standardized utility conventions.
- Excessive animations, decorative gradients, visual clutter, and non-functional ornamental elements
  MUST NOT be used.
- *Rationale*: Visual restraint reinforces engineering credibility and maximizes scannability.

### IV. Bilingual Internationalization

- Full Spanish (`es`) and English (`en`) language support MUST be provided.
- All user-facing content—including navigation, headings, body copy, project descriptions, labels,
  and page metadata—MUST be available in both languages.
- Components and page layouts MUST NOT be duplicated per language; shared components MUST consume
  localized content keyed by the active locale.
- *Rationale*: Shared layouts prevent structural drift between locales and guarantee parity across
  Spanish and English audiences.

### V. Accessibility and Performance

- Pages MUST use semantic HTML (proper landmarks, sequential heading levels, native interactive
  elements, and meaningful `alt` attributes).
- Every interactive control MUST be fully operable via keyboard with logical focus order and clear
  visible focus indicators.
- Color combinations in both light and dark themes MUST meet WCAG 2.1 AA contrast ratios (at least
  4.5:1 for normal text and 3:1 for large text and UI components).
- Images MUST be optimized for delivery (modern formats, proper sizing, and lazy loading where
  appropriate), and client-side JavaScript MUST be kept to the strict minimum required for
  interactive behavior (zero JS by default).
- All transitions and motion MUST respect the user's `prefers-reduced-motion` media preference.
- *Rationale*: Strong accessibility and lean static delivery directly reflect engineering quality
  and ensure universal usability.

### VI. Content Integrity (NON-NEGOTIABLE)

- Project features, technologies, architecture details, metrics, roles, or deployment URLs MUST
  NEVER be fabricated, extrapolated, or guessed.
- Every technical claim MUST be supported by verifiable repository evidence or information
  explicitly provided by the developer.
- When required project information, metrics, or links are missing, they MUST be explicitly
  identified as missing rather than assumed or substituted with invented data.
- *Rationale*: The portfolio represents the developer's professional reputation; accuracy is
  non-negotiable.

### VII. Agent Boundaries (NON-NEGOTIABLE)

- Agents MUST NOT implement features, routes, or behaviors outside the approved specification.
- Agents MUST NOT introduce dependencies without documented justification explaining why native
  capabilities are insufficient.
- Agents MUST NOT perform unrelated refactors outside the scope of the active task.
- Agents MUST NOT modify existing project configurations (Astro, TypeScript, Tailwind, build,
  linting, or CI) without a documented reason tied to the current task.
- Changes MUST remain tightly scoped, minimal, and easy to review.
- *Rationale*: Clear boundaries prevent regressions, avoid scope creep, and keep repository history
  auditable.

### VIII. Testing and Verification

- Every feature MUST define clear, verifiable acceptance criteria before implementation starts.
- Relevant checks—including TypeScript type-checking, static production build, locale parity,
  accessibility checks, and responsive layout verification—MUST be executed and pass before a task
  is considered complete.
- Verification MUST prioritize functional correctness, accessibility compliance, and responsive
  behavior across light and dark themes over arbitrary code-coverage percentages.
- *Rationale*: Outcome-driven verification catches real user-facing defects without encouraging
  low-value boilerplate tests.

## Technical Constraints & Baselines

- **Approved Stack**: Astro (static output), TypeScript (`strict`), Tailwind CSS, and native Astro
  tooling for content, assets, and internationalization.
- **Excluded by Default**: Custom backend APIs, databases, authentication, CMS platforms, and
  unjustified client-side UI frameworks.
- **Supported Locales**: Spanish (`es`) and English (`en`) with complete user-facing parity.
- **Theme & Viewport Matrix**: Light and dark themes verified across mobile, tablet, and desktop
  viewports.
- **Accessibility Target**: Semantic HTML, full keyboard navigability, WCAG 2.1 AA contrast, and
  `prefers-reduced-motion` compliance.

## Development Workflow & Quality Gates

- **Spec-First Gate**: No application feature MAY be implemented without an approved specification
  containing verifiable acceptance criteria.
- **Evidence & Missing-Data Gate**: Any unverified project claim or missing detail MUST be surfaced
  to the developer as an explicit open item before inclusion in site content.
- **Dependency & Config Gate**: Every new dependency or configuration edit MUST carry a concise
  written justification in the plan or change summary.
- **Pre-Completion Gate**: Tasks MUST NOT be marked complete until relevant build, type-check,
  bilingual parity, accessibility, and responsive checks have been run and verified.
- **Reviewability Gate**: Diffs MUST stay focused on the approved task without unrelated edits.

## Governance

- **Supremacy**: This constitution supersedes conflicting practices, conventions, or defaults across
  all specifications, plans, tasks, and implementations in this repository.
- **Amendment Procedure**: Any amendment MUST document its rationale, receive explicit approval from
  the project owner, update the semantic version and `Last Amended` date, and prepend an updated
  Sync Impact Report comment.
- **Versioning Policy**: Semantic versioning (`MAJOR.MINOR.PATCH`) governs this document:
  - `MAJOR`: Backward-incompatible removals or redefinitions of core principles or non-negotiable
    constraints.
  - `MINOR`: New principles/sections or materially expanded enforceable rules.
  - `PATCH`: Clarifications, wording refinements, or non-semantic fixes.
- **Compliance Review**: Specifications, plans, tasks, and code changes MUST be checked against this
  constitution prior to approval and completion. Any exception MUST be explicitly documented and
  approved before implementation.

**Version**: 1.0.0 | **Ratified**: 2026-12-14 | **Last Amended**: 2026-12-14

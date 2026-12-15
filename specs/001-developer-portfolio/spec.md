# Feature Specification: Personal Software Developer Portfolio

**Feature Branch**: `001-developer-portfolio`

**Created**: 2026-12-14

**Status**: Ready for Implementation

**Supporting Research**: [research.md](./research.md) *(Authoritative development-time repository analysis and final editorial decisions — project selection, visibility, demo access, responsibility summaries, and pending confirmations)*

**Input**: User description: "Create the initial functional specification for a personal software developer portfolio showcasing real software projects with sober minimalist design, bilingual Spanish/English support, light/dark themes, development-time project curation, responsive layout, and strong SEO/accessibility/performance."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Discover Developer & Browse Project Catalog (Priority: P1)

A technical recruiter, engineering manager, or fellow developer lands on the portfolio to quickly assess the developer's software engineering capabilities. On the landing page, they read a concise professional introduction, access direct links to GitHub, LinkedIn, and contact information, and immediately see the curated project showcase with significantly greater visual prominence than biographical text. From the project catalog, they scan dedicated project cards showing each project's name, short description, representative image, main technologies, source repository link (when the repository is public), and verified live demo link (only when a verified working production deployment exists), then open a project for deeper review.

**Why this priority**: Showcasing real software projects is the primary purpose of the portfolio; without the landing page and project catalog, the portfolio delivers no core value to its target audience.

**Independent Test**: Can be fully tested by visiting the landing page in a supported language, verifying the developer introduction, external profile/contact links, visual dominance of the project catalog, card contents, conditional live-demo links, and navigation to an individual project page.

**Acceptance Scenarios**:

1. **Given** a visitor opens the localized landing page (`/es/` or `/en/`), **When** the page finishes loading, **Then** the visitor sees a concise professional introduction, a short developer description, working links to GitHub, LinkedIn, and the contact section, and clear primary navigation to the projects section.
2. **Given** the landing page is rendered on desktop, tablet, or mobile, **When** comparing visual hierarchy and layout prominence, **Then** the featured/curated projects section appears immediately after the concise hero introduction, precedes the About section in DOM and visual flow, and receives significantly greater visual prominence than the developer's biography.
3. **Given** one or more developer-approved projects exist in the catalog, **When** a visitor views the project catalog, **Then** each approved project is rendered in a dedicated card displaying its localized name, localized short description, representative visual, main technologies, a link to its public GitHub repository when public (omitted cleanly when repositories are private), and navigation to its individual project page.
4. **Given** an approved project has a verified production URL, **When** its card is displayed in the catalog, **Then** a working live demo link is shown alongside the GitHub repository link.
5. **Given** an approved project does not have a verified production URL, **When** its card is displayed in the catalog, **Then** no live demo link, placeholder link, or disabled demo button is displayed.
6. **Given** a candidate project was rejected during curation, **When** a visitor views the catalog, **Then** the rejected project does not appear anywhere in the catalog or navigation.

---

### User Story 2 - Evaluate Technical Depth on Individual Project Pages (Priority: P2)

An engineering team member or developer reviewing the candidate selects a project from the catalog to evaluate its real-world technical depth. The dedicated project page presents an evidence-based breakdown of the project: description, problem addressed, main features, technology stack, architecture, relevant technical decisions, screenshots when available, and verified links to the GitHub repository and production deployment when available.

**Why this priority**: Recruiters and engineers need concrete architectural and implementation evidence beyond a summary card to trust and evaluate the developer's technical judgment.

**Independent Test**: Can be fully tested by navigating to any published project's detail page and verifying that all required technical sections are populated exclusively with verified information, optional media/links behave accurately when present or absent, and navigation back to the catalog works.

**Acceptance Scenarios**:

1. **Given** a visitor selects an approved project from the catalog or visits its localized project URL directly, **When** the project page renders, **Then** the page displays the project's localized name, description, problem addressed, main features, technology stack, architecture overview, and relevant technical decisions.
2. **Given** the project has verified screenshots available, **When** the project page renders, **Then** the screenshots are displayed with meaningful localized alternative text and optimized visual delivery.
3. **Given** the project has no screenshots available, **When** the project page renders, **Then** the screenshot section is omitted cleanly with no broken images or empty placeholder frames.
4. **Given** the project has a verified public GitHub repository link and/or a verified working production URL, **When** the project page renders, **Then** each available verified link is prominently accessible, while unavailable live demos or private repositories are omitted cleanly without broken links or exposed private URLs.
5. **Given** any published project page, **When** its content is audited against the developer's repository evidence and approved inputs, **Then** zero unverified technical claims, fabricated metrics, or invented architecture details are present.

---

### User Story 3 - Curate Projects from Repositories at Development Time (Priority: P2)

Before publishing or updating the portfolio, the developer supplies a list of repository URLs for editorial review. As a development-time activity (never an automated feature of the deployed website), the development agent inspects each repository to analyze its purpose, implementation, features, architecture, and technologies, proposes which projects best demonstrate the developer's capabilities with evidence-based justifications, and flags any missing details (such as screenshots, deployment URLs, or unverified claims). The developer makes the final approval decision for each project, and approved project entries are stored as structured content decoupled from presentation components.

**Why this priority**: High-signal curation and strict content integrity differentiate a credible engineering portfolio from an unverified project dump, and content decoupling keeps maintenance low over time.

**Independent Test**: Can be fully tested by running the curation review against a provided set of repository URLs, verifying evidence-based proposals and missing-data flags, approving a subset while rejecting others, and confirming that only approved projects are published and editable independently of UI components.

**Acceptance Scenarios**:

1. **Given** the developer provides one or more repository URLs during development, **When** the development agent performs repository analysis, **Then** each candidate is documented with evidence-based findings covering purpose, implementation, features, architecture, technologies, and an explicit list of any missing assets or unverified information.
2. **Given** the analysis of candidate repositories is complete, **When** the agent presents a curation proposal, **Then** each recommendation includes concrete evidence-based justification tied to repository artifacts, without inventing unavailable details or deployment URLs.
3. **Given** the developer approves specific projects and rejects others, **When** the portfolio is prepared for publication, **Then** only developer-approved projects are included in the public catalog, individual project pages, navigation, and sitemap; rejected projects are completely excluded from public output.
4. **Given** an approved project needs copy updates, translation edits, or addition/removal from the catalog, **When** the developer updates the project's structured content record, **Then** the public site reflects the change without requiring modifications to presentation layout or UI components.
5. **Given** the deployed public website is inspected, **When** reviewing its runtime behavior and network requests, **Then** no automated repository fetching, live external repository API calls, or runtime curation features exist.

---

### User Story 4 - Navigate Seamlessly in Spanish and English (Priority: P3)

A Spanish-speaking or English-speaking visitor accesses the portfolio root URL or any localized page. Visiting the root URL redirects cleanly to the default language route. Visitors can switch between Spanish (`/es/`) and English (`/en/`) at any time via a visible language switcher, preserving their current page—including individual project pages—whenever the translation exists, with all navigation, UI controls, project content, and SEO metadata localized for the active language.

**Why this priority**: Bilingual parity expands reach across both Spanish-speaking and international engineering markets without duplicating user experience or losing context during navigation.

**Independent Test**: Can be fully tested by visiting `/`, verifying redirection to the default locale, browsing every page type under both `/es/` and `/en/`, using the language switcher on the landing page and on individual project pages, and inspecting localized metadata and `hreflang` links.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to the root route `/`, **When** the request is processed, **Then** the visitor is redirected to the configured default language landing page (`/es/`).
2. **Given** a visitor is viewing any page under `/es/` or `/en/` (including the landing page—with its `#about` and `#contact` sections—the project catalog, or an individual project page), **When** the visitor activates the language switcher to select the other language and a translation of that page exists, **Then** the visitor is taken directly to the exact equivalent page in the selected language.
3. **Given** a visitor switches language while viewing a page, **When** the localized page loads, **Then** all visible navigation items, headings, labels, buttons, project content, alternative text, document language attributes, and page metadata are displayed in the selected language with zero untranslated UI strings.
4. **Given** a visitor is on an individual project page where a target-language translation is unexpectedly unavailable, **When** the visitor attempts to switch languages, **Then** the system routes the visitor gracefully to the target language's project catalog (or landing page) rather than presenting a broken link or 404 error.

---

### User Story 5 - Customize Visual Theme Without Flash (Priority: P3)

A visitor opens the portfolio in their preferred operating system appearance (light or dark) and sees the matching theme immediately on first paint with no visual flash of the wrong color scheme. If the visitor chooses to override the theme using the visible theme selector, the selected theme applies immediately, meets contrast standards, and persists across page navigations, language switches, and subsequent visits.

**Why this priority**: A clean, flicker-free light/dark theme system reinforces visual polish and reading comfort for developers and recruiters reviewing technical documentation.

**Independent Test**: Can be fully tested by opening the site in fresh sessions under both light and dark OS preferences, checking for absence of theme flash on load, toggling the theme selector, navigating across pages and languages, and reloading the browser.

**Acceptance Scenarios**:

1. **Given** a first-time visitor with no saved theme preference whose operating system is set to Dark mode (or Light mode), **When** any page of the portfolio loads, **Then** the page renders immediately in Dark mode (or Light mode) matching the OS preference without flashing the opposite theme during initial rendering.
2. **Given** a visitor is on any portfolio page, **When** they locate and activate the visible theme selector via mouse, touch, or keyboard, **Then** the active theme switches immediately between Light and Dark with cohesive, accessible contrast.
3. **Given** a visitor has explicitly selected a theme, **When** they navigate to another page, switch languages, or close and reopen the site in a later visit, **Then** their chosen theme preference is preserved and applied prior to visual display without flashing.
4. **Given** a visitor has not explicitly overridden the theme, **When** their operating system theme changes while viewing the site, **Then** the portfolio adapts smoothly to the updated operating system preference.

---

### User Story 6 - Learn Background & Contact the Developer (Priority: P4)

After reviewing the developer's projects, a recruiter or potential collaborator wants concise professional context and a straightforward way to reach out. They view the About section for a brief professional introduction, education/relevant background, and technical interests without unnecessary personal details, then use the Contact section to access verified professional contact details and social/professional links without needing to submit a backend contact form.

**Why this priority**: Projects establish technical credibility first; concise background and clear contact options convert that interest into conversations while keeping scope static and lean.

**Independent Test**: Can be fully tested by navigating to the About and Contact sections in both Spanish and English, confirming concise developer-provided background content, checking that all contact and social links function properly, and verifying that no backend form is required.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to the About section in `/es/` or `/en/`, **When** the section renders, **Then** the visitor sees a brief professional introduction, education and relevant background, and technical interests based solely on developer-provided information, free of excessive personal details.
2. **Given** a visitor navigates to the Contact section in `/es/` or `/en/`, **When** the section renders, **Then** the visitor sees verified professional contact information (such as direct email link) and relevant professional/social profile links (such as GitHub and LinkedIn) that activate directly without requiring a backend form submission.
3. **Given** the overall page hierarchy, **When** viewing the portfolio from top to bottom or via navigation, **Then** the About section remains concise and visually subordinate to the project showcase.

---

### User Story 7 - Experience Accessible, Responsive & Discoverable Pages (Priority: P4)

Visitors access the portfolio from smartphones, tablets, laptops, and large monitors—using pointer devices, touch screens, or keyboard/assistive technologies—while search engines and social platforms index and preview shared links. Every page adapts cleanly across screen sizes, maintains full keyboard accessibility and WCAG 2.1 AA contrast, loads quickly with optimized media and minimal client-side scripting, and exposes accurate localized SEO metadata, canonical URLs, `hreflang` annotations, sitemap, and `robots.txt`.

**Why this priority**: Accessibility, responsiveness, performance, and SEO are foundational quality attributes that determine usability across devices and discoverability by recruiters and teams.

**Independent Test**: Can be fully tested across mobile, tablet, and desktop viewport widths using keyboard-only navigation, automated accessibility/contrast inspection, performance auditing, and direct inspection of rendered metadata, sitemap, and `robots.txt`.

**Acceptance Scenarios**:

1. **Given** any public portfolio page is opened at mobile (~375px), tablet (~768px), and desktop (~1280px+) widths, **When** the user scrolls and interacts with navigation, cards, language switcher, and theme selector, **Then** all layouts remain visually consistent, readable, and fully usable with zero unintended horizontal overflow or clipped interactive elements.
2. **Given** a visitor navigates the entire portfolio using only a keyboard, **When** tabbing through links, navigation, language switcher, theme selector, and project cards, **Then** every interactive control is reachable in a logical focus order, operable via keyboard, and displays a clear visible focus indicator.
3. **Given** a search engine crawler or social sharing tool fetches any public localized page, **When** inspecting the page metadata and root discovery files, **Then** each page provides unique localized title and description metadata, Open Graph metadata, a valid canonical URL, bidirectional `hreflang` links (including `x-default`), and the site exposes a valid `robots.txt` and sitemap listing only published localized routes.
4. **Given** a visitor loads any portfolio page with images on a desktop or mobile connection, **When** the page renders, **Then** images are delivered in optimized formats and display dimensions without causing layout shift, and core reading and navigation work cleanly with minimal client-side scripting.
5. **Given** any public page is viewed in either Light or Dark theme, **When** text and interactive controls are audited for readability, **Then** all foreground/background color pairings satisfy WCAG 2.1 AA contrast ratios.
6. **Given** a visitor has enabled reduced-motion preferences in their operating system, **When** interacting with the portfolio, **Then** non-essential animations and transitions are disabled or reduced accordingly.

---

### Edge Cases

- **Projects without production deployments**: When a published project has no verified working production URL, both its catalog card and individual project page MUST omit the live demo link entirely rather than showing a broken link, empty URL, or disabled "coming soon" button.
- **Approved projects with private repositories**: When a developer-approved project keeps its source repositories private, both its catalog card and individual project page MUST omit repository links entirely without exposing private repository URLs, implying public availability, or rendering broken/disabled repository controls.
- **Missing screenshots**: When a published project has no screenshots, its individual project page MUST cleanly omit the screenshot gallery section without leaving empty containers or broken images. When a project lacks a representative card image, the catalog card MUST render a clean, minimalist typographic or geometric fallback visual (never a broken image indicator) and the missing asset MUST be flagged to the developer during curation.
- **Missing translations**: Pre-publication validation MUST reject published content that is missing required Spanish or English translations. At runtime, if a visitor invokes the language switcher on a route whose equivalent target-language translation does not exist, the site MUST redirect gracefully to the target language's project catalog (for project routes) or landing page rather than returning a 404 error.
- **Invalid or incomplete project metadata**: Project entries missing required fields (such as localized title, localized short description, technologies, core detail sections, or a verified public repository URL when the project is marked as having a public repository) or containing malformed URLs MUST fail pre-publication validation and be surfaced clearly to the developer; incomplete entries MUST NEVER be silently filled with invented text or published in a broken state.
- **Language switching on individual project pages**: Switching languages while viewing an individual project page (for example, switching from the Spanish project route to its English equivalent, or vice versa) MUST navigate directly to the same project in the target language while preserving the active theme preference and without resetting the visitor back to the landing page.
- **Theme persistence & restricted browser storage**: If persistent client storage is unavailable or blocked (e.g., strict privacy mode), toggling the theme MUST still update the current page state cleanly without runtime errors, falling back gracefully to OS preference on subsequent loads.
- **Zero published projects**: If the portfolio is built before any projects have been approved for publication, the project catalog MUST display a clean, localized empty-state notice rather than an empty grid or broken layout.
- **Rejected or non-existent project URLs**: Navigating to an unknown URL or to a slug belonging to a rejected/unpublished project MUST return a clean, localized 404 page with navigation back to the portfolio; rejected projects MUST have no generated pages or sitemap entries.
- **Long text or dense technology lists**: Projects with unusually long titles, descriptions, or numerous technology tags MUST wrap cleanly within cards and detail views without overflowing containers or distorting card grid alignment across mobile, tablet, and desktop viewports.
- **Client-side scripting disabled**: When client-side scripting is disabled in the browser, all primary content (landing page, catalog, project detail pages, about, contact, language links, and external repository/demo links) MUST remain completely readable and navigable, with styling defaulting cleanly to the visitor's OS theme preference.

## Requirements *(mandatory)*

### Functional Requirements

#### Landing Page (F001)
- **FR-001** *(F001)*: Each localized landing page (`/es/` and `/en/`) MUST present a concise professional introduction and short developer description derived solely from developer-provided content.
- **FR-002** *(F001)*: Each localized landing page MUST provide direct, working links to the developer's GitHub profile, LinkedIn profile, and contact information.
- **FR-003** *(F001)*: Each localized landing page MUST provide clear navigation to the projects section and MUST give curated projects significantly greater visual prominence than biographical content.

#### Project Catalog (F002)
- **FR-004** *(F002)*: The portfolio MUST display a project catalog containing exclusively developer-approved projects.
- **FR-005** *(F002)*: Each approved project in the catalog MUST be presented in a dedicated card containing: localized project name, localized short description, representative image (or clean minimalist fallback when unavailable), main technologies list, link to its verified public GitHub repository if and only if the repository is public (omitted cleanly for private repositories), and navigation to its individual project page.
- **FR-006** *(F002)*: A project card MUST display a live demo link if and only if a verified working production URL exists for that project; otherwise, no live demo link or placeholder control may be rendered.

#### Individual Project Pages (F003)
- **FR-007** *(F003)*: Each developer-approved project MUST have its own dedicated localized page accessible under both `/es/` and `/en/`.
- **FR-008** *(F003)*: Each individual project page MUST present the project's localized description, problem addressed, main features, technology stack, architecture overview, and relevant technical decisions.
- **FR-009** *(F003)*: Each individual project page MUST display screenshots with meaningful localized alternative text when screenshots are available, and MUST cleanly omit the screenshot section when none are available.
- **FR-010** *(F003)*: Each individual project page MUST include the verified public GitHub repository link if and only if the project's repository is public (never linking to or exposing private repository URLs), and MUST include the live production link if and only if a verified working production URL exists.
- **FR-011** *(F003)*: All project descriptions, features, technologies, architecture details, and technical decisions MUST be backed by verifiable repository evidence or explicit developer-provided information; unverified claims or invented details MUST NEVER be published.

#### Project Curation — Development-Time Editorial Workflow (F004)
- **FR-012** *(F004)*: During development-time curation, the workflow MUST accept developer-supplied repository URLs and inspect each repository to analyze its purpose, implementation, features, architecture, and technologies.
- **FR-013** *(F004)*: The curation workflow MUST produce an evidence-based selection proposal identifying which projects best demonstrate the developer's technical capabilities, citing concrete repository evidence and explicitly listing any missing information, assets, or unverified claims.
- **FR-014** *(F004)*: The developer MUST retain final approval authority over which projects are published; projects rejected or not explicitly approved by the developer MUST NOT appear anywhere in the public portfolio (catalog, detail pages, navigation, or sitemap).
- **FR-015** *(F004)*: Structured project content MUST be maintained independently of UI presentation components so that projects can be added, updated, translated, or removed without altering layout or component code.
- **FR-016** *(F004)*: Repository analysis and project selection MUST remain strictly development-time editorial activities and MUST NOT exist as automated runtime features of the deployed website.
- **FR-017** *(F004)*: Pre-publication validation MUST reject project entries that have invalid URLs, missing required metadata fields, or incomplete required bilingual fields rather than publishing broken or fabricated content.

#### Internationalization (F005)
- **FR-018** *(F005)*: The portfolio MUST support full Spanish (`es`) and English (`en`) versions accessible via explicit language routes `/es/` and `/en/` (and corresponding language-prefixed sub-routes such as `/es/projects/`, `/en/projects/`, `/es/projects/[slug]/`, and `/en/projects/[slug]/`).
- **FR-019** *(F005)*: Navigating to the root route `/` MUST redirect visitors to the default language route (`/es/`).
- **FR-020** *(F005)*: The portfolio MUST provide a visible, accessible language switcher on every page that preserves the visitor's current page (including individual project pages) whenever the target-language translation exists, and falls back gracefully to the target language's project catalog or landing page if a translation is unavailable.
- **FR-021** *(F005)*: All user-facing elements—navigation, interface labels, headings, body copy, project content, alternative text, error pages, and SEO metadata—MUST be translated into both Spanish and English with full structural parity.

#### Theme System (F006)
- **FR-022** *(F006)*: The portfolio MUST support both Light and Dark visual themes with cohesive, restrained palettes that meet WCAG 2.1 AA contrast ratios in both modes.
- **FR-023** *(F006)*: Every page MUST provide a visible, keyboard-accessible theme selector allowing visitors to switch between Light and Dark themes.
- **FR-024** *(F006)*: On a visitor's first visit (when no saved preference exists), the portfolio MUST respect the visitor's operating system color-scheme preference.
- **FR-025** *(F006)*: Once a visitor selects a theme, the preference MUST persist across page navigations, language switches, and future visits, and MUST apply prior to visual rendering to prevent an incorrect theme flash on initial page load.

#### About & Contact Sections (F007, F008)
- **FR-026** *(F007)*: The portfolio MUST include a localized About section presenting a brief professional introduction, education and relevant background, and technical interests provided by the developer, avoiding excessive personal details.
- **FR-027** *(F008)*: The portfolio MUST include a localized Contact section providing developer-verified professional contact information and relevant social/professional links without requiring a backend contact form.

#### Responsive Design (F009)
- **FR-028** *(F009)*: All pages and components MUST adapt cleanly across desktop, tablet, and mobile viewports while preserving visual consistency, legibility, and full operability of all interactive controls without unintended horizontal overflow.

#### SEO & Performance (F010)
- **FR-029** *(F010)*: Every public page MUST define unique, localized page-specific metadata (page title and meta description) and Open Graph metadata.
- **FR-030** *(F010)*: Every public page MUST include a valid self-referencing canonical URL and bidirectional `hreflang` metadata connecting its Spanish and English equivalents (including `x-default`).
- **FR-031** *(F010)*: The published site MUST provide a valid sitemap listing all public localized routes (including published project pages and excluding rejected/unpublished projects) and a valid `robots.txt` file referencing the sitemap.
- **FR-032** *(F010)*: Media assets MUST be delivered in optimized formats and appropriate display sizes, and client-side scripting MUST be kept to the strict minimum necessary for essential interactive behavior (such as theme selection).

### Non-Functional Requirements

- **NFR-001 (Visual Restraint)**: The visual design MUST be sober, professional, and minimalist, maintaining consistent typography, spacing, and hierarchy across all pages without excessive animations, decorative clutter, or non-functional ornamentation.
- **NFR-002 (Semantic Structure)**: Every page MUST use valid semantic HTML structure, including proper page landmarks, a single primary heading per page with sequential heading levels, native interactive controls, and meaningful alternative text for informative images.
- **NFR-003 (Accessibility)**: All interactive controls MUST be fully keyboard-operable with logical focus order and visible focus indicators; color pairs in both Light and Dark themes MUST meet WCAG 2.1 AA contrast ratios (minimum 4.5:1 for normal text and 3:1 for large text and UI components); and non-essential motion MUST respect the user's reduced-motion preference.
- **NFR-004 (Loading Performance)**: Pages MUST load quickly on both desktop and mobile connections without layout shift from unoptimized media or unnecessary client-side script execution.
- **NFR-005 (Maintainability & Lean Dependencies)**: Project content MUST stay cleanly decoupled from UI components, and the project MUST avoid introducing unnecessary third-party dependencies.
- **NFR-006 (Content Integrity)**: Personal details, education, contact links, project metrics, features, architecture descriptions, and production URLs MUST NEVER be fabricated; missing data MUST be explicitly surfaced to the developer prior to publication.

### Out of Scope

The following capabilities are explicitly excluded from this portfolio specification:

- Backend services or custom server APIs.
- Databases or dynamic persistence layers.
- User authentication or authorization systems.
- Administrative dashboards.
- Content Management Systems (CMS).
- Blog or article publishing system.
- Analytics or visitor tracking infrastructure.
- Automated runtime GitHub API integration or automated live repository scraping.
- Backend contact forms or server-side email delivery.

### Key Entities *(include if feature involves data)*

- **Developer Profile**: Structured, localized, developer-verified identity data including professional name, concise introduction, short description, education/relevant background, technical interests, direct contact info, and professional profile links (GitHub, LinkedIn, etc.).
- **Project**: Structured, curated software showcase entry stored independently of UI components, containing a stable URL slug, approval status (approved vs. rejected/unpublished), localized text fields (name, short description, full description, problem addressed, main features, architecture summary, technical decisions), main technology tags, optional verified public GitHub repository URL (omitted when repositories remain private), optional verified working production URL, optional representative visual, and optional list of screenshots with localized alternative text.
- **Curation Record (Development-Time Artifact)**: Editorial analysis document linking each developer-provided repository URL to observed evidence (purpose, implementation, features, architecture, technologies), recommendation rationale, explicitly flagged missing information, and the developer's final publish/reject decision.
- **Localization Dictionary**: Keyed Spanish (`es`) and English (`en`) UI copy covering navigation labels, section headings, action labels, accessibility labels, fallback messages, error pages, and site-level metadata.
- **Theme Preference**: Visitor appearance setting (`light` or `dark`) resolved from saved visitor preference when present, or the operating system preference on first visit.
- **Page SEO Metadata**: Per-route localized metadata record containing page title, meta description, Open Graph fields, canonical URL, and `hreflang` alternate URL mappings.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001 (Project-First Comprehension)**: First-time visitors (recruiters or engineers) can identify the developer's role, locate the curated project catalog, and open an individual project page in under 15 seconds on both desktop and mobile viewports.
- **SC-002 (Factual Content Integrity)**: 100% of published personal details, project descriptions, technical decisions, architecture claims, and live demo links trace directly to verifiable repository evidence or explicit developer-provided inputs, with 0 fabricated claims or unverified production links.
- **SC-003 (Curation Enforcement)**: 100% of developer-rejected candidate repositories are absent from the public catalog, generated pages, navigation, and sitemap, and 100% of approved projects can be updated or removed solely by editing structured content without modifying UI components.
- **SC-004 (Bilingual Parity & Route Preservation)**: 100% of public pages, UI controls, project content, and page metadata are available in both `/es/` and `/en/`, and 100% of language switches on pages with existing translations preserve the visitor's exact page context (including individual project pages).
- **SC-005 (Flicker-Free Theme Persistence)**: Across 100% of tested cold loads and page navigations in both Light and Dark modes, visitors experience 0 incorrect theme flashes during initial rendering, OS theme preference is respected on first visit, and user-selected themes persist across reloads and language switches.
- **SC-006 (Accessibility Compliance)**: 100% of public pages in both Light and Dark themes pass automated and manual WCAG 2.1 AA verification with 0 critical or serious accessibility violations, 100% keyboard navigability of interactive controls, and full compliance with contrast and reduced-motion requirements.
- **SC-007 (Responsive Visual Integrity)**: 100% of public pages render without horizontal overflow, clipped controls, or broken layouts across mobile (375px), tablet (768px), and desktop (1280px+) viewports in both languages and both themes.
- **SC-008 (SEO & Discoverability Completeness)**: 100% of published localized pages include valid unique titles, meta descriptions, Open Graph tags, canonical URLs, and bidirectional `hreflang` tags; `robots.txt` and sitemap validate without errors and cover 100% of published localized pages and 0 unpublished/rejected pages.
- **SC-009 (Performance & Asset Efficiency)**: Primary page content becomes visible in under 1.5 seconds on standard mobile connections and under 1 second on desktop broadband with negligible visual layout shift during load, 100% of images are served in optimized sizes and formats, and 100% of core pages remain fully readable and navigable with minimal client-side scripting (and without scripting enabled).
- **SC-010 (Validation Resilience)**: Pre-publication validation catches 100% of invalid/incomplete project metadata entries and missing required translations before publication, and all edge cases (missing production URLs, missing screenshots, restricted storage, invalid routes) render cleanly without runtime errors or broken UI elements.

## Assumptions

- **Default Language for Root Redirect**: Because Spanish is listed first across both project requirements and governance rules, `/es/` is assumed as the default language for the root `/` redirect. This default is isolated to routing configuration and can be changed to `/en/` prior to launch if the developer prefers English as the entry locale.
- **Developer-Supplied Personal & Repository Data**: Personal details (name, professional introduction, education, background, technical interests, email, GitHub, LinkedIn) and candidate repository URLs will be supplied explicitly by the developer before curation and final publication; placeholder or invented data must never be published.
- **Static Public Delivery**: The portfolio is deployed as a static public website capable of serving clean localized routes (`/es/`, `/en/`, and localized project paths), root redirect, custom 404 handling, `robots.txt`, and a sitemap.
- **Project Slugs Across Locales**: Each approved project uses a single stable URL identifier mapped consistently across `/es/` and `/en/` so language switching deterministically resolves the matching translation.
- **Production URL Verification**: A production deployment URL is considered "verified" only when explicitly provided by the developer and confirmed reachable during development-time curation before publication.
- **Browser Support**: Target browsers are current evergreen desktop and mobile web browsers, with graceful readability when client-side scripting is disabled.

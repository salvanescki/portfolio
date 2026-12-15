# Project Curation & Repository Analysis Report

**Prepared**: 2026-12-14  
**Last Updated**: 2026-12-14 *(Final editorial decisions registered)*  
**Activity**: Development-time project curation (`F004`) for [spec.md](./spec.md)  
**Status**: **Authoritative Editorial Reference (Final Project Selection & Role Summaries Approved)** — The developer's final editorial decisions on project selection, repository visibility, personal responsibility summaries (all 6 approved projects confirmed), live demo policies, and screenshot review are registered below and supersede earlier pre-decision curation proposals. Remaining pre-publication items (screenshot preparation/approval, optional factual verifications, and developer profile inputs) are explicitly tracked at the end of this document. No application code, technical plan, tasks, or portfolio content files have been created from these findings.

> [!NOTE]
> **Verification Scope**: All 10 GitHub repositories were cloned and inspected directly (READMEs, directory trees, dependency manifests, CI workflows, source code, tests, and git commit history). All 4 production URLs and their linked backend APIs were verified via live HTTP requests and inspection of served HTML and compiled JavaScript bundles. Visual browser rendering could not be inspected directly in the initial analysis session because the Chrome DevTools MCP bridge was unavailable; visual/UI appearance of live apps must be confirmed during real screenshot capture and developer review before publication.

---

## Final Editorial Decisions — Executive Summary

### Approved Portfolio Selection (6 Projects)

| # | Project | Editorial Decision | Repository Visibility & Public Link Policy | Live Demo Policy | Approved Personal Contribution Summary | Screenshots Status |
|---|---|---|---|---|---|---|
| 1 | **Football Player Token Marketplace** | **APPROVED** | Public — link to verified public repo (`salvanescki/dapps2026GrupoQ`) | **Verified Live Demo** (`https://dapps2026-grupo-q.vercel.app/`) — login/registration required; visitors may register their own account | `"Backend, arquitectura, integración, frontend, infraestructura, CI/CD, etc."` *(see substantiation boundaries below)* | **Pending Developer Review** |
| 2 | **BlockRent** | **APPROVED** | Public — link to verified public repo (`CrisIanBech/unq-blockchain`) | **None** — not deployed (may cite verified Sepolia deployment record only) | `"Integración backend/frontend y servicios Web3."` | **Pending Developer Review** |
| 3 | **Similar Game** | **APPROVED** | **Private (all 3 repos remain private)** — **DO NOT link, expose private URLs, or imply public availability** | **Verified Live Demo** (`https://similar-web-app-production.up.railway.app/`) — cold start may take a few seconds | `"Pipeline NLP, procesamiento paralelo, Redis y optimización."` *(core pipeline only; preserve contributor distinction)* | **Pending Developer Review** |
| 4 | **K-NN over MNIST** | **APPROVED** | Public — link to verified public repo (`salvanescki/tpProgConcurrente`) | **None** — Java 21 CLI application | `"Concurrencia, estructuras de datos y algoritmo K-NN."` | **Pending Developer Review** *(CLI app; clean omission allowed if no real capture selected)* |
| 5 | **Palabras Encadenadas (Words)** | **APPROVED** | Public — link to verified public repo (`salvanescki/unq-ui-nicolas-salvanescki-trabajo-final`) | **Excluded / No Working Demo** — dictionary API returns `HTTP 402 DEPLOYMENT_DISABLED`; do **not** present demo as working or invent replacement | Verified **100% solo project** (26/26 commits by `salvanescki`; no separate team-role summary needed) | **Pending Developer Review** |
| 6 | **Extraescolar** | **APPROVED** *(supersedes prior exclusion recommendation)* | Public — link to verified public repo (`sd-extraescolar/extraescolar-web-app`); backend repo unavailable | **None** — not deployed | **Confirmed**: Nerdearla Vibeathon 2025 project extending Google Classroom with a stats/metrics dashboard (developer's part: KPI cards, Recharts charts, Google Classroom coursework/submission hooks, and client-side grade/submission aggregation) | **Pending Developer Review** |

### Excluded Projects (2 Projects — Retained in Research History Only)

| # | Project | Editorial Decision | Retention Policy |
|---|---|---|---|
| 7 | **MythosTCG** | **EXCLUDED** | Must **not** appear anywhere in the public portfolio (catalog, detail pages, navigation, or sitemap). Original research findings preserved below for historical auditability. |
| 8 | **The Binding of Isaac in Wollok** | **EXCLUDED** | Must **not** appear anywhere in the public portfolio (catalog, detail pages, navigation, or sitemap). Original research findings preserved below for historical auditability. |

> [!IMPORTANT]
> **Superseded Recommendation — Extraescolar**: In the initial curation analysis, *Extraescolar* was placed in Tier 4 (recommended to omit). The developer has explicitly **APPROVED** *Extraescolar* for the initial portfolio selection and confirmed its framing and personal contribution (a Nerdearla Vibeathon 2025 project extending Google Classroom, where the developer built the stats/metrics dashboard). This editorial decision supersedes the prior omission recommendation, while preserving the original research caveats (48-hour hackathon prototype, no automated test suite, missing `extraescolar-core-api` repo, no deployment, and `.env.example` `VITE_GOOGLE_CLIENT_SECRET` finding).

---

## Authoritative Editorial Policies & Publication Constraints

### 1. Repository Visibility & Linking Restrictions

- **Public Approved Repositories (5 projects)**: *Football Player Token Marketplace*, *BlockRent*, *K-NN over MNIST*, *Palabras Encadenadas (Words)*, and *Extraescolar* are public GitHub repositories and may include verified public repository links on catalog cards and individual project pages.
- **Private Approved Repositories — Similar Game (STRICT RESTRICTION)**:
  - Decision: **Keep all three repositories private.**
  - *Similar Game* is approved for presentation in the portfolio despite its repositories remaining private.
  - The public portfolio **MUST NOT** link to any of the three private repositories.
  - The public portfolio **MUST NOT** expose private repository URLs, private source code, or internal implementation details that are not already publicly documented.
  - The public portfolio **MUST NOT** imply that the repositories are public or render broken/disabled GitHub buttons.
  - Project copy must describe the project accurately using verified research while strictly preserving the distinction between the developer's documented contributions (`similar-core-api`) and work performed by other contributors (`similar-web-api`, `similar-web-app`).
- **Excluded Projects**: *MythosTCG* (private) and *The Binding of Isaac in Wollok* (public) are excluded and must have zero public pages, cards, links, or sitemap entries.

### 2. Production Demo Availability & Access Requirements

- **Football Player Token Marketplace — Visitor Self-Registration Allowed**:
  - Verified production URL: `https://dapps2026-grupo-q.vercel.app/` (must not be guessed or replaced).
  - Decision: **Visitors may register for their own account.**
  - The project page may link to the verified production frontend and explain that visitors can register their own account to explore the application.
  - **Strict guardrails**: Do **not** invent demo credentials; do **not** claim a preconfigured demo account exists; do **not** imply authentication is unnecessary. Preserve the verified fact that `/` is protected behind `ProtectedRoute` and requires login or registration (`/login` / `/register`) to access authenticated functionality.
- **Similar Game — Live Demo Available**:
  - Verified production URL: `https://similar-web-app-production.up.railway.app/`.
  - Verified working end-to-end; project copy may note brief cold-start wake-up latency on Railway if helpful, without fabricating SLA metrics.
- **Palabras Encadenadas (Words) — Included Without a Working Demo**:
  - Decision: **Include the project without a working demo.**
  - Do **not** present the existing GitHub Pages deployment as a functional live demo and do **not** render a live demo link for it in the portfolio.
  - Preserve the verified research finding that its external dictionary API (`https://word-api-hmlg.vercel.app/api/validate`) returns `HTTP 402 DEPLOYMENT_DISABLED`.
  - Do **not** claim the API issue has been fixed and do **not** invent a replacement demo or alternative deployment.
  - Present the project based on its actual repository implementation and documented capabilities.
- **BlockRent, K-NN over MNIST, and Extraescolar — No Production Deployment**:
  - None of these three projects has a live production deployment; omit live demo links cleanly per `spec.md` (`FR-006`, `FR-010`).

### 3. Approved Personal Contributions & Substantiation Boundaries

These descriptions are the developer's approved editorial summaries. They are **not** permission to invent implementation details, specific technologies, or sole ownership where team authorship exists:

1. **Football Player Token Marketplace**: `"Backend, arquitectura, integración, frontend, infraestructura, CI/CD, etc."`
   - *Editorial intent*: Reflect broad cross-cutting involvement across the full system, including infrastructure and deployment.
   - *Substantiation boundary*: Git history confirms `salvanescki` is the top committer (111 commits in a 3-person team alongside `joacodores` [49] and `Alessandro Giordanella` [32]), and the repository substantiates NestJS backend, `dependency-cruiser` architecture rules, React frontend, Docker Compose, GitHub Actions CI, SonarQube config, and Vercel/Render deployments. However, exact per-author ownership of cloud deployment accounts/infrastructure setup or every individual subsystem cannot be independently attributed from shallow git history alone—do **not** inflate this summary into unsupported sole-ownership claims or unverified feature/tool claims.
2. **BlockRent**: `"Integración backend/frontend y servicios Web3."`
   - *Substantiation boundary*: Supported by git history showing `salvanescki` as top committer (40 commits in a 3-person team), authoring modular property/rental sync services, centralized service registry, versioned sync checks, IPFS upload integration, and backend integration. Keep personal role framed around this approved summary rather than claiming sole authorship of the Solidity contracts.
3. **Similar Game**: `"Pipeline NLP, procesamiento paralelo, Redis y optimización."`
   - *Substantiation boundary*: Supported directly by `similar-core-api` git history (10 commits by `salvanescki` covering multi-process ranking precomputation, `OMP_NUM_THREADS=1`/`MKL_NUM_THREADS=1` optimization, Redis TTL/non-repetition window, retries, Docker integration tests, and early `/ranking` work). Preserve the explicit boundary that `similar-web-api` (0 commits by `salvanescki`) and `similar-web-app` (0 commits by `salvanescki`) were authored by other contributors—do **not** attribute their work to the developer.
4. **K-NN over MNIST**: `"Concurrencia, estructuras de datos y algoritmo K-NN."`
   - *Substantiation boundary*: Supported by balanced 3-person team git history (`salvanescki`: 18 commits; `Nicolás-Salvatore`: 20; `Cristopher Bechtholdt`: 12) in a pure Java 21 project implementing custom monitor concurrency primitives, data structures, and parallel K-NN. Do not claim sole authorship or unverified benchmark numbers.
5. **Palabras Encadenadas (Words)**: **Verified 100% solo project** (`salvanescki`: 26/26 commits). Full authorship is directly substantiated by git history; no separate team-role summary was needed.
6. **Extraescolar**: **Confirmed framing & responsibility**: Built for **Nerdearla Vibeathon 2025** with the goal of extending Google Classroom's functionality by adding features such as a **stats/metrics dashboard** *(developer's part in the project)*.
   - *Code-verified contribution details*: Confirmed directly from `salvanescki`'s 9 commits (`feature/gestion-de-notas` / PR #7 and `feature/get-data-notas`):
     - Modularized and built the stats/metrics dashboard (`src/features/notas/components/GradeManagement.tsx`, `StatsCards.tsx`, `ChartsSection.tsx`, `AssignmentStats.tsx`, `StudentList.tsx`) with global and per-assignment KPI cards (total submissions, pending count, normalized 0–100 average grade, and ≥ 70% pass rate), interactive Recharts visualizations (submission-status donut chart plus stacked horizontal bar charts by assignment and by course/cell), an assignment selector carousel, and a per-student submission/grading status list.
     - Implemented Google Classroom API hooks (`useGoogleCourseWork.ts`, `useGoogleSubmissions.ts`, `useAllGoogleSubmissions.ts`) to fetch coursework and paginated student submissions (`studentSubmissions.list`) with effect cleanup cancellation, and built the client-side aggregation hook (`useGradeStats.ts`) joining roster data with submissions to compute KPIs and chart datasets.
     - *Scope boundary*: Do **not** claim ownership of Google OAuth setup, `features/presencialidad` (attendance), or the unavailable `extraescolar-core-api` backend, and do **not** claim live email notifications (`handleSendNotification` is a placeholder stub).

### 4. Project Screenshots — Pending Editorial Asset Policy

- **Decision**: **Prepare screenshots for developer review.**
- **Current Status**: **PENDING PREPARATION & DEVELOPER APPROVAL** — No screenshots are approved yet. Do **not** add screenshots to the final portfolio or treat any visual asset as approved at this stage.
- **Mandatory Capture & Handling Rules**:
  1. Capture **only real applications** from verified live deployments or actual local project executions.
  2. **Never** fabricate, mock, or AI-generate screenshots of application interfaces.
  3. **Never** modify production data or perform destructive actions while capturing live applications.
  4. **Never** expose credentials, tokens, personal information, or sensitive data in any capture.
  5. If a project cannot be accessed or captured reliably (e.g., CLI-only runtime, undeployed multi-service stack requiring unavailable secrets/backend, or broken external API), **document the limitation** instead of inventing an image. Per `spec.md` (`FR-005`, `FR-009`), projects without approved screenshots cleanly omit the detail-page gallery and use a minimalist typographic/geometric card fallback.
  6. Every prepared screenshot remains **PENDING DEVELOPER APPROVAL** until explicitly accepted by the developer.
- **Preliminary Capture Feasibility by Approved Project**:
  - *Football Player Token Marketplace*: Verified live frontend (`https://dapps2026-grupo-q.vercel.app/`); capture must avoid destructive production actions and PII/credentials.
  - *Similar Game*: Verified live frontend (`https://similar-web-app-production.up.railway.app/`); non-destructive gameplay captures feasible after cold start without exposing private repository details.
  - *BlockRent*: Not deployed; real capture requires verified local execution with required Web3/MongoDB/maps configuration—otherwise document limitation.
  - *K-NN over MNIST*: Java 21 CLI app with no GUI; only genuine local terminal execution output (if useful and approved) or clean omission.
  - *Palabras Encadenadas (Words)*: Static UI loads, but broken dictionary API (`402`) prevents full live gameplay capture without mocking—only non-misleading start-screen/local state or documented limitation.
  - *Extraescolar*: Not deployed and relies on unavailable `extraescolar-core-api` backend + Google OAuth—document capture limitation if real local execution is blocked.

---

## Original Executive Overview & Live Verification Matrix (Preserved)

| # | Project | Editorial Decision | Repo Visibility | Production URL Status | End-to-End Live Status | Primary Technical Signal |
|---|---|---|---|---|---|---|
| 1 | **Football Player Token Marketplace** | **APPROVED** | Public | Verified (`HTTP 200` on Vercel) | **Live end-to-end** (Render API `/health/ready` `HTTP 200`: PostgreSQL, Redis, Football-Data all `up`) | Full-stack enterprise-grade architecture, OMS, observability, 199 test files |
| 2 | **BlockRent** | **APPROVED** | Public | Not deployed | N/A (Sepolia `deploy-v3.json` addresses recorded) | Full-stack Web3: Solidity ERC-721/ERC-4907 smart contracts + NestJS event indexer + React dApp |
| 3 | **Extraescolar** | **APPROVED** *(supersedes prior omission proposal)* | Public | Not deployed | N/A (frontend-only repo; core API repo not provided) | Hackathon React/TypeScript frontend integrating Google Classroom OAuth & Recharts |
| 4 | **Similar Game** | **APPROVED** | **Private (all 3 repos — kept private)** | Verified (`HTTP 200` on Railway) | **Live end-to-end** (after cold start, FastAPI `/health` and `POST /ranking` return `HTTP 200`) | Distributed 3-service NLP/embeddings + Redis precomputation architecture |
| 5 | **MythosTCG** | **EXCLUDED** | **Private** | Verified (`HTTP 200` on Netlify) | **Live static SPA** | Marketing landing page + OpenLayers interactive store locator map |
| 6 | **Palabras Encadenadas (Words)** | **APPROVED** *(no working live demo)* | Public | Loads (`HTTP 200` on GitHub Pages), **broken gameplay dependency** | **Degraded**: external dictionary API (`word-api-hmlg.vercel.app`) returns `HTTP 402 DEPLOYMENT_DISABLED`; `<title>` is `temp-vite` | Clean 100% solo React 19 + TypeScript UI with race-condition-safe async state |
| 7 | **K-NN over MNIST** | **APPROVED** | Public | None (Java CLI app) | N/A | Custom Java 21 concurrency primitives from scratch (monitors, thread pool, poison pill) |
| 8 | **The Binding of Isaac in Wollok** | **EXCLUDED** | Public | None (Wollok desktop game) | N/A | Rich OOP design patterns & procedural dungeon generator in educational language |

---

## Individual Repository Audits

### 1. Football Player Token Marketplace

- **Editorial Decision**: **APPROVED**
- **Approved Personal Contribution Summary**: `"Backend, arquitectura, integración, frontend, infraestructura, CI/CD, etc."` *(Reflects broad cross-cutting involvement including infrastructure and deployment within a 3-person team; do not extrapolate into unsupported sole-ownership or unverified feature/tool claims—see substantiation note below.)*
- **Repository**: `https://github.com/salvanescki/dapps2026GrupoQ` (**Public**, pushed `2026-12-01`) — Public link approved.
- **Production URL**: `https://dapps2026-grupo-q.vercel.app/` — Verified live link approved; **visitors may register their own account** (`/register`) to explore authenticated functionality (do not invent credentials or claim a preconfigured demo account).
- **Screenshots**: **Pending Developer Review** (prepare real, non-destructive, non-sensitive captures for approval).
- **Git Authorship (last 50+ commits in shallow history)**: Team of 3 (`salvanescki` / `Nicolás Leonel Salvanescki`: 111 commits; `Alessandro Giordanella`: 32; `joacodores` / `Dores Joaquin`: 49). *(Note: Repository artifacts confirm backend, `dependency-cruiser` architecture rules, frontend, Docker Compose, GitHub Actions CI, SonarQube config, and Vercel/Render deployments; exact per-author ownership of cloud deployment configs or individual modules cannot be independently verified from shallow git history alone.)*

#### Purpose & Problem Solved
A full-stack platform for querying, valuing, and trading player-backed tokens tied to football performance metrics across Europe's top five leagues (Premier League, Bundesliga, La Liga, Serie A, Ligue 1). It bridges real-world sports data ingestion with deterministic mathematical token pricing, order-book trading with escrow custody, portfolio valuation, and operational observability.

#### Main Implemented Features (Code-Verified)
- **Authentication & RBAC**: Stateless JWT (`passport-jwt`), `bcryptjs` password hashing, and role-based access (`ADMIN` and `USUARIO`), with automatic admin bootstrap on startup.
- **Player Catalog**: Filtering by league, team, and position, text search, infinite scroll, and player detail modals (`PlayersCatalogView`, `useInfinitePlayers`).
- **Automated Data Ingestion & Scraping**: WhoScored scraping adapter using `playwright` + `playwright-extra` + `puppeteer-extra-plugin-stealth`, player name normalization, `football-data.org` synchronization client, and ingestion execution audit records.
- **Valuation Engine & Team of the Week**: Versioned, immutable valuation strategies (`GLOBAL` and `POSICIONAL`), historical quote snapshots, scheduled recalculation (`@nestjs/schedule`), and weekly Team of the Week views (`SoccerPitch`, `TeamOfTheWeekView`).
- **Order Management System (OMS)**: Primary market purchases from the admin treasury at current official valuation, and secondary peer-to-peer sell orders with escrowed locked balances (`cantidadBloqueada`) and wash-trading prevention.
- **Portfolio & Audit Trail**: Real-time net worth calculation, weighted average cost basis (PPP), unrealized PnL, Recharts price/portfolio charts, transaction history, and global audit trail for admins.
- **Observability & Admin Governance**: Dedicated `ObservabilityView` and `AdminGovernanceView`, Prometheus metrics (`@willsoto/nestjs-prometheus`, `prom-client`), structured Pino logging (`nestjs-pino`), audit logging interceptor/decorator (`@AuditarOperacion`), and Kubernetes-style Terminus `/health/live` and `/health/ready` probes checking PostgreSQL, Redis, and Football-Data.org.

#### Actual Technology Stack
- **Backend**: NestJS 11, TypeScript 5.3, TypeORM 0.3, PostgreSQL 16 (with 6 explicit migrations), Redis (`ioredis`), Passport/JWT, Swagger/OpenAPI (`/api/docs`), `@nestjs/terminus`, `prom-client`, `nestjs-pino`, Playwright Extra Stealth.
- **Frontend**: React 18, TypeScript, Vite, React Router 7, Recharts 2, Zod 4, custom CSS/styles.
- **Quality & DevOps**: Jest 30 + Supertest + Testcontainers (`@testcontainers/postgresql`), Vitest + React Testing Library (`jsdom`), **Dependency Cruiser** architectural boundary tests (`backend/.dependency-cruiser.cjs`), GitHub Actions CI, Docker Compose, Postman collections, SonarQube Cloud configuration (`sonar-project.properties`), and Spec-Kit documentation (`specs/`).

#### Architectural Decisions & Technical Challenges
- **Enforced Layered/Clean Architecture**: `backend/.dependency-cruiser.cjs` programmatically enforces 6 architectural rules in CI (`npm run test:arch`): pure domain layer, controllers forbidden from touching data-access directly, no circular dependencies, and explicit documented technical-debt allowlists.
- **Test Pyramid at Scale**: Contains **125 backend test files** (unit, integration with Testcontainers, E2E) and **74 frontend test files** (unit, integration, E2E critical user journeys).
- **Resilient Caching & Health Diagnostics**: Redis caching (`BaseRedisCacheService`, `MarketplaceCacheService`) with degraded-mode handling and multi-dependency readiness probes.
- **Cross-Cutting Auditability**: Custom NestJS middleware, interceptor, and aspect decorator (`auditar-operacion.decorator.ts`) with log sanitization (`audit-sanitizer.util.ts`).

#### Portfolio Highlights
- Strongest demonstration of production-grade software engineering discipline in the entire candidate pool: architecture fitness functions (`dependency-cruiser`), real observability (Prometheus/Pino/Terminus), complex financial/trading domain logic (OMS + escrow + PnL), and massive automated test coverage.

#### Production URL Verification
- **Verified — Live & Matching**: `https://dapps2026-grupo-q.vercel.app/` returns `HTTP 200` on Vercel with `<title>Football Token Marketplace - Acceso</title>` matching `frontend/index.html` identically.
- Its compiled bundle (`/assets/index-cnz7Xi7Z.js`) targets `https://dapps2026grupoq.onrender.com`, which responded `HTTP 200` on both `/health/live` and `/health/ready` (`database: up`, `redis: up`, `footballData: up`).
- *UX & editorial demo note for portfolio visitors*: `/` is behind `ProtectedRoute`, so visitors land on `/login` (with `/register` available). Per editorial decision, the project page may link to `https://dapps2026-grupo-q.vercel.app/` and explain that visitors can register their own account to explore the application. Do **not** invent demo credentials, claim a preconfigured demo account exists, or imply authentication is unnecessary.

---

### 2. BlockRent

- **Editorial Decision**: **APPROVED**
- **Approved Personal Contribution Summary**: `"Integración backend/frontend y servicios Web3."`
- **Repository**: `https://github.com/CrisIanBech/unq-blockchain` (**Public**, pushed `2026-07-08`) — Public link approved.
- **Production URL**: Not deployed (confirmed) — Omit live demo link.
- **Screenshots**: **Pending Developer Review** (requires verified real local execution if feasible; otherwise document capture limitation).
- **Git Authorship**: Team of 3 (`salvanescki` / `Nicolás Leonel Salvanescki`: 40 commits — highest commit count; `Cristopher Bechtholdt` / `CrisIanBech`: 21 commits; `Agüero, Fernando`: 6 commits).

#### Purpose & Problem Solved
A decentralized real-estate rental platform built for the UNQ Blockchain Seminar (`2026 1C`) that eliminates intermediaries by representing property ownership and temporary rental occupancy as on-chain NFTs, automating rent payments, security deposit escrow, inflation/late-fee rules, verified tenant reviews, and token-gated smart-lock access.

#### Main Implemented Features (Code-Verified)
- **Smart Contract Layer (`contracts/`)**:
  - `PropertyNFT.sol` (ERC-721 `ERC721URIStorage` + `AccessControl` with `MINTER_ROLE`): permanent property ownership token emitting coordinates and metadata URI.
  - `RentalNFT.sol` (ERC-4907 user-extension over ERC-721): temporary occupancy rights with expiration timestamp (`UpdateUser`), minted/managed by active agreements and burned on termination.
  - `RentalAgreement.sol` (`ReentrancyGuard`): full rental lifecycle (`PendingSignatures -> Active -> Completed/Cancelled/Defaulted`), dynamic landlord resolution via `PropertyNFT.ownerOf()`, security deposit escrow (`Locked -> Released/Claimed`), basis-point (BPS) inflation adjustments and late penalties.
  - `RentalAgreementFactory.sol`: factory preventing duplicate active leases per property and acting as global registry.
  - `Review.sol`: on-chain property reviews restricted to verified active/completed tenants.
- **Backend Indexer & Metadata API (`backend/`)**:
  - NestJS 11 + Mongoose/MongoDB service with an Ethers v6 `BlockchainService` that replays historical `PropertyMinted` and `UpdateUser` events in 9,000-block chunks and listens for live chain events.
  - Geospatial property search (`$near` + `$maxDistance` in MongoDB) filtering only currently unrented/expired properties.
  - IPFS metadata & image upload pipeline via Pinata (`uploadImagesToPinata`) and geocoding service.
- **Web3 Frontend (`frontend/`)**:
  - Wallet connection, landlord dashboard (`my-properties.page.tsx`), manual NFT import, property creation with IPFS upload, tenant rental management (`my-rentals.page.tsx`: sign agreement, pay rent, cancel, payment history drawer, submit on-chain review), map-based property search (`@react-google-maps/api`), and an interactive `smartlock.page.tsx` demonstrating token-gated occupancy verification.
  - Automated ABI synchronization script (`frontend/scripts/sync-abi.js`).

#### Actual Technology Stack
- **Smart Contracts**: Solidity 0.8.24 (EVM Cancun), Hardhat 3, Hardhat Ignition, OpenZeppelin Contracts 5.6, Ethers v6, Mocha/Chai (5 test files, 1,120 lines of contract tests). Deployed to Ethereum Sepolia (`contracts/deployments/deploy-v3.json`, `chainId: 11155111`).
- **Backend**: NestJS 11, TypeScript, MongoDB (`@nestjs/mongoose`), Ethers v6, Pinata/IPFS, Docker & Docker Compose.
- **Frontend**: React 19, TypeScript 5.7, Vite 6, Zustand 5, React Router 7, MUI 9, Tailwind CSS 4, shadcn/Base UI, React Hook Form + Zod 4, Google Maps API, Ethers v6, Nginx Dockerfile.

#### Architectural Decisions & Technical Challenges
- **Hybrid On-Chain / Off-Chain Indexing Pattern**: Smart contracts remain the source of truth for ownership, escrow, and reviews, while the NestJS + MongoDB indexer bridges Web3 limitations (geospatial search, rich metadata queries) via chunked block replay and live event listeners.
- **Dynamic Ownership Transfer Resilience**: `RentalAgreement` resolves the landlord dynamically from `PropertyNFT.ownerOf()`, allowing property ownership to change without breaking rent payouts.
- **Frontend Sync & Race-Condition Handling**: Commit history shows `salvanescki` specifically authored modular property/rental sync services, centralized service registry, version-based sync checks to prevent store race conditions, IPFS upload integration, and backend integration.
- **Dual-Standard NFT Modeling**: Clean separation of permanent ownership (ERC-721) vs. time-bounded occupancy rights (ERC-4907), enabling downstream verification like the Smart Lock interface.

#### Portfolio Highlights
- Demonstrates full-stack systems integration across an uncommon and technically demanding triad: **Solidity smart contracts + event-driven backend indexer + Web3 React frontend**, with verified Sepolia testnet deployments and strong personal ownership by `salvanescki`.

#### Production URL Verification
- Not deployed (no live demo link should be displayed unless deployed later).

---

### 3. Extraescolar (Nerdearla Vibeathon 2025)

- **Editorial Decision**: **APPROVED** *(Explicit developer decision superseding the prior editorial recommendation to omit. Original hackathon caveats remain documented below.)*
- **Approved Framing & Personal Contribution Summary**: Project built for **Nerdearla Vibeathon 2025** to extend Google Classroom's functionality with additional features such as a **stats/metrics dashboard** — **developer's part**: building the stats/metrics dashboard UI, Recharts visualizations, Google Classroom coursework/submissions data hooks, and client-side grade/submission aggregation (`features/notas`).
- **Repository**: `https://github.com/sd-extraescolar/extraescolar-web-app` (**Public**, created `2025-09-25`, last pushed `2025-09-26`) — Public link approved; companion backend repository (`extraescolar-core-api`) is not provided.
- **Production URL**: Not deployed (confirmed) — Omit live demo link.
- **Screenshots**: **Pending Developer Review** (capture may be blocked without unavailable backend and Google OAuth; document limitation rather than fabricating visuals).
- **Git Authorship**: Hackathon team of 3 over 2 days (`Cristopher Bechtholdt` / `CrisIanBech`: 36 commits; `hernandosebastian`: 10 commits; `salvanescki` / `Nicolás Leonel Salvanescki`: 9 commits across `feature/gestion-de-notas` / PR #7 and `feature/get-data-notas`).

#### Purpose & Problem Solved
Built during Nerdearla Vibeathon 2025 as an intelligent companion web app for Google Classroom aimed at teachers, students, and educational coordinators—providing consolidated dashboards, attendance tracking (`presencialidad`), and grade analytics (`notas`) across cohorts.

#### Main Implemented Features (Code-Verified)
- **Google OAuth & Classroom Integration**: Sign-in via Google OAuth (`gapi-script`), course listing, student roster, coursework, and submission hooks (`useGoogleRoster`, `useGoogleCourseWork`, `useGoogleSubmissions`).
- **Dashboard (`features/dashboard`)**: Summary KPI cards and Recharts bar charts aggregating course/grade metrics.
- **Stats & Metrics Dashboard / Grade Management (`features/notas` — developer's verified contribution)**:
  - **KPI Summary Cards (`StatsCards.tsx`, `AssignmentStats.tsx`)**: Displays global and per-assignment totals for submissions (`Entregas`), pending work (`Pendientes`), normalized 0–100 average grade (`Promedio`), and pass rate (`Aprobación`, ≥ 70% threshold).
  - **Interactive Charts (`ChartsSection.tsx`, Recharts)**: Donut chart (`Entregas totales`) breaking down submission states (`corregida`, `entregada`, `comenzada`, `reclamada`), plus stacked horizontal bar charts comparing status breakdowns per assignment (`Entregas por tarea`) and per course/cell (`Entregas por célula`).
  - **Assignment Carousel & Student Breakdown (`GradeManagement.tsx`, `StudentList.tsx`)**: Interactive carousel of real Google Classroom assignments linked to a per-student detail list with visual priority indicators for graded (pass/fail), submitted awaiting grading, and pending submissions *(note: the reminder mail button's `handleSendNotification` handler is a stub with no email backend)*.
  - **Google Classroom Data Hooks & Aggregation (`useGoogleCourseWork.ts`, `useGoogleSubmissions.ts`, `useAllGoogleSubmissions.ts`, `useGradeStats.ts`)**: Client-side hooks fetching course assignments and paginated student submissions (`studentSubmissions.list`) across all course assignments with cleanup cancellation guards, plus `useGradeStats` joining roster students with submissions to normalize grades (`assignedGrade / maxPoints * 100`) and build all KPI and chart datasets.
- **Attendance Tracking (`features/presencialidad`)**: Hybrid attendance model combining Google Classroom rosters with a companion backend (`cohorteService`, `eventoService`, attendance calendar, event creation/deletion).

#### Actual Technology Stack
- React 18, TypeScript 5.8, Vite 7, React Router 7, Tailwind CSS 3, shadcn/ui (Radix UI primitives), Recharts 2, React Hook Form + Zod 3, `gapi-script`, `react-helmet-async`, `next-themes`, `@vercel/analytics`.

#### Architectural Decisions & Technical Challenges
- **Feature-Sliced Frontend Structure**: Organized under `src/features/` (`home`, `login`, `dashboard`, `notas`, `presencialidad`, `about`) with domain-specific hooks and components.
- **Hybrid Data Aggregation**: Merges client-side Google Classroom API responses with custom REST API endpoints (`VITE_EXTRAESCOLAR_CORE_API_BASE_URL`).
- **Hackathon Trade-offs (Important Risks)**:
  - **No automated test suite** in the repository.
  - **Incomplete system visibility**: Depends on an external `extraescolar-core-api` backend whose repository is not provided.
  - **Security smell in `.env.example`**: Lists `VITE_GOOGLE_CLIENT_SECRET=` as a Vite client-exposed environment variable.
  - Includes a large number of scaffolded/boilerplate `src/components/ui/*` shadcn components.

#### Portfolio Highlights
- Shows rapid hackathon execution, Google Classroom API integration, and data visualization (`Recharts`), though the codebase clearly reflects a 48-hour hackathon prototype rather than a hardened production system.

#### Production URL Verification
- Not deployed (confirmed).

---

### 4. Similar Game

- **Editorial Decision**: **APPROVED** *(with private-repository linking restrictions)*
- **Approved Personal Contribution Summary**: `"Pipeline NLP, procesamiento paralelo, Redis y optimización."` *(Strictly scoped to the developer's documented core-pipeline contributions; preserve distinction from work by other contributors in `similar-web-api` and `similar-web-app`.)*
- **Repository Visibility & Linking Policy**: **PRIVATE — Keep all three repositories private.**
  - **Public Repository Links**: **None.** Do **not** link to private repositories, do **not** expose private repository URLs, source code, or non-public implementation details in the portfolio, and do **not** imply that the repositories are public.
  - *Internal curation audit identifiers only (PRIVATE — DO NOT EXPOSE URLS IN PUBLIC PORTFOLIO)*: `similar-web-app` (pushed `2026-03-10`), `similar-web-api` (pushed `2026-03-10`), `similar-core-api` (pushed `2026-03-10`).
- **Production URL**: `https://similar-web-app-production.up.railway.app/` — Verified live link approved.
- **Screenshots**: **Pending Developer Review** (real non-destructive captures from verified live deployment may be prepared for approval without exposing non-public repo internals).
- **Git Authorship**:
  - `similar-core-api`: `Cristopher Bechtholdt` (12 commits), `salvanescki` / `Nicolás Leonel Salvanescki` (10 commits — multi-process ranking precomputation, config/error refactoring, TTL/non-repetition window, retry logic, Docker integration tests, `/ranking` endpoint).
  - `similar-web-api`: `Cristopher Bechtholdt` / `CrisIanBech` (5 commits; 0 commits attributed to `salvanescki` in this split repo).
  - `similar-web-app`: `hernandosebastian` (27 commits), `Cristopher Bechtholdt` / `CrisIanBech` (12 commits; 0 commits attributed to `salvanescki`).

#### Purpose & Problem Solved
A daily Spanish semantic word-guessing game ("Adivina la Palabra" / Semántika, inspired by Contexto/Semantle). Players submit words and receive a semantic proximity rank (`#1` = secret word) calculated via NLP word embeddings—solved without running expensive ML inference per user request.

#### Main Implemented Features (Code-Verified)
- **Batch Semantic Precomputation (`similar-core-api`)**:
  - Selects a daily Spanish secret word from `infrastructure/words.txt` + `frequency.csv` while enforcing a configurable 60-day non-repetition window in Redis.
  - Encodes vocabulary via HuggingFace `SentenceTransformer` embeddings with optional **multi-process CPU pooling** (`start_multi_process_pool`, `OMP_NUM_THREADS=1` / `MKL_NUM_THREADS=1` to prevent BLAS thread oversubscription).
  - Computes normalized cosine similarity using high-precision NumPy (`float128` fallback to `float64`) and precomputes the full daily ranking into Redis (`daily_word:YYYY-MM-DD` and `rankings:YYYY-MM-DD`) with configurable TTLs and network retry logic.
  - Idempotent periodic execution (exits early if next-day ranking already exists).
- **Low-Latency Read API & CLI (`similar-web-api`)**:
  - Passive FastAPI service (`POST /ranking`, `GET /health`) reading precomputed rankings directly from Redis with zero ML runtime overhead.
  - Includes a standalone terminal CLI client (`cli/`) and API/CLI integration tests.
- **Interactive Web Frontend (`similar-web-app`)**:
  - Chat-like guess input (`chat-panel.tsx`), live proximity ranking list (`ranking-panel.tsx`), win celebration (`win-celebration.tsx`), and an exponential-backoff retry HTTP client (`src/lib/game-api.ts`) distinguishing business errors (`WordNotFoundError`, `NoRankingsAvailableError`, `InvalidWordError`) from transient network/server errors.

#### Actual Technology Stack
- **Core ML Worker (`similar-core-api`)**: Python 3.11, `sentence-transformers` 2.7, `huggingface-hub`, NumPy/PyTorch, Pydantic 2.5, Redis 7 (`redis-py`), Docker, Pytest (unit + Docker integration tests), Clean Architecture (`domain/`, `application/`, `infrastructure/`).
- **Web API (`similar-web-api`)**: Python, FastAPI, Uvicorn, Pydantic 2.5, Redis, Docker, Pytest.
- **Frontend (`similar-web-app`)**: React 19, TypeScript 5.7, Vite 6, Tailwind CSS 4, Radix UI / shadcn primitives, Lucide icons. *(Note: `PROJECT_SUMMARY.md` in the repo erroneously describes a Next.js `app/` structure, whereas the actual code is React 19 + Vite 6.)*

#### Architectural Decisions & Technical Challenges
- **CQRS / Offline-Compute vs. Online-Read Decoupling**: Separating heavy NLP embedding computation (`similar-core-api`) from the stateless read API (`similar-web-api`) via Redis is a textbook scalable architecture decision—eliminating ML latency and memory footprint from user-facing HTTP servers.
- **CPU Multi-Processing Optimization**: Explicitly pins `OMP_NUM_THREADS=1` and `MKL_NUM_THREADS=1` before spawning multi-process SentenceTransformer workers (`5e5e362` by `salvanescki`) to avoid thread oversubscription, with automatic fallback to single-process encoding.
- **Clean Architecture in Python**: Clear separation of `domain`, `application/use_cases`, `infrastructure`, and `presentation` layers across both Python services, backed by unit and real Docker integration tests.

#### Portfolio Highlights & Editorial Constraints
- Exceptional systems-architecture story combining **Python, NLP/ML embeddings, Redis, FastAPI, Clean Architecture, Docker, and a working live deployment**. Adds major technical diversity beyond TypeScript/NestJS.
- **Resolved editorial constraints (must be enforced in portfolio content)**:
  1. All 3 repositories remain **private**: present the project accurately without any GitHub repository links, without exposing private repository URLs or non-public source/implementation details, and without implying public source availability.
  2. Commit attribution shows `salvanescki`'s direct work is primarily in `similar-core-api` (and early `/ranking` + test work prior to the split); portfolio copy must use the approved summary (`"Pipeline NLP, procesamiento paralelo, Redis y optimización."`) and never attribute `similar-web-api` or `similar-web-app` authorship to the developer.

#### Production URL Verification
- **Verified — Live & Working End-to-End**: `https://similar-web-app-production.up.railway.app/` returns `HTTP 200` on Railway (`<title>Adivina la Palabra</title>` matching `04a-similar-web-app/index.html`).
- Its compiled bundle targets `https://astonishing-serenity-production-2b76.up.railway.app`. On first hit, the backend returned `502` while waking from Railway sleep; seconds later it returned `HTTP 200` on `/health` (`{"status":"healthy"}`) and `HTTP 200` on `POST /ranking` (`{"word":"perro","date":"2026-12-14","ranking":9202}`), confirming the full daily pipeline is active today!

---

### 5. MythosTCG

- **Editorial Decision**: **EXCLUDED** *(Excluded from initial portfolio selection; retained here solely as historical curation evidence. MUST NOT appear in public portfolio, navigation, or sitemap.)*
- **Repository**: `https://github.com/Mythos-TCG/web-app` (**PRIVATE**, pushed `2025-03-06`)
- **Production URL**: `https://celebrated-daifuku-90d995.netlify.app/`
- **Git Authorship**: Team of 4+ (`Mipmipp`: 130 commits; `hernandosebastian` / `Sebastián Hernando`: 128 commits; `Cristopher Bechtholdt` / `CrisIanBech`: 100 commits; `salvanescki`: **5 commits** focused on adding React Router routing and refactoring/migrating the OpenLayers map section).

#### Purpose & Problem Solved
Promotional landing website and physical store locator map for the Mythos Trading Card Game (TCG), presenting game overview, expansions, products, card rarity tiers ("epicity"), news, and an interactive store finder map.

#### Main Implemented Features (Code-Verified)
- **Promotional Landing Page (`/`)**: Modular sections (`hero`, `summary`, `card-count` with CountUp, `epicity`, `expansions`, `products`, `tier-selection`, `news`, `stores-preview`, `footer`) with Framer Motion animations, tsParticles effects, and carousels (`react-slick`, `react-multi-carousel`).
- **Interactive Store Locator Map (`/map`)**: OpenLayers (`ol` 10 + `ol-ext`) map plotting static store data (`shops.data.tsx`), user geolocation (`useLocation`), distance calculation (`measure-distance.utils.tsx`), filtering modal, and shop list sidebar.
- **Smoke Test**: Despite `README.md` stating tests are "Not Implemented", `tests/web-app.spec.ts` contains a Playwright E2E smoke test checking hero rendering and navigation to `/map`.

#### Actual Technology Stack
- React 18, TypeScript 5.2, Vite 5, React Router 7, OpenLayers (`ol` 10 + `ol-ext`), Framer Motion 11, `@tsparticles/react`, `react-slick`, `react-multi-carousel`, Husky + lint-staged + ESLint + Prettier, Playwright.

#### Architectural Decisions & Technical Challenges
- Feature-based folder structure under `src/features/` with image preloading utility (`preload-images.ts`) and custom OpenLayers feature/style mappers.
- Purely static frontend using hardcoded shop data (no backend, no game engine, no commerce/auth).

#### Portfolio Highlights & Limitations
- While the OpenLayers map migration is solid frontend work, **3 major factors reduce its portfolio value**:
  1. The repository is **private**.
  2. `salvanescki`'s verified footprint in git history is very small (**5 of 363 commits**, ~1.4%).
  3. It is primarily a promotional landing site + static map, offering significantly less engineering depth than Projects 1, 2, 4, or 7.

#### Production URL Verification
- **Verified — Live Static App**: `https://celebrated-daifuku-90d995.netlify.app/` returns `HTTP 200` on Netlify (`<title>Mythos TCG</title>` matching `index.html`; compiled 853KB JS bundle references `Mythos`, `store`, `card`, `expansion`).

---

### 6. Palabras Encadenadas (Words)

- **Editorial Decision**: **APPROVED — Include without a working live demo**
- **Personal Contribution Status**: **Verified 100% solo project** (`salvanescki` / `Nicolás Leonel Salvanescki`: 26 of 26 commits; full authorship substantiated by git history).
- **Repository**: `https://github.com/salvanescki/unq-ui-nicolas-salvanescki-trabajo-final` (**Public**, pushed `2026-06-27`) — Public link approved.
- **Production URL / Live Demo Policy**: **Do NOT present as a working live demo; omit live demo link in the portfolio.** *(Original GitHub Pages URL `https://salvanescki.github.io/unq-ui-nicolas-salvanescki-trabajo-final/` loads the static bundle, but its external dictionary API `https://word-api-hmlg.vercel.app/api/validate` returns `HTTP 402 DEPLOYMENT_DISABLED`. Do not claim the issue is fixed and do not invent a replacement demo or alternative deployment.)*
- **Screenshots**: **Pending Developer Review** (broken dictionary API prevents full live gameplay capture without mocking; capture only real non-misleading UI or document limitation).
- **Git Authorship**: **100% solo project** (`salvanescki` / `Nicolás Leonel Salvanescki`: 26 commits).

#### Purpose & Problem Solved
Final integrator project for UNQ User Interface Construction: a timed Spanish word-chaining web game where each submitted word must start with the last letter of the previous word, validated both locally and against a remote Spanish dictionary API, with turn countdowns and a persistent top-10 leaderboard.

#### Main Implemented Features (Code-Verified)
- **Full Game Loop**: Start screen (username validation + rules), interactive game board with chained word list (`ChainedWordsList`, `WordChainItem`), circular countdown ring (`TimerRing`, 15s turns with pulsing warning at ≤ 3s), and Game Over summary screen.
- **Two-Stage Word Validation**: Local rules (character validation, duplicate detection, last-letter-to-first-letter chaining) followed by async remote dictionary validation (`src/services/wordApi.ts`).
- **Race-Condition-Safe Async Hook (`useGame.ts`)**: Uses synchronous `useRef` locks (`isSubmittingRef`, `statusRef`) to prevent double submissions, stale closures, and timer drift while awaiting network validation.
- **Persistent Leaderboard**: Top-10 scores persisted in `localStorage` with unique `sessionId` highlighting of the just-completed run (`leaderboardService.ts`).

#### Actual Technology Stack
- React 19, TypeScript 6, Vite 8, pure custom CSS (zero UI framework dependencies), ESLint 10 + `oxlint`.

#### Architectural Decisions & Technical Challenges
- **Zero-Runtime-Dependency Minimalism**: Only `react` and `react-dom` in `dependencies` — showcases clean hand-crafted CSS, responsive design, keyboard `:focus-visible` states, and disciplined React state/ref management.
- **Gaps Observed**:
  - **No automated tests** in the repository.
  - `index.html` `<title>` and `package.json` `name` are still `"temp-vite"`.
  - **Broken external dependency in production**: `wordApi.ts` calls `https://word-api-hmlg.vercel.app/api/validate?word=...`, which currently returns `HTTP 402 Payment required (DEPLOYMENT_DISABLED)`.

#### Portfolio Highlights & Editorial Framing
- Valuable as a **100% solo frontend project** demonstrating clean React 19 + TypeScript fundamentals without library bloat.
- **Editorial framing**: Approved for inclusion **without a working live demo**. Present the project based on its actual implementation and documented capabilities, without linking to the degraded demo, without claiming the `HTTP 402 DEPLOYMENT_DISABLED` dictionary API issue is resolved, and without inventing a replacement deployment.

#### Production URL Verification
- **Partially Verified — Frontend Loads, Core Gameplay API Down**: `https://salvanescki.github.io/unq-ui-nicolas-salvanescki-trabajo-final/` returns `HTTP 200` on GitHub Pages and serves the compiled `Palabras Encadenadas` JS bundle (matching `index.html`, including `<title>temp-vite</title>`).
- **Critical Issue**: Live test of `https://word-api-hmlg.vercel.app/api/validate?word=casa` returned **`HTTP 402 DEPLOYMENT_DISABLED`** on Vercel. Visitors trying to play the live demo right now will fail word validation on every turn.

---

### 7. K-Nearest Neighbors over MNIST Database (K-NN over MNIST)

- **Editorial Decision**: **APPROVED**
- **Approved Personal Contribution Summary**: `"Concurrencia, estructuras de datos y algoritmo K-NN."`
- **Repository**: `https://github.com/salvanescki/tpProgConcurrente` (**Public**, pushed `2024-11-20`) — Public link approved.
- **Production URL**: None (Java 21 CLI application) — Omit live demo link.
- **Screenshots**: **Pending Developer Review** (Java CLI app; capture only real terminal execution if selected, or cleanly omit screenshots per `spec.md` without fabricating mockups).
- **Git Authorship**: Team of 3 (`Nicolás-Salvatore`: 20 commits; `salvanescki` / `Nicolás Salvanescki`: 18 commits; `Cristopher Bechtholdt` / `CrisIanBech`: 12 commits).

#### Purpose & Problem Solved
Concurrent Programming (UNQ) practical project implementing parallel K-Nearest Neighbors (K-NN) handwritten digit classification over the MNIST dataset—both batch accuracy evaluation against `mnist_test.csv` and single-image `.png` classification—using **custom concurrency primitives built from scratch** instead of `java.util.concurrent`.

#### Main Implemented Features (Code-Verified)
- **Dual Execution Modes (`ProgramaFactory`)**: Automatically selects CSV batch accuracy testing (`ProgramaConTests` + `ResultadoGlobalTest`) or single grayscale PNG image digit classification (`ProgramaConImagenEntrada` reading pixels via `BufferedImage` / `DataBufferByte`).
- **Custom Concurrency Engine**:
  - Bounded circular `Buffer` implemented with intrinsic monitor locks (`synchronized`, `wait()`, `notifyAll()`).
  - Custom `ThreadPool` spawning `Worker` threads and coordinating graceful shutdown via the **Poison Pill** pattern (`PoisonPill` throwing `PoisonException`).
  - `WorkerCounter` monitor barrier synchronizing main-thread completion until all workers drain.
- **Parallel K-NN Algorithm (`KNearestNeighbors`, `MNISTask`, `ResultadoGlobal`)**:
  - Partitions the MNIST dataset across `MNISTask` workers computing squared Euclidean distance (avoiding unnecessary `sqrt`), maintaining local top-`k` `PriorityQueue` heaps, and merging into thread-safe `ResultadoGlobal` with deterministic frequency + distance + label tie-breaking.
- **Accompanying Technical Report**: Includes `Informe.pdf` in the repository root.

#### Actual Technology Stack
- Java 21 (Temurin), Gradle (JUnit 5 declared in `build.gradle`, zero external runtime libraries), standard `java.awt.image` / `javax.imageio`.

#### Architectural Decisions & Technical Challenges
- **Low-Level Concurrency Mastery**: Demonstrates genuine understanding of producer-consumer synchronization, spurious wakeup guards (`while (isFull()) wait()`), barrier synchronization, and poison-pill termination—concepts frequently tested in backend/systems engineering interviews.
- **Gaps Observed**:
  - No JUnit tests actually implemented under `src/test/` (only `build.gradle` dependency setup).
  - `ResultadoGlobal.acierto()` throws `jdk.jshell.spi.ExecutionControl.NotImplementedException` (base-class stub overridden by `ResultadoGlobalTest`), and `Informe.pdf` benchmark numbers are not summarized in `README.md`.

#### Portfolio Highlights
- Excellent **computer science & backend fundamentals** counterweight to web projects: proves ability to reason about threads, synchronization, monitors, data structures, and algorithms in pure Java without framework crutches.

#### Production URL Verification
- Not applicable (CLI Java application; no frontend).

---

### 8. The Binding of Isaac in Wollok

- **Editorial Decision**: **EXCLUDED** *(Excluded from initial portfolio selection; retained here solely as historical curation evidence. MUST NOT appear in public portfolio, navigation, or sitemap.)*
- **Repository**: `https://github.com/obj1unq/2023s1---tp-game-portonol-grupo-02` (**Public**, pushed `2023-07-01`)
- **Production URL**: None (Wollok 3.0.0 desktop game).
- **Git Authorship**: Team of 2 (`Cristopher Bechtholdt` / `CrisIanBech`: 67 commits; `salvanescki` / `Nicolás Salvanescki`: 48 commits).

#### Purpose & Problem Solved
Object-Oriented Programming I (UNQ, 2023) roguelike dungeon-crawler game inspired by *The Binding of Isaac*, featuring 3 progressively harder dungeon floors, combat (melee & ranged weapons), bosses, consumables, sound effects, and animated transitions.

#### Main Implemented Features (Code-Verified)
- **Procedural Dungeon Generation (`structureGenerator.wlk`, 430 lines)**: Graph-based room layout generation using custom `Node`, `Stack`, and `Queue` classes plus directional room connectors and decorations.
- **Entity, Combat & Boss Systems**: 23 Wollok modules covering player movement/gravity/collision (`Movement.wlk`), bosses (`bosses.wlk`), enemy pools & factories per floor (`pools.wlk`, `enemiesFactories.wlk`), cooldown-managed melee/ranged weapons and projectiles (`weapons.wlk`), consumables, HUD (`LifeUI.wlk`, `weaponUI.wlk`), audio (`SoundEffect.wlk`), and screen transitions (`transitionManager.wlk`).
- **Design Documentation & Screenshots**: Includes `.diagrams/*.wsdi` UML diagrams and 7 gameplay screenshots already embedded in `README.md`.

#### Actual Technology Stack
- Wollok 3.0.0 (UNQ educational OOP language and game runtime).

#### Architectural Decisions & Technical Challenges
- Strong textbook OOP modeling: extensive polymorphism, **Null Object pattern** (`nullWeapon`, `staticMovementManager`, `nullishGravityController`), **Factory & Object Pool patterns**, and Strategy-like movement/charge behaviors.
- **Limitations for a Professional Portfolio**:
  - Written in an academic educational language (Wollok) largely unknown outside Argentine universities.
  - `src/test.wtest` is a 5-line placeholder (`test "testX"`).
  - Repository root contains a committed JVM crash log (`hs_err_pid18640.log`).
  - Oldest project in the set (mid-2023, introductory course).

#### Portfolio Highlights
- Fun, visually complete early academic project with real screenshots and solid OOP patterns, but significantly less relevant to recruiters and engineering teams than your 2024–2026 production-style TypeScript, Solidity, Python, and Java projects.

#### Production URL Verification
- Not applicable (Wollok desktop runtime; no web frontend).

---

## Comparative Analysis

| Criterion | 1. Football Token Marketplace | 2. BlockRent | 4. Similar Game | 7. K-NN MNIST (Java) | 6. Palabras Encadenadas | 3. Extraescolar | 5. MythosTCG | 8. Isaac (Wollok) |
|---|---|---|---|---|---|---|---|---|
| **Final Editorial Decision** | **APPROVED** | **APPROVED** | **APPROVED** *(private repos)* | **APPROVED** | **APPROVED** *(no working demo)* | **APPROVED** *(hackathon stats dashboard)* | **EXCLUDED** | **EXCLUDED** |
| **Architectural Depth** | Very High | Very High | Very High | High (Concurrency) | Moderate | Moderate | Low–Moderate | Moderate (OOP) |
| **Stack Relevance to Industry** | Very High (NestJS, React, PG, Redis, Docker, CI) | High (Solidity, NestJS, React, Mongo, IPFS) | Very High (Python, FastAPI, NLP, Redis, React, Docker) | High (Java 21, Multithreading) | High (React 19, TS, zero-dep CSS) | High (React, TS, Google API) | Moderate (React, OpenLayers) | Low (Wollok) |
| **Testing & Quality Rigor** | Exceptional (199 test files, arch tests, SonarQube, CI) | Good (1,120 lines Solidity tests) | Good (unit + Docker integration tests, CI) | Low (no JUnit tests) | None | None | Minimal (1 Playwright smoke test) | None (stub test) |
| **Personal Contribution Clarity** | Strong (Lead/top committer, 111 commits) | Strong (Top committer, 40 commits) | Partial (Strong in `core-api`, 0 in `web-api`/`web-app`) | Strong (18/50 commits, balanced trio) | **100% Solo** (26 commits) | Narrow (9/55 commits, Grades view) | Minimal (5/363 commits) | Strong (48/115 commits, pair) |
| **Public Repo Readiness** | Ready (Public) | Ready (Public) | **Blocked (Private)** | Ready (Public) | Ready (Public) | Ready (Public, missing API repo) | **Blocked (Private)** | Ready (Public) |
| **Live Demo Readiness** | **Verified Live** (login-gated) | Not deployed | **Verified Live** (cold start ~few sec) | N/A | **Broken API (402)** | Not deployed | Verified Live | N/A |

---

## Historical Pre-Decision Curation Recommendations *(Superseded — Preserved for Auditability)*

> [!NOTE]
> The tiered proposal below reflects the initial pre-decision recommendation prior to developer review. It has been **superseded by the Final Editorial Decisions** recorded at the top of this document: specifically, **Extraescolar** was moved from Tier 4 to **APPROVED**, **Palabras Encadenadas (Words)** was **APPROVED** without a working live demo, and **Similar Game** was **APPROVED** while keeping all three repositories private. **MythosTCG** and **The Binding of Isaac in Wollok** remain **EXCLUDED**.

A sober, high-signal software developer portfolio typically performs best with **3 to 5 strong, complementary projects** rather than listing every academic or hackathon repository. Below is the original evidence-based tiered recommendation preserved for historical context:

### Tier 1 — Strongly Recommended Core Showcase (Flagship Projects)

1. **Football Player Token Marketplace** (`salvanescki/dapps2026GrupoQ`)
   - *Why*: Unquestionably your strongest flagship engineering project. Shows full-stack ownership, complex financial/OMS domain modeling, automated web scraping, Redis caching, Prometheus/Pino observability, enforced architectural boundaries (`dependency-cruiser`), 199 automated test files, CI/CD, and a **verified live deployment** (frontend + live backend with PostgreSQL/Redis/API health `up`).
   - *Best positioned as*: Lead flagship project #1.

2. **BlockRent** (`CrisIanBech/unq-blockchain`)
   - *Why*: High architectural breadth and strong personal contribution (top committer). Demonstrates you can build beyond standard CRUD: Solidity smart contracts (ERC-721 + ERC-4907 + escrow + factory + reviews), an event-driven NestJS + MongoDB geospatial indexer, IPFS/Pinata integration, and a modern React 19/Zustand/Ethers v6 dApp with Sepolia testnet deployments.
   - *Best positioned as*: Flagship project #2 (Full-stack Web3 & Event-Driven Indexing).

3. **Similar Game** *(3 private repositories — kept private per final editorial decision)* — **Conditional on Repo Visibility & Role Framing**
   - *Why*: Outstanding architectural contrast—adds **Python, Clean Architecture, NLP/ML embeddings (`SentenceTransformer`), CPU multi-processing optimization, Redis precomputation, and FastAPI** with a **working live production app**.
   - *Condition*: Because all 3 repos are currently **private** and your git commits are concentrated in `similar-core-api`, this should be published only if you (a) make the relevant repo(s) public (or explicitly decide how to handle private source links per `F002`/`F003`), and (b) accurately describe your specific backend/core-pipeline ownership rather than claiming sole authorship of the frontend.

### Tier 2 — Recommended Supporting Project (Breadth & Fundamentals)

4. **K-Nearest Neighbors over MNIST Database** (`salvanescki/tpProgConcurrente`)
   - *Why*: Balances the portfolio with **low-level systems & Java 21 concurrency fundamentals** (custom monitors, circular buffer, thread pool, poison-pill shutdown, parallel K-NN). Recruiters and engineering teams value seeing CS fundamentals alongside web frameworks.
   - *Suggested quick polish (optional)*: Summarize key speedup/accuracy benchmarks from `Informe.pdf` in the README (or provide verified benchmark figures to include on the project page).

### Tier 3 — Conditional / Optional (Only After Fixes or If You Want a Solo Frontend Showcase)

5. **Palabras Encadenadas** (`salvanescki/unq-ui-nicolas-salvanescki-trabajo-final`)
   - *Why conditional*: It is your **only 100% solo project** and shows clean, zero-dependency React 19 + TypeScript + race-condition-safe async state management. However, right now its live demo fails word validation (`HTTP 402 DEPLOYMENT_DISABLED` on `word-api-hmlg.vercel.app`), its HTML title is `temp-vite`, and it has no tests.
   - *Recommendation*: Include **only if** you either (a) restore/replace the dictionary API and fix `<title>` before linking the live demo, or (b) omit the live demo link until fixed. Otherwise, Projects 1, 2, 4, and 7 already represent a stronger technical bar.

### Tier 4 — Recommended to Omit from Public Portfolio

6. **Extraescolar** (`sd-extraescolar/extraescolar-web-app`)
   - *Why omit*: Short 2-day hackathon frontend prototype without its backend repo, without tests, without deployment, and with a narrow personal slice (9 commits on the grades view). Also has a client-side `VITE_GOOGLE_CLIENT_SECRET` entry in `.env.example`.

7. **MythosTCG** (`Mythos-TCG/web-app`)
   - *Why omit*: Private repo, promotional marketing landing page rather than a deep software engineering system, and very small personal contribution footprint (5 of 363 commits).

8. **The Binding of Isaac in Wollok** (`obj1unq/2023s1---tp-game-portonol-grupo-02`)
   - *Why omit*: Introductory 2023 university course project in a niche educational language (Wollok) with no tests and a committed crash dump. While fun and cleanly structured in OOP, excluding it keeps the portfolio focused on modern, industry-relevant engineering work.

---

## Approved Individual Project Page Outlines (`F003`)

Below is the verified content structure for all **6 APPROVED projects** (strictly derived from code evidence and registered editorial decisions, ready to guide planning and bilingual localization once remaining open items are confirmed):

### 1. Football Player Token Marketplace (`APPROVED`)
- **Approved Personal Responsibility Summary**: `"Backend, arquitectura, integración, frontend, infraestructura, CI/CD, etc."` *(Frame as broad cross-cutting involvement in a 3-person team without making unsupported sole-ownership claims.)*
- **Problem Addressed**: Translating real-world European football player performance into a transparent, auditable token valuation and peer-to-peer trading platform with strong operational reliability.
- **Main Features**: JWT/RBAC auth; player catalog with hierarchical league/team/position filters and infinite scroll; automated WhoScored scraping & football-data.org sync; immutable `GLOBAL`/`POSICIONAL` valuation engine; primary/secondary OMS with escrow custody and wash-trading prevention; real-time portfolio PnL & PPP tracking; Team of the Week; Admin Governance & Prometheus/Pino Observability panel.
- **Tech Stack**: NestJS 11, TypeScript, PostgreSQL 16, TypeORM, Redis, React 18, Vite, Recharts, Zod, Playwright, Jest, Vitest, Testcontainers, Prometheus, Pino, Dependency Cruiser, Docker.
- **Architecture & Technical Decisions**: Enforced layered/clean domain boundaries via `dependency-cruiser` in CI; multi-tier test suite (199 test files across unit, Testcontainers integration, and E2E); aspect-based audit logging interceptor; Redis L1/distributed caching with graceful health checks.
- **Links**: Public GitHub (`https://github.com/salvanescki/dapps2026GrupoQ`) + Verified Live Demo (`https://dapps2026-grupo-q.vercel.app/`). Note clearly that authentication is required and visitors can register their own account to explore the app (no invented credentials or preconfigured demo account).
- **Screenshots**: **Pending Developer Review** (candidate views from verified live app without destructive actions or PII/credentials: Login/Register, Marketplace/Ranking with price chart, Player detail / trading modal, Portfolio PnL view, Observability/Team of the Week).

### 2. BlockRent (`APPROVED`)
- **Approved Personal Responsibility Summary**: `"Integración backend/frontend y servicios Web3."`
- **Problem Addressed**: Reducing trust friction and intermediary overhead in property rentals by encoding ownership, temporary occupancy rights, deposit escrow, payment rules, and verified tenant reviews on-chain while preserving fast off-chain geospatial discovery.
- **Main Features**: ERC-721 property minting & ownership; ERC-4907 expiring occupancy NFTs; `RentalAgreement` lifecycle with deposit escrow, BPS inflation/late-fee math, and dynamic landlord lookup; factory preventing overlapping active rentals; tenant-verified on-chain reviews; MongoDB geospatial search; IPFS/Pinata image & metadata storage; token-gated smart-lock interface.
- **Tech Stack**: Solidity 0.8.24, Hardhat 3, OpenZeppelin 5, Ethers v6, NestJS 11, MongoDB/Mongoose, Pinata/IPFS, React 19, TypeScript, Vite 6, Zustand, MUI 9, Tailwind CSS 4, Google Maps API, Docker.
- **Architecture & Technical Decisions**: Hybrid on-chain source of truth + off-chain NestJS event indexer (chunked historical replay + live listeners); ERC-721/ERC-4907 separation of ownership vs. usage rights; `ReentrancyGuard` protection on escrow flows; versioned frontend sync services preventing store race conditions.
- **Links**: Public GitHub (`https://github.com/CrisIanBech/unq-blockchain`) — *No live demo link (not deployed; may cite verified Sepolia testnet deployment record)*.
- **Screenshots**: **Pending Developer Review** (only if captured from verified real local execution: Map search screen, Landlord property dashboard, Tenant rental/payment dialog, Smart Lock verification view; otherwise document limitation and omit cleanly).

### 3. Similar Game (`APPROVED` — Private Repositories)
- **Approved Personal Responsibility Summary**: `"Pipeline NLP, procesamiento paralelo, Redis y optimización."` *(Strictly scoped to core NLP/Redis pipeline work; preserve distinction from `similar-web-api` and `similar-web-app` work by other contributors.)*
- **Problem Addressed**: Delivering instant semantic proximity feedback in a daily Spanish word-guessing game without running heavy transformer inference during live player requests.
- **Main Features**: Automated daily secret word selection with 60-day non-repetition window; NLP semantic similarity ranking across Spanish vocabulary; low-latency Redis-backed guess API; interactive chat-style web game with proximity ranking bars and win state.
- **Tech Stack**: Python 3.11, `sentence-transformers` (HuggingFace), NumPy, FastAPI, Uvicorn, Pydantic, Redis 7, Docker, Pytest, React 19, TypeScript, Vite 6, Tailwind CSS 4.
- **Architecture & Technical Decisions**: Offline precomputation worker decoupled from passive online read API via Redis with TTL lifecycle management; multi-process CPU embedding pool tuned to prevent BLAS thread oversubscription; layered Clean Architecture with Docker integration tests; resilient frontend retries. *(Keep public copy at a high-level architectural/documented level; do **not** expose private repository names such as `similar-core-api`/`similar-web-api`/`similar-web-app`, private repository URLs, internal file paths, Redis key schemas, or private source code.)*
- **Links**: **No public repository links** (all three repositories remain private — do not link, do not expose private URLs, do not imply repositories are public) + Verified Live Demo (`https://similar-web-app-production.up.railway.app/`).
- **Screenshots**: **Pending Developer Review** (candidate non-destructive captures from verified live deployment: Active game session showing ranked guesses, Win celebration screen).

### 4. K-NN over MNIST (`APPROVED`)
- **Approved Personal Responsibility Summary**: `"Concurrencia, estructuras de datos y algoritmo K-NN."`
- **Problem Addressed**: Accelerating K-NN handwritten digit classification on the 60,000-image MNIST dataset by parallelizing distance evaluation across CPU threads without relying on high-level Java concurrency libraries.
- **Main Features**: Dual CLI mode (CSV batch accuracy evaluation and single `.png` digit classification); custom monitor-based bounded buffer, thread pool, worker barrier, and poison-pill shutdown; parallel top-`k` heap aggregation with deterministic tie-breaking.
- **Tech Stack**: Java 21, Gradle, standard Java monitor primitives (`synchronized`/`wait`/`notifyAll`), `java.awt.image` / `ImageIO`.
- **Architecture & Technical Decisions**: Producer-consumer concurrency built from primitives with spurious-wakeup protection; avoiding square roots in Euclidean distance comparison for performance; clean factory separation (`ProgramaFactory`) between test-batch evaluation and single-image inference.
- **Links**: Public GitHub (`https://github.com/salvanescki/tpProgConcurrente`) — *No live demo link (CLI application)*.
- **Screenshots**: **Pending Developer Review** (optional genuine local CLI execution output if selected, or cleanly omit screenshots per `F003` — never fabricate UI mockups).

### 5. Palabras Encadenadas (Words) (`APPROVED` — No Working Live Demo)
- **Personal Contribution Status**: **Verified 100% solo project** (26/26 commits by `salvanescki`).
- **Problem Addressed**: Providing a fast, accessible, responsive Spanish word-chaining game with strict turn timing and dictionary validation using minimal browser overhead.
- **Main Features**: Two-stage local + remote dictionary validation architecture, 15s animated countdown timer ring with warning state, top-10 `localStorage` leaderboard with active-session highlighting, keyboard-accessible responsive layout.
- **Tech Stack**: React 19, TypeScript 6, Vite 8, custom CSS (zero runtime UI dependencies), `oxlint` / ESLint.
- **Architecture & Technical Decisions**: Zero-UI-library footprint; custom `useGame` hook using synchronous `useRef` guards to prevent duplicate submissions and race conditions during async validation.
- **Links**: Public GitHub (`https://github.com/salvanescki/unq-ui-nicolas-salvanescki-trabajo-final`) — **No live demo link** (known limitation: external dictionary API returns `HTTP 402 DEPLOYMENT_DISABLED`; do not present the deployed page as a functional demo, do not claim it is fixed, and do not invent an alternative deployment).
- **Screenshots**: **Pending Developer Review** (only real non-misleading UI captures from actual execution if appropriate, or document limitation and omit cleanly).

### 6. Extraescolar (`APPROVED`)
- **Approved Framing & Personal Responsibility Summary**: Built for **Nerdearla Vibeathon 2025** with the goal of extending Google Classroom's functionality by adding features such as a **stats/metrics dashboard** (developer's part in the project).
- **Verified Developer Contributions**:
  - Designed and modularized the stats/metrics dashboard (`GradeManagement`, `StatsCards`, `ChartsSection`, `AssignmentStats`, `StudentList`) with global and per-assignment KPI cards (submissions, pending count, normalized 0–100 average grade, and ≥ 70% pass rate), interactive Recharts charts (submission-status donut chart and stacked horizontal bar charts per assignment and per course/cell), an assignment carousel, and a per-student status breakdown.
  - Built Google Classroom API data-fetching hooks (`useGoogleCourseWork`, `useGoogleSubmissions`, `useAllGoogleSubmissions`) with pagination/cancellation handling and client-side grade/submission aggregation (`useGradeStats`) joining course rosters with assignment submissions.
- **Problem Addressed**: Extending Google Classroom during Nerdearla Vibeathon 2025 with consolidated course metrics, visual grade/submission analytics, and additional tracking views not provided natively in a single dashboard.
- **Main Features (Project-Wide, Code-Verified)**: Google OAuth & Classroom API integration (courses, rosters, coursework, submissions); stats/metrics dashboard with KPI cards, Recharts donut/bar charts, assignment carousel, and per-student grade/submission tracking (`features/notas`, `features/dashboard`); hybrid attendance tracking combining Classroom rosters with a companion core API (`features/presencialidad`). *(Do not claim live email notifications—`handleSendNotification` is a stub—and do not claim ownership of attendance or unavailable backend code.)*
- **Tech Stack**: React 18, TypeScript 5.8, Vite 7, React Router 7, Tailwind CSS 3, shadcn/ui (Radix UI primitives), Recharts 2, React Hook Form + Zod 3, `gapi-script`.
- **Architecture & Technical Decisions**: Feature-sliced frontend organization (`src/features/`) with modular dashboard subcomponents, custom Google Classroom data hooks, and client-side roster-to-submission aggregation. *(Preserve honest scope framing: 48-hour hackathon prototype, frontend-only public repository, no automated test suite, external `extraescolar-core-api` repository unavailable.)*
- **Links**: Public GitHub (`https://github.com/sd-extraescolar/extraescolar-web-app`) — *No live demo link (not deployed)*.
- **Screenshots**: **Pending Developer Review** (real full-app capture may be blocked by unavailable `extraescolar-core-api` and Google OAuth; document limitation instead of fabricating visuals).

---

## Decision Resolution Status & Remaining Open Verification Items

Per **Constitution Principle VI (Content Integrity)** and `F003`/`F004`, the table below tracks which prior curation blockers are now **RESOLVED** and which factual/editorial items **REMAIN OPEN** prior to final content publication:

### Resolved Editorial Decisions
1. **Final Project Selection**: **RESOLVED** — 6 projects approved (*Football Player Token Marketplace*, *BlockRent*, *Similar Game*, *K-NN over MNIST*, *Palabras Encadenadas (Words)*, *Extraescolar*); 2 projects excluded (*MythosTCG*, *The Binding of Isaac in Wollok*).
2. **Similar Game Repository Visibility**: **RESOLVED** — Keep all 3 repositories private; present project without public repository links or private URL/code exposure.
3. **Palabras Encadenadas Live Demo**: **RESOLVED** — Include without a working live demo; omit demo link and preserve the `HTTP 402 DEPLOYMENT_DISABLED` dictionary API finding without claiming a fix.
4. **Football Player Token Marketplace Demo Access**: **RESOLVED** — Link to verified production URL (`https://dapps2026-grupo-q.vercel.app/`) and explain visitors may register their own account (no invented credentials or demo account).
5. **Personal Responsibility Summaries (All 6 Approved Projects)**: **RESOLVED** — Verbatim summaries registered for *Football Player Token Marketplace*, *BlockRent*, *Similar Game*, and *K-NN over MNIST*; verified 100% solo status for *Palabras Encadenadas (Words)*; and confirmed Nerdearla Vibeathon 2025 framing + code-verified stats/metrics dashboard contribution for *Extraescolar*.
6. **Screenshot Strategy**: **RESOLVED (Policy)** — Prepare real screenshots from verified deployments or local executions for explicit developer review; never fabricate or mock visuals.
7. **Developer Profile & Contact Inputs (`F001`, `F007`, `F008`)**: **RESOLVED (Approved Verbatim Bilingual Copy)** — Developer supplied CV, explicit corrections, and approved the bilingual copy below:
   - **Display Name**: `Nicolás Salvanescki`
   - **Role**: `Desarrollador de Software Full-Stack` (ES) / `Full-Stack Software Developer` (EN)
   - **Location**: `Buenos Aires, Argentina`
   - **Verified Links & Contact**: GitHub (`https://github.com/salvanescki`), LinkedIn (`https://www.linkedin.com/in/salvanesckinicolas/`), Emails (`nicolas_salvanescki@hotmail.com`, `salvanescki.unq@gmail.com`).
   - **Languages**: `Español (Nativo)`, `Inglés (B2)` (ES) / `Spanish (Native)`, `English (B2)` (EN).
   - **Approved Hero Copy (`F001`)**:
     - **ES**: `"Desarrollador de software full-stack con perfil generalista y sólida base en matemáticas y ciencias de la computación. Construyo sistemas web, APIs y herramientas de datos priorizando arquitectura limpia, rigor técnico y confiabilidad."`
     - **EN**: `"Generalist full-stack software developer with strong foundations in mathematics and computer science. I build web applications, APIs, and data-driven systems with a focus on clean architecture, technical rigor, and reliability."`
   - **Approved About Section Copy (`F007`)**:
     - **Intro (ES)**: `"Disfruto resolver problemas de punta a punta —desde el diseño de arquitectura backend y modelado de datos hasta interfaces claras y mantenibles— apoyándome en fundamentos matemáticos y algorítmicos, entornos Linux y flujos de desarrollo asistidos por IA."`
     - **Intro (EN)**: `"I enjoy solving problems end to end—from backend architecture and data modeling to clean, maintainable interfaces—grounded in mathematical and algorithmic fundamentals, Linux environments, and AI-assisted development workflows."`
     - **Education (ES)**: `"Universidad Nacional de Quilmes (UNQ) — Tecnicatura Universitaria en Programación Informática (carrera de 4 años, a 2 materias de recibirme) y Licenciatura en Informática (en curso)."`
     - **Education (EN)**: `"Universidad Nacional de Quilmes (UNQ) — University Technical Degree in Computer Programming (4-year degree, 2 subjects remaining to graduate) and B.S. in Computer Science (in progress)."`
     - **Technical Interests (ES)**: `["Desarrollo Full-Stack y Arquitectura de Software", "Matemáticas Aplicadas y Algoritmos", "Ciencia de Datos, Machine Learning y Deep Learning", "Programación Funcional", "Linux y Flujos de Desarrollo Asistidos por IA"]`
     - **Technical Interests (EN)**: `["Full-Stack Engineering & Software Architecture", "Applied Mathematics & Algorithms", "Data Science, Machine Learning & Deep Learning", "Functional Programming", "Linux & AI-Assisted Development Workflows"]`
   - **Explicit Exclusions (`Constitution VI`)**: MUST **NOT** include AWS (explicitly flagged inaccurate by developer; also omit unverified Azure claims), UBA, high school, `github.com/Nikkocai`, or personal phone number.

### Remaining Open Items Requiring Developer Verification / Follow-Up
1. **Project Screenshots Preparation & Approval (`PENDING EDITORIAL ASSET`)**:
   - Real, non-destructive, non-sensitive screenshots for the 6 approved projects have not yet been captured or approved by the developer. Capture feasibility varies across deployed vs. undeployed/CLI/API-limited projects; any project that cannot be captured reliably must have its limitation documented and use clean fallbacks/omissions per `spec.md`.
2. **Football Player Token Marketplace — Substantiation of Granular Infrastructure/CI Claims (`VERIFICATION NOTE`)**:
   - The broad summary (`"Backend, arquitectura, integración, frontend, infraestructura, CI/CD, etc."`) is approved, but specific per-author ownership over Vercel/Render hosting setup or individual subsystems in the 3-person team cannot be independently proven from shallow git history alone. Keep published copy aligned with code-verified technologies and the approved summary unless the developer verifies specific additional details.
3. **Verified Quantitative Benchmarks for `K-NN over MNIST` (`OPTIONAL FACT VERIFICATION`)**:
   - `Informe.pdf` exists in the repository, but accuracy percentages and multi-thread speedup numbers have not been extracted or verified. Omit quantitative benchmark claims unless extracted from `Informe.pdf` and explicitly verified by the developer.
4. **Extraescolar Repository Hygiene & Backend Context (`PRE-PUBLICATION NOTE`)**:
   - Because `sd-extraescolar/extraescolar-web-app` is public and will be linked, note that its `.env.example` currently contains `VITE_GOOGLE_CLIENT_SECRET=` (client-exposed Vite env prefix) and its companion `extraescolar-core-api` repo is unavailable. Keep portfolio copy strictly scoped to the public frontend repo and the verified stats/metrics dashboard contribution without referencing unavailable backend internals.
5. **Palabras Encadenadas Public Repo Metadata (`OPTIONAL POLISH`)**:
   - `index.html` `<title>` and `package.json` `name` remain `"temp-vite"` in the public repository; harmless for portfolio presentation (since no live demo is linked), noted transparently for developer awareness.


---

# Part II: Technical Planning Research & Architecture Decisions (Phase 0)

**Prepared**: 2026-12-14  
**Scope**: Phase 0 technical research for [plan.md](./plan.md), resolving architecture, tooling, routing, content modeling, theming, testing, and CI/CD decisions in compliance with `constitution.md` and `spec.md`. *(Part I above remains the unmodified, authoritative `F004` project curation record.)*

## TD-001: Astro 5 Static Output & Zero-Framework Architecture

- **Decision**: Use **Astro 5.x** configured for pure Static Site Generation (`output: 'static'`, `build.format: 'directory'`, `trailingSlash: 'always'`) with **zero UI component frameworks** (no React, Vue, Svelte, or Preact) and **strict TypeScript** (`astro/tsconfigs/strict`).
- **Rationale**: Every page in the specification (landing, catalog, individual project pages, 404, `robots.txt`, sitemap) is static content that compiles to semantic HTML and CSS with zero client-side hydration overhead. The only interactive client behavior required is theme switching (`F006`), which is served cleanly by a tiny inline blocking `<head>` script plus a minimal progressive-enhancement toggle script (`< 1 KB`). Avoiding framework runtimes directly satisfies Constitution Principles II & V, `FR-032`, and `SC-009`.
- **Alternatives Considered**:
  - *Astro + React/Preact islands*: Rejected — adds unnecessary JS bundle overhead and dependency churn for a single theme toggle button; explicitly disallowed by the approved stack and Architectural Requirement #8.
  - *SSR / Hybrid output with `@astrojs/vercel`*: Rejected — unnecessary without dynamic APIs, databases, or user sessions; violates Constitution Principle II (Static-First) and Out of Scope constraints.

## TD-002: Tailwind CSS v4 via Official `@tailwindcss/vite` Plugin

- **Decision**: Use **Tailwind CSS v4** integrated via the official `@tailwindcss/vite` plugin inside `astro.config.mjs` (`vite.plugins`), paired with a semantic CSS custom properties layer in `src/styles/` (`tokens.css` + `global.css`) mapped into Tailwind via `@theme`.
- **Rationale**: Astro 5.2+ and Tailwind CSS v4 deprecate the legacy `@astrojs/tailwind` integration in favor of `@tailwindcss/vite`, delivering faster CSS builds, zero `tailwind.config.js` boilerplate, native CSS cascade layers, and direct interoperability with CSS custom properties for Light/Dark themes. Keeping visual tokens as semantic CSS variables cleanly defers final color palette, typography, and spacing decisions to the dedicated design implementation feature without refactoring component markup later.
- **Alternatives Considered**:
  - *Legacy `@astrojs/tailwind` + Tailwind CSS v3*: Rejected — deprecated integration path for modern Astro 5+ projects and requires extra CommonJS/JS config files.
  - *Plain custom CSS without Tailwind*: Rejected — violates the approved technology stack and Constitution Principle II.

## TD-003: Content Modeling via Astro 5 Content Layer (`src/content.config.ts`)

- **Decision**: Store curated project entries as **single bilingual YAML files** (`src/content/projects/<slug>.yaml`) loaded via Astro 5's native `glob()` loader in `src/content.config.ts`, validated at build time with Astro's bundled Zod (`astro/zod`) and `schema: ({ image }) => ...` context. Store the singleton developer profile in a strongly typed module (`src/data/profile.ts`) or single-entry data file validated with Zod.
- **Rationale**:
  1. **Single source of truth & compile-time bilingual parity**: Placing `es` and `en` fields in one YAML record per project makes it structurally impossible to ship a project in one language without the other, prevents metadata drift (`technologies`, `featured`, `githubUrl`, `productionUrl`, `screenshots`), and guarantees one deterministic `slug` across `/es/projects/[slug]/` and `/en/projects/[slug]/`.
  2. **Strict editorial integrity (`Constitution VI`, `FR-017`)**: Cross-field `.superRefine()` rules guarantee that public projects MUST supply a valid `https://github.com/...` URL, private-repository projects (`repositoryVisibility: 'private'`, e.g., *Similar Game*) MUST omit `githubUrl` (making accidental leakage of private URLs a build failure), and `demoNote` can only exist when a verified `productionUrl` is present.
  3. **Native asset optimization (`FR-032`)**: Astro's `image()` schema helper validates relative paths to local project images (`src/assets/projects/<slug>/...`) at build time and produces typed `ImageMetadata` objects for `<Image />` / `<Picture />` optimization (WebP/AVIF, explicit dimensions preventing CLS).
  4. **Human-readable authoring**: YAML supports clean multi-line prose and arrays without JSON escaping noise, and Astro 5's `glob()` loader parses `.yaml` natively with zero extra dependencies.
- **Alternatives Considered**:
  - *Separate `src/content/projects/es/<slug>.md` and `en/<slug>.md` Markdown files*: Rejected — risks silent drift between locales for shared technical fields (`technologies`, `featured`, URLs, screenshots), complicates cross-locale parity validation, and mixes structured sections (`problem`, `features`, `architecture`, `technicalDecisions`) into unstructured Markdown bodies.
  - *TypeScript array in `src/data/projects.ts`*: Rejected — violates Architectural Requirement #2 ("Use Astro Content Collections for structured project content") and loses native Content Layer `image()` validation and Astro Content Collection APIs.

## TD-004: Routing, Dynamic `[lang]` Pages, Trailing Slashes & Vercel Static Delivery

- **Decision**:
  - Configure Astro's built-in `i18n` (`defaultLocale: 'es'`, `locales: ['es', 'en']`, `routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false }`) paired with an explicit `src/pages/index.astro` static `noindex` redirect to `/es/`, alongside `trailingSlash: 'always'` and `build: { format: 'directory' }`.
  - Author **shared, non-duplicated dynamic route templates** under `src/pages/[lang]/`:
    - `src/pages/[lang]/index.astro` → `/es/`, `/en/` (Landing page with Hero/Intro, Featured Projects showcase, concise `#about` section, `#contact` section)
    - `src/pages/[lang]/projects/index.astro` → `/es/projects/`, `/en/projects/` (Full curated Project Catalog)
    - `src/pages/[lang]/projects/[slug].astro` → `/es/projects/[slug]/`, `/en/projects/[slug]/` (Individual Project Detail page)
    - `src/pages/404.astro` → `/404.html` (Clean bilingual/locale-aware custom 404 page)
    - `src/pages/robots.txt.ts` → `/robots.txt` (Static endpoint referencing `new URL('sitemap-index.xml', Astro.site)`)
  - Read active locale explicitly from `Astro.params.lang` (typed and narrowed to `Locale`) rather than relying solely on `Astro.currentLocale` during static pre-rendering, avoiding known SSG edge cases on index routes.
  - Deploy as a **pure static site** on Vercel (no `@astrojs/vercel` adapter needed) with a minimal `vercel.json` setting `"trailingSlash": true` and a temporary edge redirect `{ "source": "/", "destination": "/es/", "permanent": false }`.
- **Rationale**:
  - Dynamic `[lang]` routes strictly satisfy Constitution Principle IV ("Components and page layouts MUST NOT be duplicated per language") while generating the exact six static URLs requested (`/es/`, `/en/`, `/es/projects/`, `/en/projects/`, `/es/projects/[slug]/`, `/en/projects/[slug]/`).
  - Matching `trailingSlash: 'always'` (Astro) with `"trailingSlash": true` (Vercel) eliminates duplicate URL variants and canonical/sitemap mismatches.
  - Having both Astro's static `dist/index.html` redirect (for local `astro preview` / Playwright tests) and Vercel's edge `307` redirect (for production speed) ensures `/` → `/es/` works identically locally and in production, while keeping it non-permanent (`307`) in case the default locale changes before launch.
  - Keeping About (`#about`) and Contact (`#contact`) as anchor sections on `/es/` and `/en/` adheres strictly to the approved route list and `spec.md` hierarchy (`US6 AC3`: About remains concise and visually subordinate to projects) without inventing out-of-scope routes.
- **Alternatives Considered**:
  - *Duplicated `src/pages/es/` and `src/pages/en/` route trees*: Rejected — violates Constitution Principle IV (DRY layouts/pages across locales).
  - *Installing `@astrojs/vercel` adapter for static site*: Rejected — unnecessary dependency for pure static `dist/` output; `vercel.json` cleanly provides edge redirect and trailing-slash alignment without adding adapter code.
  - *Dedicated `/es/about/` and `/es/contact/` pages*: Rejected — not included in the approved route set (Architectural Requirement #5) and risks elevating biography above projects (`FR-003`).

## TD-005: Centralized i18n Dictionaries & Route-Preserving Language Switcher

- **Decision**: Maintain centralized, strongly typed translation dictionaries in `src/i18n/es.ts` and `src/i18n/en.ts` conforming to a shared `UiDictionary` TypeScript interface (`src/i18n/types.ts`), accessed via pure helper utilities in `src/i18n/utils.ts` (`t(locale, key)`, `getLocalizedPath(...)`, `getAlternateUrl(...)`).
- **Rationale**: TypeScript strict mode verifies at compile time that every UI key exists in both Spanish and English with identical shape and non-empty strings. On individual project pages, because every published project entry contains both `es` and `en` content under one stable `slug`, switching languages resolves deterministically to `/<targetLang>/projects/<slug>/`. As defense-in-depth (`FR-020`, Edge Cases), `getAlternateUrl()` accepts an optional `targetExists` flag / lookup helper so if a target-language project page were ever absent, it falls back gracefully to `/<targetLang>/projects/` (or `/<targetLang>/` for non-project routes) instead of emitting a broken link.
- **Alternatives Considered**:
  - *Third-party i18n library (`i18next`, `paraglide-js`, `astro-i18next`)*: Rejected — unnecessary dependency for a 2-locale static portfolio with a small, bounded UI string catalog; violates Dependency Policy and Constitution Principle II.

## TD-006: Zero-FOUC Theme System (CSS Variables + Minimal JS + No-JS Fallback)

- **Decision**: Implement Light and Dark themes using semantic CSS custom properties bound to `:root` (default light tokens), `@media (prefers-color-scheme: dark)` (OS-preference no-JS fallback when no explicit `data-theme` attribute is set), and explicit `[data-theme="light"]` / `[data-theme="dark"]` attribute overrides on `<html>`.
  - **Pre-paint initialization**: A tiny inline `<script is:inline>` placed at the top of `<head>` (before stylesheets paint) reads `localStorage.getItem('theme')` inside a `try { ... } catch {}` block (handling restricted browser storage safely), falls back to `window.matchMedia('(prefers-color-scheme: dark)').matches`, sets `document.documentElement.dataset.theme`, and updates `color-scheme`.
  - **Interactive toggle & OS live sync**: A minimal client script binds the accessible `<button>` theme switcher (`aria-pressed` / localized `aria-label`), persists explicit overrides safely to `localStorage`, and registers a `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)` listener that dynamically updates the active theme ONLY when no explicit user override is saved (`US5 AC4`).
- **Rationale**: Prevents any flash of incorrect theme (FOUC) on cold load, reload, and language switch (`SC-005`), degrades gracefully when storage is blocked or JavaScript is disabled (`Edge Cases`), respects `prefers-reduced-motion` during transitions, and uses zero third-party dependencies. Exact color hex/OKLCH values remain explicitly unassigned until the design implementation feature.
- **Alternatives Considered**:
  - *Tailwind `dark:` class only without semantic CSS variables*: Rejected — scatters dual color utility classes across every component and makes swapping final design palette tokens during the design phase noisier.
  - *Client-side theme library (`next-themes`, etc.)*: Rejected — framework-coupled and completely unnecessary for ~30 lines of vanilla JS.

## TD-007: SEO, Sitemap, `robots.txt`, and `hreflang`

- **Decision**:
  - Use Astro's official `@astrojs/sitemap` integration configured with `i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } }` and a `filter` excluding `/404` and root redirect pages so `/sitemap-index.xml` lists exclusively published localized pages (`/es/`, `/en/`, `/es/projects/`, `/en/projects/`, `/es/projects/[slug]/`, `/en/projects/[slug]/`).
  - Generate `/robots.txt` via a static Astro endpoint (`src/pages/robots.txt.ts`) referencing `${site}sitemap-index.xml` dynamically from `astro.config.mjs` `site`.
  - Render unique localized `<title>`, `<meta name="description">`, Open Graph (`og:type`, `og:title`, `og:description`, `og:url`, `og:locale`, `og:locale:alternate`, `og:image` when available), self-referencing `<link rel="canonical">`, and bidirectional `<link rel="alternate" hreflang="es" | "en" | "x-default">` (with `x-default` pointing to the `/es/` equivalent) inside a shared `SeoHead.astro` component.
- **Rationale**: Automates sitemap accuracy so approved/published projects are included automatically and unpublished/rejected projects can never appear in the sitemap (`FR-031`, `SC-008`), while centralizing SEO tags in one audited component.
- **Alternatives Considered**:
  - *Hand-maintained static `public/sitemap.xml`*: Rejected — error-prone whenever projects are added or removed.
  - *`astro-seo` third-party component*: Rejected — trivial to implement natively in ~40 lines of typed Astro markup with zero external dependency.

## TD-008: Verification, Automated Testing, Accessibility & CI/CD Tooling

- **Decision**:
  - **Static Validation**: `astro check` (powered by `@astrojs/check` + `typescript`) + `tsc --noEmit` + `astro build`.
  - **Unit, Schema, i18n & Component Rendering Tests**: **Vitest** (native Vite/Astro alignment, supports Astro's Container API for rendering `.astro` components in isolation, plus unit testing Zod project schemas, editorial invariants, i18n key parity, and route/SEO helpers).
  - **E2E, Responsive, Theme, SEO & Accessibility Tests**: **Playwright** (`@playwright/test`) + **`@axe-core/playwright`** running against the real static production build served via `astro preview`. Covers:
    - Root `/` redirect to `/es/`, all localized routes, language switching on landing/catalog/detail pages, and 404 handling.
    - Theme OS-preference initial load (zero FOUC), persistence across navigation & language switches, blocked-storage resilience, and no-JS readability.
    - Automated WCAG 2.1 AA audits via `axe-core` across all routes in both Light and Dark themes.
    - Responsive viewport checks (`375px` mobile, `768px` tablet, `1280px` desktop) asserting zero horizontal overflow (`scrollWidth <= clientWidth`) and visible/operable interactive controls.
    - Keyboard navigation focus order and visible focus indicators, plus `prefers-reduced-motion: reduce` compliance.
    - Rendered SEO metadata, canonical URLs, bidirectional `hreflang`, `robots.txt`, and generated sitemap completeness/exclusions.
  - **CI/CD**: **GitHub Actions** (`ci.yml`) triggered on `pull_request` and `push` to `main`, executing dependency install (`npm ci`), `astro check`, `tsc --noEmit`, Vitest unit/schema tests, `astro build`, and Playwright + axe-core verification against `astro preview`. **Deployments** are handled via **Vercel's native Git integration** (automatic PR preview URLs + automatic production deployment from `main`, with GitHub branch protection requiring the CI workflow to pass before merging).
- **Rationale**: Directly validates every measurable success criterion (`SC-001` through `SC-010`) and Constitution Principle VIII without redundant deployment scripts or leaked Vercel tokens in GitHub Secrets.
- **Alternatives Considered**:
  - *Deploying via `amondnet/vercel-action` or Vercel CLI in GitHub Actions*: Rejected — adds token management overhead and duplicates what Vercel's native Git integration provides out of the box (preview comments, atomic rollbacks, instant previews). Only warranted if custom post-deploy hooks were needed, which are out of scope.
  - *Jest instead of Vitest*: Rejected — requires extra ESM/TypeScript/Vite transform configuration that Vitest provides natively in an Astro project.
  - *Manual-only accessibility/responsive checks*: Rejected — automated Playwright + axe-core prevents regressions on every PR while complementing final manual visual/keyboard review during the design phase.

## TD-009: Package Manager & Node.js Runtime Baseline

- **Decision**: Standardize on **Node.js 22 LTS** (matching current Astro 5 LTS requirements and GitHub Actions / Vercel defaults) and **npm** (with committed `package-lock.json` and `npm ci` in CI) as the default baseline unless the developer specifies `pnpm` before implementation begins.
- **Rationale**: `npm` ships bundled with Node.js, requires zero Corepack/extra setup on contributor machines, GitHub Actions, or Vercel, and keeps configuration minimal.
- **Alternatives Considered**:
  - *`pnpm`*: Fast and disk-efficient, viable alternative if preferred by the developer (tracked under Unresolved Decisions in `plan.md`).

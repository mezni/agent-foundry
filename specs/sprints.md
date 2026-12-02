# Agent Foundry — 6‑Sprint MVP Plan

This file maps the 12‑week, three‑track build plan (Frontend & UX, Backend & Generator, Platform & Security) onto six two‑week sprints. Each sprint has a primary owner/owner pair and a clear deliverable set that keeps the UI‑first progression moving while the backend and platform engineers build the foundational Registry, database/RLS, auth, and generator‑core.

| Sprint | Weeks | Primary Owner(s) | Core Focus |
|--------|-------|------------------|------------|
| **Sprint 1** | 1‑2 | 2 Frontend + 1 UX | **Foundation & Tokels** – set up React + TypeScript + Vite + Tailwind + shadcn/ui; design tokens; Auth Layout, Main Layout, Workspace Layout. |
| **Sprint 2** | 3 | 2 Frontend + 1 UX | **Shell, Routes & Roles** – sidebar/header navigation, base routes (`/login`, `/dashboard`, `/projects`, `/projects/:id`), temporary role toggles (Viewer, Reviewer, Builder, Administrator, Registry Maintainer). |
| **Sprint 3** | 4‑5 | 2 Frontend + 1 UX | **Dashboard, Projects & Wizard** – Dashboard screen, Projects List with search/filters, Create Agent Wizard (Template, Blank Agent, Import Spec) with profile/prototype/standard/regulated and topologies (Single Agent, Router, Orchestrator). |
| **Sprint 4** | 5‑6 | 2 Frontend + 1 UX | **Workspace & Canvas** – Design Workspace shell (Canvas, Validation, YAML, Review, Generate views); Agent node fields (role/goal/constraints/escalation); Zustand UI/canvas stores; React Query provider; ReactFlow integration with node types, palette, connection rules, Inspector. |
| **Sprint 5** | 7‑8 | 2 Backend + 1 Platform | **Backend Core & Generator** – scaffold generator‑core, Registry & Template APIs (`GET /api/v1/registry/modules`, `GET /api/v1/registry/templates`, `GET /api/v1/registry/rules`), PostgreSQL DDL with `tenant_id`, `FORCE ROW LEVEL SECURITY`, composite `(id, version)` keys. Platform: Docker Compose local env, CI lint/test/typecheck pipelines. |
| **Sprint 6** | 9‑10 | 2 Backend + 1 Platform | **Generator‑Core & Async Execution** – implement Parse, Resolve, Validate, Plan, Generate, Verify, Package stages; Redis job queue, worker concurrency/rate limits, WebSocket fan‑out (`validation.updated`, `generation.stage.changed`, `generation.completed`, `generation.failed`). Platform: Microsoft Entra ID OIDC authentication, baseline `audit_logs` recording. |
| **Sprint 7** | 11‑12 | 2 Frontend + 1 UX + 2 Backend + 1 Platform | **Hardening & Pilot** – integrate live generator‑core execution, WebSocket stage streaming + polling fallback, server‑side blocker enforcement (THR‑016), report/artifact downloads, UX/accessibility (WCAG 2.1 AA) fixes, RBAC UI guards, Playwright E2E flows, security review, load/soak testing, pilot release sign‑off. |

## Sprint Cadence & Sync

- **Sprint Goal Review** – every Monday (15 min) to confirm focus and remove blockers.
- **Demo Day** – end of each sprint (Thursday) where the shippable increment is shown to the broader team (Product, QA, Ops).
- **Retrospective** – Friday of sprint end (30 min) to capture what worked, what got stuck, and adjust the next sprint’s scope.
- **Backlog Grooming** – ongoing, with new items surfaced from the E2E tests, RLS isolation checks, and performance benchmarks.

## How Sprints Map to the Rebalanced Tracks

| Track | Sprint Coverage |
|-------|-----------------|
| **Frontend & UX** | Sprints 1‑6 (UI foundation, navigation, wizard, canvas, readiness, generate). |
| **Backend & Generator** | Sprints 4‑7 (Registry APIs, DDL, generator‑core stages, queue & WebSocket, blocker gating). |
| **Platform & Security** | Sprints 4‑7 (local dev env, CI pipelines, RLS policies, Entra ID OIDC, audit logging, rate limits, performance). |

---
*Derived from the 12‑week MVP Build Plan (see `specs/build-plan.md`). Sprints are intentionally two‑week units to allow steady delivery of vertical slices while keeping the UI‑first, specification‑driven progression intact.*

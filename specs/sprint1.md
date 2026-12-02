# Sprint 1 — Foundation & Tokens (Weeks 1‑2)

**Owner:** 2 Frontend Engineers + 1 UX Designer  
**Primary Goal:** Set up the React + TypeScript + Vite + Tailwind CSS + shadcn/ui project, define semantic CSS custom properties, and build the foundational layout shells (Auth Layout, Main Layout, Workspace Layout).

## OKRs (Objectives and Key Results)

| Objective | Key Results |
|-----------|-------------|
| **Foundation & Tokens** | - Scaffold React + TypeScript + Vite + Tailwind CSS + React Router project.<br>- Set up path aliases, ESLint/formatting, and base folder tree (`app`, `layouts`, `features`, `pages`, `stores`, `services`, `types`).<br>- Install and configure shadcn/ui + Lucide React primitives.<br>- Initialize Button, Input, Select, Card, Dialog, Tabs, Badge, and Toast components.<br>- Define semantic CSS custom properties and Tailwind theme tokens (spacing, radii, shadows, Inter/JetBrains Mono fonts, semantic status colors, risk palette; verify WCAG 2.1 AA contrast).<br>- Build Auth Layout, Main Layout, and Workspace Layout shells (64px top header, 240px left sidebar, responsive workspace container). |
| **Layout vs. Spec (ADR‑004)** | - Keep ReactFlow node coordinates, viewport state, and collapsed group state strictly in layout/canvas state—never mutating domain semantics (AgentSpec) on pan/zoom. |
| **Continuous Validation on Canvas** | - Reserve a persistent Readiness indicator/drawer spot in the Workspace shell and Canvas view from Week 4‑5 so live findings (US‑013) don’t force tab switching. |

## Sprint Breakdown

### Week 1: Foundation & Tokens
- [ ] Scaffold React + TypeScript + Vite + Tailwind CSS + React Router project.
  - Set up path aliases, ESLint/formatting, and base folder tree (`app`, `layouts`, `features`, `pages`, `stores`, `services`, `types`).
- [ ] Install and configure shadcn/ui + Lucide React primitives.
  - Initialize Button, Input, Select, Card, Dialog, Tabs, Badge, and Toast components.
- [ ] Define semantic CSS custom properties and Tailwind theme tokens.
  - Map spacing, radii, shadows, Inter/JetBrains Mono fonts, semantic status colors, and risk palette; verify WCAG 2.1 AA contrast.
- [ ] Build Auth Layout, Main Layout, and Workspace Layout shells.
  - Implement 64px top header, 240px left sidebar, and responsive workspace container.

### Week 2: Shell, Routes & Roles
- [ ] Implement global sidebar navigation and top header controls.
  - Include logo, active project indicator, search trigger, and user menu.
- [ ] Configure public and protected application routes.
  - Wire `/login`, `/dashboard`, `/projects`, and `/projects/:projectId` with route guards.
- [ ] Add temporary mock role switcher (Viewer, Reviewer, Builder, Administrator, Registry Maintainer).
  - Verify read‑only vs. editable UI states and navigation visibility before SSO integration.

## Deliverables (end of Sprint 1)
- A running React + TypeScript + Vite project with Tailwind + shadcn/ui.
- Semantic CSS custom properties defined and WCAG 2.1 AA‑compliant.
- Auth Layout, Main Layout, and Workspace Layout shells in place.
- Basic route structure (`/login`, `/dashboard`, `/projects`, `/projects/:projectId`) with temporary role toggles for UI testing.

## Definition of Done
- The project compiles without errors (`npm run build` succeeds).
- All Unit & Schema Tests pass (AgentSpec parsing, secret‑pattern rules, graph cycle checks).
- The UI can be navigated using the temporary role switcher, and all routes render the correct layout shell.
- Documentation (README, design tokens page) reflects the new tokens and layout structure.

## Dependencies & Notes
- This sprint’s work is **prerequisite** for Sprint 2 (shell, routes & roles) and for the later Canvas ⇄ Spec round‑trip (ADR‑004).
- No backend dependencies are required; all work is frontend‑local.
- The design tokens defined here will be referenced by the UX team for the entire 12‑week MVP and must not be retro‑fitted later.

---
*Derived from the 12‑week MVP Build Plan and the 6‑Sprint mapping (`specs/sprints.md`).*
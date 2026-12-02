<!-- Sync Impact Report:
- Version change: 1.0.0 → 1.0.0 (no changes - existing constitution preserved)
- Modified principles: None
- Added sections: None
- Removed sections: None
- Follow-up TODOs: None
-->

# Agent Foundry Constitution
<!-- Spec Constitution, TaskFlow Constitution, etc. -->

## Core Principles

### I. Spec First
**`agent.yaml` is the single source of truth.** All UI edits, validation, code generation, and project outputs must remain synchronized with the specification. The specification drives the visual canvas, inspector forms, and all automated outputs without exception. No design work shall bypass or diverge from the specification.

### II. Registry Driven
**All reusable components must be discovered from and reference the central Registry.** Modules, schemas, templates, dependencies, and rules must never be hardcoded or configured ad-hoc. Every component reference must resolve through the Registry to ensure consistency, dynamic capability extension, and round-trip fidelity across the platform.

### III. Safe by Default
**Every design must be continuously evaluated for safety, reliability, observability, and delivery readiness.** Generation must be blocked when critical safety blockers exist, regardless of overall readiness score or profile configuration. No agent may be generated without passing all blocker-gated readiness rules for its profile tier.

### IV. Immutable Versioning
**Versions are immutable snapshots; a saved version must never be modified in place.** New iterations require creating new versioned snapshots, enabling auditability, deterministic generation, and rollback capabilities. The specification version in `agent.yaml` uniquely identifies the design state at any point in time.

### V. Shared Engine
**Validation and generation logic must reside in the shared core, ensuring that UI, API, CLI, and CI/CD enforce identical rules.** Duplicated or divergent validation logic across interfaces is prohibited. The shared core principle guarantees that "validate once, use everywhere" applies consistently from prototype through regulated profiles.

## Additional Constraints
**Technology stack requirements, compliance standards, deployment policies, etc.**

All designs must adhere to the platform's supported profiles (prototype, standard, regulated) and their associated baseline controls. Technology choices must respect the constraint that specifications remain portable, auditable, and generatable across environments. Compliance frameworks (e.g., gdpr, soc2, hipaa) must be declared in `governance.compliance` and enforced through the readiness rule evaluation.

## Development Workflow, Review Process, Quality Gates, etc.
**Code review requirements, testing gates, deployment approval process, etc.**

Every pull request must verify Constitution compliance as part of the review process. Changes affecting core principles require a MAJOR version bump. New principles or materially expanded guidance require a MINOR version bump. PATCH updates are for clarifications, wording fixes, and non-semantic refinements. All amendments must include documentation and a migration plan reflecting the amendment procedure in the Governance section.

## Governance

The Constitution supersedes all other practices within the project. Amendments require documentation, approval, and a migration plan.

**Amendment Procedure:**
- Proposed amendments must be submitted as a pull request with a clear description of the change, rationale, and impact assessment.
- Amendments require approval from the governance board or designated approvers.
- Complex changes must include a migration plan ensuring backward/forward compatibility.
- Amendments that affect core principles require a MAJOR version bump.

**Versioning Policy:**
- The Constitution follows semantic versioning (MAJOR.MINOR.PATCH).
- MAJOR version: Backward incompatible governance/principle removals or redefinitions.
- MINOR version: New principle/section added or materially expanded guidance.
- PATCH version: Clarifications, wording fixes, non-semantic refinements.
- Version line format: `Version: X.Y.Z | Ratified: YYYY-MM-DD | Last Amended: YYYY-MM-DD`.

**Compliance Review Expectations:**
- Constitution compliance must be verified in every PR/review.
- Complexity of agents/specifications must be justified against the Core Principles.
- Runtime guidance and compliance checks must reference the Constitution for governance rules.
- Regulated profiles must demonstrate adherence to declared compliance frameworks through the readiness rule evaluation.

**Version**: 1.0.0 | **Ratified**: 2026-12-02 | **Last Amended**: 2026-12-02
<!-- Example: Version: 2.1.1 | Ratified: 2025-06-13 | Last Amended: 2025-07-16 -->
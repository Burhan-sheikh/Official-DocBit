# DocBit Phase 1 Release

Status: Approved and frozen.

Release tag: `phase-1-backend-foundation`.

Phase 1 is the stable backend platform for DocBit. Future phases must build on the existing Supabase/PostgreSQL schema, RLS policies, service layer, validations, billing/subscription foundation, sharing/security helpers, and internal developer verification tooling instead of replacing them.

## Compatibility Rules

- Do not redesign Phase 1 database structures without a documented critical defect.
- Preserve backward-compatible migrations for future schema changes.
- Do not rewrite service layers without justification.
- Keep secrets server-side and preserve existing authorization/RLS boundaries.
- New features must extend the Account → Workspace → Project → Files hierarchy.
- Workspaces remain private; projects may be shared only through password-protected sharing.

## Frozen Scope

Phase 1 includes backend infrastructure only: authentication foundation, schema/RLS, storage metadata, project/workspace/file services, sharing helpers, billing/subscription/Razorpay foundations, usage limits, validation, logging, audit hooks, tests, deployment docs, and minimal internal developer pages.

Phase 2 must be implemented separately and must not begin by altering this release baseline except for critical fixes.

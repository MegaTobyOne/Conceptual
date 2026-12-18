# PSPF Repository Archive Instructions

**Retired project.** ADR 0105 supersedes the product direction. The W2 owner trial, real-register cutover, and keep judgement were not completed; do not describe them as passed. The roadmap and implementation guidance below are historical records, not authorization for new product work.

Only make changes required to complete the [retirement checklist](../docs/retirement-checklist.md), preserve or verify the source archive, or maintain applicable privacy and security controls. Do not create PSPF features/releases or restart paused programmes. Do not deploy, deprecate Marketplace listings, archive GitHub, alter credentials, or manipulate operator data without explicit owner authorization and the required preservation checks.

## Historical direction (2026-10-11)

The following records describe the product direction before retirement: manager's three jobs, the browser Workbench, the frozen VS Code extensions, paused programmes, tenant-AI ladder, and team-sharing requirements. ADR 0105 is now the current product decision. The five extensions, Explorer, and Workbench are preserved as historical source and are removed from the prepared retirement web artefact.

## Archive checks

- Use `README.md` and ADR 0105 for the retirement decision and current status.
- Use `docs/retirement-checklist.md` for outstanding closeout actions; unchecked actions are not complete.
- Treat `pspf-grand-plan.md` and `pspf-spec-consistency-index.md` as historical records, not active plans.
- Preserve existing privacy, publication, and data-safety controls in any authorized archival change.
- Read `pspf-developer-pipeline-spec.md` before branch, promotion, release, CI, GitHub Actions, Marketplace, or web deployment work.
- Read `pspf-security-redaction-controls.md` and `adr/0005-redaction-default-deny.md` before changing exported, published, AI, Graph, Office, assurance, or externally visible data.
- Superseded host-specific records are archived under `docs/history/`; retained authoritative contracts remain at the repo root and `adr/`.

## Archived workspace inventory

- Package manager: pnpm workspaces, pinned by `packageManager` in `package.json`.
- Last repository version: `1.78.0`; package and extension details below describe the retained source, not shipped or supported surfaces.
- Shipped VS Code extensions:
  - `packages/core` (`pspf-core`) — local system of record, workspace bootstrap, validation, snapshots, import/export, and Core command API.
  - `packages/assurance` (`pspf-assurance`) — assurance evidence and pentest-workbench surface.
  - `packages/workshop` (`pspf-workshop`) — authoring surface for requirements, evidence, actions, risks, strategy, posture, and reporting workflows.
  - `packages/shop` (`pspf-shop`) — commercial planning surface for suppliers, contracts, spend items, forecast review, and planned savings reporting.
  - `packages/pub` (`pspf-pub`) — people, role, team, assignment, and stakeholder relationship surface.
- Web surface:
  - `packages/explorer` (`pspf-explorer`) — unified Explorer web app (Vite + Lit, hash routing) for publication-mode review, browser-local authoring, and Core exchange round-trip per ADR 0084.
- Shared packages: `packages/contracts`, `packages/reference-data`, `packages/ism-source-library`, `packages/brief-renderer`, `packages/connected-view`, and `packages/webview-shell`.
- Per-version Explorer schemas live under `schemas/explorer-bundle/<schemaVersion>/`.

## Commands

- Install: `corepack enable && pnpm install`. If `corepack` or global `pnpm` is unavailable, use `npx pnpm@10.10.0 install`.
- Environment check: `pnpm run doctor` or `npx pnpm@10.10.0 run doctor`. Do not use bare `pnpm doctor`; that invokes pnpm's own command.
- Lint: `pnpm lint`.
- Typecheck: `pnpm typecheck`.
- Build: `pnpm build`.
- Test all package tests: `pnpm test`.
- Full release readiness: `pnpm run release:readiness`.

## Governing records (historical)

- `adr/0105-pspf-product-retirement-and-archive.md` for the current retirement decision.
- `docs/retirement-checklist.md` for closeout and domain-reuse prerequisites.
- `pspf-grand-plan.md` for the former remediation and connected-capability sequence.
- `adr/0013-monorepo-source-layout.md` for repository layout and tooling.
- `pspf-invariants.md` for machine-checkable names, paths, versions, privacy invariants, and publication rules.
- `pspf-glossary.md` for terminology, AU-English spelling, and UI labels.
- `pspf-security-redaction-controls.md` and `adr/0005-redaction-default-deny.md` for publication policy and redaction behaviour.
- `pspf-entity-link-spec.md` for canonical entity, ID, and link rules.
- `pspf-explorer-json-bundle-schema-spec.md`, `adr/0009-explorer-single-master-bundle.md`, and `adr/0012-explorer-schema-publication.md` for the master export bundle and schema contract.
- `pspf-error-and-diagnostics-model.md` for the intended structured diagnostics model. Treat it as aspirational until Tranche 2 of `pspf-grand-plan.md` implements it.
- `docs/history/README.md` for legacy extension and dual-mode Explorer records; ADR 0102 governs the browser-first product surface.

## Implementation Rules

- Preserve the local-first contract for the shipped extensions: the five VS Code extensions must remain fully usable with no network access while they remain the shipped product. Under the accepted reframe (ADR 0101/0102) the future browser workbench keeps browser-local storage and file-based exchange; publish-to-folder is its only integration, and Microsoft 365 or AI capability beyond that follows the ADR 0101 D4 ladder with organisational approval.
- Do not start Graph, AI, Office-output, or assurance-publishing implementation before the relevant ADRs are accepted.
- Use AU English in user-facing copy. Code identifiers and JSON keys may use ecosystem-standard US English where appropriate.
- Treat all data as sensitive by default. Every schema field must declare `publication`; missing policy is a failure.
- Never emit `Person.name`, `Person.email`, `Assignment.personId`, restricted fields, or non-public free text in snapshots, export bundles, Explorer artefacts, Graph payloads, AI prompts, Office documents, assurance publications, or external logs.
- Use the three compatibility axes only: `schemaVersion`, `bundleVersion`, and `apiVersion`.
- Use the single manifest-led master bundle format for Explorer exchange. Do not reintroduce retired prototype format tags.
- Prefer small, testable vertical increments that preserve the operator spine: initialise workspace, author evidence-backed assessment data, snapshot, export, view in Explorer, copy posture brief, and round-trip browser-local changes where applicable.
- When adding signing or encryption, use post-quantum-safe choices only, per `pspf-grand-plan.md`; the current ecosystem uses SHA-256 checksums but no encryption or signatures.

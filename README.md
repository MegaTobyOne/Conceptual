# PSPF Project Archive

Status: **reference**

PSPF is no longer an active product. The browser-first transition and the
planned owner-independence trial are closed without claiming the trial,
cutover, or product usefulness was completed. This repository is retained as a
record of the implementation, decisions, specifications, and lessons.

The retirement decision is recorded in [ADR 0105](adr/0105-pspf-product-retirement-and-archive.md).
The remaining human and hosting actions are tracked in the
[retirement checklist](docs/retirement-checklist.md). Do not treat this
repository or its deployment as archived until those actions are complete.

## Preserving project data

Git preserves source and document history, not operator data or browser storage.
Before retiring the services, separately back up and test restoring any
workspace databases, Shop/Pub stores, Workbench backups, browser-local Explorer
records, or published releases that you want to keep. Keep operational data
outside this source repository and follow the
[backup and restore runbook](pspf-backup-and-restore-runbook.md).

The retirement website leaves versioned public bundle schemas in place and
removes the Explorer and Workbench applications. It does not erase their
browser-local databases. A future project should preferably use a separate
subdomain; if it reuses this exact origin, it must use a distinct storage
namespace and must not clear existing site storage.

## Repository map

- [ADRs](adr/README.md) — dated product and architecture decisions.
- [Specifications](pspf-spec-consistency-index.md) — preserved contracts and
  design records.
- [Retirement checklist](docs/retirement-checklist.md) — outstanding closeout
  actions and the conditions for reusing the domain.
- `packages/`, `schemas/`, and `scripts/` — retained source and tooling.

This archive is not a supported product, and no further PSPF releases are
planned.

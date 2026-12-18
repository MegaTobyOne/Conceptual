# 0105 — Retire and archive the PSPF product

- Status: accepted
- Date: 2026-12-18
- Supersedes: ADR 0101 and ADR 0102 as the current product direction
- Superseded by: —

## Context

The product owner has decided to end the PSPF project, preserve its artefacts
as learnings and information, and use the domain for new work only after the
retirement is complete. ADR 0102's staged transition expected an owner
independence cycle and a keep judgement before retirement. Those activities
were not completed. The project is ending without claiming that the Workbench
was useful, that a real-register cutover occurred, or that the W2 trial passed.

The repository includes five VS Code extensions, Explorer, a browser Workbench,
public product pages, specifications, schemas, tests, and source tooling.
Retiring the product must not be confused with erasing its source history,
operator-owned records, browser storage, or published schema contracts.

## Decision

1. **End the PSPF product and all PSPF application support.** No further
   features, releases, extension publications, trials, or successor PSPF
   product are planned. Historical specifications and implementation remain
   in Git as the project record; they are not current operating instructions.
2. **Prepare the domain for unrelated future work.** Until that work is ready,
   serve a retirement notice at the root and `/pspf-retired/`. Redirect old
   Explorer and Workbench paths to the notice. Do not serve either application
   or the old product landing page as an active product.
3. **Keep unrelated app information pages working.** The shared support and
   privacy pages continue to cover Atlas and Mealspin only. The retired PSPF
   Explorer information page is retained in source history but is not part of
   the retirement web artefact.
4. **Preserve the public schema contract.** Continue serving all existing
   versioned Explorer bundle schemas byte-for-byte from the same paths. Do not
   alter or remove a published schema as part of retirement.
5. **Do not infer data preservation from Git or deployment.** Before disabling
   services, separately preserve and verify any operator databases, Shop/Pub
   stores, Workbench or Explorer browser-local data, backups, and release
   artefacts the owner wants to keep. Do not commit operational data or secrets
   to this repository.
6. **Deprecate, do not silently unpublish, the five Marketplace listings.**
   Add a retirement message pointing to the stable retirement URL and verify
   each listing. Preserve the final source tag and an off-device repository
   copy before making the GitHub repository read-only.
7. **Reuse the domain only after closeout.** Complete the
   [retirement checklist](../docs/retirement-checklist.md) before starting
   successor work on this domain. Prefer a separate subdomain for a different
   project. If the exact origin is reused, the new application must use a
   unique browser-storage namespace and must not clear origin-wide site data,
   because PSPF browser-local records may remain.

## Consequences

- The planned W2 independence cycle and W3 keep-gated retirement are
  discontinued, not completed or passed.
- The site has a prepared retirement release, but external closeout remains
  pending until backups, Marketplace updates, production verification,
  credential/runner retirement, and repository archival are recorded.
- Git retains source and decision history, but does not replace operational
  backups or preserve browser-local data.
- Existing public schema URLs remain available for old bundles and other
  consumers; the Explorer application itself is no longer served.
- The old site notice and old-route redirects are temporary. A future
  reviewed site deployment may replace them after the closeout gate.

## Alternatives considered

- **Finish the planned W2 owner trial first.** Rejected: the owner has decided
  to retire the project rather than continue it or use the trial to decide
  whether to keep it.
- **Delete the repository and all product artefacts.** Rejected: the owner
  wants the source, specifications, decisions, and implementation preserved
  for learning and reference.
- **Leave the applications online as an archive.** Rejected: an archived
  record is not a supported application, and browser-local data retention and
  future domain reuse need an explicit boundary.
- **Unpublish all extension listings.** Rejected in favour of Marketplace
  deprecation notices that make the retirement visible while preserving
  listing and release history.

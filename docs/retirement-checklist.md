# PSPF Retirement Checklist

Status: **retirement release prepared; operational closeout pending**

This checklist is the execution record for
[ADR 0105](../adr/0105-pspf-product-retirement-and-archive.md). Preparing the
retirement build does not mean data has been preserved, Marketplace listings
deprecated, the website deployed, or the GitHub repository archived. Do not
start a successor project on this domain until the closeout and production
verification below are recorded.

## Before deploying the retirement release

- [ ] Identify and preserve any Core database and workspace metadata that must
      be retained; verify a restore from the protected backup.
- [ ] Export and preserve any Shop and Pub data that must be retained; verify
      those exports at the approved destination.
- [ ] Export and verify any Workbench browser-local records and backups that
      must be retained. Do not assume the website deployment or a publication
      bundle backs up this data.
- [ ] Preserve any Explorer browser-local records, publication bundles, and
      backups that must be retained.
- [ ] Save the final published VSIX artefacts and any release evidence wanted
      for the project archive.
- [ ] Create and verify an off-device copy of the complete Git repository.
      Create the final source tag only after the retirement changes are accepted.

Never put operational databases, private backups, credentials, or sensitive
exports in this repository or the public web artefact.

## Marketplace and hosting closeout

- [ ] Mark Core, Workshop, Assurance, Shop, and Pub as deprecated in the Visual
      Studio Marketplace publisher portal. Point each notice to
      `https://tobyharvey.online/pspf-retired/`. Verify each listing shows the
      retirement notice. Do not unpublish the listings unless separately required.
- [ ] Build and deploy the retirement release to the test host. Verify the root
      notice, `/pspf-retired/`, the retired `/explorer/` and `/workbench/` routes,
      the legacy `/pspf-ecosystem.html` URL, support/privacy pages, and a published
      schema URL.
- [ ] Deploy the same reviewed artefact to production after approval. Verify
      the same URLs and confirm all versioned schema files are byte-identical to
      their in-repository sources.
- [ ] Confirm the root notice contains no live PSPF application links and that
      the public site does not serve Explorer, Workbench, sample bundles, or
      operator data.
- [ ] After the production deployment is verified, disable PSPF deployment
      credentials, the Marketplace publish token, and runner access that are
      no longer required.
- [ ] Archive the GitHub repository as read-only after the final tag and
      off-device copy have been verified.

## Reusing the domain

- [ ] Only after every item above is complete, begin successor-project work on
      this domain.
- [ ] Prefer a separate subdomain so a successor has a separate browser origin.
      If the exact origin is reused, use a unique storage/database namespace and
      never clear origin-wide site data: retired PSPF records may remain in
      IndexedDB even though the old applications are no longer served.
- [ ] When the successor is ready, replace the temporary retirement page and
      remove the old-app redirects only as part of that reviewed deployment.

Record completion evidence and dates beside the relevant checklist items. An
unchecked item remains outstanding; no item is inferred complete from a code
change or automated test.

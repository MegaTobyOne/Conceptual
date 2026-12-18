import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const adrDirectory = join(root, "adr");
const packageJson = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const packageScripts = packageJson.scripts ?? {};

const coverage = [
  adr("0001-product-set.md", "indirect", ["package:check", "check:release-candidate"]),
  adr("0002-id-format.md", "indirect", ["check:integrity-scan", "check:schema-coverage"]),
  adr("0003-link-taxonomy.md", "indirect", ["check:integrity-scan", "check:schema-policy"]),
  adr("0004-explorer-dual-mode.md", "automated", [
    "check:explorer-publication",
    "check:explorer-local-authoring",
    "check:explorer-to-workshop-import"
  ]),
  adr("0005-redaction-default-deny.md", "automated", [
    "check:schema-policy",
    "check:personal-data",
    "check:brief-redaction"
  ]),
  adr("0006-snapshot-and-erasure.md", "indirect", ["e2e:v1.23", "check:backup-restore", "check:integrity-scan"]),
  adr("0007-extension-packaging.md", "automated", ["check-package-shape", "package:check"]),
  adr("0008-version-axes.md", "automated", ["check:release-candidate", "check:schema-coverage"]),
  adr("0009-explorer-single-master-bundle.md", "automated", [
    "e2e:v1.23",
    "check:schema-coverage",
    "check:explorer-to-workshop-import"
  ]),
  adr("0010-explorer-relationships-board.md", "automated", ["check:explorer-publication"]),
  adr("0011-explorer-sensitive-labelling-only.md", "automated", [
    "check:schema-policy",
    "check:personal-data",
    "check:brief-redaction"
  ]),
  adr("0012-explorer-schema-publication.md", "automated", ["check:schema-coverage", "check:explorer-publication"]),
  adr("0013-monorepo-source-layout.md", "automated", ["check:release-candidate", "package:check"]),
  adr("0014-v0-1-thin-slice.md", "automated", ["e2e:v1.23", "check:gates", "check:release-candidate"]),
  adr("0015-item-detail-webview-panel.md", "indirect", ["package:check", "e2e:v1.23"]),
  adr("0016-australian-context-amplified.md", "automated", ["lint", "check:explorer-publication"]),
  adr("0017-ism-integration-roadmap.md", "automated", [
    "check:reference-data-baseline",
    "check:ism-drift",
    "check:schema-policy"
  ]),
  adr("0018-ism-source-library.md", "automated", ["check:reference-data-baseline", "check:ism-drift"]),
  adr("0019-requirement-control-mapping.md", "automated", [
    "check:schema-coverage",
    "check:schema-policy",
    "check:ism-drift"
  ]),
  adr("0020-ism-mapping-quality-and-drift.md", "automated", ["check:ism-drift", "check:schema-coverage"]),
  adr("0021-v0-4-readiness-and-ui-resilience.md", "automated", [
    "check:explorer-publication",
    "check:release-candidate"
  ]),
  adr("0022-v1-0-scope.md", "automated", ["e2e:v1.23", "check:gates", "check:release-candidate"]),
  adr("0023-v0-5-direction-and-action-impact.md", "automated", [
    "e2e:v1.23",
    "check:schema-coverage",
    "check:release-candidate"
  ]),
  adr("0024-v0-6-workshop-parity.md", "automated", ["e2e:v1.23", "check:release-candidate"]),
  adr("0025-v0-7-engine-hardening.md", "automated", [
    "check:integrity-scan",
    "check:writer-lock",
    "check:release-candidate"
  ]),
  adr("0026-v0-8-first-run-and-packaging-readiness.md", "automated", [
    "check:sample-workspace",
    "package:check",
    "check:release-candidate"
  ]),
  adr("0027-v0-9-release-candidate-freeze.md", "automated", ["check:release-candidate", "release:readiness"]),
  adr("0028-v1-0-initial-assurance-user-testing-release.md", "automated", [
    "e2e:v1.23",
    "check:release-candidate",
    "release:readiness"
  ]),
  adr("0029-v1-0-reference-data-baseline.md", "automated", [
    "check:reference-data-baseline",
    "check:release-candidate"
  ]),
  adr("0030-v1-0-1-validation-closure-and-explorer-local-authoring-phase-1.md", "automated", [
    "check:explorer-local-authoring",
    "check:release-candidate"
  ]),
  adr("0031-v1-1-explorer-local-authoring-phase-1.md", "automated", [
    "check:explorer-local-authoring",
    "check:release-candidate"
  ]),
  adr("0032-v1-2-explorer-local-evidence-references.md", "automated", [
    "check:explorer-local-authoring",
    "check:explorer-to-workshop-import",
    "check:release-candidate"
  ]),
  adr("0033-v1-3-explorer-local-actions.md", "automated", [
    "check:explorer-local-authoring",
    "check:explorer-to-workshop-import",
    "check:release-candidate"
  ]),
  adr("0034-v1-4-explorer-local-risks-and-conflicts.md", "automated", [
    "check:explorer-local-authoring",
    "check:explorer-to-workshop-import",
    "check:release-candidate"
  ]),
  adr("0035-v1-5-plan-apply-import-and-undo.md", "automated", [
    "check:explorer-to-workshop-import",
    "check:release-candidate"
  ]),
  adr("0036-v1-5-1-explorer-workshop-product-boundary-and-identity.md", "automated", [
    "check:explorer-publication",
    "check:explorer-local-authoring",
    "check:release-candidate"
  ]),
  adr("0037-v1-6-workshop-import-review-and-identity.md", "automated", [
    "check:explorer-to-workshop-import",
    "check:release-candidate"
  ]),
  adr("0038-v1-0-first-deployment-baseline.md", "automated", ["check:deployment-safety", "check:release-candidate"]),
  adr("0039-branching-and-release-promotion.md", "manual", ["release:readiness"]),
  adr("0040-dispatch-driven-release-workflows.md", "automated", ["check:deployment-safety", "check:release-candidate"]),
  adr("0041-v1-7-tags-and-filters-foundation.md", "automated", [
    "check:schema-policy",
    "check:explorer-publication",
    "check:release-candidate"
  ]),
  adr("0042-v1-8-saved-views.md", "automated", [
    "check:schema-coverage",
    "check:explorer-publication",
    "check:release-candidate"
  ]),
  adr("0043-v1-9-saved-view-expansion.md", "automated", ["check:explorer-local-authoring", "check:release-candidate"]),
  adr("0044-v1-10-change-records.md", "automated", [
    "check:schema-coverage",
    "check:schema-policy",
    "check:release-candidate"
  ]),
  adr("0045-v1-11-explorer-change-story.md", "automated", [
    "check:explorer-publication",
    "check:explorer-local-authoring",
    "check:release-candidate"
  ]),
  adr("0046-v1-12-planning-lens.md", "automated", ["check:explorer-publication", "check:release-candidate"]),
  adr("0047-v1-13-release-assurance.md", "automated", ["check:release-candidate", "release:readiness"]),
  adr("0048-v1-14-compliance-history-export-controls.md", "automated", [
    "check:explorer-local-authoring",
    "check:explorer-to-workshop-import",
    "check:release-candidate"
  ]),
  adr("0049-core-storage-engine-sqljs.md", "automated", ["check:core-storage-runtime", "package:check"]),
  adr("0050-v1-15-shop-commercial-planning-foundation.md", "automated", [
    "check:shop-coverage-dashboard",
    "package:check",
    "check:release-candidate"
  ]),
  adr("0051-v1-16-shop-canonical-commercial-entities.md", "automated", [
    "check:schema-coverage",
    "check:schema-policy",
    "check:shop-coverage-dashboard",
    "check:release-candidate"
  ]),
  adr("0052-v1-17-shop-core-backed-authoring.md", "automated", [
    "check:shop-coverage-dashboard",
    "package:check",
    "check:release-candidate"
  ]),
  adr("0053-v1-18-shop-assurance-linkage-and-identity.md", "automated", [
    "check:shop-coverage-dashboard",
    "check:release-candidate"
  ]),
  adr("0054-v1-19-shop-commercial-coverage-dashboard.md", "automated", [
    "check:shop-coverage-dashboard",
    "check:release-candidate"
  ]),
  adr("0055-v1-20-connected-view.md", "automated", [
    "check:explorer-publication",
    "check:shop-coverage-dashboard",
    "check:release-candidate"
  ]),
  adr("0056-v1-20-1-explorer-connected-view-hotfix.md", "automated", [
    "check:explorer-publication",
    "check:release-candidate"
  ]),
  adr("0057-v1-21-shop-forecast-management.md", "automated", [
    "check:shop-coverage-dashboard",
    "check:release-candidate"
  ]),
  adr("0058-v1-22-operator-input-assistance.md", "automated", [
    "e2e:v1.23",
    "check:explorer-publication",
    "check:release-candidate"
  ]),
  adr("0059-v1-23-connected-view-and-commercial-planning-polish.md", "automated", [
    "check:explorer-publication",
    "check:shop-coverage-dashboard",
    "check:schema-coverage",
    "check:schema-policy",
    "check:release-candidate"
  ]),
  adr("0060-v1-24-workshop-cyber-strategy-map.md", "automated", [
    "check:release-candidate",
    "check:schema-policy",
    "check:schema-coverage",
    "check:explorer-publication"
  ]),
  adr("0061-v1-25-workshop-operational-dashboards.md", "automated", [
    "e2e:v1.25",
    "check:release-candidate",
    "check:explorer-publication",
    "check:schema-policy",
    "check:schema-coverage"
  ]),
  adr("0062-v1-26-shop-assurance-spend-scenario-planning.md", "automated", [
    "e2e:v1.26",
    "check:shop-coverage-dashboard",
    "package:check",
    "check:release-candidate"
  ]),
  adr("0063-v1-27-digital-ciso-magazine.md", "automated", [
    "e2e:v1.27",
    "check:ciso-magazine",
    "check:brief-redaction",
    "check:release-candidate"
  ]),
  adr("0064-v1-28-pub-marketplace-foundation.md", "automated", [
    "e2e:v1.28",
    "package:check",
    "check:release-candidate",
    "check:deployment-safety"
  ]),
  adr("0065-v1-29-ux-consistency-and-relationship-manager.md", "automated", [
    "e2e:v1.29",
    "check:ux-coverage",
    "check:release-candidate",
    "check:gates"
  ]),
  adr("0066-v1-29-2-generated-slide-and-document-export-direction.md", "manual", [
    "check:release-candidate",
    "release:readiness"
  ]),
  adr("0067-v1-30-6clicks-risk-source-integration.md", "automated", [
    "e2e:v1.30",
    "check:risk-source-integration",
    "check:release-candidate",
    "check:gates"
  ]),
  adr("0068-v1-31-6clicks-risk-source-hardening.md", "automated", [
    "e2e:v1.31",
    "check:risk-source-integration",
    "check:release-candidate",
    "check:gates"
  ]),
  adr("0069-v1-32-ciso-master-plan-and-strategy-editor-polish.md", "automated", [
    "e2e:v1.33",
    "check:questionnaire-pack",
    "check:release-candidate"
  ]),
  adr("0070-v1-34-requirements-navigation-polish.md", "automated", [
    "e2e:v1.34",
    "check:workshop-navigation",
    "check:ux-coverage"
  ]),
  adr("0071-v1-35-ism-control-as-workable-entity.md", "automated", [
    "e2e:v1.35",
    "check:schema-coverage",
    "check:brief-redaction",
    "check:explorer-publication"
  ]),
  adr("0072-v1-36-ism-review-workbench.md", "automated", [
    "e2e:v1.36",
    "check:explorer-publication",
    "check:workshop-navigation"
  ]),
  adr("0073-v1-37-workshop-continuous-compliance-outputs.md", "automated", [
    "e2e:v1.37",
    "check:continuous-compliance",
    "check:workshop-navigation"
  ]),
  adr("0074-v1-39-evidence-lifecycle-and-reporting-polish.md", "automated", [
    "e2e:v1.39",
    "check:schema-coverage",
    "check:schema-policy",
    "check:ux-coverage"
  ]),
  adr("0075-questionnaire-population.md", "automated", ["e2e:v1.33", "check:questionnaire-pack", "check:gates"]),
  adr("0076-v1-42-remediation-foundation.md", "automated", [
    "e2e:v1.42",
    "check:spec-drift",
    "check:release-candidate"
  ]),
  adr("0077-ai-capability-boundary.md", "automated", ["check:ai-kill-switch", "check:gates", "release:readiness"]),
  adr("0078-pspf-assurance-extension-boundary.md", "automated", [
    "check:assurance-redaction",
    "package:check",
    "release:readiness"
  ]),
  adr("0079-team-share-git-bundle.md", "indirect", ["package:check", "check:release-candidate"]),
  adr("0080-v1-43-strategy-risk-priority-choice.md", "automated", [
    "e2e:v1.43",
    "check:continuous-compliance",
    "check:release-candidate"
  ]),
  adr("0081-v1-45-pub-workforce-foundation.md", "automated", [
    "e2e:v1.45",
    "check:release-candidate",
    "release:readiness"
  ]),
  adr("0082-v1-46-pub-workforce-development.md", "automated", [
    "e2e:v1.46",
    "check:release-candidate",
    "release:readiness"
  ]),
  adr("0083-v1-47-pub-workforce-decision-cockpit.md", "automated", [
    "e2e:v1.47",
    "check:release-candidate",
    "release:readiness"
  ]),
  adr("0084-explorer-unification-pspfexplorer2.md", "indirect", ["package:check", "release:readiness"]),
  adr("0085-v1-49-assurance-city.md", "automated", ["e2e:v1.49", "check:release-candidate", "release:readiness"]),
  adr("0086-v1-50-dark-first-ecosystem-redesign.md", "automated", [
    "e2e:v1.50",
    "check:v150-visual",
    "release:readiness"
  ]),
  adr("0087-v1-53-ux-evidence-and-judgement-baseline.md", "automated", ["e2e:v1.53", "release:readiness"]),
  adr("0088-v1-54-assessment-basis-trust-gradient.md", "automated", [
    "e2e:v1.54",
    "check:assessment-basis",
    "release:readiness"
  ]),
  adr("0089-v1-55-consequence-chain.md", "automated", ["e2e:v1.55", "check:consequence-chain", "release:readiness"]),
  adr("0090-v1-56-blocker-fan-in-ranking.md", "automated", ["e2e:v1.56", "check:blocker-fan-in", "release:readiness"]),
  adr("0091-v1-57-schema-axis-bump-acceptance-blocker.md", "automated", [
    "e2e:v1.57",
    "check:schema-slice-s4",
    "check:schema-coverage",
    "check:schema-policy",
    "release:readiness"
  ]),
  adr("0092-v1-58-trajectory-velocity-and-sustain-line.md", "automated", [
    "e2e:v1.58",
    "check:trajectory",
    "release:readiness"
  ]),
  adr("0093-v1-59-reader-anchored-change.md", "automated", ["e2e:v1.59", "check:reader-anchor", "release:readiness"]),
  adr("0094-v1-60-supplier-verdict-and-publication-deferral.md", "automated", [
    "e2e:v1.60",
    "check:supplier-verdict",
    "release:readiness"
  ]),
  adr("0095-v1-61-import-lock-and-rendering-hardening.md", "automated", [
    "e2e:v1.61",
    "check:release-hardening",
    "release:readiness"
  ]),
  adr("0096-v1-70-essentials-programme-and-surface-reduction.md", "automated", [
    "check:essentials-surface",
    "e2e:v1.62",
    "check:banned-jargon",
    "check:explainer-content",
    "e2e:v1.63",
    "check:requirement-finder",
    "e2e:v1.64",
    "check:requirement-finder-parity",
    "e2e:v1.65",
    "check:requirement-decision-flow",
    "e2e:v1.66",
    "check:save-impact-feedback",
    "e2e:v1.67",
    "e2e:v1.68",
    "e2e:v1.69",
    "e2e:v1.70"
  ]),
  adr("0097-v1-74-brief-once-act-often-reporting-programme.md", "automated", [
    "check:reporting-workbench",
    "check:essentials-surface",
    "check:ownership-schema",
    "check:team-report-card",
    "check:narrative-reuse",
    "e2e:v1.71",
    "e2e:v1.72",
    "e2e:v1.73",
    "e2e:v1.74",
    "release:readiness"
  ]),
  // Phase 0 planning ADR: Phase 1A/1B landed contracts and the schema baseline; existing risk gates prove behaviour.
  adr("0098-workshop-risk-overhaul-contract-baseline.md", "manual", [
    "check:risk-source-integration",
    "check:schema-policy",
    "check:essentials-surface",
    "e2e:v1.75"
  ]),
  // Phase 1 adds the explicit working-context contract and gate; Phase 2 commitment-model coverage remains deferred.
  adr("0099-commitment-led-operating-model-phase-0-baseline.md", "automated", [
    "check:working-context",
    "check:essentials-surface",
    "check:personal-data",
    "check:schema-policy",
    "check:adr-coverage"
  ]),
  adr("0100-v1-76-ux-outcome-evidence-instrument.md", "manual", ["check:spec-drift", "check:adr-coverage"]),
  // Accepted direction ADRs (2026-10-05): governance state and staged transition records.
  adr("0101-product-reframe-managers-three-jobs.md", "manual", ["check:spec-drift", "lint:au", "check:adr-coverage"]),
  adr("0102-browser-first-workbench-supersedes-extensions.md", "manual", [
    "check:spec-drift",
    "lint:au",
    "check:adr-coverage"
  ]),
  adr("0103-v1-77-workbench-first-slice-matter-capture-and-recovery.md", "automated", [
    "check:workbench",
    "check:spec-drift",
    "lint:au",
    "check:adr-coverage"
  ]),
  adr("0104-workbench-register-prototype-extension-independence.md", "automated", [
    "check:workbench",
    "check:register-migration",
    "check:workbench-accessibility",
    "check:spec-drift",
    "lint:au",
    "check:adr-coverage"
  ]),
  adr("0105-pspf-product-retirement-and-archive.md", "automated", [
    "build:web-release",
    "check:deployment-safety:run",
    "check:spec-drift",
    "lint:au",
    "check:adr-coverage"
  ])
];

const adrFiles = (await readdir(adrDirectory)).filter((file) => /^\d{4}-.*\.md$/.test(file)).sort();
const coverageByAdr = new Map(coverage.map((entry) => [entry.file, entry]));
const knownCoverageTypes = new Set(["automated", "indirect", "manual"]);
const failures = [];

for (const file of adrFiles) {
  if (!coverageByAdr.has(file)) {
    failures.push(`${file} has no ADR coverage entry`);
  }
}

for (const entry of coverage) {
  if (!adrFiles.includes(entry.file)) {
    failures.push(`${entry.file} coverage entry has no matching ADR file`);
  }
  if (!knownCoverageTypes.has(entry.coverage)) {
    failures.push(`${entry.file} has invalid coverage type ${entry.coverage}`);
  }
  if (entry.gates.length === 0) {
    failures.push(`${entry.file} must name at least one validation gate`);
  }
  for (const gate of entry.gates) {
    if (!isKnownGate(gate)) {
      failures.push(`${entry.file} references unknown gate ${gate}`);
    }
  }
}

assert.equal(failures.length, 0, failures.join("\n"));

const automatedCount = coverage.filter((entry) => entry.coverage === "automated").length;
const indirectCount = coverage.filter((entry) => entry.coverage === "indirect").length;
const manualCount = coverage.filter((entry) => entry.coverage === "manual").length;
console.log(
  `ok ADR coverage map covers ${adrFiles.length} ADRs (${automatedCount} automated, ${indirectCount} indirect, ${manualCount} manual)`
);

function adr(file, coverageType, gates) {
  return { file, coverage: coverageType, gates };
}

function isKnownGate(gate) {
  return gate in packageScripts || ["check-package-shape", "backup-restore-dry-run", "check:gates"].includes(gate);
}

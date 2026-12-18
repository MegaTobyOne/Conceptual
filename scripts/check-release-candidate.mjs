import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const packageJson = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const checkGatesScript = `${packageJson.scripts["check:gates"] || ""} ${packageJson.scripts["check:gates:run"] || ""}`;
const expectedVersion = packageJson.version;
const versionMatch = expectedVersion.match(/^(\d+)\.(\d+)\.(\d+)$/);
assert.ok(versionMatch, `root package version should be semver, got ${expectedVersion}`);
const majorVersion = Number(versionMatch[1]);
const minorVersion = Number(versionMatch[2]);
const axesByMinorVersion = new Map([
  [7, "1.4.0"],
  [8, "1.5.0"],
  [9, "1.6.0"],
  [10, "1.7.0"],
  [11, "1.7.0"],
  [12, "1.7.0"],
  [13, "1.7.0"],
  [14, "1.7.0"],
  [15, "1.7.0"],
  [16, "1.8.0"],
  [17, "1.8.0"],
  [18, "1.8.0"],
  [19, "1.8.0"],
  [20, "1.8.0"],
  [21, "1.8.0"],
  [22, "1.8.0"],
  [23, "1.9.0"],
  [24, "1.10.0"],
  [25, "1.10.0"],
  [26, "1.10.0"],
  [27, "1.10.0"],
  [28, "1.10.0"],
  [29, "1.10.0"],
  [30, "1.11.0"],
  [31, "1.11.0"],
  [32, "1.11.0"],
  [33, "1.11.0"],
  [34, "1.11.0"],
  [35, "1.12.0"],
  [36, "1.12.0"],
  [37, "1.12.0"],
  [38, "1.13.0"],
  [39, "1.14.0"],
  [40, "1.14.0"],
  [41, "1.14.0"],
  [42, "1.14.0"],
  [43, "1.14.0"],
  [44, "1.14.0"],
  [45, "1.14.0"],
  [46, "1.14.0"],
  [47, "1.14.0"],
  [48, "1.14.0"],
  [49, "1.14.0"],
  [50, "1.14.0"],
  [51, "1.14.0"],
  [52, "1.14.0"],
  [53, "1.14.0"],
  [54, "1.14.0"],
  [55, "1.14.0"],
  [56, "1.14.0"],
  [57, "1.15.0"],
  [58, "1.15.0"],
  [59, "1.15.0"],
  [60, "1.15.0"],
  [61, "1.15.0"],
  [62, "1.15.0"],
  [63, "1.15.0"],
  [64, "1.15.0"],
  [65, "1.15.0"],
  [66, "1.15.0"],
  [67, "1.15.0"],
  [68, "1.15.0"],
  [69, "1.15.0"],
  [70, "1.15.0"],
  [71, "1.15.0"],
  [72, "1.16.0"],
  [73, "1.16.0"],
  [74, "1.16.0"],
  [75, "1.17.0"],
  [76, "1.17.0"],
  [77, "1.17.0"],
  [78, "1.17.0"]
]);
const expectedAxes = axesByMinorVersion.get(minorVersion) ?? "1.3.0";
const isV1Release = majorVersion === 1;
const isV11OrLaterRelease = isV1Release && minorVersion >= 1;

// The legacy static Explorer (packages/explorer/scripts/build-static.mjs) was retired at the
// ADR 0084 cutover to the unified Explorer app in v1.48.0. Historic release checks that
// asserted on its source are skipped once the file no longer exists.
const legacyExplorerBuildStaticPath = join(root, "packages/explorer/scripts/build-static.mjs");
async function readLegacyExplorerBuildStatic() {
  if (!existsSync(legacyExplorerBuildStaticPath)) return null;
  return readFile(legacyExplorerBuildStaticPath, "utf8");
}

const packagePaths = [
  "package.json",
  "packages/assurance/package.json",
  "packages/brief-renderer/package.json",
  "packages/connected-view/package.json",
  "packages/contracts/package.json",
  "packages/core/package.json",
  "packages/explorer/package.json",
  "packages/ism-source-library/package.json",
  "packages/pub/package.json",
  "packages/reference-data/package.json",
  "packages/shop/package.json",
  "packages/webview-shell/package.json",
  "packages/workbench/package.json",
  "packages/workshop/package.json"
];

for (const packagePath of packagePaths) {
  const manifest = JSON.parse(await readFile(join(root, packagePath), "utf8"));
  assert.equal(manifest.version, expectedVersion, `${packagePath} version should be ${expectedVersion}`);
}

const contracts = await readFile(join(root, "packages/contracts/src/index.ts"), "utf8");
assert.match(
  contracts,
  new RegExp(`PSPF_SLICE_VERSION = "${expectedVersion.replaceAll(".", "\\.")}"`),
  `PSPF_SLICE_VERSION should be ${expectedVersion}`
);
assert.match(contracts, new RegExp(`schemaVersion: "${expectedAxes}"`), `schemaVersion should be ${expectedAxes}`);
assert.match(contracts, new RegExp(`bundleVersion: "${expectedAxes}"`), `bundleVersion should be ${expectedAxes}`);
assert.match(contracts, new RegExp(`apiVersion: "${expectedAxes}"`), `apiVersion should be ${expectedAxes}`);

const e2eScript =
  minorVersion >= 60
    ? `e2e:v1.${Math.min(minorVersion, 78)}`
    : minorVersion >= 59
      ? "e2e:v1.59"
      : minorVersion >= 58
        ? "e2e:v1.58"
        : minorVersion >= 57
          ? "e2e:v1.57"
          : minorVersion >= 56
            ? "e2e:v1.56"
            : minorVersion >= 55
              ? "e2e:v1.55"
              : minorVersion >= 54
                ? "e2e:v1.54"
                : minorVersion >= 53
                  ? "e2e:v1.53"
                  : minorVersion >= 52
                    ? "e2e:v1.52"
                    : minorVersion >= 48
                      ? `e2e:v1.${Math.min(minorVersion, 50)}`
                      : minorVersion >= 47
                        ? "e2e:v1.47"
                        : minorVersion >= 46
                          ? "e2e:v1.46"
                          : minorVersion >= 45
                            ? "e2e:v1.45"
                            : minorVersion >= 44
                              ? "e2e:v1.44"
                              : minorVersion >= 43
                                ? "e2e:v1.43"
                                : minorVersion >= 42
                                  ? "e2e:v1.42"
                                  : minorVersion >= 41
                                    ? "e2e:v1.41"
                                    : minorVersion >= 40
                                      ? "e2e:v1.40"
                                      : minorVersion >= 39
                                        ? "e2e:v1.39"
                                        : minorVersion >= 38
                                          ? "e2e:v1.38"
                                          : minorVersion >= 37
                                            ? "e2e:v1.37"
                                            : minorVersion >= 36
                                              ? "e2e:v1.36"
                                              : minorVersion >= 35
                                                ? "e2e:v1.35"
                                                : minorVersion >= 34
                                                  ? "e2e:v1.34"
                                                  : minorVersion >= 33
                                                    ? "e2e:v1.33"
                                                    : minorVersion >= 32
                                                      ? "e2e:v1.32"
                                                      : minorVersion >= 31
                                                        ? "e2e:v1.31"
                                                        : minorVersion >= 30
                                                          ? "e2e:v1.30"
                                                          : minorVersion >= 29
                                                            ? "e2e:v1.29"
                                                            : minorVersion >= 28
                                                              ? "e2e:v1.28"
                                                              : minorVersion >= 27
                                                                ? "e2e:v1.27"
                                                                : minorVersion >= 26
                                                                  ? "e2e:v1.26"
                                                                  : minorVersion >= 25
                                                                    ? "e2e:v1.25"
                                                                    : minorVersion >= 24
                                                                      ? "e2e:v1.24"
                                                                      : minorVersion >= 23
                                                                        ? "e2e:v1.23"
                                                                        : minorVersion >= 22
                                                                          ? "e2e:v1.22"
                                                                          : minorVersion >= 21
                                                                            ? "e2e:v1.21"
                                                                            : minorVersion >= 20
                                                                              ? "e2e:v1.20"
                                                                              : minorVersion >= 19
                                                                                ? "e2e:v1.19"
                                                                                : minorVersion >= 18
                                                                                  ? "e2e:v1.18"
                                                                                  : minorVersion >= 17
                                                                                    ? "e2e:v1.17"
                                                                                    : minorVersion >= 16
                                                                                      ? "e2e:v1.16"
                                                                                      : minorVersion >= 14
                                                                                        ? "e2e:v1.14"
                                                                                        : minorVersion >= 13
                                                                                          ? "e2e:v1.13"
                                                                                          : minorVersion >= 12
                                                                                            ? "e2e:v1.12"
                                                                                            : minorVersion >= 11
                                                                                              ? "e2e:v1.11"
                                                                                              : minorVersion >= 10
                                                                                                ? "e2e:v1.10"
                                                                                                : /^1\.9\.\d+$/.test(
                                                                                                      expectedVersion
                                                                                                    )
                                                                                                  ? "e2e:v1.9"
                                                                                                  : /^1\.8\.\d+$/.test(
                                                                                                        expectedVersion
                                                                                                      )
                                                                                                    ? "e2e:v1.8"
                                                                                                    : /^1\.7\.\d+$/.test(
                                                                                                          expectedVersion
                                                                                                        )
                                                                                                      ? "e2e:v1.7"
                                                                                                      : /^1\.6\.\d+$/.test(
                                                                                                            expectedVersion
                                                                                                          )
                                                                                                        ? "e2e:v1.6"
                                                                                                        : /^1\.5\.\d+$/.test(
                                                                                                              expectedVersion
                                                                                                            )
                                                                                                          ? "e2e:v1.5"
                                                                                                          : /^1\.4\.\d+$/.test(
                                                                                                                expectedVersion
                                                                                                              )
                                                                                                            ? "e2e:v1.4"
                                                                                                            : /^1\.3\.\d+$/.test(
                                                                                                                  expectedVersion
                                                                                                                )
                                                                                                              ? "e2e:v1.3"
                                                                                                              : /^1\.2\.\d+$/.test(
                                                                                                                    expectedVersion
                                                                                                                  )
                                                                                                                ? "e2e:v1.2"
                                                                                                                : isV11OrLaterRelease
                                                                                                                  ? "e2e:v1.1"
                                                                                                                  : isV1Release
                                                                                                                    ? "e2e:v1.0"
                                                                                                                    : "e2e:v0.9";
for (const scriptName of [
  e2eScript,
  "check:adr-coverage",
  "check:ux-coverage",
  "check:risk-source-integration",
  "check:release-candidate",
  "check:gates",
  "validate:debug-workspace",
  "release:readiness"
]) {
  assert.equal(typeof packageJson.scripts[scriptName], "string", `root package should define ${scriptName}`);
}
assert.equal(
  checkGatesScript.includes("check-adr-coverage.mjs"),
  true,
  "check:gates should run ADR coverage before release gates"
);
assert.equal(
  packageJson.scripts["e2e:v1.23"].includes("check:adr-coverage"),
  true,
  "e2e:v1.23 should run ADR coverage"
);
assert.equal(
  packageJson.scripts["e2e:v1.24"].includes("check:explorer-publication"),
  true,
  "e2e:v1.24 should run Explorer publication gate"
);
assert.equal(packageJson.scripts["e2e:v1.25"].includes("e2e:v1.24"), true, "e2e:v1.25 should include v1.24 gates");
assert.equal(packageJson.scripts["e2e:v1.26"].includes("e2e:v1.25"), true, "e2e:v1.26 should include v1.25 gates");
assert.equal(packageJson.scripts["e2e:v1.27"].includes("e2e:v1.26"), true, "e2e:v1.27 should include v1.26 gates");
assert.equal(packageJson.scripts["e2e:v1.28"].includes("e2e:v1.27"), true, "e2e:v1.28 should include v1.27 gates");
assert.equal(packageJson.scripts["e2e:v1.29"].includes("e2e:v1.28"), true, "e2e:v1.29 should include v1.28 gates");

for (const requiredPath of [
  "scripts/check-adr-coverage.mjs",
  "adr/0027-v0-9-release-candidate-freeze.md",
  "validation-scenario-1-operator-workflow.md",
  isV1Release ? "adr/0028-v1-0-initial-assurance-user-testing-release.md" : "adr/0027-v0-9-release-candidate-freeze.md",
  "adr/0029-v1-0-reference-data-baseline.md",
  "adr/0030-v1-0-1-validation-closure-and-explorer-local-authoring-phase-1.md",
  "adr/0031-v1-1-explorer-local-authoring-phase-1.md",
  "adr/0032-v1-2-explorer-local-evidence-references.md",
  "adr/0033-v1-3-explorer-local-actions.md",
  "adr/0034-v1-4-explorer-local-risks-and-conflicts.md",
  "adr/0035-v1-5-plan-apply-import-and-undo.md",
  "adr/0036-v1-5-1-explorer-workshop-product-boundary-and-identity.md",
  "adr/0037-v1-6-workshop-import-review-and-identity.md",
  "adr/0041-v1-7-tags-and-filters-foundation.md",
  "adr/0042-v1-8-saved-views.md",
  "adr/0043-v1-9-saved-view-expansion.md",
  "adr/0044-v1-10-change-records.md",
  "adr/0045-v1-11-explorer-change-story.md",
  "adr/0046-v1-12-planning-lens.md",
  "adr/0047-v1-13-release-assurance.md",
  "adr/0048-v1-14-compliance-history-export-controls.md",
  "adr/0050-v1-15-shop-commercial-planning-foundation.md",
  "adr/0051-v1-16-shop-canonical-commercial-entities.md",
  "adr/0052-v1-17-shop-core-backed-authoring.md",
  "adr/0053-v1-18-shop-assurance-linkage-and-identity.md",
  "adr/0054-v1-19-shop-commercial-coverage-dashboard.md",
  "adr/0055-v1-20-connected-view.md",
  "adr/0056-v1-20-1-explorer-connected-view-hotfix.md",
  "adr/0057-v1-21-shop-forecast-management.md",
  "adr/0058-v1-22-operator-input-assistance.md",
  "adr/0059-v1-23-connected-view-and-commercial-planning-polish.md",
  "adr/0060-v1-24-workshop-cyber-strategy-map.md",
  "adr/0061-v1-25-workshop-operational-dashboards.md",
  "adr/0062-v1-26-shop-assurance-spend-scenario-planning.md",
  "adr/0063-v1-27-digital-ciso-magazine.md",
  "adr/0064-v1-28-pub-marketplace-foundation.md",
  "adr/0067-v1-30-6clicks-risk-source-integration.md",
  "adr/0068-v1-31-6clicks-risk-source-hardening.md",
  "pspf-reference-data-baseline-spec.md",
  "pspf-acceptance-and-quality-gates.md",
  "pspf-development-readiness-review.md",
  "pspf-spec-consistency-index.md"
]) {
  assert.equal(existsSync(join(root, requiredPath)), true, `${requiredPath} should exist`);
}

const scenario = await readFile(join(root, "validation-scenario-1-operator-workflow.md"), "utf8");
for (const requiredText of [
  `PSPF v${expectedVersion}`,
  `Schema ${expectedAxes}`,
  `Bundle ${expectedAxes}`,
  "Workshop Home",
  "status bar",
  "PSPF: Load Sample Workspace",
  "PSPF: Run Integrity Scan",
  "Directions",
  "Action Impact"
]) {
  assert.equal(scenario.includes(requiredText), true, `validation scenario should mention ${requiredText}`);
}

const deferredPackages =
  minorVersion >= 28
    ? []
    : minorVersion >= 15
      ? ["packages/pub/README.md"]
      : ["packages/shop/README.md", "packages/pub/README.md"];
for (const deferredPackage of deferredPackages) {
  const text = await readFile(join(root, deferredPackage), "utf8");
  assert.match(text, /deferred/i, `${deferredPackage} should remain a deferral note for ${expectedVersion}`);
}

if (isV1Release) {
  const referenceBaselineAdr = await readFile(join(root, "adr/0029-v1-0-reference-data-baseline.md"), "utf8");
  for (const requiredText of [
    "218",
    "GOV",
    "RISK",
    "INFO",
    "TECH",
    "PER",
    "PHYS",
    "v2026.03.24",
    "no runtime egress"
  ]) {
    assert.equal(
      referenceBaselineAdr.includes(requiredText),
      true,
      `reference baseline ADR should mention ${requiredText}`
    );
  }

  const patchAdr = await readFile(
    join(root, "adr/0030-v1-0-1-validation-closure-and-explorer-local-authoring-phase-1.md"),
    "utf8"
  );
  for (const requiredText of [
    "v1.0.1",
    "manual validation",
    "Explorer local-authoring phase 1",
    "IndexedDB",
    "1.3.0"
  ]) {
    assert.equal(patchAdr.includes(requiredText), true, `v1.0.1 ADR should mention ${requiredText}`);
  }
}

if (isV11OrLaterRelease) {
  const v11Adr = await readFile(join(root, "adr/0031-v1-1-explorer-local-authoring-phase-1.md"), "utf8");
  for (const requiredText of ["v1.1", "IndexedDB", "assessmentStatus", "local-authoring", "1.3.0", "plan-apply"]) {
    assert.equal(v11Adr.includes(requiredText), true, `v1.1 ADR should mention ${requiredText}`);
  }
  assert.equal(
    typeof packageJson.scripts["check:explorer-local-authoring"],
    "string",
    "root package should define check:explorer-local-authoring"
  );
}

if (/^1\.2\.\d+$/.test(expectedVersion)) {
  const v12Adr = await readFile(join(root, "adr/0032-v1-2-explorer-local-evidence-references.md"), "utf8");
  for (const requiredText of ["v1.2", "evidence", "supported-by", "IndexedDB", "1.3.0", "local-authoring"]) {
    assert.equal(v12Adr.includes(requiredText), true, `v1.2 ADR should mention ${requiredText}`);
  }
}

if (/^1\.3\.\d+$/.test(expectedVersion)) {
  const v13Adr = await readFile(join(root, "adr/0033-v1-3-explorer-local-actions.md"), "utf8");
  for (const requiredText of ["v1.3", "Action", "addressed-by", "IndexedDB", "1.3.0", "local-authoring"]) {
    assert.equal(v13Adr.includes(requiredText), true, `v1.3 ADR should mention ${requiredText}`);
  }
  assert.equal(
    typeof packageJson.scripts["check:explorer-to-workshop-import"],
    "string",
    "root package should define check:explorer-to-workshop-import"
  );
  assert.equal(
    packageJson.scripts["e2e:v1.3"].includes("check:explorer-to-workshop-import"),
    true,
    "e2e:v1.3 should run Explorer-to-Workshop import gate"
  );
}

if (/^1\.4\.\d+$/.test(expectedVersion)) {
  const v14Adr = await readFile(join(root, "adr/0034-v1-4-explorer-local-risks-and-conflicts.md"), "utf8");
  for (const requiredText of ["v1.4", "Risk", "exposed-by", "conflict", "IndexedDB", "1.3.0", "plan-apply"]) {
    assert.equal(v14Adr.includes(requiredText), true, `v1.4 ADR should mention ${requiredText}`);
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.4"], "string", "root package should define e2e:v1.4");
  assert.equal(
    packageJson.scripts["e2e:v1.4"].includes("e2e:v1.3"),
    true,
    "e2e:v1.4 should include v1.3 round-trip gates"
  );
}

if (/^1\.(5|6)\.\d+$/.test(expectedVersion)) {
  const v15Adr = await readFile(join(root, "adr/0035-v1-5-plan-apply-import-and-undo.md"), "utf8");
  for (const requiredText of [
    "v1.5",
    "plan-apply",
    "read-only",
    "Apply Import",
    "Undo",
    "1.3.0",
    "manual operator validation was clean"
  ]) {
    assert.equal(v15Adr.includes(requiredText), true, `v1.5 ADR should mention ${requiredText}`);
  }
  const v151Adr = await readFile(
    join(root, "adr/0036-v1-5-1-explorer-workshop-product-boundary-and-identity.md"),
    "utf8"
  );
  for (const requiredText of ["v1.5.1", "Local Changes", "system of record", "portable assurance view", "1.3.0"]) {
    assert.equal(v151Adr.includes(requiredText), true, `v1.5.1 ADR should mention ${requiredText}`);
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.5"], "string", "root package should define e2e:v1.5");
  assert.equal(packageJson.scripts["e2e:v1.5"].includes("e2e:v1.4"), true, "e2e:v1.5 should include v1.4 gates");
}

if (/^1\.6\.\d+$/.test(expectedVersion)) {
  const v16Adr = await readFile(join(root, "adr/0037-v1-6-workshop-import-review-and-identity.md"), "utf8");
  for (const requiredText of [
    "v1.6",
    "PSPF Workshop Import Review",
    "System of record",
    "Apply Import",
    "Undo Import",
    "1.3.0"
  ]) {
    assert.equal(v16Adr.includes(requiredText), true, `v1.6 ADR should mention ${requiredText}`);
  }
  const coreExtension = await readFile(join(root, "packages/core/src/extension.ts"), "utf8");
  for (const requiredText of [
    "pspfWorkshopImportReview",
    "PSPF Workshop Import Review",
    "Apply Import",
    "Show Details",
    "Cancel",
    "System of record import review"
  ]) {
    assert.equal(
      coreExtension.includes(requiredText),
      true,
      `Core import review surface should mention ${requiredText}`
    );
  }
  const workshopExtension = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "System of record",
    "Workshop is the decision surface",
    "Local workspace writes stay in Workshop"
  ]) {
    assert.equal(workshopExtension.includes(requiredText), true, `Workshop identity should mention ${requiredText}`);
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.6"], "string", "root package should define e2e:v1.6");
  assert.equal(packageJson.scripts["e2e:v1.6"].includes("e2e:v1.5"), true, "e2e:v1.6 should include v1.5 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.6"].includes("check:explorer-to-workshop-import"),
    true,
    "e2e:v1.6 should include Explorer-to-Workshop import gate"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.6"),
    true,
    "release:readiness should run e2e:v1.6"
  );
}

if (/^1\.7\.\d+$/.test(expectedVersion)) {
  const v17Adr = await readFile(join(root, "adr/0041-v1-7-tags-and-filters-foundation.md"), "utf8");
  for (const requiredText of [
    "v1.7",
    "tagged-with",
    "1.4.0",
    "indexes/by-tag.json",
    "Tag.description",
    "Requirements"
  ]) {
    assert.equal(v17Adr.includes(requiredText), true, `v1.7 ADR should mention ${requiredText}`);
  }
  const contracts = await readFile(join(root, "packages/contracts/src/index.ts"), "utf8");
  for (const requiredText of ["DEFAULT_TAG_COLOUR", "TAG_LIMITS", "normaliseTagLabel", "tagged-with"]) {
    assert.equal(contracts.includes(requiredText), true, `Contracts tag foundation should mention ${requiredText}`);
  }
  const workshopExtension = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "pspf.workshop.manageTags",
    "pspf.workshop.applyTag",
    "pspf.workshop.removeTag",
    "pspf.workshop.filterRequirementsByTag"
  ]) {
    assert.equal(workshopExtension.includes(requiredText), true, `Workshop tag command should mention ${requiredText}`);
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.7"], "string", "root package should define e2e:v1.7");
  assert.equal(packageJson.scripts["e2e:v1.7"].includes("e2e:v1.6"), true, "e2e:v1.7 should include v1.6 gates");
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.7"),
    true,
    "release:readiness should run e2e:v1.7"
  );
}

if (/^1\.8\.\d+$/.test(expectedVersion)) {
  const v18Adr = await readFile(join(root, "adr/0042-v1-8-saved-views.md"), "utf8");
  for (const requiredText of ["v1.8", "Saved views", "saved-view", "saved-views", "SVW", "1.5.0", "filters.query"]) {
    assert.equal(v18Adr.includes(requiredText), true, `v1.8 ADR should mention ${requiredText}`);
  }
  const contracts = await readFile(join(root, "packages/contracts/src/index.ts"), "utf8");
  for (const requiredText of [
    "SavedViewEntity",
    "normaliseSavedViewName",
    "SAVED_VIEW_REQUIREMENT_COLUMNS",
    "saved-view",
    "SVW"
  ]) {
    assert.equal(
      contracts.includes(requiredText),
      true,
      `Contracts saved-view foundation should mention ${requiredText}`
    );
  }
  const explorer = await readLegacyExplorerBuildStatic();
  for (const requiredText of [
    "Saved views",
    "saveCurrentRequirementsView",
    "applySavedView",
    "requirement-saved-views",
    "saved-views"
  ]) {
    assert.equal(
      explorer === null || explorer.includes(requiredText),
      true,
      `Explorer saved-view surface should mention ${requiredText}`
    );
  }
  assert.equal(
    existsSync(join(root, "schemas/explorer-bundle/1.5.0/collections/saved-views.schema.json")),
    true,
    "v1.8 saved-view schema should exist"
  );
  assert.equal(typeof packageJson.scripts["e2e:v1.8"], "string", "root package should define e2e:v1.8");
  assert.equal(packageJson.scripts["e2e:v1.8"].includes("e2e:v1.7"), true, "e2e:v1.8 should include v1.7 gates");
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.8"),
    true,
    "release:readiness should run e2e:v1.8"
  );
}

if (/^1\.9\.\d+$/.test(expectedVersion)) {
  const v19Adr = await readFile(join(root, "adr/0043-v1-9-saved-view-expansion.md"), "utf8");
  for (const requiredText of [
    "v1.9",
    "explorer-relationships",
    "workshop-requirements",
    "1.6.0",
    "Reload your PSPF JSON"
  ]) {
    assert.equal(v19Adr.includes(requiredText), true, `v1.9 ADR should mention ${requiredText}`);
  }
  const contracts = await readFile(join(root, "packages/contracts/src/index.ts"), "utf8");
  for (const requiredText of [
    "explorer-requirements",
    "explorer-relationships",
    "workshop-requirements",
    "SAVED_VIEW_RELATIONSHIP_COLUMNS",
    "SAVED_VIEW_WORKSHOP_DASHBOARD_COLUMNS"
  ]) {
    assert.equal(
      contracts.includes(requiredText),
      true,
      `Contracts v1.9 saved-view expansion should mention ${requiredText}`
    );
  }
  const explorer = await readLegacyExplorerBuildStatic();
  for (const requiredText of [
    "Relationship views",
    "saveCurrentRelationshipsView",
    "Reload your PSPF JSON",
    "explorer-relationships"
  ]) {
    assert.equal(
      explorer === null || explorer.includes(requiredText),
      true,
      `Explorer v1.9 saved-view surface should mention ${requiredText}`
    );
  }
  const workshopExtension = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "pspf.workshop.manageSavedViews",
    "Saved Views",
    "workshop-requirements",
    "openWorkshopRequirementsView"
  ]) {
    assert.equal(
      workshopExtension.includes(requiredText),
      true,
      `Workshop v1.9 saved-view surface should mention ${requiredText}`
    );
  }
  assert.equal(
    existsSync(join(root, "schemas/explorer-bundle/1.6.0/collections/saved-views.schema.json")),
    true,
    "v1.9 saved-view schema should exist"
  );
  assert.equal(typeof packageJson.scripts["e2e:v1.9"], "string", "root package should define e2e:v1.9");
  assert.equal(packageJson.scripts["e2e:v1.9"].includes("e2e:v1.8"), true, "e2e:v1.9 should include v1.8 gates");
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.9"),
    true,
    "release:readiness should run e2e:v1.9"
  );
}

if (/^1\.10\.\d+$/.test(expectedVersion)) {
  const v110Adr = await readFile(join(root, "adr/0044-v1-10-change-records.md"), "utf8");
  for (const requiredText of ["v1.10", "Change Record", "change-record", "change-records", "CHG", "changes", "1.7.0"]) {
    assert.equal(v110Adr.includes(requiredText), true, `v1.10 ADR should mention ${requiredText}`);
  }
  const contracts = await readFile(join(root, "packages/contracts/src/index.ts"), "utf8");
  for (const requiredText of [
    "ChangeRecordEntity",
    "CHANGE_RECORD_TYPES",
    "change-record",
    "change-records",
    "CHG",
    "changes",
    "decisionOwnerRef"
  ]) {
    assert.equal(
      contracts.includes(requiredText),
      true,
      `Contracts v1.10 change-record foundation should mention ${requiredText}`
    );
  }
  const explorer = await readLegacyExplorerBuildStatic();
  for (const requiredText of [
    "Why This Changed",
    "change-records",
    "Change reasons excluded",
    "Change decision owner excluded"
  ]) {
    assert.equal(
      explorer === null || explorer.includes(requiredText),
      true,
      `Explorer v1.10 change-record surface should mention ${requiredText}`
    );
  }
  const workshopExtension = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "pspf.workshop.openChangeRecords",
    "pspf.workshop.recordSignificantChange",
    "Change Records",
    "Record Significant Change"
  ]) {
    assert.equal(
      workshopExtension.includes(requiredText),
      true,
      `Workshop v1.10 change-record surface should mention ${requiredText}`
    );
  }
  assert.equal(
    existsSync(join(root, "schemas/explorer-bundle/1.7.0/collections/change-records.schema.json")),
    true,
    "v1.10 change-record schema should exist"
  );
  assert.equal(typeof packageJson.scripts["e2e:v1.10"], "string", "root package should define e2e:v1.10");
  assert.equal(packageJson.scripts["e2e:v1.10"].includes("e2e:v1.9"), true, "e2e:v1.10 should include v1.9 gates");
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.10"),
    true,
    "release:readiness should run e2e:v1.10"
  );
}

if (/^1\.12\.\d+$/.test(expectedVersion)) {
  const v112Adr = await readFile(join(root, "adr/0046-v1-12-planning-lens.md"), "utf8");
  for (const requiredText of [
    "v1.12",
    "Planning lens",
    "workshop-dashboard",
    "workshop-evidence-review",
    "Plan Lens",
    "1.7.0"
  ]) {
    assert.equal(v112Adr.includes(requiredText), true, `v1.12 ADR should mention ${requiredText}`);
  }
  const workshopExtension = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "Create Dashboard view",
    "Create Evidence Review view",
    "openWorkshopDashboardSavedView",
    "openWorkshopEvidenceReviewSavedView"
  ]) {
    assert.equal(
      workshopExtension.includes(requiredText),
      true,
      `Workshop v1.12 planning saved-view surface should mention ${requiredText}`
    );
  }
  const explorer = await readLegacyExplorerBuildStatic();
  for (const requiredText of ["Plan Lens", "planLensPanel", "planItemCount", "Planning lens over existing Actions"]) {
    assert.equal(
      explorer === null || explorer.includes(requiredText),
      true,
      `Explorer v1.12 plan lens should mention ${requiredText}`
    );
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.12"], "string", "root package should define e2e:v1.12");
  assert.equal(packageJson.scripts["e2e:v1.12"].includes("e2e:v1.11"), true, "e2e:v1.12 should include v1.11 gates");
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.12"),
    true,
    "release:readiness should run e2e:v1.12"
  );
}

if (/^1\.13\.\d+$/.test(expectedVersion)) {
  const v113Adr = await readFile(join(root, "adr/0047-v1-13-release-assurance.md"), "utf8");
  for (const requiredText of [
    "v1.13",
    "Release assurance",
    "Marketplace",
    "dry_run",
    "Gallery API",
    "receipt tag",
    "1.7.0"
  ]) {
    assert.equal(v113Adr.includes(requiredText), true, `v1.13 ADR should mention ${requiredText}`);
  }
  const marketplaceWorkflow = await readFile(join(root, ".github/workflows/marketplace.yml"), "utf8");
  for (const requiredText of [
    "run-name: Marketplace release / target=",
    "Dry-run summary",
    "Verify Marketplace version",
    "Verify receipt tag",
    "node scripts/verify-marketplace-version.mjs",
    "dry_run=false"
  ]) {
    assert.equal(
      marketplaceWorkflow.includes(requiredText),
      true,
      `Marketplace v1.13 release assurance should mention ${requiredText}`
    );
  }
  const marketplaceVerifier = await readFile(join(root, "scripts/verify-marketplace-version.mjs"), "utf8");
  for (const requiredText of [
    "EXTENSION_ID",
    "EXPECTED_VERSION",
    "extensionquery",
    "filterType: 7",
    "MARKETPLACE_VERIFY_ATTEMPTS",
    'MARKETPLACE_VERIFY_DELAY_MS ?? "60000"'
  ]) {
    assert.equal(
      marketplaceVerifier.includes(requiredText),
      true,
      `Marketplace verifier should mention ${requiredText}`
    );
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.13"], "string", "root package should define e2e:v1.13");
  assert.equal(packageJson.scripts["e2e:v1.13"].includes("e2e:v1.12"), true, "e2e:v1.13 should include v1.12 gates");
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.13"),
    true,
    "release:readiness should run e2e:v1.13"
  );
}

if (/^1\.14\.\d+$/.test(expectedVersion)) {
  const v114Adr = await readFile(join(root, "adr/0048-v1-14-compliance-history-export-controls.md"), "utf8");
  for (const requiredText of [
    "v1.14",
    "Compliance history export controls",
    "Include compliance history",
    "compliance-events",
    "1.7.0"
  ]) {
    assert.equal(v114Adr.includes(requiredText), true, `v1.14 ADR should mention ${requiredText}`);
  }
  const explorer = await readLegacyExplorerBuildStatic();
  for (const requiredText of [
    "include-compliance-history",
    "Include compliance history",
    "includeComplianceHistoryInExport",
    "compliance-events",
    "pspfExplorerSetIncludeComplianceHistory"
  ]) {
    assert.equal(
      explorer === null || explorer.includes(requiredText),
      true,
      `Explorer v1.14 compliance-history export surface should mention ${requiredText}`
    );
  }
  const localAuthoringCheck = await readFile(join(root, "scripts/check-explorer-local-authoring.mjs"), "utf8");
  for (const requiredText of [
    "Compliance history toggle defaults on",
    "Compliance history included by default",
    "Compliance history can be excluded",
    "compliance-events"
  ]) {
    assert.equal(
      localAuthoringCheck.includes(requiredText),
      true,
      `Explorer local-authoring v1.14 check should mention ${requiredText}`
    );
  }
  const webReleaseWorkflow = await readFile(join(root, ".github/workflows/web-release.yml"), "utf8");
  assert.match(
    webReleaseWorkflow,
    /include-hidden-files:\s*true/,
    "web release artifact upload must retain the hidden .htaccess file"
  );
  const deployAction = await readFile(join(root, ".github/actions/ventraip-deploy/action.yml"), "utf8");
  for (const requiredText of [
    "pspf-retired/index.html",
    "required_path in index.html pspf-retired/index.html .htaccess schemas/explorer-bundle",
    "schemas/explorer-bundle",
    "refusing to deploy an empty release",
    'test ! -e "$DOCROOT/explorer/index.html"',
    'test ! -e "$DOCROOT/workbench/index.html"',
    'test -f "$DOCROOT/.htaccess"',
    "smoke_redirect",
    "X-Content-Type-Options Referrer-Policy X-Frame-Options Permissions-Policy Content-Security-Policy",
    "cPanel subdomain document root points somewhere else"
  ]) {
    assert.equal(deployAction.includes(requiredText), true, `VentraIP deploy guard should mention ${requiredText}`);
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.14"], "string", "root package should define e2e:v1.14");
  assert.equal(packageJson.scripts["e2e:v1.14"].includes("e2e:v1.13"), true, "e2e:v1.14 should include v1.13 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.14"].includes("check:explorer-local-authoring"),
    true,
    "e2e:v1.14 should include Explorer local-authoring gate"
  );
  assert.equal(
    packageJson.scripts["e2e:v1.14"].includes("check:explorer-to-workshop-import"),
    true,
    "e2e:v1.14 should include Explorer-to-Workshop import gate"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.14"),
    true,
    "release:readiness should run e2e:v1.14"
  );
}

if (/^1\.15\.\d+$/.test(expectedVersion)) {
  const v115Adr = await readFile(join(root, "adr/0050-v1-15-shop-commercial-planning-foundation.md"), "utf8");
  for (const requiredText of [
    "v1.15",
    "Shop commercial planning foundation",
    "workspace-local JSON storage",
    "pspfShop",
    "tobyharvey.pspf-shop",
    "1.7.0"
  ]) {
    assert.equal(v115Adr.includes(requiredText), true, `v1.15 ADR should mention ${requiredText}`);
  }
  const shopPackage = await readFile(join(root, "packages/shop/package.json"), "utf8");
  for (const requiredText of [
    "pspfShop.suppliersView",
    "pspfShop.contractsView",
    "pspfShop.spendView",
    "pspfShop.forecastView",
    "pspf.shop.newSupplier",
    "pspf.shop.newContract",
    "pspf.shop.newSpendItem"
  ]) {
    assert.equal(shopPackage.includes(requiredText), true, `Shop extension package should mention ${requiredText}`);
  }
  const shopExtension = await readFile(join(root, "packages/shop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "SHOP_STORE_VERSION",
    ".pspf",
    "shop.json",
    "deriveForecast",
    "supplier",
    "contract",
    "spendItems"
  ]) {
    assert.equal(shopExtension.includes(requiredText), true, `Shop extension runtime should mention ${requiredText}`);
  }
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.14"),
    true,
    "release:readiness should continue to run e2e:v1.14 for standalone Shop foundation"
  );
}

if (/^1\.16\.\d+$/.test(expectedVersion)) {
  const v116Adr = await readFile(join(root, "adr/0051-v1-16-shop-canonical-commercial-entities.md"), "utf8");
  for (const requiredText of [
    "v1.16",
    "Shop canonical commercial entities",
    "supplier",
    "contract",
    "spend-item",
    "1.8.0"
  ]) {
    assert.equal(v116Adr.includes(requiredText), true, `v1.16 ADR should mention ${requiredText}`);
  }
  for (const schemaPath of [
    "schemas/explorer-bundle/1.8.0/collections/suppliers.schema.json",
    "schemas/explorer-bundle/1.8.0/collections/contracts.schema.json",
    "schemas/explorer-bundle/1.8.0/collections/spend-items.schema.json"
  ]) {
    assert.equal(existsSync(join(root, schemaPath)), true, `${schemaPath} should exist`);
  }
  const contracts = await readFile(join(root, "packages/contracts/src/index.ts"), "utf8");
  for (const requiredText of [
    "SupplierEntity",
    "ContractEntity",
    "SpendItemEntity",
    "suppliers",
    "contracts",
    "spend-items",
    "primaryContact",
    "restricted"
  ]) {
    assert.equal(
      contracts.includes(requiredText),
      true,
      `Contracts v1.16 commercial entity surface should mention ${requiredText}`
    );
  }
  const shopExtension = await readFile(join(root, "packages/shop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "type SupplierEntity",
    "type ContractEntity",
    "type SpendItemEntity",
    "normaliseMoneyAmount",
    "mapSpendType",
    "moneyAmount"
  ]) {
    assert.equal(
      shopExtension.includes(requiredText),
      true,
      `Shop v1.16 canonical local store should mention ${requiredText}`
    );
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.16"], "string", "root package should define e2e:v1.16");
  assert.equal(packageJson.scripts["e2e:v1.16"].includes("e2e:v1.14"), true, "e2e:v1.16 should include v1.14 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.16"].includes("check:schema-coverage"),
    true,
    "e2e:v1.16 should include schema coverage"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.16"),
    true,
    "release:readiness should run e2e:v1.16"
  );
}

if (/^1\.17\.\d+$/.test(expectedVersion)) {
  const v117Adr = await readFile(join(root, "adr/0052-v1-17-shop-core-backed-authoring.md"), "utf8");
  for (const requiredText of ["v1.17", "Shop Core-backed authoring", "Core", "local JSON", "1.8.0"]) {
    assert.equal(v117Adr.includes(requiredText), true, `v1.17 ADR should mention ${requiredText}`);
  }
  const shopPackage = await readFile(join(root, "packages/shop/package.json"), "utf8");
  for (const requiredText of [
    "tobyharvey.pspf-core",
    "pspf.shop.importLocalStore",
    "pspf.shop.editSupplier",
    "pspf.shop.deleteRecord"
  ]) {
    assert.equal(shopPackage.includes(requiredText), true, `Shop v1.17 package should mention ${requiredText}`);
  }
  const shopExtension = await readFile(join(root, "packages/shop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "pspf.core.listEntities",
    "pspf.core.upsertEntities",
    "importLocalStore",
    "sanitiseEntityForPublication",
    'recordStatus: "deleted"'
  ]) {
    assert.equal(
      shopExtension.includes(requiredText),
      true,
      `Shop v1.17 Core-backed runtime should mention ${requiredText}`
    );
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.17"], "string", "root package should define e2e:v1.17");
  assert.equal(packageJson.scripts["e2e:v1.17"].includes("e2e:v1.16"), true, "e2e:v1.17 should include v1.16 gates");
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.17"),
    true,
    "release:readiness should run e2e:v1.17"
  );
}

if (isV1Release && minorVersion >= 18) {
  const v118Adr = await readFile(join(root, "adr/0053-v1-18-shop-assurance-linkage-and-identity.md"), "utf8");
  for (const requiredText of ["v1.18", "Shop assurance linkage", "distinct visual identity", "1.8.0"]) {
    assert.equal(v118Adr.includes(requiredText), true, `v1.18 ADR should mention ${requiredText}`);
  }
  const shopPackage = await readFile(join(root, "packages/shop/package.json"), "utf8");
  for (const requiredText of [
    "pspf.shop.linkSupplierToRequirement",
    "pspf.shop.linkSupplierToRisk",
    "pspf.shop.linkContractToSpendItem",
    "pspf.shop.linkSpendToAction"
  ]) {
    assert.equal(shopPackage.includes(requiredText), true, `Shop v1.18 package should mention ${requiredText}`);
  }
  const shopExtension = await readFile(join(root, "packages/shop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "linkCommercialRecord",
    "pspf.core.listEntities",
    "Commercial planning",
    "--shop-amber"
  ]) {
    assert.equal(shopExtension.includes(requiredText), true, `Shop v1.18 runtime should mention ${requiredText}`);
  }
  // Wrap-agnostic check: Prettier may wrap `withEnvelope("link", ...)` across lines.
  assert.match(shopExtension, /withEnvelope\(\s*"link"/, 'Shop v1.18 runtime should call withEnvelope("link", ...)');
  const workshopExtension = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const requiredText of ["Commercial Context", "commercialContextSection", "associated-with", "Spend item"]) {
    assert.equal(
      workshopExtension.includes(requiredText),
      true,
      `Workshop v1.18 commercial context should mention ${requiredText}`
    );
  }
  const marketplaceWorkflow = await readFile(join(root, ".github/workflows/marketplace.yml"), "utf8");
  for (const requiredText of [
    "- shop",
    "- all",
    "publish_shop",
    "Package Shop VSIX",
    "Publish Shop to Marketplace",
    "tobyharvey.pspf-shop",
    "shop/${{ needs.build.outputs.shop_version }}"
  ]) {
    assert.equal(
      marketplaceWorkflow.includes(requiredText),
      true,
      `Marketplace workflow should mention ${requiredText}`
    );
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.18"], "string", "root package should define e2e:v1.18");
  assert.equal(packageJson.scripts["e2e:v1.18"].includes("e2e:v1.17"), true, "e2e:v1.18 should include v1.17 gates");
  if (/^1\.18\.\d+$/.test(expectedVersion)) {
    assert.equal(
      packageJson.scripts["release:readiness"].includes("e2e:v1.18"),
      true,
      "release:readiness should run e2e:v1.18"
    );
  }
}

if (/^1\.19\.\d+$/.test(expectedVersion)) {
  const v119Adr = await readFile(join(root, "adr/0054-v1-19-shop-commercial-coverage-dashboard.md"), "utf8");
  for (const requiredText of [
    "v1.19",
    "Shop commercial coverage dashboard",
    "linked-assurance",
    "near-term review window",
    "1.8.0"
  ]) {
    assert.equal(v119Adr.includes(requiredText), true, `v1.19 ADR should mention ${requiredText}`);
  }
  const shopExtension = await readFile(join(root, "packages/shop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "deriveCoverageDashboard",
    "Assurance coverage",
    "Near-term contract review",
    "Funded Actions",
    "Supplier Risk links",
    "enableCommandUris: true"
  ]) {
    assert.equal(
      shopExtension.includes(requiredText),
      true,
      `Shop v1.19 coverage dashboard should mention ${requiredText}`
    );
  }
  assert.equal(
    typeof packageJson.scripts["check:shop-coverage-dashboard"],
    "string",
    "root package should define check:shop-coverage-dashboard"
  );
  assert.equal(typeof packageJson.scripts["e2e:v1.19"], "string", "root package should define e2e:v1.19");
  assert.equal(packageJson.scripts["e2e:v1.19"].includes("e2e:v1.18"), true, "e2e:v1.19 should include v1.18 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.19"].includes("check:shop-coverage-dashboard"),
    true,
    "e2e:v1.19 should include Shop coverage dashboard gate"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.19"),
    true,
    "release:readiness should run e2e:v1.19"
  );
}

if (isV1Release && minorVersion >= 20) {
  const v120Adr = await readFile(join(root, "adr/0055-v1-20-connected-view.md"), "utf8");
  for (const requiredText of [
    "v1.20",
    "Connected View",
    "@pspf/connected-view",
    "hover/focus popover",
    "Refresh",
    "1.8.0"
  ]) {
    assert.equal(v120Adr.includes(requiredText), true, `v1.20 ADR should mention ${requiredText}`);
  }
  const connectedViewPackage = await readFile(join(root, "packages/connected-view/package.json"), "utf8");
  for (const requiredText of ["@pspf/connected-view", "build", "@pspf/contracts"]) {
    assert.equal(
      connectedViewPackage.includes(requiredText),
      true,
      `Connected View package should mention ${requiredText}`
    );
  }
  const connectedViewSource = await readFile(join(root, "packages/connected-view/src/index.ts"), "utf8");
  for (const requiredText of [
    "buildConnectedViewModel",
    "renderConnectedViewBodyHtml",
    "CONNECTED_VIEW_BROWSER_SCRIPT",
    "cv-hover",
    "cv-related-requirement",
    'data-cv-action="refresh"'
  ]) {
    assert.equal(
      connectedViewSource.includes(requiredText),
      true,
      `Connected View source should mention ${requiredText}`
    );
  }
  const workshopExtension = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "pspf.workshop.openConnectedView",
    "Connected View",
    "buildConnectedViewModel",
    "renderConnectedViewBodyHtml"
  ]) {
    assert.equal(
      workshopExtension.includes(requiredText),
      true,
      `Workshop v1.20 Connected View surface should mention ${requiredText}`
    );
  }
  const explorer = await readLegacyExplorerBuildStatic();
  for (const requiredText of [
    "connected-view",
    "CONNECTED_VIEW_BROWSER_SCRIPT",
    "renderConnectedViewExplorerSection",
    "api.renderInto"
  ]) {
    assert.equal(
      explorer === null || explorer.includes(requiredText),
      true,
      `Explorer v1.20 Connected View surface should mention ${requiredText}`
    );
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.20"], "string", "root package should define e2e:v1.20");
  assert.equal(packageJson.scripts["e2e:v1.20"].includes("e2e:v1.19"), true, "e2e:v1.20 should include v1.19 gates");
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    `release:readiness should run ${e2eScript}`
  );
}

if (isV1Release && minorVersion >= 21) {
  const v121Adr = await readFile(join(root, "adr/0057-v1-21-shop-forecast-management.md"), "utf8");
  for (const requiredText of [
    "v1.21",
    "monthly forecast",
    "no Actuals",
    "FOCI",
    "Commonwealth Procurement Rules",
    "1.8.0"
  ]) {
    assert.equal(v121Adr.includes(requiredText), true, `v1.21 ADR should mention ${requiredText}`);
  }
  const shopExtension = await readFile(join(root, "packages/shop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "deriveForecastMonths",
    "Forecast spend by month",
    "Supplier performance and management checks",
    "FOCI check",
    "Contract artefact links",
    "CPR_LINKS"
  ]) {
    assert.equal(
      shopExtension.includes(requiredText),
      true,
      `Shop v1.21 forecast surface should mention ${requiredText}`
    );
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.21"], "string", "root package should define e2e:v1.21");
  assert.equal(
    packageJson.scripts["e2e:v1.21"].includes("check:shop-coverage-dashboard"),
    true,
    "e2e:v1.21 should include Shop forecast management gate"
  );
}

const v124Adr = await readFile(join(root, "adr/0060-v1-24-workshop-cyber-strategy-map.md"), "utf8");
for (const requiredText of [
  "Workshop Cyber Strategy Map",
  "one canonical workspace strategy",
  "Requirements",
  "Risks",
  "Actions",
  "Directions",
  "Explorer executive strategy view",
  "schema-bearing"
]) {
  assert.equal(v124Adr.includes(requiredText), true, `v1.24 strategy ADR should mention ${requiredText}`);
}
const acceptanceGates = await readFile(join(root, "pspf-acceptance-and-quality-gates.md"), "utf8");
const readme = await readFile(join(root, "README.md"), "utf8");
const designSpec = await readFile(join(root, "pspf-design-spec.md"), "utf8");
const specIndex = await readFile(join(root, "pspf-spec-consistency-index.md"), "utf8");
assert.equal(
  acceptanceGates.includes("v1.24 candidate gates (Workshop Cyber Strategy Map, per ADR 0060)"),
  true,
  "acceptance gates should include v1.24 strategy gates"
);

if (isV1Release && minorVersion >= 24) {
  for (const requiredText of ["StrategyEntity", "strategy", "strategies", "STR", "strategyCount", "StrategicChoice"]) {
    assert.equal(
      contracts.includes(requiredText),
      true,
      `Contracts v1.24 strategy surface should mention ${requiredText}`
    );
  }
  const coreService = await readFile(join(root, "packages/core/src/service.ts"), "utf8");
  for (const requiredText of ["strategies: []", "strategyCount", "collections.strategies.length"]) {
    assert.equal(
      coreService.includes(requiredText),
      true,
      `Core v1.24 strategy bundle support should mention ${requiredText}`
    );
  }
  const workshopExtension = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "pspf.workshop.openStrategyMap",
    "openStrategyMap",
    "Cyber Strategy Map",
    "strategyChoiceCard"
  ]) {
    assert.equal(
      workshopExtension.includes(requiredText),
      true,
      `Workshop v1.24 strategy map should mention ${requiredText}`
    );
  }
  const workshopPackage = await readFile(join(root, "packages/workshop/package.json"), "utf8");
  assert.equal(
    workshopPackage.includes("pspf.workshop.openStrategyMap"),
    true,
    "Workshop package should contribute Strategy Map command"
  );
  const explorer = await readLegacyExplorerBuildStatic();
  for (const requiredText of [
    "#strategy",
    "strategyPanel",
    "Posture strategies",
    "Strategy rationale excluded",
    "Cyber Strategy"
  ]) {
    assert.equal(
      explorer === null || explorer.includes(requiredText),
      true,
      `Explorer v1.24 strategy view should mention ${requiredText}`
    );
  }
  assert.equal(
    existsSync(join(root, "schemas/explorer-bundle", expectedAxes, "collections", "strategies.schema.json")),
    true,
    "Explorer schema should include strategies collection schema"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    `release:readiness should run ${e2eScript}`
  );
}

if (isV1Release && minorVersion >= 25) {
  const v125Adr = await readFile(join(root, "adr/0061-v1-25-workshop-operational-dashboards.md"), "utf8");
  for (const requiredText of [
    "Workshop operational dashboards",
    "Plan of Action",
    "Essential Eight",
    "Strategy Editor",
    "not applicable",
    "Today marker",
    "1.10.0"
  ]) {
    assert.equal(v125Adr.includes(requiredText), true, `v1.25 ADR should mention ${requiredText}`);
  }
  for (const requiredText of [
    "v1.25 candidate gates (Workshop operational dashboards, per ADR 0061)",
    "PSPF_SLICE_VERSION` are `1.25.0`",
    "Essential Eight dashboard gate",
    "Plan of Action grounding gate",
    "Connected View volume gate"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  const workshopExtension = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "openPlanOfActionBoard",
    "openEssentialEightDashboard",
    "openStrategyEditorPanel",
    "renderPlanOfActionTodayMarker",
    "openEvidenceReference"
  ]) {
    assert.equal(
      workshopExtension.includes(requiredText),
      true,
      `Workshop v1.25 operational dashboard surface should mention ${requiredText}`
    );
  }
  const connectedViewSource = await readFile(join(root, "packages/connected-view/src/index.ts"), "utf8");
  for (const requiredText of ["toggle-not-applicable", "cv-not-applicable-hidden", "assessmentStatus"]) {
    assert.equal(
      connectedViewSource.includes(requiredText),
      true,
      `Connected View v1.25 N/A filter should mention ${requiredText}`
    );
  }
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    `release:readiness should run ${e2eScript}`
  );
}

if (isV1Release && minorVersion >= 26) {
  const v126Adr = await readFile(join(root, "adr/0062-v1-26-shop-assurance-spend-scenario-planning.md"), "utf8");
  for (const requiredText of [
    "Shop assurance spend attribution",
    "mini scenario-planning",
    "Approved and committed baseline",
    "Include proposed work",
    "Spend Item statuses",
    "1.10.0"
  ]) {
    assert.equal(v126Adr.includes(requiredText), true, `v1.26 ADR should mention ${requiredText}`);
  }
  for (const requiredText of [
    "v1.26 candidate gates (Shop assurance spend scenario planning, per ADR 0062)",
    "PSPF_SLICE_VERSION` are `1.26.0`",
    "Attribution gate",
    "Scenario gate",
    "Data-entry gate"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  const shopExtension = await readFile(join(root, "packages/shop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "deriveScenarioSummaries",
    "deriveAssuranceSpend",
    "Scenario comparison",
    "Spend by Requirement, tag, and Action",
    "promptSpendItemAssuranceLink",
    "Approved and committed baseline",
    "Include proposed work"
  ]) {
    assert.equal(
      shopExtension.includes(requiredText),
      true,
      `Shop v1.26 scenario surface should mention ${requiredText}`
    );
  }
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    `release:readiness should run ${e2eScript}`
  );
}

if (isV1Release && minorVersion >= 27) {
  const v127Adr = await readFile(join(root, "adr/0063-v1-27-digital-ciso-magazine.md"), "utf8");
  for (const requiredText of [
    "Digital CISO Magazine",
    "Markdown/email-copy output",
    "print-ready HTML",
    "INFO",
    "Report pack",
    "1.10.0"
  ]) {
    assert.equal(v127Adr.includes(requiredText), true, `v1.27 ADR should mention ${requiredText}`);
  }
  for (const requiredText of [
    "v1.27 candidate gates (Digital CISO Magazine, per ADR 0063)",
    "PSPF_SLICE_VERSION` are `1.27.0`",
    "Renderer gate",
    "PSPF Domain extract gate",
    "Print/share gate"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  const briefRenderer = await readFile(join(root, "packages/brief-renderer/src/index.ts"), "utf8");
  for (const requiredText of [
    "buildCisoMagazineModel",
    "renderCisoMagazineMarkdown",
    "renderCisoMagazineHtml",
    "CisoMagazinePspfDomainScope",
    "OFFICIAL: Sensitive",
    "@media print"
  ]) {
    assert.equal(briefRenderer.includes(requiredText), true, `CISO Magazine renderer should mention ${requiredText}`);
  }
  assert.equal(
    checkGatesScript.includes("check-ciso-magazine.mjs"),
    true,
    "check:gates should run the CISO Magazine gate"
  );
  assert.equal(
    minorVersion === 27
      ? packageJson.scripts["release:readiness"].includes("e2e:v1.27")
      : minorVersion === 28
        ? packageJson.scripts[e2eScript].includes("e2e:v1.27")
        : packageJson.scripts["e2e:v1.28"].includes("e2e:v1.27"),
    true,
    minorVersion === 27
      ? "release:readiness should run e2e:v1.27"
      : minorVersion === 28
        ? `${e2eScript} should include e2e:v1.27`
        : "e2e:v1.28 should include e2e:v1.27"
  );
}

if (isV1Release && minorVersion >= 28) {
  const v128Adr = await readFile(join(root, "adr/0064-v1-28-pub-marketplace-foundation.md"), "utf8");
  for (const requiredText of [
    "Pub Marketplace foundation",
    "tobyharvey.pspf-pub",
    "hybrid",
    "no Pub data is added to Explorer publication bundles",
    "1.10.0"
  ]) {
    assert.equal(v128Adr.includes(requiredText), true, `v1.28 ADR should mention ${requiredText}`);
  }
  for (const requiredText of [
    "v1.28 candidate gates (Pub Marketplace foundation, per ADR 0064)",
    "PSPF_SLICE_VERSION` are `1.28.2`",
    "Package-shape gate",
    "Marketplace dry-run gate",
    "Local-only boundary gate"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  const pubPackage = await readFile(join(root, "packages/pub/package.json"), "utf8");
  for (const requiredText of [
    "pspfPub.homeView",
    "pspf.pub.openHome",
    "pspf.pub.openOrgChart",
    "pspf.pub.openPeople",
    "pspf.pub.openRoles",
    "pspf.pub.openAssignments",
    "tobyharvey.pspf-core"
  ]) {
    assert.equal(pubPackage.includes(requiredText), true, `Pub package should mention ${requiredText}`);
  }
  const pubExtension = await readFile(join(root, "packages/pub/src/extension.ts"), "utf8");
  for (const requiredText of [
    "PSPF Pub",
    "organisation chart",
    "relationship log",
    "no Explorer publication",
    "local-only people context"
  ]) {
    assert.equal(pubExtension.includes(requiredText), true, `Pub extension should mention ${requiredText}`);
  }
  assert.equal(
    minorVersion === 28
      ? packageJson.scripts["release:readiness"].includes("e2e:v1.28")
      : packageJson.scripts["e2e:v1.29"].includes("e2e:v1.28"),
    true,
    minorVersion === 28 ? "release:readiness should run e2e:v1.28" : "e2e:v1.29 should include e2e:v1.28"
  );
}

if (isV1Release && minorVersion >= 29) {
  const v129Adr = await readFile(join(root, "adr/0065-v1-29-ux-consistency-and-relationship-manager.md"), "utf8");
  for (const requiredText of [
    "UX consistency and relationship manager foundation",
    "OPERATOR_LINK_RULES",
    "check:ux-coverage",
    "1.10.0"
  ]) {
    assert.equal(v129Adr.includes(requiredText), true, `v1.29 ADR should mention ${requiredText}`);
  }
  for (const requiredText of [
    "v1.29 candidate gates (UX consistency and relationship manager foundation, per ADR 0065)",
    "PSPF_SLICE_VERSION` are `1.29.2`",
    "Export-format direction gate",
    "UX coverage gate",
    "Relationship rule gate",
    "Supplier, Contract, and Spend Item detail panels",
    "Workshop uses it for Requirement relationship actions",
    "Pub Person, Role, Assignment, and Relationship Note records expose local-only detail and edit panels",
    "Regression gate"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    `release:readiness should run ${e2eScript}`
  );
}

if (isV1Release && minorVersion >= 30) {
  const v130Adr = await readFile(join(root, "adr/0067-v1-30-6clicks-risk-source-integration.md"), "utf8");
  for (const requiredText of [
    "v1.30 6clicks risk source integration",
    "6clicks-risk",
    "SecretStorage",
    "Risk Source panel",
    "source label and last source update"
  ]) {
    assert.equal(v130Adr.includes(requiredText), true, `v1.30 ADR should mention ${requiredText}`);
  }
  const workshopExtension = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "pspf.workshop.openRiskSourcePanel",
    "pspf.workshop.previewRiskSourceImport",
    "pspf.workshop.applyRiskSourceImport",
    "6clicks-risk-v1",
    "integrations.json",
    "writeRiskSourceConfig",
    "Apply source values"
  ]) {
    assert.equal(
      workshopExtension.includes(requiredText),
      true,
      `Workshop v1.30 integration should mention ${requiredText}`
    );
  }
  for (const requiredText of [
    "v1.30 candidate gates (6clicks risk source integration, per ADR 0067)",
    "PSPF_SLICE_VERSION` are `1.30.0`",
    "6clicks source gate",
    "Configuration gate",
    "Preview gate",
    "Consent gate",
    "Publication metadata gate",
    "Regression gate"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.30"], "string", "root package should define e2e:v1.30");
  assert.equal(packageJson.scripts["e2e:v1.30"].includes("e2e:v1.29"), true, "e2e:v1.30 should include v1.29 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.30"].includes("check:risk-source-integration"),
    true,
    "e2e:v1.30 should run risk source integration gate"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    `release:readiness should run ${e2eScript}`
  );
}

if (isV1Release && minorVersion >= 31) {
  const v131Adr = await readFile(join(root, "adr/0068-v1-31-6clicks-risk-source-hardening.md"), "utf8");
  for (const requiredText of [
    "v1.31 6clicks risk source hardening",
    "explicit source mode",
    "fixture",
    "live",
    ".pspf/logs/risk-source-runs/",
    "Write-back to 6clicks",
    "Operator-managed field mapping"
  ]) {
    assert.equal(v131Adr.includes(requiredText), true, `v1.31 ADR should mention ${requiredText}`);
  }
  const workshopExtension = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "sourceMode",
    "fixtureName",
    "validateRiskSourceProfile",
    "validateRiskSourceBaseUrl",
    "riskSourceLiveUrl",
    "riskSourceLogDirectoryUri",
    "risk-source-runs",
    "writeRiskSourceRunLog",
    "redactDiagnostics",
    "Select 6clicks risks to apply"
  ]) {
    assert.equal(
      workshopExtension.includes(requiredText),
      true,
      `Workshop v1.31 hardening should mention ${requiredText}`
    );
  }
  for (const requiredText of [
    "v1.31 candidate gates (6clicks risk source hardening, per ADR 0068)",
    `PSPF_SLICE_VERSION\` are \`${expectedVersion}\``,
    "Explicit source-mode gate",
    "Local log gate",
    "Fixture hardening gate",
    "Selected-apply gate",
    "Non-goal gate",
    "Regression gate"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.31"], "string", "root package should define e2e:v1.31");
  assert.equal(packageJson.scripts["e2e:v1.31"].includes("e2e:v1.30"), true, "e2e:v1.31 should include v1.30 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.31"].includes("check:risk-source-integration"),
    true,
    "e2e:v1.31 should run risk source integration gate"
  );
}

if (isV1Release && minorVersion >= 33) {
  const v133Adr = await readFile(join(root, "adr/0075-questionnaire-population.md"), "utf8");
  for (const requiredText of [
    "v1.33 questionnaire-driven population",
    "Starter pack",
    "Domain deep dive",
    "Answer all questions again",
    ".pspf/questionnaire/runs/",
    "superseded-by-questionnaire-run",
    "snapshot"
  ]) {
    assert.equal(v133Adr.includes(requiredText), true, `v1.33 ADR should mention ${requiredText}`);
  }
  const workshopExtension = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const requiredText of [
    "pspf.workshop.runQuickstartQuestionnaire",
    "pspf.workshop.runDomainDeepDive",
    "pspf.workshop.openQuestionnaireHistory",
    "Answer all questions again"
  ]) {
    assert.equal(
      workshopExtension.includes(requiredText),
      true,
      `Workshop v1.33 questionnaire should mention ${requiredText}`
    );
  }
  for (const requiredText of [
    "v1.33 candidate gates (questionnaire-driven population, per ADR 0069)",
    "Pack-integrity gate",
    "Deterministic policy gate",
    "Run storage gate",
    "Update-mode gate",
    "Snapshot-before-apply gate",
    "Supersede gate",
    "Answer all questions again"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.33"], "string", "root package should define e2e:v1.33");
  assert.equal(
    packageJson.scripts["e2e:v1.33"].includes("check:questionnaire-pack"),
    true,
    "e2e:v1.33 should run the questionnaire pack gate"
  );
  assert.equal(
    typeof packageJson.scripts["check:questionnaire-pack"],
    "string",
    "root package should define check:questionnaire-pack"
  );
}

if (isV1Release && minorVersion >= 34) {
  const v134Adr = await readFile(join(root, "adr/0070-v1-34-requirements-navigation-polish.md"), "utf8");
  for (const requiredText of [
    "Requirements navigation polish",
    "Directions tab",
    "filtered-count cue",
    "trend indicators",
    "Connected View layering",
    "VERSION_AXES` remains"
  ]) {
    assert.equal(v134Adr.includes(requiredText), true, `v1.34 ADR should mention ${requiredText}`);
  }
  for (const requiredText of [
    "v1.34 candidate gates (Requirements navigation polish, per ADR 0070)",
    "Workshop Requirements navigation gate",
    "Explorer Requirements navigation gate",
    "Directions lens gate",
    "Trend indicator gate",
    "Connected View layering gate",
    "Deferred-scope gate"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.34"], "string", "root package should define e2e:v1.34");
  assert.equal(packageJson.scripts["e2e:v1.34"].includes("e2e:v1.33"), true, "e2e:v1.34 should include v1.33 gates");
  for (const requiredScript of ["check:explorer-publication", "check:workshop-navigation", "check:ux-coverage"]) {
    assert.equal(
      packageJson.scripts["e2e:v1.34"].includes(requiredScript),
      true,
      `e2e:v1.34 should run ${requiredScript}`
    );
  }
}

if (isV1Release && minorVersion >= 35) {
  const v135Adr = await readFile(join(root, "adr/0071-v1-35-ism-control-as-workable-entity.md"), "utf8");
  for (const requiredText of [
    "workshop-source-controls",
    "implementationStatuses",
    "ISM control posture",
    "Obligations",
    "VERSION_AXES` to `1.12.0`"
  ]) {
    assert.equal(v135Adr.includes(requiredText), true, `v1.35 ADR should mention ${requiredText}`);
  }
  for (const requiredText of [
    "v1.35 candidate gates (ISM obligation navigation completion, per ADR 0071)",
    "Workshop ISM saved-view gate",
    "ISM posture rollup gate",
    "Posture brief gate",
    "Explorer obligation navigation gate",
    "VERSION_AXES` are `1.12.0`"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.35"], "string", "root package should define e2e:v1.35");
  assert.equal(packageJson.scripts["e2e:v1.35"].includes("e2e:v1.34"), true, "e2e:v1.35 should include v1.34 gates");
  for (const requiredScript of ["check:schema-coverage", "check:brief-redaction", "check:explorer-publication"]) {
    assert.equal(
      packageJson.scripts["e2e:v1.35"].includes(requiredScript),
      true,
      `e2e:v1.35 should run ${requiredScript}`
    );
  }
}

if (isV1Release && minorVersion >= 36) {
  const v136Adr = await readFile(join(root, "adr/0072-v1-36-ism-review-workbench.md"), "utf8");
  for (const requiredText of [
    "ISM Review Workbench",
    "risk-without-action",
    "Mapped, no direct work",
    "no schema-axis bump"
  ]) {
    assert.equal(v136Adr.includes(requiredText), true, `v1.36 ADR should mention ${requiredText}`);
  }
  for (const requiredText of [
    "v1.36 candidate gates (ISM Review Workbench, per ADR 0072)",
    "Workshop ISM Review Workbench gate",
    "Explorer public review cue gate",
    "Editable posture screen gate",
    "No-schema gate",
    "PSPF_SLICE_VERSION` are `1.36.1`"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.36"], "string", "root package should define e2e:v1.36");
  assert.equal(packageJson.scripts["e2e:v1.36"].includes("e2e:v1.35"), true, "e2e:v1.36 should include v1.35 gates");
  for (const requiredScript of ["check:explorer-publication", "check:workshop-navigation"]) {
    assert.equal(
      packageJson.scripts["e2e:v1.36"].includes(requiredScript),
      true,
      `e2e:v1.36 should run ${requiredScript}`
    );
  }
}

if (isV1Release && minorVersion >= 37) {
  const v137Adr = await readFile(join(root, "adr/0073-v1-37-workshop-continuous-compliance-outputs.md"), "utf8");
  for (const requiredText of [
    "Continuous Compliance Outputs",
    "PSPF Grid View",
    "Human-Centred Risk View",
    "Unified Security Operating Model",
    "thin slice"
  ]) {
    assert.equal(v137Adr.includes(requiredText), true, `v1.37 ADR should mention ${requiredText}`);
  }
  for (const requiredText of [
    "v1.37 candidate gates (Continuous Compliance outputs, per ADR 0073)",
    "Continuous Compliance outputs gate",
    "Centralised taxonomy gate",
    "Authoring-only gate",
    "PSPF_SLICE_VERSION` are `1.37.0`"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  assert.equal(typeof packageJson.scripts["e2e:v1.37"], "string", "root package should define e2e:v1.37");
  assert.equal(packageJson.scripts["e2e:v1.37"].includes("e2e:v1.36"), true, "e2e:v1.37 should include v1.36 gates");
  for (const requiredScript of ["check:workshop-navigation", "check:continuous-compliance"]) {
    assert.equal(
      packageJson.scripts["e2e:v1.37"].includes(requiredScript),
      true,
      `e2e:v1.37 should run ${requiredScript}`
    );
  }
}

if (isV1Release && minorVersion >= 41) {
  for (const requiredText of [
    "post-quantum encrypted master-bundle envelope",
    "Post-quantum protection for master JSON bundles is explicitly on hold",
    "post-quantum protection for master JSON bundles as an envelope",
    "post-quantum encrypted bundle envelopes"
  ]) {
    const source = `${readme}\n${designSpec}\n${specIndex}\n${acceptanceGates}`;
    assert.equal(source.includes(requiredText), true, `v1.41 deferred encryption notes should mention ${requiredText}`);
  }
}

if (isV1Release && minorVersion >= 44) {
  const v144Adr = await readFile(join(root, "adr/0080-v1-43-strategy-risk-priority-choice.md"), "utf8");
  for (const requiredText of [
    "v1.43 Strategy risk → priority → choice",
    "buildStrategyPrioritySummary",
    "priority band"
  ]) {
    assert.equal(v144Adr.includes(requiredText), true, `v1.44 ADR evidence should mention ${requiredText}`);
  }

  const workshopExtension = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const requiredText of ["buildStrategyPrioritySummary", "Priority logic", "bandLabel"]) {
    assert.equal(
      workshopExtension.includes(requiredText),
      true,
      `Workshop v1.44 strategy inference should mention ${requiredText}`
    );
  }
}

if (isV1Release && minorVersion >= 62) {
  const v0096Adr = await readFile(join(root, "adr/0096-v1-70-essentials-programme-and-surface-reduction.md"), "utf8");
  for (const requiredText of [
    "v1.70 Essentials programme",
    "check-essentials-surface.mjs",
    "Assurance City",
    "Continuous Compliance Metro",
    "Unified Security Model",
    "Human-Centred Risk"
  ]) {
    assert.equal(v0096Adr.includes(requiredText), true, `ADR 0096 should mention ${requiredText}`);
  }
  assert.equal(
    existsSync(join(root, "scripts/check-essentials-surface.mjs")),
    true,
    "scripts/check-essentials-surface.mjs should exist"
  );
  assert.equal(
    existsSync(join(root, "scripts/lib/essentials-surface-baseline.json")),
    true,
    "essentials surface baseline snapshot should exist"
  );
  for (const requiredScript of ["check:essentials-surface", "e2e:v1.62", "e2e:v1.62:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.62"].includes("e2e:v1.61"), true, "e2e:v1.62 should include v1.61 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.62:run"].includes("e2e:v1.61:run"),
    true,
    "e2e:v1.62:run should include v1.61 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  for (const requiredText of [
    "Surface baseline and subtraction gate",
    "Release-chain gate",
    "check:essentials-surface"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
}

if (isV1Release && minorVersion >= 63) {
  assert.equal(
    existsSync(join(root, "packages/reference-data/src/explainers/section-explainers.ts")),
    true,
    "packages/reference-data/src/explainers/section-explainers.ts should exist"
  );
  assert.equal(
    existsSync(join(root, "packages/reference-data/src/explainers/render-explainer.ts")),
    true,
    "packages/reference-data/src/explainers/render-explainer.ts should exist"
  );
  assert.equal(
    existsSync(join(root, "docs/lint/banned-jargon.json")),
    true,
    "docs/lint/banned-jargon.json should exist"
  );
  assert.equal(
    existsSync(join(root, "scripts/check-banned-jargon.mjs")),
    true,
    "scripts/check-banned-jargon.mjs should exist"
  );
  assert.equal(
    existsSync(join(root, "scripts/check-explainer-content.mjs")),
    true,
    "scripts/check-explainer-content.mjs should exist"
  );
  for (const requiredScript of ["check:banned-jargon", "check:explainer-content", "e2e:v1.63", "e2e:v1.63:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.63"].includes("e2e:v1.62"), true, "e2e:v1.63 should include v1.62 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.63:run"].includes("e2e:v1.62:run"),
    true,
    "e2e:v1.63:run should include v1.62 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  for (const requiredText of [
    `PSPF_SLICE_VERSION\` are \`${expectedVersion}\``,
    "Plain-language gate",
    "check:explainer-content",
    "check:banned-jargon"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
}

if (isV1Release && minorVersion >= 64) {
  assert.equal(
    existsSync(join(root, "scripts/check-requirement-finder.mjs")),
    true,
    "scripts/check-requirement-finder.mjs should exist"
  );
  assert.equal(
    existsSync(join(root, "packages/contracts/src/requirement-finder.test.ts")),
    true,
    "packages/contracts/src/requirement-finder.test.ts should exist"
  );
  for (const requiredScript of ["check:requirement-finder", "e2e:v1.64", "e2e:v1.64:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.64"].includes("e2e:v1.63"), true, "e2e:v1.64 should include v1.63 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.64:run"].includes("e2e:v1.63:run"),
    true,
    "e2e:v1.64:run should include v1.63 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  for (const requiredText of [
    `PSPF_SLICE_VERSION\` are \`${expectedVersion}\``,
    "Finder parity gate",
    "check:requirement-finder"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
}

if (isV1Release && minorVersion >= 65) {
  assert.equal(
    existsSync(join(root, "scripts/check-requirement-finder-parity.mjs")),
    true,
    "scripts/check-requirement-finder-parity.mjs should exist"
  );
  assert.equal(
    existsSync(join(root, "packages/contracts/src/requirement-finder-parity.test.ts")),
    true,
    "packages/contracts/src/requirement-finder-parity.test.ts should exist"
  );
  for (const requiredScript of ["check:requirement-finder-parity", "e2e:v1.65", "e2e:v1.65:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.65"].includes("e2e:v1.64"), true, "e2e:v1.65 should include v1.64 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.65:run"].includes("e2e:v1.64:run"),
    true,
    "e2e:v1.65:run should include v1.64 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  for (const requiredText of [
    `PSPF_SLICE_VERSION\` are \`${expectedVersion}\``,
    "Finder parity gate",
    "check:requirement-finder-parity"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
}

if (isV1Release && minorVersion >= 66) {
  assert.equal(
    existsSync(join(root, "scripts/check-requirement-decision-flow.mjs")),
    true,
    "scripts/check-requirement-decision-flow.mjs should exist"
  );
  assert.equal(
    existsSync(join(root, "packages/explorer/src/components/disclosure.ts")),
    true,
    "packages/explorer/src/components/disclosure.ts should exist"
  );
  for (const requiredScript of ["check:requirement-decision-flow", "e2e:v1.66", "e2e:v1.66:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.66"].includes("e2e:v1.65"), true, "e2e:v1.66 should include v1.65 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.66:run"].includes("e2e:v1.65:run"),
    true,
    "e2e:v1.66:run should include v1.65 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  for (const requiredText of [
    `PSPF_SLICE_VERSION\` are \`${expectedVersion}\``,
    "Decision and action flow gate",
    "check:requirement-decision-flow"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
}

if (isV1Release && minorVersion >= 67) {
  assert.equal(
    existsSync(join(root, "scripts/check-save-impact-feedback.mjs")),
    true,
    "scripts/check-save-impact-feedback.mjs should exist"
  );
  assert.equal(
    existsSync(join(root, "packages/contracts/src/save-impact-summary.test.ts")),
    true,
    "packages/contracts/src/save-impact-summary.test.ts should exist"
  );
  assert.equal(
    existsSync(join(root, "packages/explorer/src/components/toast.ts")),
    true,
    "packages/explorer/src/components/toast.ts should exist"
  );
  for (const requiredScript of ["check:save-impact-feedback", "e2e:v1.67", "e2e:v1.67:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.67"].includes("e2e:v1.66"), true, "e2e:v1.67 should include v1.66 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.67:run"].includes("e2e:v1.66:run"),
    true,
    "e2e:v1.67:run should include v1.66 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  for (const requiredText of [
    `PSPF_SLICE_VERSION\` are \`${expectedVersion}\``,
    "Impact-feedback gate",
    "check:save-impact-feedback"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
}

if (isV1Release && minorVersion >= 68) {
  assert.equal(
    existsSync(join(root, "scripts/check-essentials-surface.mjs")),
    true,
    "scripts/check-essentials-surface.mjs should exist"
  );
  assert.equal(
    existsSync(join(root, "packages/webview-shell/src/presentation-lens.ts")),
    true,
    "packages/webview-shell/src/presentation-lens.ts should exist"
  );
  const presentationLensSource = await readFile(join(root, "packages/webview-shell/src/presentation-lens.ts"), "utf8");
  assert.equal(
    presentationLensSource.includes("normalisePresentationLens"),
    true,
    "presentation-lens.ts should define normalisePresentationLens for the retired lens migration"
  );
  assert.equal(
    presentationLensSource.includes("lensSelectorHtml"),
    false,
    "presentation-lens.ts should no longer expose a lens selector"
  );
  for (const requiredScript of ["check:essentials-surface", "e2e:v1.68", "e2e:v1.68:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.68"].includes("e2e:v1.67"), true, "e2e:v1.68 should include v1.67 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.68:run"].includes("e2e:v1.67:run"),
    true,
    "e2e:v1.68:run should include v1.67 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  for (const requiredText of [
    `PSPF_SLICE_VERSION\` are \`${expectedVersion}\``,
    "subtraction gate",
    "Lens-migration gate",
    "check:essentials-surface"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
}

if (isV1Release && minorVersion >= 69) {
  assert.equal(
    existsSync(join(root, "scripts/check-workshop-essentials-commands.mjs")),
    true,
    "scripts/check-workshop-essentials-commands.mjs should exist"
  );
  assert.equal(
    existsSync(join(root, "docs/workshop-essentials-commands.md")),
    true,
    "docs/workshop-essentials-commands.md should exist"
  );
  const workshopExtensionSource = await readFile(join(root, "packages/workshop/src/extension.ts"), "utf8");
  for (const retiredCommand of [
    "pspf.workshop.openHumanCentredRiskView",
    "pspf.workshop.openContinuousComplianceMetro",
    "pspf.workshop.openUnifiedSecurityOperatingModel"
  ]) {
    assert.equal(
      workshopExtensionSource.includes(retiredCommand),
      false,
      `${retiredCommand} should stay removed from extension.ts`
    );
  }
  for (const requiredScript of ["check:workshop-essentials-commands", "e2e:v1.69", "e2e:v1.69:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.69"].includes("e2e:v1.68"), true, "e2e:v1.69 should include v1.68 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.69:run"].includes("e2e:v1.68:run"),
    true,
    "e2e:v1.69:run should include v1.68 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  for (const requiredText of [
    `PSPF_SLICE_VERSION\` are \`${expectedVersion}\``,
    "Workshop subtraction gate",
    "check:workshop-essentials-commands"
  ]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
}

if (isV1Release && minorVersion >= 70) {
  assert.equal(
    existsSync(join(root, "packages/explorer/tests/e2e/ux-evidence-pack.spec.ts")),
    true,
    "packages/explorer/tests/e2e/ux-evidence-pack.spec.ts should exist"
  );
  const uxEvidencePackSpec = await readFile(join(root, "packages/explorer/tests/e2e/ux-evidence-pack.spec.ts"), "utf8");
  assert.match(
    uxEvidencePackSpec,
    /journey: assess, evidence, action, save, and see the effect/,
    "ux-evidence-pack.spec.ts should include the E8 assess/evidence/action/save journey"
  );
  const uxEvidencePackScript = await readFile(join(root, "scripts/ux-evidence-pack.mjs"), "utf8");
  assert.match(
    uxEvidencePackScript,
    /const EXPECTED_JOURNEYS = 3;/,
    "scripts/ux-evidence-pack.mjs should expect 3 journey records"
  );
  for (const requiredScript of ["e2e:v1.70", "e2e:v1.70:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.70"].includes("e2e:v1.69"), true, "e2e:v1.70 should include v1.69 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.70:run"].includes("e2e:v1.69:run"),
    true,
    "e2e:v1.70:run should include v1.69 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  assert.equal(
    acceptanceGates.includes(`PSPF_SLICE_VERSION\` are \`${expectedVersion}\``),
    true,
    "acceptance gates should mention the final v1.70.0 version"
  );
  assert.equal(
    acceptanceGates.includes("planned, not yet enforced"),
    false,
    "acceptance gates should no longer describe the Essentials programme gates as planned"
  );
  assert.equal(
    acceptanceGates.includes("Journey gate** (live from E8/v1.70.0)"),
    true,
    "acceptance gates should describe the implemented journey gate"
  );
  const grandPlan = await readFile(join(root, "pspf-grand-plan.md"), "utf8");
  assert.equal(
    grandPlan.includes("planned — governed by ADR 0096"),
    false,
    "grand-plan should no longer describe the Essentials programme as planned"
  );
}

if (isV1Release && minorVersion >= 71) {
  const adr0097Path = join(root, "adr/0097-v1-74-brief-once-act-often-reporting-programme.md");
  assert.equal(
    existsSync(adr0097Path),
    true,
    "adr/0097-v1-74-brief-once-act-often-reporting-programme.md should exist"
  );
  const adr0097 = await readFile(adr0097Path, "utf8");
  assert.equal(adr0097.includes("Reporting Workbench"), true, "ADR 0097 should describe the Reporting Workbench");
  assert.equal(
    existsSync(join(root, "scripts/check-reporting-workbench.mjs")),
    true,
    "scripts/check-reporting-workbench.mjs should exist"
  );
  for (const requiredScript of ["check:reporting-workbench", "e2e:v1.71", "e2e:v1.71:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.71"].includes("e2e:v1.70"), true, "e2e:v1.71 should include v1.70 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.71"].includes("check:reporting-workbench"),
    true,
    "e2e:v1.71 should run check:reporting-workbench"
  );
  assert.equal(
    packageJson.scripts["e2e:v1.71:run"].includes("e2e:v1.70:run"),
    true,
    "e2e:v1.71:run should include v1.70 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  for (const requiredText of [`PSPF_SLICE_VERSION\` are \`${expectedVersion}\``, "v1.71", "Reporting Workbench"]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  const essentialsBaseline = JSON.parse(
    await readFile(join(root, "scripts/lib/essentials-surface-baseline.json"), "utf8")
  );
  assert.equal(
    essentialsBaseline.workshopCommands,
    73,
    "essentials baseline should record 73 Workshop commands after the ADR 0099 Phase 2 command"
  );
  assert.equal(
    essentialsBaseline.workshopWebviewPanels,
    30,
    "essentials baseline should record 30 Workshop webview panels for R1"
  );
}

if (isV1Release && minorVersion >= 72) {
  assert.equal(
    existsSync(join(root, "schemas/explorer-bundle/1.16.0/collections/narratives.schema.json")),
    true,
    "schemas/explorer-bundle/1.16.0/collections/narratives.schema.json should exist"
  );
  assert.equal(
    existsSync(join(root, "scripts/check-ownership-schema.mjs")),
    true,
    "scripts/check-ownership-schema.mjs should exist"
  );
  for (const requiredScript of ["check:ownership-schema", "e2e:v1.72", "e2e:v1.72:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.72"].includes("e2e:v1.71"), true, "e2e:v1.72 should include v1.71 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.72"].includes("check:ownership-schema"),
    true,
    "e2e:v1.72 should run check:ownership-schema"
  );
  assert.equal(
    packageJson.scripts["e2e:v1.72:run"].includes("e2e:v1.71:run"),
    true,
    "e2e:v1.72:run should include v1.71 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  assert.equal(
    checkGatesScript.includes("check-ownership-schema.mjs"),
    true,
    "check:gates:run should run check-ownership-schema.mjs"
  );
  for (const requiredText of [`PSPF_SLICE_VERSION\` are \`${expectedVersion}\``, "1.16.0", "check:ownership-schema"]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  if (minorVersion <= 74) {
    // ADR 0097 R2-R4 held axes at 1.16.0; a later ADR (e.g. ADR 0098 Phase 1B) may bump again.
    assert.equal(expectedAxes, "1.16.0", "v1.72 axes should be 1.16.0");
    assert.match(contracts, /schemaVersion: "1\.16\.0"/, "contracts VERSION_AXES.schemaVersion should be 1.16.0");
    assert.match(contracts, /bundleVersion: "1\.16\.0"/, "contracts VERSION_AXES.bundleVersion should be 1.16.0");
    assert.match(contracts, /apiVersion: "1\.16\.0"/, "contracts VERSION_AXES.apiVersion should be 1.16.0");
  }
}

if (isV1Release && minorVersion >= 73) {
  const adr0097 = await readFile(join(root, "adr/0097-v1-74-brief-once-act-often-reporting-programme.md"), "utf8");
  assert.equal(adr0097.includes("Team report card"), true, "ADR 0097 should describe the Team report card");
  assert.equal(
    existsSync(join(root, "packages/contracts/src/team-report-card.ts")),
    true,
    "packages/contracts/src/team-report-card.ts should exist"
  );
  assert.equal(
    existsSync(join(root, "scripts/check-team-report-card.mjs")),
    true,
    "scripts/check-team-report-card.mjs should exist"
  );
  for (const requiredScript of ["check:team-report-card", "e2e:v1.73", "e2e:v1.73:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.73"].includes("e2e:v1.72"), true, "e2e:v1.73 should include v1.72 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.73"].includes("check:team-report-card"),
    true,
    "e2e:v1.73 should run check:team-report-card"
  );
  assert.equal(
    packageJson.scripts["e2e:v1.73:run"].includes("e2e:v1.72:run"),
    true,
    "e2e:v1.73:run should include v1.72 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  assert.equal(
    checkGatesScript.includes("check-team-report-card.mjs"),
    true,
    "check:gates:run should run check-team-report-card.mjs"
  );
  for (const requiredText of [`PSPF_SLICE_VERSION\` are \`${expectedVersion}\``, "team report card"]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  if (minorVersion <= 74) {
    assert.equal(expectedAxes, "1.16.0", "v1.73 axes should remain 1.16.0");
  }
}

if (isV1Release && minorVersion >= 74) {
  for (const requiredFile of [
    "scripts/check-narrative-reuse.mjs",
    "packages/contracts/src/suggested-actions.ts",
    "packages/contracts/src/reporting-period.ts",
    "packages/workshop/src/evidence-sweep.ts",
    "packages/workshop/src/ism-sweep.ts",
    "packages/workshop/src/reporting-suggestions.ts"
  ]) {
    assert.equal(existsSync(join(root, requiredFile)), true, `${requiredFile} should exist`);
  }
  for (const requiredScript of ["check:narrative-reuse", "e2e:v1.74", "e2e:v1.74:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.74"].includes("e2e:v1.73"), true, "e2e:v1.74 should include v1.73 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.74"].includes("check:narrative-reuse"),
    true,
    "e2e:v1.74 should run check:narrative-reuse"
  );
  assert.equal(
    packageJson.scripts["e2e:v1.74:run"].includes("e2e:v1.73:run"),
    true,
    "e2e:v1.74:run should include v1.73 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  assert.equal(
    checkGatesScript.includes("check-narrative-reuse.mjs"),
    true,
    "check:gates:run should run check-narrative-reuse.mjs"
  );
  for (const requiredText of [`PSPF_SLICE_VERSION\` are \`${expectedVersion}\``, "narrative reuse"]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  const grandPlanR4 = await readFile(join(root, "pspf-grand-plan.md"), "utf8");
  assert.equal(
    grandPlanR4.includes("R1–R4 shipped") || grandPlanR4.includes("implemented (R1–R4"),
    true,
    "grand plan status header should record the ADR 0097 programme as implemented with R1–R4 shipped"
  );
  if (minorVersion <= 74) {
    assert.equal(expectedAxes, "1.16.0", "v1.74 axes should remain 1.16.0");
  }
}

if (isV1Release && minorVersion >= 75) {
  for (const requiredFile of [
    "schemas/explorer-bundle/1.17.0/collections/risk-frameworks.schema.json",
    "schemas/explorer-bundle/1.17.0/collections/risk-controls.schema.json",
    "schemas/explorer-bundle/1.17.0/collections/risk-events.schema.json"
  ]) {
    assert.equal(existsSync(join(root, requiredFile)), true, `${requiredFile} should exist`);
  }
  for (const requiredScript of ["e2e:v1.75", "e2e:v1.75:run"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.75"].includes("e2e:v1.74"), true, "e2e:v1.75 should include v1.74 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.75:run"].includes("e2e:v1.74:run"),
    true,
    "e2e:v1.75:run should include v1.74 gates"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes(e2eScript),
    true,
    "release:readiness should run the latest e2e chain script"
  );
  for (const requiredText of [`PSPF_SLICE_VERSION\` are \`${expectedVersion}\``, "1.17.0"]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  assert.equal(expectedAxes, "1.17.0", "v1.75 axes should be 1.17.0");
  assert.match(contracts, /schemaVersion: "1\.17\.0"/, "contracts VERSION_AXES.schemaVersion should be 1.17.0");
  assert.match(contracts, /bundleVersion: "1\.17\.0"/, "contracts VERSION_AXES.bundleVersion should be 1.17.0");
  assert.match(contracts, /apiVersion: "1\.17\.0"/, "contracts VERSION_AXES.apiVersion should be 1.17.0");
}

if (isV1Release && minorVersion === 77) {
  for (const requiredScript of ["e2e:v1.77", "e2e:v1.77:run", "check:workbench"]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.77"].includes("e2e:v1.76"), true, "e2e:v1.77 should include v1.76 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.77:run"].includes("e2e:v1.76:run"),
    true,
    "e2e:v1.77:run should include v1.76 gates"
  );
  assert.equal(
    packageJson.scripts["e2e:v1.77:run"].includes("check-workbench.mjs"),
    true,
    "e2e:v1.77:run should run the workbench wiring gate"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.77:run"),
    true,
    "release:readiness should target e2e:v1.77:run"
  );
  assert.equal(
    existsSync(join(root, "adr/0103-v1-77-workbench-first-slice-matter-capture-and-recovery.md")),
    true,
    "ADR 0103 should exist"
  );
  for (const requiredText of ["#### v1.77.0", "pspf-workbench", "not republished"]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  assert.equal(expectedAxes, "1.17.0", "v1.77 axes should remain 1.17.0");
}

if (isV1Release && minorVersion === 78) {
  for (const requiredScript of [
    "e2e:v1.78",
    "e2e:v1.78:run",
    "check:workbench",
    "check:register-migration",
    "check:workbench-accessibility"
  ]) {
    assert.equal(typeof packageJson.scripts[requiredScript], "string", `root package should define ${requiredScript}`);
  }
  assert.equal(packageJson.scripts["e2e:v1.78"].includes("e2e:v1.77"), true, "e2e:v1.78 should include v1.77 gates");
  assert.equal(
    packageJson.scripts["e2e:v1.78:run"].includes("e2e:v1.77:run"),
    true,
    "e2e:v1.78:run should include v1.77 gates"
  );
  assert.equal(
    packageJson.scripts["e2e:v1.78:run"].includes("check-register-migration.mjs"),
    true,
    "e2e:v1.78:run should prove migration fidelity"
  );
  assert.equal(
    packageJson.scripts["e2e:v1.78:run"].includes("check-workbench-accessibility.mjs"),
    true,
    "e2e:v1.78:run should run workbench accessibility checks"
  );
  assert.equal(
    packageJson.scripts["release:readiness"].includes("e2e:v1.78:run"),
    true,
    "release:readiness should target e2e:v1.78:run"
  );
  assert.equal(
    existsSync(join(root, "adr/0104-workbench-register-prototype-extension-independence.md")),
    true,
    "ADR 0104 should exist"
  );
  for (const requiredText of ["#### v1.78.0", "check:register-migration", "all 29 entity types"]) {
    assert.equal(acceptanceGates.includes(requiredText), true, `acceptance gates should mention ${requiredText}`);
  }
  assert.equal(expectedAxes, "1.17.0", "v1.78 axes should remain 1.17.0");
}

console.log(`ok v${expectedVersion} release-candidate scope, versions, scripts, and deferrals are consistent`);

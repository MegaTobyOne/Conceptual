import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const script = join(repoRoot, "scripts", "build-web-release.mjs");
const appInfoFiles = [
  "privacy.html",
  "support.html",
  "explorer-info.html",
  "mealspin-info.html",
  "atlas-info.html",
  "app-info.css"
];

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), "pspf-web-release-test-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const dir of ["packages/explorer/dist/assets", "packages/workbench/dist/assets", "schemas/explorer-bundle"]) {
    await mkdir(join(root, dir), { recursive: true });
  }
  await cp(join(repoRoot, "pspf-ecosystem.html"), join(root, "pspf-ecosystem.html"));
  for (const file of appInfoFiles) await cp(join(repoRoot, file), join(root, file));
  await writeFile(join(root, "packages/explorer/dist/index.html"), '<html lang="en-AU"><pspf-app></pspf-app></html>');
  await writeFile(join(root, "packages/workbench/dist/index.html"), "<pspf-workbench></pspf-workbench>");
  for (const file of ["sample-bundle-enterprise.json", "sample-bundle-home.json", "sample-bundle.json"]) {
    await writeFile(join(root, "packages/explorer/dist", file), "{}");
  }
  return root;
}

test("web release stages linked app information pages and their stylesheet", async (t) => {
  const root = await fixture(t);
  execFileSync(process.execPath, [script], { cwd: root });
  const staged = join(root, ".tmp/web-release");
  for (const file of appInfoFiles) {
    assert.equal(await readFile(join(staged, file), "utf8"), await readFile(join(root, file), "utf8"));
  }
  const landing = await readFile(join(staged, "index.html"), "utf8");
  assert.match(landing, /href="\/privacy\.html"/);
  assert.match(landing, /href="\/support\.html"/);
  for (const file of ["support.html", "explorer-info.html", "mealspin-info.html", "atlas-info.html"]) {
    assert.match(await readFile(join(staged, file), "utf8"), /href="mailto:toby@tobyharvey\.online"/);
  }
  for (const index of ["support", "privacy"]) {
    const html = await readFile(join(staged, `${index}.html`), "utf8");
    for (const app of ["explorer", "mealspin", "atlas"]) {
      assert.match(html, new RegExp(`href="${app}-info\\.html#${index}"`));
      const detail = await readFile(join(staged, `${app}-info.html`), "utf8");
      assert.match(detail, new RegExp(`id="${index}"`));
    }
  }
});

test("web release fails before replacing staging if an app information file is missing", async (t) => {
  const root = await fixture(t);
  const staged = join(root, ".tmp/web-release");
  await mkdir(staged, { recursive: true });
  await writeFile(join(staged, "sentinel"), "keep");
  await rm(join(root, "mealspin-info.html"));
  const result = spawnSync(process.execPath, [script], { cwd: root, encoding: "utf8" });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /mealspin-info\.html must exist/);
  assert.equal(await readFile(join(staged, "sentinel"), "utf8"), "keep");
});

test("web release rejects merge conflict markers before replacing staging", async (t) => {
  const root = await fixture(t);
  const staged = join(root, ".tmp/web-release");
  await mkdir(staged, { recursive: true });
  await writeFile(join(staged, "sentinel"), "keep");
  for (const marker of ["<<<<<<< HEAD", "=======", ">>>>>>> branch", "||||||| base"]) {
    await writeFile(join(root, "support.html"), `<main>\n${marker}\n</main>`);
    const result = spawnSync(process.execPath, [script], { cwd: root, encoding: "utf8" });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /support\.html contains an unresolved merge conflict marker/);
    assert.equal(await readFile(join(staged, "sentinel"), "utf8"), "keep");
  }
});

import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const script = join(repoRoot, "scripts", "build-web-release.mjs");
const deployedInfoFiles = ["privacy.html", "support.html", "mealspin-info.html", "atlas-info.html", "app-info.css"];

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), "pspf-web-release-test-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, "schemas/explorer-bundle/1.17.0"), { recursive: true });
  for (const file of ["pspf-retired.html", ...deployedInfoFiles]) {
    await cp(join(repoRoot, file), join(root, file));
  }
  await writeFile(join(root, "schemas/explorer-bundle/1.17.0/manifest.schema.json"), '{"type":"object"}');
  return root;
}

test("retirement release serves notices, unrelated app information and unchanged schemas without retired apps", async (t) => {
  const root = await fixture(t);
  execFileSync(process.execPath, [script], { cwd: root });
  const staged = join(root, ".tmp/web-release");
  for (const file of deployedInfoFiles) {
    assert.equal(await readFile(join(staged, file), "utf8"), await readFile(join(root, file), "utf8"));
  }
  const retirementHtml = await readFile(join(root, "pspf-retired.html"), "utf8");
  for (const file of ["index.html", "pspf-ecosystem.html", "pspf-retired/index.html"]) {
    assert.equal(await readFile(join(staged, file), "utf8"), retirementHtml);
  }
  assert.equal(
    await readFile(join(staged, "schemas/explorer-bundle/1.17.0/manifest.schema.json"), "utf8"),
    '{"type":"object"}'
  );
  await assert.rejects(() => readFile(join(staged, "explorer/index.html")));
  await assert.rejects(() => readFile(join(staged, "workbench/index.html")));
  await assert.rejects(() => readFile(join(staged, "explorer-info.html")));
  for (const file of ["support.html", "mealspin-info.html", "atlas-info.html"]) {
    assert.match(await readFile(join(staged, file), "utf8"), /href="mailto:toby@tobyharvey\.online"/);
  }
  for (const index of ["support", "privacy"]) {
    const html = await readFile(join(staged, `${index}.html`), "utf8");
    assert.doesNotMatch(html, /explorer-info\.html/);
    for (const app of ["mealspin", "atlas"]) {
      assert.match(html, new RegExp(`href="${app}-info\\.html#${index}"`));
      const detail = await readFile(join(staged, `${app}-info.html`), "utf8");
      assert.match(detail, new RegExp(`id="${index}"`));
    }
  }
  const htaccess = await readFile(join(staged, ".htaccess"), "utf8");
  assert.match(htaccess, /explorer\|workbench/);
  assert.match(htaccess, /explorer-info\\\.html/);
  assert.match(htaccess, /pspf-retired/);
});

test("retirement release fails before replacing staging if an app information file is missing", async (t) => {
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

test("retirement release rejects merge conflict markers before replacing staging", async (t) => {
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

test("web deployment uploads hidden redirect rules and verifies the retired routes", async () => {
  const workflow = await readFile(join(repoRoot, ".github", "workflows", "web-release.yml"), "utf8");
  const deployAction = await readFile(join(repoRoot, ".github", "actions", "ventraip-deploy", "action.yml"), "utf8");
  assert.match(workflow, /include-hidden-files:\s*true/);
  assert.match(
    deployAction,
    /required_path in index\.html pspf-retired\/index\.html \.htaccess schemas\/explorer-bundle/
  );
  assert.match(deployAction, /smoke_redirect "\$SITE_URL\/explorer\/"/);
  assert.match(deployAction, /smoke_redirect "\$SITE_URL\/workbench\/"/);
  assert.match(deployAction, /smoke_redirect "\$SITE_URL\/explorer-info\.html"/);
  assert.match(
    deployAction,
    /for header in X-Content-Type-Options Referrer-Policy X-Frame-Options Permissions-Policy Content-Security-Policy/
  );
});

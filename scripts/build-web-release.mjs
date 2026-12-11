import assert from "node:assert/strict";
import { access, cp, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const outputRoot = join(root, ".tmp", "web-release");
const explorerDist = join(root, "packages", "explorer", "dist");
const workbenchDist = join(root, "packages", "workbench", "dist");
const schemaRoot = join(root, "schemas", "explorer-bundle");
const appInfoFiles = [
  "privacy.html",
  "support.html",
  "explorer-info.html",
  "mealspin-info.html",
  "atlas-info.html",
  "app-info.css"
];

for (const file of ["pspf-ecosystem.html", ...appInfoFiles]) {
  const path = join(root, file);
  await assertReadable(path);
  const contents = await readFile(path, "utf8");
  assert.doesNotMatch(
    contents,
    /^(?:<{7}(?: .*)?|={7}|>{7}(?: .*)?|\|{7}(?: .*)?)\s*$/m,
    `${file} contains an unresolved merge conflict marker`
  );
}
await assertReadable(join(explorerDist, "index.html"));
await assertReadable(join(workbenchDist, "index.html"));
await assertDirectory(schemaRoot);

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });

const ecosystemHtml = await readFile(join(root, "pspf-ecosystem.html"), "utf8");
await writeFile(join(outputRoot, "index.html"), ecosystemHtml, "utf8");
await writeFile(join(outputRoot, "pspf-ecosystem.html"), ecosystemHtml, "utf8");
for (const file of appInfoFiles) await cp(join(root, file), join(outputRoot, file));
await cp(explorerDist, join(outputRoot, "explorer"), { recursive: true });
await cp(workbenchDist, join(outputRoot, "workbench"), { recursive: true });
await cp(schemaRoot, join(outputRoot, "schemas", "explorer-bundle"), { recursive: true });

// Guard rail (ADR 0084, Phase E cutover complete): the staged /explorer must be
// the unified Vite/Lit Explorer with its published sample bundles.
const stagedIndex = await readFile(join(outputRoot, "explorer", "index.html"), "utf8");
assert.equal(stagedIndex.includes("<pspf-app>"), true, "staged Explorer must be the unified Lit app (ADR 0084)");
assert.equal(stagedIndex.includes('lang="en-AU"'), true, "staged Explorer must declare AU-English locale");
await assertDirectory(join(outputRoot, "explorer", "assets"));

const stagedWorkbench = await readFile(join(outputRoot, "workbench", "index.html"), "utf8");
assert.equal(
  stagedWorkbench.includes("<pspf-workbench>"),
  true,
  "staged workbench must mount <pspf-workbench> (ADR 0103)"
);
await assertDirectory(join(outputRoot, "workbench", "assets"));
await assertReadable(join(outputRoot, "explorer", "sample-bundle-enterprise.json"));
await assertReadable(join(outputRoot, "explorer", "sample-bundle-home.json"));
await assertReadable(join(outputRoot, "explorer", "sample-bundle.json"));

await writeFile(
  join(outputRoot, ".htaccess"),
  [
    "Options All -Indexes",
    'Header always set X-Content-Type-Options "nosniff"',
    'Header always set Referrer-Policy "strict-origin-when-cross-origin"',
    'Header always set X-Frame-Options "DENY"',
    'Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()"',
    "Header always set Content-Security-Policy \"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; font-src 'self' data:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'\"",
    "",
    "<IfModule mod_rewrite.c>",
    "  RewriteEngine On",
    "  RewriteRule ^explorer$ /explorer/ [R=302,L]",
    "  RewriteRule ^workbench$ /workbench/ [R=302,L]",
    "</IfModule>",
    ""
  ].join("\n"),
  "utf8"
);

console.log(
  "ok web release staged at .tmp/web-release with root page, app information pages, /explorer, /workbench, and schemas"
);

async function assertReadable(path) {
  try {
    await readFile(path);
  } catch (error) {
    assert.fail(`${path} must exist before staging the web release: ${error.message}`);
  }
}

async function assertDirectory(path) {
  try {
    await access(path);
    const stats = await stat(path);
    assert.equal(stats.isDirectory(), true, `${path} must be a directory before staging the web release`);
  } catch (error) {
    assert.fail(`${path} must exist before staging the web release: ${error.message}`);
  }
}

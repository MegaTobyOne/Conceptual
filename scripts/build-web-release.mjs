import assert from "node:assert/strict";
import { access, cp, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const outputRoot = join(root, ".tmp", "web-release");
const schemaRoot = join(root, "schemas", "explorer-bundle");
const siteFiles = [
  "pspf-retired.html",
  "privacy.html",
  "support.html",
  "mealspin-info.html",
  "atlas-info.html",
  "app-info.css"
];

for (const file of siteFiles) {
  const path = join(root, file);
  await assertReadable(path);
  const contents = await readFile(path, "utf8");
  assert.doesNotMatch(
    contents,
    /^(?:<{7}(?: .*)?|={7}|>{7}(?: .*)?|\|{7}(?: .*)?)\s*$/m,
    `${file} contains an unresolved merge conflict marker`
  );
}
await assertDirectory(schemaRoot);

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });

const retirementHtml = await readFile(join(root, "pspf-retired.html"), "utf8");
await writeFile(join(outputRoot, "index.html"), retirementHtml, "utf8");
await writeFile(join(outputRoot, "pspf-ecosystem.html"), retirementHtml, "utf8");
await mkdir(join(outputRoot, "pspf-retired"), { recursive: true });
await writeFile(join(outputRoot, "pspf-retired", "index.html"), retirementHtml, "utf8");
for (const file of siteFiles.filter((file) => file !== "pspf-retired.html")) {
  await cp(join(root, file), join(outputRoot, file));
}
await cp(schemaRoot, join(outputRoot, "schemas", "explorer-bundle"), { recursive: true });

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
    "  RewriteRule ^(?:explorer|workbench)(?:/.*)?$ /pspf-retired/ [R=302,L,NC]",
    "  RewriteRule ^explorer-info\\.html$ /pspf-retired/ [R=302,L,NC]",
    "</IfModule>",
    ""
  ].join("\n"),
  "utf8"
);

console.log(
  "ok retirement web release staged at .tmp/web-release with retirement notices, app information pages, and schemas"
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

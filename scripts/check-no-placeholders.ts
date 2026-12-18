import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '..', 'dist');

const SCAN_EXTS = new Set(['.html', '.js', '.xml', '.json', '.txt']);
const PLACEHOLDER_RE = /\[?[A-Z0-9_]*PLACEHOLDER[A-Z0-9_]*\]?/g;

function walk(dir: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else if (SCAN_EXTS.has(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist/ directory does not exist. Run the build first.');
  process.exit(1);
}

const files = walk(distDir);

// Guard 1: Temporary /__design-preview must NEVER ship in production builds
const previewDir = path.join(distDir, '__design-preview');
const previewLeaks: string[] = [];
if (fs.existsSync(previewDir)) {
  previewLeaks.push('dist/__design-preview/');
}
for (const file of files) {
  const rel = path.relative(distDir, file);
  if (rel.includes('__design-preview')) {
    previewLeaks.push(`dist/${rel}`);
  } else if (/^sitemap.*\.xml$/i.test(path.basename(file))) {
    const xml = fs.readFileSync(file, 'utf8');
    if (xml.includes('__design-preview')) {
      previewLeaks.push(`dist/${rel} (referenced in sitemap)`);
    }
  }
}
if (previewLeaks.length > 0) {
  console.error('LAUNCH GUARD FAILED: Temporary __design-preview artifact(s) found in dist/:');
  for (const leak of Array.from(new Set(previewLeaks))) {
    console.error(`  - ${leak}`);
  }
  console.error('Ensure PRODUCTION_BUILD=1 excludes /__design-preview before deploying.');
  process.exit(1);
}

// Guard 2: Backup directories and archive files must NEVER ship in dist/
const archiveLeaks: string[] = [];
function scanArchives(dir: string) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(distDir, full);
    if (entry.isDirectory()) {
      if (entry.name === 'backups') archiveLeaks.push(`dist/${rel}/`);
      else scanArchives(full);
    } else if (/\.(tar|tar\.gz|tgz|gz|zip|bak)$/i.test(entry.name)) {
      archiveLeaks.push(`dist/${rel}`);
    }
  }
}
scanArchives(distDir);
if (archiveLeaks.length > 0) {
  console.error('LAUNCH GUARD FAILED: Archive/backup file(s) found in dist/:');
  for (const a of archiveLeaks) console.error(`  - ${a}`);
  process.exit(1);
}

const findings: Array<{ file: string; tokens: string[] }> = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(PLACEHOLDER_RE);
  if (matches && matches.length > 0) {
    const uniqueTokens = Array.from(new Set(matches));
    findings.push({ file: path.relative(distDir, file), tokens: uniqueTokens });
  }
}

if (findings.length > 0) {
  console.error(
    `LAUNCH GUARD FAILED: Found unresolved "PLACEHOLDER" token(s) in ${findings.length} dist/ file(s):`
  );
  for (const f of findings) {
    console.error(`  - dist/${f.file}: ${f.tokens.join(', ')}`);
  }
  console.error(
    'Replace all placeholder strings with real verified details before running build:production.'
  );
  process.exit(1);
}

console.log(`LAUNCH GUARD PASSED: 0 "PLACEHOLDER" tokens found across ${files.length} dist/ files.`);

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

interface WhitelistConfig {
  description: string;
  version: string;
  protectedPhrases: string[];
}

const whitelistPath = path.resolve(__dirname, 'protected-terms-whitelist.json');
const whitelist: WhitelistConfig = JSON.parse(fs.readFileSync(whitelistPath, 'utf8'));

// Deduplicate case-insensitively and sort longest-first so specific phrases mask before sub-phrases
const seenLower = new Set<string>();
const sortedPhrases = [...whitelist.protectedPhrases]
  .sort((a, b) => b.length - a.length)
  .filter((p) => {
    const k = p.toLowerCase();
    if (seenLower.has(k)) return false;
    seenLower.add(k);
    return true;
  });

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export interface MaskResult {
  masked: string;
  tokens: string[];
  slugIdentifiersMasked: number;
  proseWhitelistMasked: number;
  perPhraseCounts: Record<string, number>;
}

const SLUG_ID_RE = /(["'])[a-z0-9]+(?:-[a-z0-9]+)*-(?:calculator|converter)\1/g;

export function maskProtectedPhrases(text: string): MaskResult {
  const tokens: string[] = [];
  const perPhraseCounts: Record<string, number> = {};
  let slugIdentifiersMasked = 0;
  let proseWhitelistMasked = 0;
  let masked = text;

  // Separate non-prose slug keys/array identifiers from prose whitelist masking
  masked = masked.replace(SLUG_ID_RE, (match) => {
    const id = `__NQ_SLUG_${tokens.length}__`;
    tokens.push(match);
    slugIdentifiersMasked++;
    return id;
  });

  for (const phrase of sortedPhrases) {
    const re = new RegExp(escapeRe(phrase), 'gi');
    masked = masked.replace(re, (match) => {
      const id = `__NQ_PROTECTED_${tokens.length}__`;
      tokens.push(match);
      proseWhitelistMasked++;
      perPhraseCounts[phrase] = (perPhraseCounts[phrase] || 0) + 1;
      return id;
    });
  }

  return { masked, tokens, slugIdentifiersMasked, proseWhitelistMasked, perPhraseCounts };
}

export function unmaskProtectedPhrases(masked: string, tokens: string[]): string {
  return masked.replace(/__NQ_(?:PROTECTED|SLUG)_(\d+)__/g, (_, i) => tokens[Number(i)] ?? '');
}

const CLAIM_PATTERNS: Array<{ label: string; re: RegExp }> = [
  { label: 'guaranteed/guarantees/guarantee', re: /\bguarantee[ds]?\b/gi },
  { label: 'proven', re: /\bproven\b/gi },
  { label: 'best', re: /\bbest\b/gi },
  { label: 'perfect/perfectly', re: /\bperfect(ly)?\b/gi },
  { label: 'certified', re: /\bcertified\b/gi },
  { label: 'precisely', re: /\bprecisely\b/gi },
  { label: 'instant/instantly', re: /\binstant(ly)?\b/gi },
];

/**
 * Refuses to modify any protected phrase; scans prose outside masked technical terms & slug keys.
 */
export function scanTextOutsideWhitelist(text: string): Array<{ label: string; match: string }> {
  const { masked } = maskProtectedPhrases(text);
  const hits: Array<{ label: string; match: string }> = [];
  for (const { label, re } of CLAIM_PATTERNS) {
    const localRe = new RegExp(re.source, re.flags);
    let m: RegExpExecArray | null;
    while ((m = localRe.exec(masked)) !== null) {
      hits.push({ label, match: m[0] });
    }
  }
  return hits;
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const strict = process.argv.includes('--strict');
  const testMode = process.argv.includes('--self-test');
  const csvArgIdx = process.argv.indexOf('--csv');
  const csvPath = csvArgIdx >= 0 ? process.argv[csvArgIdx + 1] : '';

  if (testMode) {
    const sample =
      'Check Best Efficiency Point (BEP), personal best PEFR, Best-5 JUPAS, OLS best-fit line, perfect square, Perfect Number, and Perfectly Elastic Collision.';
    const hits = scanTextOutsideWhitelist(sample);
    if (hits.length > 0) {
      console.error('SELF-TEST FAILED: whitelisted phrases were flagged:', hits);
      process.exit(1);
    }
    const { masked, tokens } = maskProtectedPhrases(sample);
    const restored = unmaskProtectedPhrases(masked.replace(/\bbest\b/gi, 'REPLACED'), tokens);
    if (restored !== sample) {
      console.error('SELF-TEST FAILED: protected phrase was modified!');
      process.exit(1);
    }
    console.log(`SELF-TEST PASSED: all ${tokens.length} protected phrases refused modification.`);
    process.exit(0);
  }

  const editorialDir = path.resolve(rootDir, 'src/data/editorial');
  const walk = (d: string): string[] =>
    fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
      const p = path.join(d, e.name);
      return e.isDirectory() ? walk(p) : /\.(ts|json)$/.test(e.name) ? [p] : [];
    });

  const counts: Record<string, number> = {};
  const totalPerPhrase: Record<string, number> = {};
  for (const p of sortedPhrases) totalPerPhrase[p] = 0;

  let totalHits = 0;
  let totalSlugIdsSkipped = 0;
  let totalProseWhitelistSkipped = 0;
  const hitSamples: Array<{ file: string; label: string; match: string }> = [];

  for (const file of walk(editorialDir)) {
    const rel = path.relative(rootDir, file);
    // Skip pure slug adjacency map from prose scanning; count its slug identifiers separately
    const txt = fs.readFileSync(file, 'utf8');
    const res = maskProtectedPhrases(txt);
    totalSlugIdsSkipped += res.slugIdentifiersMasked;
    totalProseWhitelistSkipped += res.proseWhitelistMasked;
    for (const [phrase, n] of Object.entries(res.perPhraseCounts)) {
      totalPerPhrase[phrase] = (totalPerPhrase[phrase] || 0) + n;
    }

    for (const { label, re } of CLAIM_PATTERNS) {
      const localRe = new RegExp(re.source, re.flags);
      let m: RegExpExecArray | null;
      while ((m = localRe.exec(res.masked)) !== null) {
        counts[label] = (counts[label] || 0) + 1;
        totalHits++;
        if (hitSamples.length < 25) {
          hitSamples.push({ file: rel, label, match: m[0] });
        }
      }
    }
  }

  if (csvPath) {
    fs.mkdirSync(path.dirname(csvPath), { recursive: true });
    const rows = ['phrase,matches'];
    const esc = (s: string) => '"' + s.replace(/"/g, '""') + '"';
    for (const [phrase, n] of Object.entries(totalPerPhrase).sort((a, b) => b[1] - a[1])) {
      rows.push(`${esc(phrase)},${n}`);
    }
    fs.writeFileSync(csvPath, rows.join('\n') + '\n');
  }

  console.log(
    JSON.stringify(
      {
        whitelistPhrasesRaw: whitelist.protectedPhrases.length,
        whitelistPhrasesUnique: sortedPhrases.length,
        slugIdentifiersSkipped: totalSlugIdsSkipped,
        proseWhitelistMatchesSkipped: totalProseWhitelistSkipped,
        unwhitelistedHits: totalHits,
        byTerm: counts,
        ...(hitSamples.length > 0 ? { hitSamples } : {}),
      },
      null,
      2
    )
  );
  if (strict && totalHits > 0) process.exit(1);
}

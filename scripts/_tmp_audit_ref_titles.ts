import fs from 'fs';
import allCalcs from '../src/data/allCalculatorsData.json';
import holdSlugs from '../src/config/holdSlugs.json';
import { getCalculatorEditorial } from '../src/data/calculatorEditorial.ts';

const ledger = JSON.parse(fs.readFileSync('src/data/editorial/faqOriginLedger.json', 'utf8'));
const cache: Record<string, { code: number; title: string }> = JSON.parse(
  fs.readFileSync('scripts/_tmp_ref_titles_cache.json', 'utf8')
);
const heldSet = new Set((holdSlugs as string[]).map(s => s.toLowerCase()));
const PAUSED = new Set(['date-time', 'education']);

const STOP = new Set([
  'calculator', 'converter', 'estimator', 'planner', 'tool', 'tracker', 'solver',
  'and', 'or', 'the', 'of', 'for', 'to', 'in', 'with', 'on', 'by', 'vs', 'from', 'per', 'a', 'an', 'your', 'free', 'online'
]);

function tokens(str: string): string[] {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 3 && !STOP.has(w));
}

const mismatches: Array<{ slug: string; cat: string; calcTitle: string; refTitle: string; refUrl: string; code: number }> = [];
const allChecked: Array<{ slug: string; cat: string; calcTitle: string; refs: Array<{ url: string; code: number; fetchedTitle: string; overlap: string[] }> }> = [];

for (const c of allCalcs as Array<{ slug: string; name: string; category_slug: string; formula?: string }>) {
  if (heldSet.has(c.slug)) continue;
  if (PAUSED.has(c.category_slug)) continue;
  if (c.category_slug === 'health-fitness') continue;
  if (c.slug === 'currency-converter') continue;
  const entry = ledger.entries[c.slug];
  if (!entry || entry.faqOrigin !== 'hand-written') continue;

  const ed = getCalculatorEditorial(c.slug, c.name, c.category_slug, c.formula);
  const cToks = new Set(tokens(c.name + ' ' + c.slug.replace(/-/g, ' ')));
  const refsOut: any[] = [];
  for (const r of ed.references || []) {
    const cached = cache[r.url] || { code: 0, title: '' };
    const fTitle = cached.title || '';
    const rToks = tokens(fTitle);
    const overlap = rToks.filter(t => cToks.has(t) || [...cToks].some(ct => (ct.length >= 4 && t.startsWith(ct.slice(0, 4))) || (t.length >= 4 && ct.startsWith(t.slice(0, 4)))));
    refsOut.push({ url: r.url, code: cached.code, fetchedTitle: fTitle, overlap });
    if (overlap.length === 0 || cached.code !== 200) {
      mismatches.push({
        slug: c.slug,
        cat: c.category_slug,
        calcTitle: c.name,
        refTitle: fTitle || `(HTTP ${cached.code})`,
        refUrl: r.url,
        code: cached.code,
      });
    }
  }
  allChecked.push({ slug: c.slug, cat: c.category_slug, calcTitle: c.name, refs: refsOut });
}

console.log('Total first-batch pages:', allChecked.length);
console.log('Refs with 0 title-keyword overlap or non-200:', mismatches.length);
for (const m of mismatches) {
  console.log(`${m.slug} [${m.cat}] (${m.calcTitle}) | ${m.code} | ${m.refTitle} | ${m.refUrl}`);
}

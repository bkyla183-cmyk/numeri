import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { CalculatorSpec } from '../src/data/calculatorRegistry/types.ts';
import { executeCalculatorSpec } from '../src/engine/runtime.ts';
import { stage1CalculatorSpecs } from '../src/data/calculatorRegistry/stage1/index.ts';
import { financeANarratives } from './stage1-narratives/financeA.ts';
import { financeBNarratives } from './stage1-narratives/financeB.ts';
import { bizTaxANarratives } from './stage1-narratives/bizTaxA.ts';
import { bizTaxBNarratives } from './stage1-narratives/bizTaxB.ts';
import { mathStatsNarratives } from './stage1-narratives/mathStats.ts';
import { geoNarratives } from './stage1-narratives/geo.ts';
import { healthNarratives } from './stage1-narratives/health.ts';
import { convDateEduNarratives } from './stage1-narratives/convDateEdu.ts';
import { scienceHomeNarratives } from './stage1-narratives/scienceHome.ts';
import { missingFinanceNarratives } from './stage1-narratives/missingFinance.ts';
import { missingBizTaxNarratives } from './stage1-narratives/missingBizTax.ts';
import { missingMathStatsNarratives } from './stage1-narratives/missingMathStats.ts';
import { missingGeoScienceNarratives } from './stage1-narratives/missingGeoScience.ts';
import { missingHealthNarratives } from './stage1-narratives/missingHealth.ts';
import { missingUtilHomeNarratives } from './stage1-narratives/missingUtilHome.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function auditStage(stageName: string, specs: CalculatorSpec[], narrativeKeys?: Set<string>, baselineLimit?: number) {
  const rawBaseline = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/allCalculatorsData.json'), 'utf8'));
  const baseline = baselineLimit !== undefined ? rawBaseline.slice(0, baselineLimit) : rawBaseline;
  const baseSlugs = new Set(baseline.map((c: any) => c.slug));
  const redirects = JSON.parse(fs.readFileSync(path.join(rootDir, 'scripts/legacy-redirects.json'), 'utf8'));
  const redirectKeys = new Set(Object.keys(redirects));

  const catCounts: Record<string, number> = {};
  const seenSlugs = new Set<string>();
  const dupSlugs: string[] = [];
  const seenTitles = new Set<string>();
  const dupTitles: string[] = [];
  const baseCollisions: string[] = [];
  const redirectCollisions: string[] = [];
  const failures: string[] = [];

  let currentSlug = 'init';
  const watchdog = setTimeout(() => {
    console.error('WATCHDOG STUCK AT:', currentSlug);
    process.exit(2);
  }, 10000);
  watchdog.unref?.();

  for (const s of specs) {
    currentSlug = s.slug;
    fs.writeFileSync('/tmp/last_slug.txt', currentSlug);
    catCounts[s.category] = (catCounts[s.category] || 0) + 1;
    if (seenSlugs.has(s.slug)) dupSlugs.push(s.slug);
    seenSlugs.add(s.slug);

    const tNorm = s.title.trim().toLowerCase();
    if (seenTitles.has(tNorm)) dupTitles.push(s.title);
    seenTitles.add(tNorm);

    if (baseSlugs.has(s.slug)) baseCollisions.push(s.slug);
    if (redirectKeys.has('/calculator/' + s.slug) || redirectKeys.has(s.slug)) redirectCollisions.push(s.slug);

    const defs: Record<string, any> = {};
    for (const inp of s.inputs) defs[inp.id] = inp.defaultValue;
    const r0 = executeCalculatorSpec(s, defs);
    if (r0.error || r0.isError || !r0.primaryValue || /\bNaN\b|\bInfinity\b|undefined/.test(String(r0.primaryValue))) {
      failures.push(`${s.slug} [default]: err=${r0.error} pv=${r0.primaryValue}`);
    }

    const tStart = Date.now();
    for (const testVal of [0, -100, '', 1e12, 'abc_invalid']) {
      fs.writeFileSync('/tmp/last_slug.txt', `${currentSlug} :: ${testVal}`);
      const inpCopy: Record<string, any> = {};
      for (const inp of s.inputs) {
        inpCopy[inp.id] = inp.type === 'select' || inp.type === 'date' ? inp.defaultValue : testVal;
      }
      try {
        const r = executeCalculatorSpec(s, inpCopy);
        if (r.primaryValue && /\bNaN\b|\bInfinity\b|undefined/.test(String(r.primaryValue))) {
          failures.push(`${s.slug} [${testVal}]: pv=${r.primaryValue}`);
        }
      } catch (e: any) {
        failures.push(`${s.slug} [${testVal}] threw: ${e.message}`);
      }
    }
    const elapsed = Date.now() - tStart;
    if (elapsed > 50) {
      failures.push(`${s.slug} SLOW (${elapsed}ms)`);
    }
  }

  console.log(`=== ${stageName} ===`);
  console.log('Total specs:', specs.length);
  console.log('Category counts:', catCounts);
  console.log('Dup slugs:', dupSlugs.length, dupSlugs);
  console.log('Dup titles:', dupTitles.length, dupTitles);
  console.log('Baseline collisions:', baseCollisions.length, baseCollisions);
  console.log('Redirect collisions:', redirectCollisions.length, redirectCollisions);
  console.log('Stress failures:', failures.length, failures.slice(0, 20));

  if (narrativeKeys) {
    const missing = specs.filter((s) => !narrativeKeys.has(s.slug)).map((s) => `${s.category}:${s.slug}`);
    const extra = [...narrativeKeys].filter((k) => !seenSlugs.has(k));
    const missingByCat: Record<string, number> = {};
    for (const m of missing) {
      const c = m.split(':')[0];
      missingByCat[c] = (missingByCat[c] || 0) + 1;
    }
    console.log('Narrative keys:', narrativeKeys.size, '| Missing:', missing.length, missingByCat, '| Extra:', extra.length);
    if (missing.length > 0) console.log('Missing slugs:', missing);
    if (extra.length > 0) console.log('Extra narrative slugs (sample):', extra.slice(0, 25));
  }
}

const s1Map = {
  ...financeANarratives,
  ...financeBNarratives,
  ...bizTaxANarratives,
  ...bizTaxBNarratives,
  ...mathStatsNarratives,
  ...geoNarratives,
  ...healthNarratives,
  ...convDateEduNarratives,
  ...scienceHomeNarratives,
  ...missingFinanceNarratives,
  ...missingBizTaxNarratives,
  ...missingMathStatsNarratives,
  ...missingGeoScienceNarratives,
  ...missingHealthNarratives,
  ...missingUtilHomeNarratives,
};

auditStage('STAGE 1', stage1CalculatorSpecs, new Set(Object.keys(s1Map)), 500);

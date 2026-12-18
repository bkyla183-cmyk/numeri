import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getCalculatorSpec } from '../src/data/calculatorRegistry/index.ts';
import { bespokeEditorials } from '../src/data/calculatorEditorial.ts';
import { bespokeCalculatorFaqs } from '../src/data/calculatorFaqs.ts';
import { executeCalculatorSpec } from '../src/engine/runtime.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function main() {
  const allCalcs: Array<{
    slug: string;
    name: string;
    category_slug: string;
    meta_title: string;
    meta_description: string;
  }> = JSON.parse(fs.readFileSync(path.resolve(rootDir, 'src/data/allCalculatorsData.json'), 'utf8'));

  const seenSlugs = new Set<string>();
  const seenNames = new Set<string>();
  const issues: string[] = [];

  for (const c of allCalcs) {
    if (seenSlugs.has(c.slug)) issues.push(`Duplicate slug: ${c.slug}`);
    seenSlugs.add(c.slug);

    const normName = c.name.trim().toLowerCase();
    if (seenNames.has(normName)) issues.push(`Duplicate name: ${c.name} (${c.slug})`);
    seenNames.add(normName);

    if (/\bConverter Calculator\b/i.test(c.name) || /\b([a-z]{3,})\s+\1\b/i.test(c.name)) {
      issues.push(`Doubled word in name: ${c.name} (${c.slug})`);
    }
    if (!c.meta_title || c.meta_title.length > 70) {
      issues.push(`Meta title length (${c.meta_title?.length}) on ${c.slug}`);
    }
    if (!c.meta_description || c.meta_description.length < 100 || c.meta_description.length > 170) {
      issues.push(`Meta desc length (${c.meta_description?.length}) on ${c.slug}`);
    }

    const spec = getCalculatorSpec(c.slug);
    if (!spec) {
      issues.push(`Missing CalculatorSpec: ${c.slug}`);
      continue;
    }

    const def: Record<string, unknown> = {};
    for (const f of spec.inputs) def[f.id] = f.defaultValue;
    const res = executeCalculatorSpec(spec, def);
    const pv = String(res.primaryValue ?? res.primaryOutput ?? '');
    if (res.error || res.isError || !pv || /\bNaN\b|\bInfinity\b/i.test(pv)) {
      issues.push(`Execution error on ${c.slug}: ${res.error || pv}`);
    }

    if (!bespokeEditorials[c.slug]) issues.push(`Missing editorial: ${c.slug}`);
    const faqs = bespokeCalculatorFaqs[c.slug];
    if (!faqs || faqs.length < 2) issues.push(`Missing >=2 FAQs: ${c.slug}`);
  }

  console.log(`🔍 Audited ${allCalcs.length} calculators (${seenSlugs.size} unique slugs, ${seenNames.size} unique names).`);
  if (issues.length > 0) {
    console.error(`❌ Found ${issues.length} quality issues (first 25):`);
    for (const issue of issues.slice(0, 25)) console.error('  -', issue);
    process.exit(1);
  }
  console.log('✅ Expansion quality audit PASSED with 0 issues.');
}

main();

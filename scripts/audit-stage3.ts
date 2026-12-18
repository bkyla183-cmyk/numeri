import fs from 'fs';
import { stage3CalculatorSpecs } from '../src/data/calculatorRegistry/stage3/index';
import { executeCalculatorSpec, auditCalculatorSpec } from '../src/engine/runtime';

const baseline = JSON.parse(fs.readFileSync('./src/data/allCalculatorsData.json', 'utf8')).slice(0, 2000);
const legacy = Object.keys(JSON.parse(fs.readFileSync('./scripts/legacy-redirects.json', 'utf8')));

const baseSlugs = new Set([...baseline.map((c: any) => c.slug), ...legacy]);
const baseTitles = new Set(baseline.map((c: any) => String(c.name).toLowerCase()));

const seenSlugs = new Set<string>();
const seenTitles = new Set<string>();
const dupSlugs: string[] = [];
const dupTitles: string[] = [];
const baseCollisions: string[] = [];
const badTitles: string[] = [];
const badInputs: string[] = [];
const badOutputs: string[] = [];
const catCounts: Record<string, number> = {};

const stressVals: (number | string)[] = [0, -100, '', 1e12, 'abc_invalid'];

for (const spec of stage3CalculatorSpecs) {
  catCounts[spec.category] = (catCounts[spec.category] ?? 0) + 1;
  if (seenSlugs.has(spec.slug)) dupSlugs.push(spec.slug);
  seenSlugs.add(spec.slug);
  const tLow = spec.title.toLowerCase();
  if (seenTitles.has(tLow)) dupTitles.push(spec.title);
  seenTitles.add(tLow);
  if (baseSlugs.has(spec.slug) || baseTitles.has(tLow)) baseCollisions.push(spec.slug);
  if (/converter calculator/i.test(spec.title) || /\b([a-z]{3,})\s+\1\b/i.test(spec.title)) badTitles.push(spec.title);

  for (const inp of spec.inputs) {
    if (/^(value\s*\d+|input\s*([a-z]|\d+))$/i.test(inp.label.trim())) {
      badInputs.push(`${spec.slug}:${inp.id}:${inp.label}`);
    }
  }

  const audit = auditCalculatorSpec(spec);
  if (!audit.valid) {
    badOutputs.push(`${spec.slug}:audit(${audit.issues.join('; ')})`);
  }

  const defaults: Record<string, number | string> = {};
  for (const inp of spec.inputs) defaults[inp.id] = inp.defaultValue;

  const t0 = performance.now();
  try {
    const res = executeCalculatorSpec(spec, defaults);
    const primaryVal = res.primaryValue ?? res.primaryOutput;
    if (!res || res.error || res.isError || primaryVal === undefined || primaryVal === null) {
      badOutputs.push(`${spec.slug}:default_failed(${res?.error || res?.errorMessage || 'empty'})`);
    }
    const str = JSON.stringify(res);
    if (/\bNaN\b|\bInfinity\b|"undefined"/i.test(str)) {
      badOutputs.push(`${spec.slug}:default_nan_inf`);
    }
    for (const sv of stressVals) {
      const stressed: Record<string, number | string> = {};
      for (const inp of spec.inputs) {
        stressed[inp.id] = inp.type === 'select' && inp.options?.length ? inp.options[0].value : sv;
      }
      const sRes = executeCalculatorSpec(spec, stressed);
      const sStr = JSON.stringify(sRes);
      if (/\bNaN\b|\bInfinity\b/i.test(sStr)) {
        badOutputs.push(`${spec.slug}:stress_${String(sv)}_nan_inf`);
        break;
      }
    }
  } catch (err: any) {
    badOutputs.push(`${spec.slug}:throws(${err?.message || String(err)})`);
  }
  const dt = performance.now() - t0;
  if (dt > 50) badOutputs.push(`${spec.slug}:slow(${dt.toFixed(1)}ms)`);
}

console.log(JSON.stringify({
  total: stage3CalculatorSpecs.length,
  catCounts,
  dupSlugsCount: dupSlugs.length,
  dupTitlesCount: dupTitles.length,
  baseCollisionsCount: baseCollisions.length,
  badTitlesCount: badTitles.length,
  badInputsCount: badInputs.length,
  badOutputsCount: badOutputs.length,
  sampleIssues: { dupSlugs: dupSlugs.slice(0, 5), dupTitles: dupTitles.slice(0, 5), baseCollisions: baseCollisions.slice(0, 10), badTitles: badTitles.slice(0, 5), badInputs: badInputs.slice(0, 5), badOutputs: badOutputs.slice(0, 10) },
}, null, 2));

if (
  stage3CalculatorSpecs.length !== 1000 ||
  dupSlugs.length ||
  dupTitles.length ||
  baseCollisions.length ||
  badTitles.length ||
  badInputs.length ||
  badOutputs.length
) {
  process.exit(1);
}

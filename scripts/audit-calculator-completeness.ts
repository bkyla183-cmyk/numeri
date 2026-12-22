import allCalculatorsData from '../src/data/allCalculatorsData.json';
import {
  getAllCalculatorSpecs,
  getCalculatorSpec,
} from '../src/data/calculatorRegistry/index.ts';
import { bespokeEditorials } from '../src/data/calculatorEditorial.ts';
import { bespokeCalculatorFaqs } from '../src/data/calculatorFaqs.ts';
import { executeCalculatorSpec } from '../src/engine/runtime.ts';
import type { CalculatorSpec } from '../src/data/calculatorRegistry/types.ts';

type CatalogRow = {
  slug: string; name: string; category_slug: string; description: string;
  formula: string; meta_title: string; meta_description: string;
};
type Input = {
  id: string; label: string; type?: string; unit?: string;
  defaultValue: string | number; min?: number; max?: number;
  options?: Array<{ label: string; value: string }>;
};
const catalog = allCalculatorsData as CatalogRow[];
const allSpecs = getAllCalculatorSpecs();
const errors: string[] = [];
const warnings: string[] = [];
const bySlug = new Map<string, typeof allSpecs>();
for (const spec of allSpecs) bySlug.set(spec.slug, [...(bySlug.get(spec.slug) ?? []), spec]);

const missingSpecs: string[] = [];
const duplicateSpecs: Array<{ slug: string; count: number }> = [];
const noInput: string[] = [];
const categoryMismatches: Array<{ slug: string; expected: string; actual: string }> = [];
const missingSpecTitles: string[] = [];
const invalidInputs: string[] = [];
const invalidDefaults: string[] = [];
const failedDefaults: string[] = [];
const missingEditorial: string[] = [];
const weakEditorial: string[] = [];
const weakEditorialDetails: Array<{ slug: string; reasons: string[] }> = [];
const missingFaqs: string[] = [];
const duplicateSignatures = new Map<string, string[]>();
const categoryStats = new Map<string, { calculators: number; inputs: number; minInputs: number; maxInputs: number }>();

const normalize = (value: unknown) => String(value ?? '').toLowerCase()
  .replace(/\s+/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const signatureFor = (spec: (typeof allSpecs)[number]) => normalize(spec.category) + '|' +
  normalize(spec.formulaDisplay) + '|' +
  spec.inputs.map((input: Input) => [
    normalize(input.id), normalize(input.label), normalize(input.type ?? 'number'),
    normalize(input.unit), input.options?.map((o) => normalize(o.value)).sort().join(',')
  ].join(':')).join('|');

for (const row of catalog) {
  const matches = bySlug.get(row.slug) ?? [];
  if (matches.length === 0) { missingSpecs.push(row.slug); continue; }
  if (matches.length > 1) duplicateSpecs.push({ slug: row.slug, count: matches.length });
  const spec = getCalculatorSpec(row.slug);
  if (!spec) { missingSpecs.push(row.slug); continue; }
  if (spec.category !== row.category_slug) categoryMismatches.push({ slug: row.slug, expected: row.category_slug, actual: String(spec.category ?? '(missing)') });
  if (!spec.title?.trim()) missingSpecTitles.push(row.slug);
  if (!Array.isArray(spec.inputs) || spec.inputs.length === 0) noInput.push(row.slug);
  if (!spec.formulaDisplay || !spec.formulaDisplay.trim() ||
      /placeholder|tbd|coming soon|formula unavailable|to be added/i.test(spec.formulaDisplay)) {
    invalidInputs.push(row.slug + ': missing or placeholder formula');
  }
  const ids = new Set<string>();
  const values: Record<string, unknown> = {};
  for (const input of (spec.inputs ?? []) as Input[]) {
    if (!input.id?.trim() || !input.label?.trim()) {
      invalidInputs.push(row.slug + ': input without id or label');
    }
    if (ids.has(input.id)) invalidInputs.push(row.slug + ': duplicate input id ' + input.id);
    ids.add(input.id);
    values[input.id] = input.defaultValue;
    if (input.type === 'number') {
      if (typeof input.defaultValue !== 'number' || !Number.isFinite(input.defaultValue)) {
        invalidDefaults.push(row.slug + ': non-numeric default for ' + input.id);
      } else if ((input.min !== undefined && input.defaultValue < input.min) ||
                 (input.max !== undefined && input.defaultValue > input.max)) {
        invalidDefaults.push(row.slug + ': default outside bounds for ' + input.id);
      }
      if (input.min !== undefined && input.max !== undefined && input.min > input.max) {
        invalidInputs.push(row.slug + ': min exceeds max for ' + input.id);
      }
    }
    if (input.type === 'select') {
      const options = input.options ?? [];
      const optionValues = options.map((option) => option.value);
      if (options.length < 2 || new Set(optionValues).size !== optionValues.length) {
        invalidInputs.push(row.slug + ': select must have at least two unique options for ' + input.id);
      }
      if (!optionValues.includes(String(input.defaultValue))) {
        invalidDefaults.push(row.slug + ': select default is not an option for ' + input.id);
      }
    }
  }
  try {
    const result = executeCalculatorSpec(spec, values);
    const primary = result?.primaryValue ?? result?.primaryOutput;
    if (!result || result.isError || result.error || primary === undefined || primary === null ||
        (typeof primary === 'number' && !Number.isFinite(primary)) ||
        (typeof primary === 'string' && /\bNaN\b|\bInfinity\b/i.test(primary))) {
      failedDefaults.push(row.slug + ': ' + String(result?.error ?? result?.errorMessage ?? primary ?? 'no result'));
    }
  } catch (error) {
    failedDefaults.push(row.slug + ': threw ' + String(error));
  }

  const signature = signatureFor(spec);
  duplicateSignatures.set(signature, [...(duplicateSignatures.get(signature) ?? []), row.slug]);

  const stats = categoryStats.get(row.category_slug) ?? { calculators: 0, inputs: 0, minInputs: Number.POSITIVE_INFINITY, maxInputs: 0 };
  stats.calculators++;
  stats.inputs += spec.inputs?.length ?? 0;
  stats.minInputs = Math.min(stats.minInputs, spec.inputs?.length ?? 0);
  stats.maxInputs = Math.max(stats.maxInputs, spec.inputs?.length ?? 0);
  categoryStats.set(row.category_slug, stats);

  const editorial = bespokeEditorials[row.slug];
  if (!editorial) missingEditorial.push(row.slug);
  else {
    const overview = String(editorial.overview ?? '').trim();
    const explanation = String(editorial.detailedExplanation ?? '').trim();
    const worked = editorial.workedExample;
    const mistakes = Array.isArray(editorial.commonMistakes) ? editorial.commonMistakes : editorial.commonMistakes ? [editorial.commonMistakes] : [];
    const reasons: string[] = [];
    if (overview.length < 120) reasons.push('overview under 120 chars');
    if (explanation.length < 120) reasons.push('detailed explanation under 120 chars');
    if (!editorial.formulaDisplay?.formula) reasons.push('missing formula explanation');
    if (!Array.isArray(editorial.formulaDisplay?.variableDefinitions) || editorial.formulaDisplay.variableDefinitions.length === 0) reasons.push('missing variable definitions');
    if (!worked?.scenario) reasons.push('missing worked-example scenario');
    if (!Array.isArray(worked?.inputs) || worked.inputs.length === 0) reasons.push('missing worked-example inputs');
    if (!Array.isArray(worked?.steps) || worked.steps.length < 2) reasons.push('fewer than two worked-example steps');
    if (!worked?.result) reasons.push('missing worked-example result');
    if (!worked?.interpretation) reasons.push('missing worked-example interpretation');
    if (mistakes.length === 0) reasons.push('missing common mistakes');
    if (!Array.isArray(editorial.proTips) || editorial.proTips.length === 0) reasons.push('missing pro tips');
    if (!editorial.editorialReview?.accuracyStandard) reasons.push('missing accuracy standard');
    if (reasons.length) {
      weakEditorial.push(row.slug);
      weakEditorialDetails.push({ slug: row.slug, reasons });
    }
  }
  const faqs = bespokeCalculatorFaqs[row.slug];
  if (!Array.isArray(faqs) || faqs.length < 2 ||
      faqs.some((faq) => !faq.question?.trim() || !faq.answer?.trim())) missingFaqs.push(row.slug);
}

const exactDuplicateSignatures = [...duplicateSignatures.values()].filter((slugs) => slugs.length > 1);
const contractProbe: CalculatorSpec = {
  slug: 'calculator-input-contract-probe',
  title: 'Input Contract Probe',
  category: 'math',
  formulaDisplay: 'result = amount',
  inputs: [
    { id: 'amount', label: 'Amount', type: 'number', defaultValue: 5, min: 1, max: 10 },
    { id: 'mode', label: 'Mode', type: 'select', defaultValue: 'a', options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }] },
  ],
  calculate: (values) => ({ primaryValue: Number(values.amount) }),
};
for (const [label, inputs] of [
  ['below-minimum', { amount: 0, mode: 'a' }],
  ['above-maximum', { amount: 11, mode: 'a' }],
  ['invalid-select', { amount: 5, mode: 'not-an-option' }],
] as const) {
  const result = executeCalculatorSpec(contractProbe, inputs);
  if (!result.error && !result.isError) errors.push('Engine accepted invalid input contract case: ' + label);
}

const uniqueCatalogSlugs = new Set(catalog.map((row) => row.slug)).size;
const duplicateCatalogSlugs = catalog.length - uniqueCatalogSlugs;

if (catalog.length !== 1000) errors.push('Catalog total is ' + catalog.length + ', expected exactly 1,000.');
if (duplicateCatalogSlugs) errors.push('Catalog contains ' + duplicateCatalogSlugs + ' duplicate slug rows.');
if (missingSpecs.length) errors.push(missingSpecs.length + ' calculators have no executable specification.');
if (duplicateSpecs.length) errors.push(duplicateSpecs.length + ' calculators have multiple registered specifications.');
if (noInput.length) errors.push(noInput.length + ' calculators have no user inputs.');
if (categoryMismatches.length) errors.push(categoryMismatches.length + ' registry category mismatches.');
if (missingSpecTitles.length) errors.push(missingSpecTitles.length + ' calculator specs have no title.');
if (invalidInputs.length) errors.push(invalidInputs.length + ' input/formula definition problems.');
if (invalidDefaults.length) errors.push(invalidDefaults.length + ' invalid input defaults.');
if (failedDefaults.length) errors.push(failedDefaults.length + ' default calculations fail.');
if (missingEditorial.length) errors.push(missingEditorial.length + ' calculators lack bespoke editorial content.');
if (weakEditorial.length) errors.push(weakEditorial.length + ' calculators have incomplete editorial sections.');
if (missingFaqs.length) errors.push(missingFaqs.length + ' calculators lack two complete FAQs.');
if (exactDuplicateSignatures.length) warnings.push(exactDuplicateSignatures.length + ' exact input/formula signatures are shared across calculator slugs.');

const report = {
  catalogTotal: catalog.length,
  uniqueCatalogSlugs,
  registrySpecOccurrences: allSpecs.length,
  uniqueRegistrySlugs: bySlug.size,
  calculatorsWithMultipleSpecs: duplicateSpecs,
  calculatorsMissingSpecs: missingSpecs,
  calculatorsWithoutInputs: noInput,
  registryCategoryMismatches: categoryMismatches,
  calculatorSpecsMissingTitles: missingSpecTitles,
  invalidInputDefinitions: invalidInputs.slice(0, 100),
  invalidDefaults: invalidDefaults.slice(0, 100),
  failedDefaultCalculations: failedDefaults.slice(0, 100),
  missingEditorial: missingEditorial.slice(0, 100),
  weakEditorial: weakEditorial.slice(0, 100),
  weakEditorialDetails: weakEditorialDetails.slice(0, 100),
  missingFaqs: missingFaqs.slice(0, 100),
  exactDuplicateInputFormulaSignatures: exactDuplicateSignatures,
  categoryStats: Object.fromEntries(categoryStats),
  errors,
  warnings,
};
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
console.log('Calculator completeness audit passed for all 1,000 catalog records.');

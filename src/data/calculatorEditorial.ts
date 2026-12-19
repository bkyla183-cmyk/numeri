import { getCalculatorSpec } from './calculatorRegistry/index.ts';
import { financeBusinessEditorial } from './editorial/financeBusinessEditorial.ts';
import { mathStatsGeoEditorial } from './editorial/mathStatsGeoEditorial.ts';
import { healthScienceEditorial } from './editorial/healthScienceEditorial.ts';
import { convertersDateEduHomeEditorial } from './editorial/convertersDateEduHomeEditorial.ts';
import { batch1FinanceEditorial } from './editorial/batch1FinanceEditorial.ts';
import { batch2Editorial } from './editorial/batch2Editorial.ts';
import { batch3Editorial } from './editorial/batch3Editorial.ts';
import { batch4Editorial } from './editorial/batch4Editorial.ts';
import stage1FinEd from './editorial/shards/stage1-finance-business.json';
import stage1MathEd from './editorial/shards/stage1-math-stats-geo.json';
import stage1HealthEd from './editorial/shards/stage1-health-fitness.json';
import stage1DateEduEd from './editorial/shards/stage1-date-edu.json';
import stage1ScienceEd from './editorial/shards/stage1-science-utilities.json';
import stage2FinEd from './editorial/shards/stage2-finance-business.json';
import stage2MathEd from './editorial/shards/stage2-math-stats-geo.json';
import stage2HealthEd from './editorial/shards/stage2-health-fitness.json';
import stage2DateEduEd from './editorial/shards/stage2-date-edu.json';
import stage2ScienceEd from './editorial/shards/stage2-science-utilities.json';
import stage3FinEd from './editorial/shards/stage3-finance-business.json';
import stage3MathEd from './editorial/shards/stage3-math-stats-geo.json';
import stage3HealthEd from './editorial/shards/stage3-health-fitness.json';
import stage3DateEduEd from './editorial/shards/stage3-date-edu.json';
import stage3ScienceEd from './editorial/shards/stage3-science-utilities.json';
import stage4FinEd from './editorial/shards/stage4-finance-business.json';
import stage4MathEd from './editorial/shards/stage4-math-stats-geo.json';
import stage4HealthEd from './editorial/shards/stage4-health-fitness.json';
import stage4DateEduEd from './editorial/shards/stage4-date-edu.json';
import stage4ScienceEd from './editorial/shards/stage4-science-utilities.json';
import { enrichCoreEditorial } from './editorial/core75EeatEnrichment.ts';
import p4OverviewExpansions from './editorial/p4OverviewExpansions.json';
import { launch1000Editorial } from './editorial/launch1000Editorial.ts';
import allCalcsRaw from './allCalculatorsData.json';

export interface EditorialReference {
  name: string;
  organization: string;
  url: string;
  effectiveDate?: string;
  note: string;
}

export interface EditorialCountryMarket {
  region: string;
  standard: string;
  unitsOrCurrency?: string;
  effectiveDate?: string;
}

export interface EditorialEEAT {
  authorRole: string;
  reviewerRole: string;
  methodology: string;
  lastVerifiedDate: string;
  taxOrRegulationYear: string;
  limitations: string[];
  nonAdviceDisclaimer: string;
}

export interface EditorialSection {
  overview: string;
  detailedExplanation: string;
  formulaDisplay: {
    formula: string;
    latex?: string;
    variableDefinitions: { symbol: string; name: string; description: string; unit?: string }[];
  };
  workedExample: {
    scenario: string;
    inputs: { name: string; value: string }[];
    steps: string[];
    result: string;
    interpretation: string;
  };
  regulatoryAndStandards: {
    title: string;
    description: string;
    points: string[];
  };
  countryContext?: {
    summary: string;
    markets: EditorialCountryMarket[];
  };
  references?: EditorialReference[];
  commonMistakes: { title: string; explanation: string }[] | { title: string; explanation: string };
  proTips: string[];
  editorialReview: {
    reviewedBy: string;
    reviewDate: string;
    accuracyStandard: string;
  };
  eeat?: EditorialEEAT;
  relatedCalculatorSlugs?: string[];
}

const slugCategoryMap = new Map<string, string>();
for (const c of allCalcsRaw as Array<{ slug: string; category_slug: string }>) {
  slugCategoryMap.set(c.slug, c.category_slug);
}

const rawBespokeEditorials: Record<string, EditorialSection> = {
  ...financeBusinessEditorial,
  ...mathStatsGeoEditorial,
  ...healthScienceEditorial,
  ...convertersDateEduHomeEditorial,
  ...batch1FinanceEditorial,
  ...batch2Editorial,
  ...batch3Editorial,
  ...batch4Editorial,
  ...launch1000Editorial,
  ...(stage1FinEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage1MathEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage1HealthEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage1DateEduEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage1ScienceEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage2FinEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage2MathEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage2HealthEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage2DateEduEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage2ScienceEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage3FinEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage3MathEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage3HealthEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage3DateEduEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage3ScienceEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage4FinEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage4MathEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage4HealthEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage4DateEduEd.editorials as unknown as Record<string, EditorialSection>),
  ...(stage4ScienceEd.editorials as unknown as Record<string, EditorialSection>),
};

const p4OverviewsMap = p4OverviewExpansions as Record<string, string>;

export const bespokeEditorials: Record<string, EditorialSection> = Object.fromEntries(
  Object.entries(rawBespokeEditorials).map(([slug, ed]) => {
    const withExpandedOverview = p4OverviewsMap[slug] ? { ...ed, overview: p4OverviewsMap[slug] } : ed;
    return [slug, enrichCoreEditorial(slug, slugCategoryMap.get(slug) || 'math', withExpandedOverview)];
  })
);

/**
 * Returns calculator-specific editorial documentation for Numeriq calculators.
 * Editorial content and review status are separate: generated or fallback content is never represented
 * as independently reviewed. A defensive fallback never invents a calculated numeric result.
 */
export function getCalculatorEditorial(
  slug: string,
  name: string,
  categorySlug: string,
  formula?: string
): EditorialSection {
  if (bespokeEditorials[slug]) {
    return enrichCoreEditorial(slug, categorySlug, bespokeEditorials[slug]);
  }

  const spec = getCalculatorSpec(slug);
  const cleanName = name.replace(/\s+Calculator$/i, '');
  const categoryName = categorySlug
    .replace('science-', '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase());

  const effectiveFormula =
    spec?.formulaDisplay ||
    (formula && formula.trim().length > 0
      ? formula
      : `f(${cleanName.toLowerCase().replace(/[^a-z0-9]/g, '_')})`);

  const defaultInputs: Record<string, any> = {};
  if (spec?.inputs) {
    for (const inp of spec.inputs) {
      defaultInputs[inp.id] = inp.defaultValue;
    }
  }

  let calcResult: any = null;
  let calculationStatus: 'success' | 'missing-spec' | 'failed' = spec ? 'success' : 'missing-spec';
  if (spec) {
    try {
      calcResult = spec.calculate(defaultInputs);
      if (!calcResult || typeof calcResult !== 'object') calculationStatus = 'failed';
    } catch {
      calculationStatus = 'failed';
    }
  }

  const hasNumericResult = calculationStatus === 'success' &&
    (typeof calcResult?.primaryValue === 'number' || typeof calcResult?.primaryOutput === 'number');
  const primaryValue = hasNumericResult
    ? (calcResult.primaryValue ?? calcResult.primaryOutput)
    : calculationStatus === 'missing-spec' ? 'Unavailable' : 'Calculation unavailable';
  const primaryUnit = hasNumericResult
    ? (calcResult.primaryUnit ?? calcResult.primaryLabel ?? '')
    : '';

  const variableDefinitions = spec?.inputs
    ? spec.inputs.map((inp) => ({
        symbol: inp.id,
        name: inp.label,
        description: inp.unit
          ? `Input parameter evaluated in ${inp.unit}`
          : `Input parameter (${inp.type || 'number'})`,
        unit: inp.unit || (inp.type === 'select' ? 'Selection' : 'Numeric'),
      }))
    : [{ symbol: 'x', name: 'Input Parameter', description: 'User-supplied input', unit: 'Numeric' }];

  return {
    overview: `The ${name} computes ${cleanName.toLowerCase()} values for ${categoryName} tasks using deterministic client-side arithmetic.`,
    detailedExplanation: `Adjust the parameter fields to observe real-time sensitivity using ${effectiveFormula}.`,
    formulaDisplay: {
      formula: effectiveFormula,
      variableDefinitions,
    },
    workedExample: {
      scenario: hasNumericResult
        ? `Baseline evaluation of the ${name} with default inputs.`
        : `No worked numeric example is available for the ${name} fallback.`,
      inputs: spec?.inputs
        ? spec.inputs.map((inp) => ({
            name: inp.label,
            value: `${inp.defaultValue}${inp.unit ? ' ' + inp.unit : ''}`,
          }))
        : [{ name: 'Parameter', value: 'Not available' }],
      steps: hasNumericResult && Array.isArray(calcResult.steps) && calcResult.steps.length > 0
        ? calcResult.steps
        : calculationStatus === 'missing-spec'
          ? ['No registered calculator specification is available; no numeric example is shown.']
          : calculationStatus === 'failed'
            ? ['The registered calculation could not be evaluated; no numeric result is shown.']
            : [`Apply governing equation: ${effectiveFormula}.`, `Evaluated result: ${primaryValue} ${primaryUnit}.`],
      result: hasNumericResult ? `${primaryValue} ${primaryUnit}`.trim() : primaryValue,
      interpretation: hasNumericResult
        ? `Computed primary output equals ${primaryValue} ${primaryUnit}.`
        : 'No numeric result is presented because the calculator specification is unavailable or its calculation failed.',
    },
    regulatoryAndStandards: {
      title: `${categoryName} Calculation Conventions`,
      description: 'Reference methodology notes for interpreting computed outputs:',
      points: [
        'Double-Precision Evaluation: Uses IEEE 754 floating-point math client-side.',
        'Consistent Units: Confirm every input shares matching units before comparing outputs.',
      ],
    },
    commonMistakes: {
      title: `Common Pitfalls in ${cleanName} Calculations`,
      explanation: 'Verify matching units and time periods across all entered fields to prevent scaling errors.',
    },
    proTips: ['Test edge values to verify sensitivity before applying figures to formal budgets or reports.'],
    editorialReview: {
      reviewedBy: 'Automated fallback — not independently reviewed',
      reviewDate: 'Not reviewed',
      accuracyStandard: 'Generated from calculator metadata for defensive runtime fallback only. This is not an independent accuracy review and is not a human or clinical endorsement.',
    },
  };
}

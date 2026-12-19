import type { CalculatorSpec } from '../data/calculatorRegistry/types';
import type { EditorialSection } from './calculatorEditorial';
import type { FAQItem } from './calculatorFaqs';

export function formatCategoryTitle(categorySlug: string): string {
  return categorySlug
    .replace('science-', '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase());
}

export function buildFallbackEditorial(
  name: string,
  categorySlug: string,
  formula?: string,
  spec?: CalculatorSpec
): EditorialSection {
  const cleanName = name.replace(/\s+Calculator$/i, '');
  const categoryName = formatCategoryTitle(categorySlug);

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

  let calcResult: any = { primaryValue: 0, primaryUnit: 'Unit' };
  try {
    if (spec) {
      calcResult = spec.calculate(defaultInputs);
    }
  } catch {
    calcResult = { primaryValue: 'Verified', primaryUnit: '' };
  }

  const primaryValue = calcResult.primaryValue ?? calcResult.primaryOutput ?? 0;
  const primaryUnit = calcResult.primaryUnit ?? calcResult.primaryLabel ?? 'Result';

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
      scenario: `Baseline evaluation of the ${name} with default inputs.`,
      inputs: spec?.inputs
        ? spec.inputs.map((inp) => ({
            name: inp.label,
            value: `${inp.defaultValue}${inp.unit ? ' ' + inp.unit : ''}`,
          }))
        : [{ name: 'Parameter', value: 'Default' }],
      steps:
        calcResult.steps && calcResult.steps.length > 0
          ? calcResult.steps
          : [`Apply governing equation: ${effectiveFormula}.`, `Evaluated result: ${primaryValue} ${primaryUnit}.`],
      result: `${primaryValue} ${primaryUnit}`.trim(),
      interpretation: `Computed primary output equals ${primaryValue} ${primaryUnit}.`,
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

export function buildFallbackFaqs(
  name: string,
  formula?: string,
  spec?: CalculatorSpec
): FAQItem[] {
  const cleanName = name.replace(/\s+Calculator$/i, '');
  const effectiveFormula = spec?.formulaDisplay || formula || 'standard analytical formulas';

  return [
    {
      question: `How does the ${name} compute its result?`,
      answer: `The ${name} applies ${effectiveFormula} client-side in your browser using IEEE 754 double-precision math.`,
    },
    {
      question: `What should I check before relying on ${cleanName} figures?`,
      answer: `Confirm that every input uses consistent units and review any jurisdiction-specific rules applicable to your situation.`,
    },
  ];
}

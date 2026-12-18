import { getCalculatorSpec } from './calculatorRegistry/index.ts';
import { sanitizeClaimWording } from './editorial/verifiedFormulaReferences.ts';
import { calculatorFaqsPart1 } from './editorial/calculatorFaqsPart1.ts';
import { calculatorFaqsPart2 } from './editorial/calculatorFaqsPart2.ts';
import { batch1FinanceFaqs } from './editorial/batch1FinanceFaqs.ts';
import { batch2Faqs } from './editorial/batch2Faqs.ts';
import { batch3Faqs } from './editorial/batch3Faqs.ts';
import { batch4Faqs } from './editorial/batch4Faqs.ts';
import stage1FinFaq from './editorial/shards/stage1-finance-business.json';
import stage1MathFaq from './editorial/shards/stage1-math-stats-geo.json';
import stage1HealthFaq from './editorial/shards/stage1-health-fitness.json';
import stage1DateEduFaq from './editorial/shards/stage1-date-edu.json';
import stage1ScienceFaq from './editorial/shards/stage1-science-utilities.json';
import stage2FinFaq from './editorial/shards/stage2-finance-business.json';
import stage2MathFaq from './editorial/shards/stage2-math-stats-geo.json';
import stage2HealthFaq from './editorial/shards/stage2-health-fitness.json';
import stage2DateEduFaq from './editorial/shards/stage2-date-edu.json';
import stage2ScienceFaq from './editorial/shards/stage2-science-utilities.json';
import stage3FinFaq from './editorial/shards/stage3-finance-business.json';
import stage3MathFaq from './editorial/shards/stage3-math-stats-geo.json';
import stage3HealthFaq from './editorial/shards/stage3-health-fitness.json';
import stage3DateEduFaq from './editorial/shards/stage3-date-edu.json';
import stage3ScienceFaq from './editorial/shards/stage3-science-utilities.json';
import stage4FinFaq from './editorial/shards/stage4-finance-business.json';
import stage4MathFaq from './editorial/shards/stage4-math-stats-geo.json';
import stage4HealthFaq from './editorial/shards/stage4-health-fitness.json';
import stage4DateEduFaq from './editorial/shards/stage4-date-edu.json';
import stage4ScienceFaq from './editorial/shards/stage4-science-utilities.json';
import p3FaqOverrides from './editorial/p3FaqOverrides.json';
import { launch1000Faqs } from './editorial/launch1000Faqs.ts';

export interface FAQItem {
  question: string;
  answer: string;
}

export const bespokeCalculatorFaqs: Record<string, FAQItem[]> = {
  ...calculatorFaqsPart1,
  ...calculatorFaqsPart2,
  ...batch1FinanceFaqs,
  ...batch2Faqs,
  ...batch3Faqs,
  ...batch4Faqs,
  ...(stage1FinFaq.faqs as Record<string, FAQItem[]>),
  ...(stage1MathFaq.faqs as Record<string, FAQItem[]>),
  ...(stage1HealthFaq.faqs as Record<string, FAQItem[]>),
  ...(stage1DateEduFaq.faqs as Record<string, FAQItem[]>),
  ...(stage1ScienceFaq.faqs as Record<string, FAQItem[]>),
  ...(stage2FinFaq.faqs as Record<string, FAQItem[]>),
  ...(stage2MathFaq.faqs as Record<string, FAQItem[]>),
  ...(stage2HealthFaq.faqs as Record<string, FAQItem[]>),
  ...(stage2DateEduFaq.faqs as Record<string, FAQItem[]>),
  ...(stage2ScienceFaq.faqs as Record<string, FAQItem[]>),
  ...(stage3FinFaq.faqs as Record<string, FAQItem[]>),
  ...(stage3MathFaq.faqs as Record<string, FAQItem[]>),
  ...(stage3HealthFaq.faqs as Record<string, FAQItem[]>),
  ...(stage3DateEduFaq.faqs as Record<string, FAQItem[]>),
  ...(stage3ScienceFaq.faqs as Record<string, FAQItem[]>),
  ...(stage4FinFaq.faqs as Record<string, FAQItem[]>),
  ...(stage4MathFaq.faqs as Record<string, FAQItem[]>),
  ...(stage4HealthFaq.faqs as Record<string, FAQItem[]>),
  ...(stage4DateEduFaq.faqs as Record<string, FAQItem[]>),
  ...(stage4ScienceFaq.faqs as Record<string, FAQItem[]>),
  ...(p3FaqOverrides as Record<string, FAQItem[]>),
  ...launch1000Faqs,
};

export function getFaqsForCalculator(slug: string, name: string, _category: string, formula?: string): FAQItem[] {
  if (bespokeCalculatorFaqs[slug]) {
    return bespokeCalculatorFaqs[slug].map((item) => ({
      question: sanitizeClaimWording(item.question),
      answer: sanitizeClaimWording(item.answer),
    }));
  }

  const spec = getCalculatorSpec(slug);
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

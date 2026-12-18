import type { CalculatorSpec } from '../../src/data/calculatorRegistry/types.ts';
import type { RichCalcSeed } from '../stage-builder-utils.ts';

/**
 * Compact tuple for bespoke per-calculator editorial metadata:
 * [subcategory, shortDesc, purpose, audience, whenUseful, methodDetail, assumption1, assumption2, mistake, tip]
 */
export type NarrativeTuple = [
  subcategory: string,
  shortDesc: string,
  purpose: string,
  audience: string,
  whenUseful: string,
  methodDetail: string,
  assumption1: string,
  assumption2: string,
  mistake: string,
  tip: string
];

export function assembleStage1Seeds(
  specs: CalculatorSpec[],
  narratives: Record<string, NarrativeTuple>
): RichCalcSeed[] {
  const missing: string[] = [];
  const seeds: RichCalcSeed[] = specs.map((spec) => {
    const entry = narratives[spec.slug];
    if (!entry) {
      missing.push(spec.slug);
      throw new Error(`Missing narrative tuple for ${spec.slug}`);
    }
    const [
      subcategory,
      shortDesc,
      purpose,
      audience,
      whenUseful,
      methodDetail,
      assumption1,
      assumption2,
      mistake,
      tip,
    ] = entry;

    return {
      slug: spec.slug,
      name: spec.title,
      category: spec.category,
      subcategory,
      shortDesc,
      formulaDisplay: spec.formulaDisplay || spec.title,
      inputs: spec.inputs,
      calculate: spec.calculate,
      purpose,
      audience,
      whenUseful,
      methodDetail,
      assumptions: [assumption1, assumption2],
      mistake,
      tip,
    };
  });

  if (missing.length > 0) {
    throw new Error(`Missing narratives: ${missing.join(', ')}`);
  }
  return seeds;
}

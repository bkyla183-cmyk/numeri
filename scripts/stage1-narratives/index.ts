import { stage1CalculatorSpecs } from '../../src/data/calculatorRegistry/stage1/index.ts';
import { assembleStage1Seeds, type NarrativeTuple } from './types.ts';
import { financeANarratives } from './financeA.ts';
import { financeBNarratives } from './financeB.ts';
import { bizTaxANarratives } from './bizTaxA.ts';
import { bizTaxBNarratives } from './bizTaxB.ts';
import { mathStatsNarratives } from './mathStats.ts';
import { geoNarratives } from './geo.ts';
import { healthNarratives } from './health.ts';
import { convDateEduNarratives } from './convDateEdu.ts';
import { scienceHomeNarratives } from './scienceHome.ts';
import { missingFinanceNarratives } from './missingFinance.ts';
import { missingBizTaxNarratives } from './missingBizTax.ts';
import { missingMathStatsNarratives } from './missingMathStats.ts';
import { missingGeoScienceNarratives } from './missingGeoScience.ts';
import { missingHealthNarratives } from './missingHealth.ts';
import { missingUtilHomeNarratives } from './missingUtilHome.ts';

export const stage1NarrativeMap: Record<string, NarrativeTuple> = {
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

export const stage1Seeds = assembleStage1Seeds(stage1CalculatorSpecs, stage1NarrativeMap);

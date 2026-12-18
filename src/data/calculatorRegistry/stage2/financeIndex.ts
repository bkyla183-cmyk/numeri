import type { CalculatorSpec } from '../types';
import { stage2FinancePart1Specs } from './financePart1';
import { stage2FinancePart2Specs } from './financePart2';
import { stage2FinancePart3Specs } from './financePart3';
import { stage2FinancePart4Specs } from './financePart4';

export const stage2FinanceSpecs: CalculatorSpec[] = [
  ...stage2FinancePart1Specs,
  ...stage2FinancePart2Specs,
  ...stage2FinancePart3Specs,
  ...stage2FinancePart4Specs,
];

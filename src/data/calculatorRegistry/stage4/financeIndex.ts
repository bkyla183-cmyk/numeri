import type { CalculatorSpec } from '../types';
import { stage4FinancePart1Specs } from './financePart1';
import { stage4FinancePart2Specs } from './financePart2';
import { stage4FinancePart3Specs } from './financePart3';
import { stage4FinancePart4Specs } from './financePart4';
import { stage4FinancePart5Specs } from './financePart5';
import { stage4FinancePart6Specs } from './financePart6';

export const stage4FinanceSpecs: CalculatorSpec[] = [
  ...stage4FinancePart1Specs,
  ...stage4FinancePart2Specs,
  ...stage4FinancePart3Specs,
  ...stage4FinancePart4Specs,
  ...stage4FinancePart5Specs,
  ...stage4FinancePart6Specs,
];

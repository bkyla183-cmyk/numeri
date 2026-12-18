import type { CalculatorSpec } from '../types';
import { stage1FinancePart1Specs } from './financePart1';
import { stage1FinancePart2Specs } from './financePart2';
import { stage1FinancePart3Specs } from './financePart3';
import { stage1FinancePart4Specs } from './financePart4';
import { stage1BizTaxPart1Specs } from './bizTaxPart1';
import { stage1BizTaxPart2Specs } from './bizTaxPart2';
import { stage1BizTaxPart3Specs } from './bizTaxPart3';
import { stage1BizTaxPart4Specs } from './bizTaxPart4';
import { stage1MathPart1Specs } from './mathPart1';
import { stage1MathPart2Specs } from './mathPart2';
import { stage1StatsPart1Specs } from './statsPart1';
import { stage1StatsPart2Specs } from './statsPart2';
import { stage1GeoSpecs as stage1GeoPart1Specs } from './geoPart1';
import { stage1HealthPart1Specs } from './healthPart1';
import { stage1HealthPart2Specs } from './healthPart2';
import { stage1ConverterSpecs as stage1ConvertersPart1Specs } from './convertersPart1';
import { stage1DateEduSpecs as stage1DateEduPart1Specs } from './dateEduPart1';
import { stage1ScienceSpecs as stage1SciencePart1Specs } from './sciencePart1';
import { stage1HomeTechSpecs as stage1HomeTechPart1Specs } from './homeTechPart1';

export const stage1FinanceSpecs: CalculatorSpec[] = [
  ...stage1FinancePart1Specs,
  ...stage1FinancePart2Specs,
  ...stage1FinancePart3Specs,
  ...stage1FinancePart4Specs,
];

export const stage1BizTaxSpecs: CalculatorSpec[] = [
  ...stage1BizTaxPart1Specs,
  ...stage1BizTaxPart2Specs,
  ...stage1BizTaxPart3Specs,
  ...stage1BizTaxPart4Specs,
];

export const stage1MathSpecs: CalculatorSpec[] = [
  ...stage1MathPart1Specs,
  ...stage1MathPart2Specs,
];

export const stage1StatsSpecs: CalculatorSpec[] = [
  ...stage1StatsPart1Specs,
  ...stage1StatsPart2Specs,
];

export const stage1GeoSpecs: CalculatorSpec[] = [...stage1GeoPart1Specs];

export const stage1HealthSpecs: CalculatorSpec[] = [
  ...stage1HealthPart1Specs,
  ...stage1HealthPart2Specs,
];

export const stage1ConvertersSpecs: CalculatorSpec[] = [...stage1ConvertersPart1Specs];
export const stage1DateEduSpecs: CalculatorSpec[] = [...stage1DateEduPart1Specs];
export const stage1ScienceSpecs: CalculatorSpec[] = [...stage1SciencePart1Specs];
export const stage1HomeTechSpecs: CalculatorSpec[] = [...stage1HomeTechPart1Specs];

export const stage1CalculatorSpecs: CalculatorSpec[] = [
  ...stage1FinanceSpecs,
  ...stage1BizTaxSpecs,
  ...stage1MathSpecs,
  ...stage1StatsSpecs,
  ...stage1GeoSpecs,
  ...stage1HealthSpecs,
  ...stage1ConvertersSpecs,
  ...stage1DateEduSpecs,
  ...stage1ScienceSpecs,
  ...stage1HomeTechSpecs,
];

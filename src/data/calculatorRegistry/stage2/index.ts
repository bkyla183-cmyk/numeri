import type { CalculatorSpec } from '../types';
import { stage2FinanceSpecs } from './financeIndex';
import { stage2BizTaxSpecs } from './bizTaxIndex';
import { stage2MathSpecs } from './mathIndex';
import { stage2StatsSpecs } from './statsIndex';
import { stage2GeoSpecs } from './geoIndex';
import { stage2HealthSpecs } from './healthIndex';
import { stage2ConverterSpecs } from './convertersIndex';
import { stage2DateTimeSpecs } from './dateTimeIndex';
import { stage2EducationSpecs } from './educationIndex';
import { stage2ScienceSpecs } from './scienceIndex';
import { stage2HomeTechSpecs } from './homeTechIndex';

export const stage2CalculatorSpecs: CalculatorSpec[] = [
  ...stage2FinanceSpecs,
  ...stage2BizTaxSpecs,
  ...stage2MathSpecs,
  ...stage2StatsSpecs,
  ...stage2GeoSpecs,
  ...stage2HealthSpecs,
  ...stage2ConverterSpecs,
  ...stage2DateTimeSpecs,
  ...stage2EducationSpecs,
  ...stage2ScienceSpecs,
  ...stage2HomeTechSpecs,
];

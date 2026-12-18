import type { CalculatorSpec } from '../types';
import { stage3FinanceSpecs } from './financeIndex';
import { stage3BizTaxSpecs } from './bizTaxIndex';
import { stage3MathSpecs } from './mathIndex';
import { stage3StatsSpecs } from './statsIndex';
import { stage3GeoSpecs } from './geoIndex';
import { stage3HealthSpecs } from './healthIndex';
import { stage3ScienceSpecs } from './scienceIndex';
import { stage3ConverterSpecs } from './convertersIndex';
import { stage3DateTimeSpecs } from './dateTimeIndex';
import { stage3EducationSpecs } from './educationIndex';
import { stage3HomeTechSpecs } from './homeTechIndex';

export const stage3CalculatorSpecs: CalculatorSpec[] = [
  ...stage3FinanceSpecs,
  ...stage3BizTaxSpecs,
  ...stage3MathSpecs,
  ...stage3StatsSpecs,
  ...stage3GeoSpecs,
  ...stage3HealthSpecs,
  ...stage3ScienceSpecs,
  ...stage3ConverterSpecs,
  ...stage3DateTimeSpecs,
  ...stage3EducationSpecs,
  ...stage3HomeTechSpecs,
];

import type { CalculatorSpec } from '../types';
import { stage4EducationSpecs } from './educationIndex';
import { stage4FinanceSpecs } from './financeIndex';
import { stage4BizTaxSpecs } from './bizTaxIndex';
import { stage4MathSpecs } from './mathIndex';
import { stage4ScienceSpecs } from './scienceIndex';
import { stage4HealthSpecs } from './healthIndex';
import { stage4StatsSpecs } from './statsIndex';
import { stage4ConverterSpecs } from './convertersIndex';
import { stage4HomeTechSpecs } from './homeTechIndex';
import { stage4GeoSpecs } from './geoIndex';
import { stage4DateTimeSpecs } from './dateTimeIndex';

export const stage4CalculatorSpecs: CalculatorSpec[] = [
  ...stage4EducationSpecs,
  ...stage4FinanceSpecs,
  ...stage4BizTaxSpecs,
  ...stage4MathSpecs,
  ...stage4ScienceSpecs,
  ...stage4HealthSpecs,
  ...stage4StatsSpecs,
  ...stage4ConverterSpecs,
  ...stage4HomeTechSpecs,
  ...stage4GeoSpecs,
  ...stage4DateTimeSpecs,
];

import type {
  CalculationResult,
  CalculatorSpec,
  InputDef,
  SecondaryOutput,
} from '../../data/calculatorRegistry/types';
import { calcError, parseNum } from './common';

export interface FactoryInputDef extends InputDef {
  suffix?: string;
}

export interface FormulaComputeOutput {
  primary?: number | string;
  unit?: string;
  label?: string;
  secondary?: SecondaryOutput[];
  primaryValue?: string | number;
  primaryOutput?: string | number;
  primaryUnit?: string;
  primaryLabel?: string;
  secondaryOutputs?: SecondaryOutput[];
  steps?: string[];
  notes?: string;
  error?: string;
}

export interface FormulaSpecConfig {
  slug: string;
  title: string;
  category: string;
  description?: string;
  formulaDisplay: string;
  inputs: FactoryInputDef[];
  compute: (
    nums: Record<string, number>,
    raw: Record<string, any>
  ) => FormulaComputeOutput | CalculationResult;
}

export function makeFormulaSpec(config: FormulaSpecConfig): CalculatorSpec {
  const normalizedInputs: InputDef[] = config.inputs.map(({ suffix, unit, type, ...rest }) => ({
    ...rest,
    type: type ?? (typeof rest.defaultValue === 'number' ? 'number' : 'text'),
    unit: unit ?? suffix,
  }));

  return {
    slug: config.slug,
    title: config.title,
    description: config.description,
    category: config.category,
    formulaDisplay: config.formulaDisplay,
    inputs: normalizedInputs,
    calculate(values: Record<string, any>): CalculationResult {
      const raw: Record<string, any> = {};
      const nums: Record<string, number> = {};

      for (const inp of normalizedInputs) {
        const val = values?.[inp.id] !== undefined ? values[inp.id] : inp.defaultValue;
        raw[inp.id] = val;

        if (inp.type === 'number') {
          const parsed = parseNum(val);
          if (!Number.isFinite(parsed)) {
            return calcError(`Please enter a valid finite number for ${inp.label}.`);
          }
          nums[inp.id] = parsed;
        } else {
          const maybeNum = parseNum(val);
          if (Number.isFinite(maybeNum)) {
            nums[inp.id] = maybeNum;
          }
        }
      }

      try {
        const res: any = config.compute(nums, raw);
        if (res.error || res.isError) {
          return calcError(res.error || res.errorMessage || 'Invalid input values.');
        }
        const primary = res.primary ?? res.primaryValue ?? res.primaryOutput;
        if (
          primary === undefined ||
          primary === null ||
          (typeof primary === 'number' && !Number.isFinite(primary)) ||
          (typeof primary === 'string' &&
            (/\bNaN\b/i.test(primary) || /\bInfinity\b/i.test(primary)))
        ) {
          return calcError('Calculation exceeded finite numeric range; adjust inputs.');
        }

        return {
          primaryValue: primary,
          primaryUnit: res.unit ?? res.primaryUnit ?? '',
          primaryLabel: res.label ?? res.primaryLabel ?? 'Result',
          secondaryOutputs: res.secondary ?? res.secondaryOutputs,
          steps: res.steps,
          formulaUsed: config.formulaDisplay,
          notes: res.notes,
        };
      } catch {
        return calcError('Unable to evaluate inputs within domain limits.');
      }
    },
  };
}

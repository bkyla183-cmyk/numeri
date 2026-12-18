import type {
  CalculationResult,
  CalculatorSpec,
  InputDef,
  InputType,
  SecondaryOutput,
  SelectOption,
} from '../data/calculatorRegistry/types';

export type {
  CalculationResult,
  CalculatorSpec,
  InputDef,
  InputType,
  SecondaryOutput,
  SelectOption,
};

export type CategoryShardId =
  | 'finance-business'
  | 'math-stats-geo'
  | 'health-fitness'
  | 'date-edu'
  | 'science-utilities';

export interface CalculatorTestCase {
  name: string;
  inputs: Record<string, unknown>;
  expectedPrimary: number | string;
  tolerance?: number;
}

export interface EngineExecutionMeta {
  slug: string;
  shard: CategoryShardId;
  executionMs: number;
  formulaUsed: string;
  inputCount: number;
}

export interface EngineExecutionResult extends CalculationResult {
  engineMeta?: EngineExecutionMeta;
}

export interface SpecValidationReport {
  slug: string;
  valid: boolean;
  issues: string[];
  defaultPrimary?: string | number;
}

export interface ExpansionMilestoneStatus {
  targetTotal: number;
  label: string;
  currentCount: number;
  completed: boolean;
  progressPct: number;
}

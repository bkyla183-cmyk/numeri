import {
  CalculatorSpec,
  CategoryShardId,
  EngineExecutionResult,
  SpecValidationReport,
} from './types';
import { calcError, parseNum } from '../data/calculatorRegistry/validation';
import { roundHalfUp, formatFixedHalfUp } from '../utils/decimalRounding';

export const ENGINE_CATEGORY_SHARD_MAP: Record<string, CategoryShardId> = {
  finance: 'finance-business',
  'business-tax': 'finance-business',
  math: 'math-stats-geo',
  geometry: 'math-stats-geo',
  'statistics-probability': 'math-stats-geo',
  'health-fitness': 'health-fitness',
  'date-time': 'date-edu',
  education: 'date-edu',
  science: 'science-utilities',
  'unit-converters': 'science-utilities',
  'home-tech': 'science-utilities',
};

export function getShardForCategory(categorySlug?: string): CategoryShardId {
  if (!categorySlug) return 'math-stats-geo';
  return ENGINE_CATEGORY_SHARD_MAP[categorySlug] ?? 'science-utilities';
}

export function normalizeSpecInputs(
  spec: CalculatorSpec,
  rawInputs: Record<string, unknown>
): Record<string, unknown> {
  const normalized: Record<string, unknown> = {};
  for (const def of spec.inputs) {
    const incoming = rawInputs[def.id];
    if (incoming === undefined) {
      normalized[def.id] = def.defaultValue;
      continue;
    }

    if (def.type === 'select' && Array.isArray(def.options) && def.options.length > 0) {
      normalized[def.id] = String(incoming);
      continue;
    }

    normalized[def.id] = incoming;
  }
  return normalized;
}

function validateInputContract(spec: CalculatorSpec, values: Record<string, unknown>): string | null {
  for (const def of spec.inputs) {
    const value = values[def.id];
    const type = def.type || (typeof def.defaultValue === 'number' ? 'number' : 'text');

    if (type === 'number') {
      const numeric = parseNum(value);
      if (!Number.isFinite(numeric)) return `Enter a valid finite number for ${def.label}.`;
      if (typeof def.min === 'number' && numeric < def.min) {
        return `${def.label} must be at least ${def.min} ${def.unit || ''}.`.trim();
      }
      if (typeof def.max === 'number' && numeric > def.max) {
        return `${def.label} must be no more than ${def.max} ${def.unit || ''}.`.trim();
      }
    }

    if (type === 'select' && Array.isArray(def.options) && def.options.length > 0) {
      const valid = def.options.some((option) => String(option.value) === String(value));
      if (!valid) return `Choose a valid option for ${def.label}.`;
    }
  }
  return null;
}

export function executeCalculatorSpec(
  spec: CalculatorSpec,
  rawInputs: Record<string, unknown>
): EngineExecutionResult {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const safeInputs = normalizeSpecInputs(spec, rawInputs);
  const shard = getShardForCategory(spec.category);
  const inputError = validateInputContract(spec, safeInputs);
  if (inputError) {
    return {
      ...calcError(inputError),
      engineMeta: {
        slug: spec.slug,
        shard,
        executionMs: 0,
        formulaUsed: spec.formulaDisplay || '',
        inputCount: spec.inputs.length,
      },
    };
  }

  try {
    const rawResult = spec.calculate(safeInputs);
    const val = rawResult.primaryOutput ?? rawResult.primaryValue;

    if (
      !rawResult.error &&
      !rawResult.isError &&
      ((typeof val === 'number' && !Number.isFinite(val)) ||
        (typeof val === 'string' && (/\bNaN\b/.test(val) || /\bInfinity\b/.test(val))))
    ) {
      return {
        ...calcError('Computed value exceeded IEEE 754 finite numeric limits. Check divisor or magnitude inputs.'),
        engineMeta: {
          slug: spec.slug,
          shard,
          executionMs: 0,
          formulaUsed: spec.formulaDisplay || '',
          inputCount: spec.inputs.length,
        },
      };
    }

    const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return {
      ...rawResult,
      engineMeta: {
        slug: spec.slug,
        shard,
        executionMs: roundHalfUp(Math.max(0, t1 - t0), 3),
        formulaUsed: rawResult.formulaUsed || spec.formulaDisplay || '',
        inputCount: spec.inputs.length,
      },
    };
  } catch {
    const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return {
      ...calcError('Please enter valid input values within domain limits.'),
      engineMeta: {
        slug: spec.slug,
        shard,
        executionMs: roundHalfUp(Math.max(0, t1 - t0), 3),
        formulaUsed: spec.formulaDisplay || '',
        inputCount: spec.inputs.length,
      },
    };
  }
}

export function auditCalculatorSpec(spec: CalculatorSpec): SpecValidationReport {
  const issues: string[] = [];
  const seenIds = new Set<string>();
  const defaults: Record<string, unknown> = {};

  if (!spec.slug) issues.push('Missing slug');
  if (!Array.isArray(spec.inputs) || spec.inputs.length === 0) {
    issues.push('Spec defines zero inputs');
  }

  for (const inp of spec.inputs) {
    if (seenIds.has(inp.id)) issues.push(`Duplicate input id: ${inp.id}`);
    seenIds.add(inp.id);
    defaults[inp.id] = inp.defaultValue;

    const effectiveType = inp.type || (typeof inp.defaultValue === 'number' ? 'number' : 'text');
    if (effectiveType === 'number') {
      const n = parseNum(inp.defaultValue);
      if (Number.isNaN(n)) issues.push(`${inp.id}: non-finite numeric default`);
      if (typeof inp.min === 'number' && n < inp.min) issues.push(`${inp.id}: default < min`);
      if (typeof inp.max === 'number' && n > inp.max) issues.push(`${inp.id}: default > max`);
      if (inp.step !== undefined && inp.step !== 'any' && Number(inp.step) <= 0) {
        issues.push(`${inp.id}: invalid step (${inp.step})`);
      }
    } else if (effectiveType === 'select' && Array.isArray(inp.options)) {
      const optSet = new Set(inp.options.map((o) => String(o.value)));
      if (!optSet.has(String(inp.defaultValue))) {
        issues.push(`${inp.id}: defaultValue not present in select options`);
      }
    }
  }

  const out = executeCalculatorSpec(spec, defaults);
  const val = out.primaryOutput ?? out.primaryValue;
  if (out.error || out.isError || val === undefined || val === null) {
    issues.push(`Default execution error: ${out.error || out.errorMessage || 'missing output'}`);
  }

  return {
    slug: spec.slug,
    valid: issues.length === 0,
    issues,
    defaultPrimary: val,
  };
}

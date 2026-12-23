import { getAllCalculatorSpecs } from '../src/data/calculatorRegistry/index.ts';
import { executeCalculatorSpec } from '../src/engine/runtime.ts';

const specs = getAllCalculatorSpecs();
const failures: string[] = [];
let probes = 0;
let boundedNumericInputs = 0;
let selectInputs = 0;

function isRejected(result: ReturnType<typeof executeCalculatorSpec>): boolean {
  return Boolean(result.error || result.errorMessage || result.isError);
}

for (const spec of specs) {
  const defaults = Object.fromEntries(spec.inputs.map((input) => [input.id, input.defaultValue]));

  for (const input of spec.inputs) {
    const type = input.type ?? (typeof input.defaultValue === 'number' ? 'number' : 'text');

    if (type === 'number') {
      if (typeof input.min === 'number' && typeof input.max === 'number' && input.min > input.max) {
        failures.push(`${spec.slug}/${input.id}: min exceeds max (${input.min} > ${input.max})`);
        continue;
      }

      if (typeof input.min === 'number') {
        boundedNumericInputs++;
        const raw = { ...defaults, [input.id]: input.min - Math.max(1, Math.abs(input.min) * 0.01) };
        probes++;
        if (!isRejected(executeCalculatorSpec(spec, raw))) {
          failures.push(`${spec.slug}/${input.id}: accepted a value below min=${input.min}`);
        }
      }

      if (typeof input.max === 'number') {
        boundedNumericInputs++;
        const raw = { ...defaults, [input.id]: input.max + Math.max(1, Math.abs(input.max) * 0.01) };
        probes++;
        if (!isRejected(executeCalculatorSpec(spec, raw))) {
          failures.push(`${spec.slug}/${input.id}: accepted a value above max=${input.max}`);
        }
      }

      for (const invalid of [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
        probes++;
        if (!isRejected(executeCalculatorSpec(spec, { ...defaults, [input.id]: invalid }))) {
          failures.push(`${spec.slug}/${input.id}: accepted non-finite numeric input ${String(invalid)}`);
        }
      }
    }

    if (type === 'select' && Array.isArray(input.options) && input.options.length > 0) {
      selectInputs++;
      probes++;
      if (!isRejected(executeCalculatorSpec(spec, { ...defaults, [input.id]: '__numeriq_invalid_option__' }))) {
        failures.push(`${spec.slug}/${input.id}: accepted an option outside its declared choices`);
      }
    }
  }
}

console.log('NUMERIQ INPUT CONTRACT BOUNDARY AUDIT');
console.log(`Specs checked: ${specs.length}`);
console.log(`Bounded numeric input definitions: ${boundedNumericInputs}`);
console.log(`Select input definitions: ${selectInputs}`);
console.log(`Boundary probes executed: ${probes}`);
console.log(`Failures: ${failures.length}`);

if (failures.length > 0) {
  for (const failure of failures.slice(0, 100)) console.error('FAIL:', failure);
  if (failures.length > 100) console.error(`...and ${failures.length - 100} additional failures`);
  process.exitCode = 1;
} else {
  console.log('PASS: every declared numeric boundary, non-finite numeric value, and select contract is enforced.');
}

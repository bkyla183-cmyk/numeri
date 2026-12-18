import type { CalculatorSpec } from './types';

const number = (value: unknown): number => {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && value.trim() !== '') return Number(value);
  return Number.NaN;
};
const finite = (...values: number[]) => values.every(Number.isFinite);
const rounded = (value: number, places = 6) => Number(value.toFixed(places));
const fail = (error: string) => ({ primaryValue: 'Invalid input', primaryUnit: '', primaryLabel: 'Input error', isError: true, error, errorMessage: error });

export const launch1000MathSpecs: CalculatorSpec[] = [
  {
    slug: 'geometric-mean-calculator',
    title: 'Geometric Mean Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'GM = (x₁ × x₂ × … × xₙ)^(1/n) = exp(Σln(xᵢ)/n), for xᵢ > 0',
    inputs: [
      { id: 'values', label: 'Positive values (comma-separated)', type: 'text', defaultValue: '2, 8, 32', placeholder: 'Example: 2, 8, 32', helpText: 'Enter at least two positive finite values separated by commas.' },
    ],
    calculate: (v) => {
      const raw = String(v.values ?? '');
      const tokens = raw.split(',').map((x) => x.trim());
      if (tokens.length < 2 || tokens.some((x) => x === '')) return fail('Enter at least two comma-separated positive numbers.');
      const xs = tokens.map(Number);
      if (!finite(...xs)) return fail('Every value must be a finite number.');
      if (xs.some((x) => x <= 0)) return fail('The geometric mean requires every value to be greater than zero.');
      const meanLog = xs.reduce((sum, x) => sum + Math.log(x), 0) / xs.length;
      const gm = Math.exp(meanLog);
      if (!Number.isFinite(gm)) return fail('The result is outside the supported numeric range.');
      return {
        primaryValue: rounded(gm), primaryUnit: '', primaryLabel: 'Geometric mean',
        secondaryOutputs: [
          { label: 'Number of observations', value: xs.length },
          { label: 'Arithmetic mean (comparison)', value: rounded(xs.reduce((a, b) => a + b, 0) / xs.length) },
          { label: 'Minimum / maximum', value: `${Math.min(...xs)} / ${Math.max(...xs)}` },
        ],
        steps: [`Count the observations: n = ${xs.length}.`, `Compute the mean of natural logs: Σln(xᵢ)/n = ${rounded(meanLog, 8)}.`, `Exponentiate: exp(${rounded(meanLog, 8)}) = ${rounded(gm)}.`],
        formulaUsed: 'GM = exp((ln x₁ + … + ln xₙ) / n)',
      };
    },
  },
  {
    slug: 'harmonic-mean-calculator',
    title: 'Harmonic Mean Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'HM = n / (1/x₁ + 1/x₂ + … + 1/xₙ), for xᵢ > 0',
    inputs: [
      { id: 'values', label: 'Positive rates or values (comma-separated)', type: 'text', defaultValue: '30, 60', placeholder: 'Example: 30, 60', helpText: 'Use positive values measured on a comparable scale; enter at least two.' },
    ],
    calculate: (v) => {
      const tokens = String(v.values ?? '').split(',').map((x) => x.trim());
      if (tokens.length < 2 || tokens.some((x) => x === '')) return fail('Enter at least two comma-separated positive numbers.');
      const xs = tokens.map(Number);
      if (!finite(...xs)) return fail('Every value must be a finite number.');
      if (xs.some((x) => x <= 0)) return fail('The harmonic mean is defined here only for strictly positive values.');
      const reciprocalSum = xs.reduce((sum, x) => sum + 1 / x, 0);
      const hm = xs.length / reciprocalSum;
      if (!Number.isFinite(hm) || hm <= 0) return fail('The result is outside the supported numeric range.');
      return {
        primaryValue: rounded(hm), primaryLabel: 'Harmonic mean',
        secondaryOutputs: [
          { label: 'Number of observations', value: xs.length },
          { label: 'Reciprocal sum', value: rounded(reciprocalSum, 8) },
          { label: 'Minimum / maximum', value: `${Math.min(...xs)} / ${Math.max(...xs)}` },
        ],
        steps: [`Count the values: n = ${xs.length}.`, `Sum reciprocals: Σ(1/xᵢ) = ${rounded(reciprocalSum, 8)}.`, `Divide count by reciprocal sum: ${xs.length} ÷ ${rounded(reciprocalSum, 8)} = ${rounded(hm)}.`],
        formulaUsed: 'HM = n / Σ(1/xᵢ)',
      };
    },
  },
  {
    slug: 'aspect-ratio-calculator',
    title: 'Aspect Ratio Calculator',
    category: 'math',
    formulaDisplay: 'Aspect ratio = width : height; ratio value = width / height; diagonal = √(width² + height²)',
    inputs: [
      { id: 'width', label: 'Width', type: 'number', defaultValue: 1920, min: 0.000001, max: 1000000000, step: 'any' },
      { id: 'height', label: 'Height', type: 'number', defaultValue: 1080, min: 0.000001, max: 1000000000, step: 'any' },
    ],
    calculate: (v) => {
      const w = number(v.width), h = number(v.height);
      if (!finite(w, h) || w <= 0 || h <= 0) return fail('Width and height must both be finite numbers greater than zero.');
      if (w > 1e9 || h > 1e9) return fail('Width and height must not exceed 1,000,000,000 units.');
      const ratio = w / h, diagonal = Math.hypot(w, h);
      const scale = Math.min(w, h);
      const a = w / scale, b = h / scale;
      return {
        primaryValue: `${rounded(a, 4)} : ${rounded(b, 4)}`, primaryLabel: 'Normalized aspect ratio',
        secondaryOutputs: [
          { label: 'Width ÷ height', value: rounded(ratio, 8) },
          { label: 'Diagonal', value: rounded(diagonal, 4), unit: 'same unit as dimensions' },
          { label: 'Orientation', value: w > h ? 'Landscape' : w < h ? 'Portrait' : 'Square' },
        ],
        steps: [`Divide both dimensions by the smaller dimension (${scale}).`, `Width ratio = ${w} ÷ ${scale} = ${rounded(a, 4)}.`, `Height ratio = ${h} ÷ ${scale} = ${rounded(b, 4)}.`, `Diagonal = √(${w}² + ${h}²) = ${rounded(diagonal, 4)}.`],
        formulaUsed: 'w:h; decimal ratio = w/h; diagonal = √(w²+h²)',
        notes: 'The ratio is scale-independent. Keep the same units for width and height; the diagonal uses that same unit.',
      };
    },
  },
  {
    slug: 'fuel-cost-calculator',
    title: 'Fuel Cost Calculator',
    category: 'home-tech',
    formulaDisplay: 'Fuel used (L) = distance (km) × consumption (L/100 km) ÷ 100; cost = fuel used × price per litre',
    inputs: [
      { id: 'distance', label: 'Trip distance', type: 'number', defaultValue: 350, min: 0, max: 10000000, step: 'any', unit: 'km' },
      { id: 'consumption', label: 'Vehicle fuel consumption', type: 'number', defaultValue: 7.5, min: 0.01, max: 100, step: 'any', unit: 'L/100 km' },
      { id: 'price', label: 'Fuel price', type: 'number', defaultValue: 2.15, min: 0, max: 1000000, step: 'any', unit: 'per litre' },
      { id: 'currency', label: 'Currency label (optional)', type: 'text', defaultValue: 'SAR', placeholder: 'e.g. SAR, USD, EUR' },
    ],
    calculate: (v) => {
      const d = number(v.distance), c = number(v.consumption), p = number(v.price);
      if (!finite(d, c, p) || d < 0 || c <= 0 || p < 0) return fail('Enter a non-negative distance and price, and a positive fuel-consumption rate.');
      if (d > 1e7 || c > 100 || p > 1e6) return fail('One or more values exceed the supported input limits.');
      const litres = d * c / 100, cost = litres * p;
      if (!finite(litres, cost)) return fail('The result is outside the supported numeric range.');
      const currency = String(v.currency ?? 'currency').trim().slice(0, 8) || 'currency';
      return {
        primaryValue: rounded(cost, 2), primaryUnit: currency, primaryLabel: 'Estimated trip fuel cost',
        secondaryOutputs: [
          { label: 'Fuel required', value: rounded(litres, 3), unit: 'L' },
          { label: 'Distance', value: rounded(d, 2), unit: 'km' },
          { label: 'Cost per 100 km', value: rounded(c * p, 2), unit: currency },
        ],
        steps: [`Fuel required = ${d} × ${c} ÷ 100 = ${rounded(litres, 3)} L.`, `Trip fuel cost = ${rounded(litres, 3)} × ${p} = ${rounded(cost, 2)} ${currency}.`],
        formulaUsed: 'Cost = (distance × L/100 km ÷ 100) × price per litre',
        notes: 'Estimate only: actual consumption varies with traffic, speed, load, terrain, vehicle condition, and fuel-price changes. Tolls and maintenance are excluded.',
      };
    },
  },
  {
    slug: 'relative-error-calculator',
    title: 'Relative Error Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'Absolute error = |measured − reference|; relative error = absolute error / |reference|; percent error = relative error × 100%',
    inputs: [
      { id: 'measured', label: 'Measured or observed value', type: 'number', defaultValue: 9.8, step: 'any' },
      { id: 'reference', label: 'Reference or accepted value', type: 'number', defaultValue: 10, step: 'any' },
    ],
    calculate: (v) => {
      const m = number(v.measured), r = number(v.reference);
      if (!finite(m, r)) return fail('Enter finite numeric values for both measured and reference values.');
      if (r === 0) return fail('The reference value cannot be zero because relative error would be undefined.');
      const signed = m - r, absolute = Math.abs(signed), relative = absolute / Math.abs(r), percent = relative * 100;
      if (!finite(absolute, relative, percent)) return fail('The result is outside the supported numeric range.');
      return {
        primaryValue: rounded(percent, 6), primaryUnit: '%', primaryLabel: 'Absolute percent error',
        secondaryOutputs: [
          { label: 'Absolute error', value: rounded(absolute, 8) },
          { label: 'Relative error', value: rounded(relative, 8) },
          { label: 'Signed difference (measured − reference)', value: rounded(signed, 8) },
          { label: 'Direction', value: signed > 0 ? 'Measured value is higher' : signed < 0 ? 'Measured value is lower' : 'Exact match' },
        ],
        steps: [`Signed difference = ${m} − ${r} = ${rounded(signed, 8)}.`, `Absolute error = |${rounded(signed, 8)}| = ${rounded(absolute, 8)}.`, `Relative error = ${rounded(absolute, 8)} ÷ |${r}| = ${rounded(relative, 8)}.`, `Percent error = ${rounded(relative, 8)} × 100 = ${rounded(percent, 6)}%.`],
        formulaUsed: '|measured − reference| / |reference| × 100%',
        notes: 'This is absolute percent error relative to the supplied reference value. It is not the same as percent difference between two peer measurements.',
      };
    },
  },
];

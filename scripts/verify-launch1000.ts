import { launch1000MathSpecs } from '../src/data/calculatorRegistry/launch1000MathSpecs.ts';

const specs = new Map(launch1000MathSpecs.map((spec) => [spec.slug, spec]));
const cases: Array<{slug:string; values:Record<string,unknown>; expected:unknown; label:string}> = [
  { slug:'geometric-mean-calculator', values:{values:'2, 8, 32'}, expected:8, label:'geometric mean benchmark' },
  { slug:'harmonic-mean-calculator', values:{values:'30, 60'}, expected:40, label:'harmonic mean equal-distance speed benchmark' },
  { slug:'aspect-ratio-calculator', values:{width:1920,height:1080}, expected:'1.7778 : 1', label:'16:9 aspect ratio benchmark' },
  { slug:'fuel-cost-calculator', values:{distance:350,consumption:7.5,price:2.15,currency:'SAR'}, expected:56.44, label:'metric trip fuel cost benchmark' },
  { slug:'relative-error-calculator', values:{measured:9.8,reference:10}, expected:2, label:'relative percent error benchmark' },
];
let failures = 0;
for (const item of cases) {
  const spec = specs.get(item.slug);
  if (!spec) { console.error('FAIL missing spec:', item.slug); failures++; continue; }
  const result = spec.calculate(item.values);
  const actual = item.slug === 'aspect-ratio-calculator' ? result.primaryValue : Number(result.primaryValue);
  if (result.isError || actual !== item.expected) {
    console.error('FAIL', item.label, { expected:item.expected, actual, error:result.error });
    failures++;
  } else console.log('PASS', item.label, actual);
}
const invalidCases = [
  ['geometric-mean-calculator',{values:'2, 0, 8'}],
  ['harmonic-mean-calculator',{values:'10, -2'}],
  ['aspect-ratio-calculator',{width:1920,height:0}],
  ['fuel-cost-calculator',{distance:100,consumption:0,price:2}],
  ['relative-error-calculator',{measured:4,reference:0}],
] as const;
for (const [slug, values] of invalidCases) {
  const result = specs.get(slug)!.calculate(values as Record<string,unknown>);
  if (!result.isError || !result.error) { console.error('FAIL invalid boundary:',slug,result); failures++; }
  else console.log('PASS invalid boundary:',slug);
}
if (failures) process.exit(1);
console.log('Launch-1000 formula regression checks passed.');

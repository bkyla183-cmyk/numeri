import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

interface UnitDef {
  value: string;
  label: string;
  factorToBase: number;
  short: string;
}

export function makeLinearUnitSpec(cfg: {
  slug: string;
  title: string;
  formulaDisplay: string;
  defaultValue: number;
  min?: number;
  max?: number;
  step?: number;
  inputLabel: string;
  units: UnitDef[];
}): CalculatorSpec {
  const first = cfg.units[0];
  const map = new Map(cfg.units.map((u) => [u.value, u]));
  return makeFormulaSpec({
    slug: cfg.slug,
    title: cfg.title,
    category: 'unit-converters',
    formulaDisplay: cfg.formulaDisplay,
    inputs: [
      {
        id: 'amount',
        label: cfg.inputLabel,
        type: 'number',
        unit: first.short,
        defaultValue: cfg.defaultValue,
        min: cfg.min ?? 0,
        max: cfg.max ?? 1e12,
        step: cfg.step ?? 1,
      },
      {
        id: 'fromUnit',
        label: 'Source Unit',
        type: 'select',
        defaultValue: first.value,
        options: cfg.units.map((u) => ({ value: u.value, label: u.label })),
      },
      {
        id: 'toUnit',
        label: 'Target Unit',
        type: 'select',
        defaultValue: (cfg.units[1] ?? first).value,
        options: cfg.units.map((u) => ({ value: u.value, label: u.label })),
      },
    ],
    compute: (n, raw) => {
      const from = map.get(String(raw.fromUnit)) ?? first;
      const to = map.get(String(raw.toUnit)) ?? (cfg.units[1] ?? first);
      const baseVal = n.amount * from.factorToBase;
      const outVal = baseVal / to.factorToBase;
      const secondary = cfg.units.slice(0, 6).map((u) => ({
        label: u.label,
        value: `${fmtNum(baseVal / u.factorToBase, 6)} ${u.short}`,
      }));
      return {
        primary: `${fmtNum(outVal, 6)} ${to.short}`,
        unit: to.label,
        label: `${fmtNum(n.amount, 6)} ${from.short} = ${fmtNum(outVal, 6)} ${to.short}`,
        secondary,
      };
    },
  });
}

export const stage4ConvertersPart1Specs: CalculatorSpec[] = [];

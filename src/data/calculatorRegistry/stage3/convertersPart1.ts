import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

function makeUnitConvSpec(cfg: {
  slug: string;
  title: string;
  formulaDisplay: string;
  defaultValue: number;
  units: { id: string; label: string; toBase: number }[];
  notes?: string;
}): CalculatorSpec {
  const unitMap = new Map(cfg.units.map((u) => [u.id, u]));
  return makeFormulaSpec({
    slug: cfg.slug,
    title: cfg.title,
    category: 'unit-converters',
    formulaDisplay: cfg.formulaDisplay,
    inputs: [
      { id: 'val', label: 'Quantity to Convert', type: 'number', defaultValue: cfg.defaultValue, min: -1e12, max: 1e12, step: 1 },
      { id: 'fromUnit', label: 'Source Unit', type: 'select', defaultValue: cfg.units[0].id, options: cfg.units.map((u) => ({ label: u.label, value: u.id })) },
      { id: 'toUnit', label: 'Target Unit', type: 'select', defaultValue: cfg.units[1].id, options: cfg.units.map((u) => ({ label: u.label, value: u.id })) },
    ],
    compute: (n, raw) => {
      const from = unitMap.get(String(raw.fromUnit)) ?? cfg.units[0];
      const to = unitMap.get(String(raw.toUnit)) ?? cfg.units[1];
      const baseVal = n.val * from.toBase;
      const outVal = baseVal / to.toBase;
      const others = cfg.units
        .filter((u) => u.id !== to.id)
        .slice(0, 2)
        .map((u) => ({ label: u.label, value: fmtNum(baseVal / u.toBase, 6) }));
      return {
        primary: fmtNum(outVal, 6),
        unit: to.label,
        label: `${fmtNum(n.val, 4)} ${from.label} = ${fmtNum(outVal, 6)} ${to.label}`,
        secondary: others,
        notes: cfg.notes,
      };
    },
  });
}

export const stage3ConvertersPart1Specs: CalculatorSpec[] = [];

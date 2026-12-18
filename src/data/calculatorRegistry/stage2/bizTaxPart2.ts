import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr, normalCdf } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2BizTaxPart2Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'littles-law-wip-throughput-lead-time-calculator',
    title: "Little's Law WIP Inventory, Cycle Lead Time & Throughput Calculator",
    category: 'business-tax',
    formulaDisplay: 'WIP (L) = Throughput (λ) × Lead Time (W)',
    inputs: [
      { id: 'throughput', label: 'Process Throughput Rate (units / day)', type: 'number', unit: 'units/d', defaultValue: 180, min: 0.1, max: 1e7, step: 5 },
      { id: 'leadDays', label: 'Average Production Lead Time (days)', type: 'number', unit: 'days', defaultValue: 6.5, min: 0.1, max: 1000, step: 0.5 },
      { id: 'unitValue', label: 'Average Unit WIP Cost ($)', type: 'number', prefix: '$', defaultValue: 42, min: 0.1, max: 1e6, step: 2 },
    ],
    compute: (n) => {
      if (n.throughput <= 0 || n.leadDays <= 0) return { primary: 0, unit: '', label: '', error: 'Positive throughput and lead time required.' };
      const wipUnits = n.throughput * n.leadDays;
      const wipCash = wipUnits * n.unitValue;
      return {
        primary: fmtStr(wipUnits, 1),
        unit: 'Units in WIP Queue',
        label: "Steady-State Work-in-Process Inventory (Little's Law)",
        secondary: [
          { label: 'Working Capital Tied Up in WIP', value: `$${fmtStr(wipCash, 0)}` },
          { label: 'WIP Saved per 1-Day Lead Reduction', value: `${fmtStr(n.throughput, 0)} units ($${fmtStr(n.throughput * n.unitValue, 0)})` },
        ],
        steps: [`${n.throughput} units/day × ${n.leadDays} days = ${fmtStr(wipUnits, 1)} units ($${fmtStr(wipCash, 0)}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'injection-molding-clamp-tonnage-shot-weight-calculator',
    title: 'Plastic Injection Molding Clamp Tonnage & Machine Sizing Calculator',
    category: 'business-tax',
    formulaDisplay: 'Required Clamp Tons = Projected Part+Runner Area (in²) × Cavity Pressure (tons/in²) × Safety',
    inputs: [
      { id: 'projAreaIn2', label: 'Total Projected Area of Cavities + Runners (in²)', type: 'number', unit: 'in²', defaultValue: 42, min: 0.5, max: 5000, step: 2 },
      { id: 'resinTonIn2', label: 'Resin Melt Pressure Factor (tons/in²)', type: 'select', defaultValue: '3.0', options: [{ label: 'PP / HDPE / LDPE (2.0–2.5 t/in²)', value: '2.25' }, { label: 'ABS / HIPS / Acetal (3.0 t/in²)', value: '3.0' }, { label: 'Polycarbonate / Nylon / Glass-Filled (4.5 t/in²)', value: '4.5' }] },
      { id: 'safetyPct', label: 'Tonnage Safety Margin (%)', type: 'number', suffix: '%', defaultValue: 15, min: 0, max: 50, step: 5 },
    ],
    compute: (n, raw) => {
      if (n.projAreaIn2 <= 0) return { primary: 0, unit: '', label: '', error: 'Projected area must be > 0.' };
      const factor = Number(raw.resinTonIn2) || 3.0;
      const rawTons = n.projAreaIn2 * factor;
      const recTons = rawTons * (1 + n.safetyPct / 100);
      return {
        primary: fmtStr(recTons, 1),
        unit: 'US Tons Clamp Force',
        label: 'Recommended Injection Molding Press Tonnage',
        secondary: [
          { label: 'Minimum Theoretical Clamp Force', value: `${fmtStr(rawTons, 1)} US tons (${fmtStr(rawTons * 8.896, 0)} kN)` },
          { label: 'Metric Equivalent Tonnage', value: `${fmtStr(recTons * 0.9072, 1)} metric tonnes` },
        ],
        steps: [`${n.projAreaIn2} in² × ${factor} t/in² × ${1 + n.safetyPct / 100} = ${fmtStr(recTons, 1)} US tons.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'air-freight-chargeable-vs-actual-weight-cost-calculator',
    title: 'Air Freight Chargeable Weight (167 kg/m³ IATA Ratio) & Cost Calculator',
    category: 'business-tax',
    formulaDisplay: 'Volumetric Weight = Total CBM × 166.67 kg; Chargeable = max(Actual kg, Volumetric kg)',
    inputs: [
      { id: 'actualKg', label: 'Actual Scale Gross Weight (kg)', type: 'number', unit: 'kg', defaultValue: 420, min: 1, max: 100000, step: 10 },
      { id: 'cbm', label: 'Total Shipment Volume (m³ / CBM)', type: 'number', unit: 'm³', defaultValue: 3.4, min: 0.01, max: 1000, step: 0.1 },
      { id: 'ratePerKg', label: 'All-In Air Freight Rate ($ / kg)', type: 'number', prefix: '$', defaultValue: 4.85, min: 0.25, max: 50, step: 0.1 },
    ],
    compute: (n) => {
      if (n.actualKg <= 0 || n.cbm <= 0) return { primary: 0, unit: '', label: '', error: 'Weight and CBM must be > 0.' };
      const volKg = n.cbm * (1000 / 6);
      const chgKg = Math.max(n.actualKg, volKg);
      const totalCost = chgKg * n.ratePerKg;
      return {
        primary: fmtStr(chgKg, 1),
        unit: 'kg Chargeable Weight',
        label: volKg > n.actualKg ? 'Billed on Dimensional Volumetric Weight (1:6000)' : 'Billed on Actual Scale Weight',
        secondary: [
          { label: 'Total Estimated Air Freight Cost', value: `$${fmtStr(totalCost, 2)}` },
          { label: 'Volumetric vs Actual Weight', value: `${fmtNum(volKg, 1)} kg vol vs ${n.actualKg} kg actual` },
        ],
        steps: [`max(${n.actualKg} kg, ${n.cbm} m³ × 166.67 = ${fmtNum(volKg, 1)} kg) × $${n.ratePerKg} = $${fmtStr(totalCost, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'bakers-percentage-commercial-dough-scaling-calculator',
    title: "Commercial Bakery Baker's Percentage & Total Dough Weight Scaling Calculator",
    category: 'business-tax',
    formulaDisplay: 'Ingredient Weight = Total Dough Weight × (Ingredient% / Sum of All Baker %)',
    inputs: [
      { id: 'targetDoughKg', label: 'Total Target Batch Dough Weight (kg)', type: 'number', unit: 'kg', defaultValue: 50, min: 0.5, max: 50000, step: 5 },
      { id: 'hydrationPct', label: 'Water Hydration (% of Flour = 100%)', type: 'number', suffix: '%', defaultValue: 72, min: 30, max: 120, step: 1 },
      { id: 'saltPct', label: 'Salt Percentage (%)', type: 'number', suffix: '%', defaultValue: 2.1, min: 0.5, max: 5, step: 0.1 },
      { id: 'levainYeastPct', label: 'Yeast / Levain Inoculation (%)', type: 'number', suffix: '%', defaultValue: 18, min: 0.2, max: 60, step: 1 },
    ],
    compute: (n) => {
      if (n.targetDoughKg <= 0) return { primary: 0, unit: '', label: '', error: 'Batch weight must be > 0.' };
      const totalPct = 100 + n.hydrationPct + n.saltPct + n.levainYeastPct;
      const flourKg = n.targetDoughKg * (100 / totalPct);
      const waterKg = flourKg * (n.hydrationPct / 100);
      const saltG = flourKg * (n.saltPct / 100) * 1000;
      const yeastKg = flourKg * (n.levainYeastPct / 100);
      return {
        primary: fmtNum(flourKg, 2),
        unit: 'kg Base Flour (100%)',
        label: `Scaled Batch Formula (${fmtNum(totalPct, 1)}% Total Baker's %)`,
        secondary: [
          { label: 'Water & Levain/Yeast Weights', value: `${fmtNum(waterKg, 2)} kg water / ${fmtNum(yeastKg, 2)} kg starter` },
          { label: 'Exact Salt Weight', value: `${fmtStr(saltG, 0)} grams` },
        ],
        steps: [`${n.targetDoughKg} kg ÷ ${fmtNum(totalPct / 100, 3)} = ${fmtNum(flourKg, 2)} kg flour.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'solar-commercial-ppa-offtake-lcoe-savings-calculator',
    title: 'Commercial Rooftop Solar PPA Offtake Rate vs. Utility Tariff Savings Calculator',
    category: 'business-tax',
    formulaDisplay: 'Year-1 Savings = Annual kWh × (Utility Tariff − Solar PPA Rate); Compare 15-Yr Escalation',
    inputs: [
      { id: 'annualKwh', label: 'Annual Facility Solar Generation (kWh)', type: 'number', unit: 'kWh', defaultValue: 650000, min: 5000, max: 1e8, step: 10000 },
      { id: 'gridRate', label: 'Current Utility Blended Rate ($/kWh)', type: 'number', prefix: '$', defaultValue: 0.165, min: 0.03, max: 1, step: 0.005 },
      { id: 'ppaRate', label: 'Solar PPA Year-1 Offtake Rate ($/kWh)', type: 'number', prefix: '$', defaultValue: 0.105, min: 0.02, max: 0.8, step: 0.005 },
      { id: 'gridEscPct', label: 'Expected Utility Tariff Escalation (%/yr)', type: 'number', suffix: '%', defaultValue: 3.5, min: 0, max: 12, step: 0.5 },
      { id: 'ppaEscPct', label: 'Contractual PPA Escalator (%/yr)', type: 'number', suffix: '%', defaultValue: 1.5, min: 0, max: 6, step: 0.5 },
    ],
    compute: (n) => {
      if (n.annualKwh <= 0) return { primary: 0, unit: '', label: '', error: 'Annual kWh must be > 0.' };
      const yr1Save = n.annualKwh * (n.gridRate - n.ppaRate);
      let cumSave15 = 0;
      for (let t = 0; t < 15; t++) {
        const g = n.gridRate * Math.pow(1 + n.gridEscPct / 100, t);
        const p = n.ppaRate * Math.pow(1 + n.ppaEscPct / 100, t);
        cumSave15 += n.annualKwh * Math.pow(0.995, t) * (g - p);
      }
      return {
        primary: fmtStr(yr1Save, 0),
        unit: 'USD Year-1 Energy Saved',
        label: 'Immediate Year-1 Zero-CapEx Solar PPA Bill Reduction',
        secondary: [
          { label: '15-Year Cumulative Discounted OpEx Saved', value: `$${fmtStr(cumSave15, 0)}` },
          { label: 'Day-1 Rate Discount vs Utility Grid', value: `${fmtNum(((n.gridRate - n.ppaRate) / n.gridRate) * 100, 1)}%` },
        ],
        steps: [`${fmtStr(n.annualKwh, 0)} kWh × ($${n.gridRate} − $${n.ppaRate}) = $${fmtStr(yr1Save, 0)}/yr ($${fmtStr(cumSave15, 0)} over 15y).`],
      };
    },
  })
];

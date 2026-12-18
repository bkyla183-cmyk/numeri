import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1HomeTechSpecs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'rebar-steel-slab-weight-spacing-calculator',
    title: 'Concrete Slab Rebar Grid Length & Steel Weight Estimator',
    category: 'home-tech',
    formulaDisplay: 'Bars_L = ⌊W/s⌋ + 1;  Total Length = Bars_L·L + Bars_W·W',
    inputs: [
      { id: 'lengthFt', label: 'Slab Length', type: 'number', unit: 'ft', defaultValue: 24, min: 1, max: 1000, step: 1 },
      { id: 'widthFt', label: 'Slab Width', type: 'number', unit: 'ft', defaultValue: 20, min: 1, max: 1000, step: 1 },
      { id: 'spacingIn', label: 'Grid Spacing On-Center', type: 'number', unit: 'in', defaultValue: 16, min: 4, max: 48, step: 2 },
      {
        id: 'barSize',
        label: 'Rebar Grade Size',
        type: 'select',
        defaultValue: '0.668',
        options: [
          { value: '0.376', label: '#3 Rebar (3/8" — 0.376 lb/ft)' },
          { value: '0.668', label: '#4 Rebar (1/2" — 0.668 lb/ft)' },
          { value: '1.043', label: '#5 Rebar (5/8" — 1.043 lb/ft)' },
        ],
      },
    ],
    compute: (n) => {
      if (n.lengthFt <= 0 || n.widthFt <= 0 || n.spacingIn <= 0) return { primary: 0, unit: '', label: '', error: 'Dimensions and spacing must be > 0.' };
      const sFt = n.spacingIn / 12;
      const barsAlongLen = Math.floor((n.widthFt - 0.5) / sFt) + 1;
      const barsAlongWid = Math.floor((n.lengthFt - 0.5) / sFt) + 1;
      const totalFt = (barsAlongLen * n.lengthFt + barsAlongWid * n.widthFt) * 1.1;
      const sticks20 = Math.ceil(totalFt / 20);
      const lbs = totalFt * n.barSize;
      return {
        primary: sticks20,
        unit: 'sticks (20-ft w/ 10% lap)',
        label: '20-Foot Rebar Sticks Needed',
        secondary: [
          { label: 'Total Linear Footage', value: `${fmtNum(totalFt, 0)} ft` },
          { label: 'Estimated Steel Weight', value: `${fmtNum(lbs, 0)} lb` },
        ],
        steps: [`${barsAlongLen}×${n.lengthFt}ft + ${barsAlongWid}×${n.widthFt}ft + 10% lap = ${fmtNum(totalFt, 0)} ft (${sticks20} sticks).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'electrical-subpanel-feeder-ampacity-calculator',
    title: 'Electrical Subpanel 80% Continuous Load Capacity & Wire Margin',
    category: 'home-tech',
    formulaDisplay: 'Max Continuous Load = 0.80 × Breaker Amps;  Watts = V × I_cont',
    inputs: [
      { id: 'breakerAmps', label: 'Feeder Breaker Rating', type: 'number', unit: 'A', defaultValue: 100, min: 15, max: 400, step: 10 },
      { id: 'voltage', label: 'Split-Phase Supply Voltage', type: 'number', unit: 'V', defaultValue: 240, min: 110, max: 480, step: 10 },
      { id: 'plannedWatts', label: 'Planned Connected Load', type: 'number', unit: 'W', defaultValue: 14500, min: 0, max: 200000, step: 500 },
    ],
    compute: (n) => {
      if (n.breakerAmps <= 0 || n.voltage <= 0 || n.plannedWatts < 0) return { primary: 0, unit: '', label: '', error: 'Invalid breaker or voltage.' };
      const contAmps = n.breakerAmps * 0.8;
      const contWatts = contAmps * n.voltage;
      const drawAmps = n.plannedWatts / n.voltage;
      const utilPct = (drawAmps / contAmps) * 100;
      return {
        primary: fmtNum(contWatts, 0),
        unit: 'W continuous limit (80% NEC)',
        label: 'Safe Continuous Subpanel Wattage',
        secondary: [
          { label: 'Planned Current Draw', value: `${fmtNum(drawAmps, 1)} A / ${contAmps} A max` },
          { label: 'Continuous Capacity Used', value: `${fmtNum(utilPct, 1)}%` },
        ],
        steps: [`80% × ${n.breakerAmps}A × ${n.voltage}V = ${fmtStr(contWatts, 0)} W.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'ductwork-cfm-air-velocity-friction-sizing-calculator',
    title: 'HVAC Round Duct Velocity, CFM Capacity & Friction Calculator',
    category: 'home-tech',
    formulaDisplay: 'Area = π(D/24)² ft²;  Velocity (FPM) = CFM / Area',
    inputs: [
      { id: 'cfm', label: 'Target Airflow', type: 'number', unit: 'CFM', defaultValue: 400, min: 10, max: 50000, step: 25 },
      { id: 'ductIn', label: 'Round Duct Diameter', type: 'number', unit: 'in', defaultValue: 10, min: 3, max: 60, step: 1 },
    ],
    compute: (n) => {
      if (n.cfm <= 0 || n.ductIn <= 0) return { primary: 0, unit: '', label: '', error: 'CFM and duct diameter must be > 0.' };
      const areaSqFt = Math.PI * Math.pow(n.ductIn / 24, 2);
      const fpm = n.cfm / areaSqFt;
      const equivRectSide = Math.sqrt(areaSqFt) * 12;
      return {
        primary: fmtNum(fpm, 0),
        unit: 'FPM air velocity',
        label: 'Air Velocity in Duct',
        secondary: [
          { label: 'Noise Classification', value: fpm <= 750 ? 'Quiet Trunk/Branch (≤750 FPM)' : fpm <= 950 ? 'Moderate Velocity' : 'High Noise Risk (>950 FPM)' },
          { label: 'Cross-Section Area', value: `${fmtNum(areaSqFt * 144, 1)} in² (≈${fmtNum(equivRectSide, 1)}" sq)` },
        ],
        steps: [`${n.cfm} CFM ÷ ${fmtNum(areaSqFt, 4)} ft² = ${fmtNum(fpm, 0)} FPM.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'paver-patio-sand-gravel-base-tonnage-calculator',
    title: 'Paver Patio Block Count, Bedding Sand & Gravel Base Calculator',
    category: 'home-tech',
    formulaDisplay: 'Base = Area × Depth_Base;  Pavers = (Area / Paver_Area) × (1 + Waste%)',
    inputs: [
      { id: 'areaSqFt', label: 'Patio Footprint Area', type: 'number', unit: 'sq ft', defaultValue: 320, min: 10, max: 50000, step: 20 },
      { id: 'baseIn', label: 'Compacted Gravel Base Depth', type: 'number', unit: 'in', defaultValue: 4, min: 1, max: 18, step: 1 },
      { id: 'sandIn', label: 'Bedding Sand Depth', type: 'number', unit: 'in', defaultValue: 1, min: 0.5, max: 3, step: 0.5 },
      { id: 'wastePct', label: 'Edge Cut Waste Allowance', type: 'number', unit: '%', defaultValue: 8, min: 0, max: 25, step: 1 },
    ],
    compute: (n) => {
      if (n.areaSqFt <= 0 || n.baseIn <= 0 || n.sandIn <= 0 || n.wastePct < 0) return { primary: 0, unit: '', label: '', error: 'Area and layer depths must be > 0.' };
      const gravelTons = ((n.areaSqFt * (n.baseIn / 12)) / 27) * 1.4;
      const sandTons = ((n.areaSqFt * (n.sandIn / 12)) / 27) * 1.35;
      const stdPavers = Math.ceil((n.areaSqFt / (8 * 4 / 144)) * (1 + n.wastePct / 100));
      return {
        primary: fmtNum(gravelTons, 2),
        unit: 'tons compacted gravel',
        label: 'Crushed Gravel Sub-Base Required',
        secondary: [
          { label: 'Bedding Sand Required', value: `${fmtNum(sandTons, 2)} tons` },
          { label: 'Est. 4×8" Brick Pavers', value: `${stdPavers} pavers` },
        ],
        steps: [`Gravel = ${fmtNum(gravelTons, 2)} tons; Sand = ${fmtNum(sandTons, 2)} tons; ~${stdPavers} standard pavers.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'irrigation-sprinkler-precipitation-runtime-calculator',
    title: 'Lawn Sprinkler Zone Flow Rate & Weekly Runtime Calculator',
    category: 'home-tech',
    formulaDisplay: 'Precip Rate (in/hr) = (96.25 × Total GPM) / Zone Area sq ft',
    inputs: [
      { id: 'zoneSqFt', label: 'Irrigated Lawn Zone Area', type: 'number', unit: 'sq ft', defaultValue: 2500, min: 50, max: 500000, step: 100 },
      { id: 'totalGpm', label: 'Combined Zone Nozzle Flow', type: 'number', unit: 'GPM', defaultValue: 12, min: 0.5, max: 500, step: 1 },
      { id: 'targetInWk', label: 'Target Weekly Watering', type: 'number', unit: 'in/wk', defaultValue: 1.0, min: 0.2, max: 4, step: 0.25 },
    ],
    compute: (n) => {
      if (n.zoneSqFt <= 0 || n.totalGpm <= 0 || n.targetInWk <= 0) return { primary: 0, unit: '', label: '', error: 'All irrigation values must be > 0.' };
      const prInHr = (96.25 * n.totalGpm) / n.zoneSqFt;
      const weeklyMins = (n.targetInWk / prInHr) * 60;
      const galWk = weeklyMins * n.totalGpm;
      return {
        primary: fmtNum(weeklyMins, 0),
        unit: 'minutes / week total',
        label: 'Required Weekly Zone Runtime',
        secondary: [
          { label: 'Precipitation Rate', value: `${fmtNum(prInHr, 2)} in/hr` },
          { label: 'Weekly Water Consumed', value: `${fmtStr(galWk, 0)} gallons` },
        ],
        steps: [`PR = 96.25×${n.totalGpm}/${n.zoneSqFt} = ${fmtNum(prInHr, 2)} in/hr → ${fmtNum(weeklyMins, 0)} min/wk.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'home-battery-solar-self-consumption-bill-calculator',
    title: 'Home Solar Array + Battery Annual Self-Consumption Savings Calculator',
    category: 'home-tech',
    formulaDisplay: 'Annual kWh = kW_DC × Sun_Hrs × 365 × 0.82;  Savings = Used×Retail + Export×FeedIn',
    inputs: [
      { id: 'arrayKw', label: 'Solar PV System Size', type: 'number', unit: 'kW DC', defaultValue: 8.0, min: 0.5, max: 500, step: 0.5 },
      { id: 'peakSunHrs', label: 'Peak Sun Hours / Day', type: 'number', unit: 'hrs/day', defaultValue: 4.5, min: 1, max: 9, step: 0.25 },
      { id: 'selfConsPct', label: 'Self-Consumption Share (w/ Battery)', type: 'number', unit: '%', defaultValue: 75, min: 10, max: 100, step: 5 },
      { id: 'retailRate', label: 'Utility Retail Electricity Rate', type: 'number', unit: '$/kWh', defaultValue: 0.18, min: 0.01, max: 2, step: 0.01 },
      { id: 'exportRate', label: 'Grid Export / Net-Billing Rate', type: 'number', unit: '$/kWh', defaultValue: 0.07, min: 0, max: 2, step: 0.01 },
    ],
    compute: (n) => {
      if (n.arrayKw <= 0 || n.peakSunHrs <= 0 || n.selfConsPct < 0 || n.selfConsPct > 100) return { primary: 0, unit: '', label: '', error: 'Valid solar inputs required.' };
      const prodKwh = n.arrayKw * n.peakSunHrs * 365 * 0.82;
      const selfKwh = prodKwh * (n.selfConsPct / 100);
      const expKwh = prodKwh - selfKwh;
      const annualSave = selfKwh * n.retailRate + expKwh * n.exportRate;
      return {
        primary: fmtNum(annualSave, 0),
        unit: '$/year bill savings',
        label: 'Estimated Annual Electric Bill Offset',
        secondary: [
          { label: 'Annual Solar Generation', value: `${fmtStr(prodKwh, 0)} kWh/yr` },
          { label: 'Self-Consumed vs. Exported', value: `${fmtStr(selfKwh, 0)} / ${fmtStr(expKwh, 0)} kWh` },
        ],
        steps: [`${fmtStr(prodKwh, 0)} kWh × (${n.selfConsPct}%@$${n.retailRate} + ${100 - n.selfConsPct}%@$${n.exportRate}) = $${fmtStr(annualSave, 0)}/yr.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'well-pump-total-dynamic-head-horsepower-calculator',
    title: 'Water Pump Total Dynamic Head (TDH) & Hydraulic Horsepower Calculator',
    category: 'home-tech',
    formulaDisplay: 'WHP = (GPM × TDH_ft) / 3,960;  Motor HP = WHP / η',
    inputs: [
      { id: 'flowGpm', label: 'Target Pump Flow Rate', type: 'number', unit: 'GPM', defaultValue: 15, min: 0.5, max: 5000, step: 1 },
      { id: 'liftFt', label: 'Vertical Static Elevation Lift', type: 'number', unit: 'ft', defaultValue: 85, min: 0, max: 2000, step: 5 },
      { id: 'tankPsi', label: 'Discharge Tank Pressure', type: 'number', unit: 'psi', defaultValue: 50, min: 0, max: 300, step: 5 },
      { id: 'frictionFt', label: 'Pipe Friction Head Loss', type: 'number', unit: 'ft', defaultValue: 12, min: 0, max: 500, step: 2 },
      { id: 'effPct', label: 'Pump Combined Efficiency', type: 'number', unit: '%', defaultValue: 60, min: 15, max: 95, step: 5 },
    ],
    compute: (n) => {
      if (n.flowGpm <= 0 || n.effPct <= 0) return { primary: 0, unit: '', label: '', error: 'Flow rate and efficiency must be > 0.' };
      const tdh = n.liftFt + n.tankPsi * 2.31 + n.frictionFt;
      const whp = (n.flowGpm * tdh) / 3960;
      const brakeHp = whp / (n.effPct / 100);
      return {
        primary: fmtNum(brakeHp, 2),
        unit: 'HP required',
        label: 'Required Pump Motor Horsepower',
        secondary: [
          { label: 'Total Dynamic Head (TDH)', value: `${fmtNum(tdh, 1)} ft` },
          { label: 'Power Draw (~Watts)', value: `${fmtNum(brakeHp * 745.7, 0)} W` },
        ],
        steps: [`TDH = ${fmtNum(tdh, 1)} ft → Brake HP = (${n.flowGpm}×${fmtNum(tdh, 1)}) / (3960×${n.effPct / 100}) = ${fmtNum(brakeHp, 2)} HP.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'tile-thin-set-mortar-grout-coverage-calculator',
    title: 'Floor Tile Grout & Thin-Set Mortar Coverage Calculator',
    category: 'home-tech',
    formulaDisplay: 'Grout_lb = Area_ft² × (2 × Joint_in ÷ Tile_in) × (Thick_in ÷ 12) × 100 lb/ft³ × 1.10 (+10% waste)',
    inputs: [
      { id: 'areaSqFt', label: 'Tiled Area', type: 'number', unit: 'sq ft', defaultValue: 180, min: 1, max: 50000, step: 10 },
      { id: 'tileIn', label: 'Square Tile Side Length', type: 'number', unit: 'in', defaultValue: 12, min: 1, max: 60, step: 2 },
      { id: 'tileThickIn', label: 'Tile Thickness', type: 'number', unit: 'in', defaultValue: 0.375, min: 0.1, max: 1.5, step: 0.0625 },
      { id: 'jointIn', label: 'Grout Joint Width', type: 'number', unit: 'in', defaultValue: 0.125, min: 0.03, max: 1, step: 0.0625 },
    ],
    compute: (n) => {
      if (n.areaSqFt <= 0 || n.tileIn <= 0 || n.tileThickIn <= 0 || n.jointIn <= 0) return { primary: 0, unit: '', label: '', error: 'All tile dimensions must be > 0.' };
      const groutCuFt = n.areaSqFt * ((2 * n.jointIn) / n.tileIn) * (n.tileThickIn / 12);
      const groutLb = groutCuFt * 100 * 1.1;
      const mortarBags50 = Math.ceil(n.areaSqFt / 60);
      return {
        primary: fmtNum(groutLb, 1),
        unit: 'lb dry grout (+10% waste)',
        label: 'Estimated Tile Grout Weight',
        secondary: [
          { label: 'Net Grout Volume', value: `${fmtNum(groutCuFt, 3)} ft³ (100 lb/ft³ dry density)` },
          { label: '50-lb Thin-Set Mortar Bags', value: `${mortarBags50} bags (~60 ft²/bag)` },
        ],
        steps: [`${n.areaSqFt} ft² × (2 × ${n.jointIn}" ÷ ${n.tileIn}") × (${n.tileThickIn}" ÷ 12) = ${fmtNum(groutCuFt, 3)} ft³ × 100 lb/ft³ × 1.10 = ${fmtNum(groutLb, 1)} lb grout; ${mortarBags50} bags mortar.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'concrete-column-sonotube-footing-calculator',
    title: 'Cylindrical Sonotube Concrete Column Bags Estimator',
    category: 'home-tech',
    formulaDisplay: 'V = N × π(D/24)² × H_ft × 1.05 waste',
    inputs: [
      { id: 'diamIn', label: 'Form Tube Diameter', type: 'number', unit: 'in', defaultValue: 12, min: 4, max: 48, step: 2 },
      { id: 'depthFt', label: 'Pier Depth / Height', type: 'number', unit: 'ft', defaultValue: 4, min: 0.5, max: 40, step: 0.5 },
      { id: 'count', label: 'Number of Piers / Posts', type: 'number', defaultValue: 6, min: 1, max: 500, step: 1 },
    ],
    compute: (n) => {
      if (n.diamIn <= 0 || n.depthFt <= 0 || n.count < 1) return { primary: 0, unit: '', label: '', error: 'Diameter, depth, and pier count must be > 0.' };
      const rFt = n.diamIn / 24;
      const cuFt = Math.trunc(n.count) * Math.PI * rFt * rFt * n.depthFt * 1.05;
      const bags80 = Math.ceil(cuFt / 0.6);
      const cuYd = cuFt / 27;
      return {
        primary: bags80,
        unit: '80-lb concrete bags',
        label: '80-lb Pre-Mix Bags Required',
        secondary: [
          { label: '60-lb Bags Equivalent', value: `${Math.ceil(cuFt / 0.45)} bags` },
          { label: 'Ready-Mix Cubic Yards', value: `${fmtNum(cuYd, 2)} yd³` },
        ],
        steps: [`Total volume = ${fmtNum(cuFt, 2)} ft³ (+5% waste) → ${bags80} × 80-lb bags.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'solar-charge-controller-mppt-sizing-calculator',
    title: 'Solar MPPT Charge Controller Amp & Voc Cold-Weather Sizing',
    category: 'home-tech',
    formulaDisplay: 'I_chg = ceil((P_PV ÷ V_batt) × SF);  V_oc_cold = V_oc × [1 + (β ÷ 100) × (T_min − 25)]  (defaults: SF = 1.25, β = −0.35%/°C)',
    inputs: [
      { id: 'arrayWatts', label: 'PV Array Rated Power', type: 'number', unit: 'W', defaultValue: 1200, min: 10, max: 50000, step: 100 },
      { id: 'battVolts', label: 'Battery Bank Nominal Voltage', type: 'number', unit: 'V', defaultValue: 24, min: 12, max: 96, step: 12 },
      { id: 'stringVoc', label: 'String Open-Circuit Voltage (Voc @ 25°C)', type: 'number', unit: 'V', defaultValue: 88, min: 15, max: 600, step: 5 },
      { id: 'minTempC', label: 'Record Coldest Ambient Temp', type: 'number', unit: '°C', defaultValue: -15, min: -50, max: 30, step: 5 },
      { id: 'safetyFactor', label: 'Continuous Sizing Safety Factor', type: 'number', unit: '×', defaultValue: 1.25, min: 1.0, max: 1.5, step: 0.05 },
      { id: 'tempCoeffPct', label: 'Voc Temp Coefficient (β)', type: 'number', unit: '%/°C', defaultValue: -0.35, min: -0.6, max: -0.1, step: 0.01 },
    ],
    compute: (n) => {
      if (n.arrayWatts <= 0 || n.battVolts <= 0 || n.stringVoc <= 0 || n.safetyFactor <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Positive wattage, battery voltage, Voc, and safety factor required.' };
      }
      const baseAmps = n.arrayWatts / n.battVolts;
      const rawSizedAmps = baseAmps * n.safetyFactor;
      const minMpptAmps = Math.ceil(rawSizedAmps - 1e-9);
      const coldVoc = n.stringVoc * (1 + (n.tempCoeffPct / 100) * (n.minTempC - 25));
      return {
        primary: minMpptAmps,
        unit: 'Amps MPPT rating',
        label: 'Minimum MPPT Output Current Rating',
        secondary: [
          { label: 'Unrounded Sized Current', value: `${fmtNum(rawSizedAmps, 1)} A (base ${fmtNum(baseAmps, 1)} A × ${n.safetyFactor})` },
          { label: `Cold-Adjusted Max Voc (@ ${n.minTempC}°C)`, value: `${fmtNum(coldVoc, 1)} V (β = ${n.tempCoeffPct}%/°C)` },
          { label: 'Suggested Controller Voltage Spec', value: coldVoc < 95 ? '100V MPPT' : coldVoc < 142 ? '150V MPPT' : '250V+ MPPT' },
        ],
        steps: [
          `(${n.arrayWatts} W ÷ ${n.battVolts} V) × ${n.safetyFactor} = ${fmtNum(rawSizedAmps, 1)} A → ceil = ${minMpptAmps} A MPPT rating; cold Voc = ${n.stringVoc} × [1 + (${n.tempCoeffPct}/100) × (${n.minTempC} − 25)] = ${fmtNum(coldVoc, 1)} V.`,
        ],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'ethernet-poe-power-budget-switch-calculator',
    title: 'PoE / PoE+ / PoE++ Network Switch Power Budget Calculator',
    category: 'home-tech',
    formulaDisplay: 'Total Load = Σ(Class Wattage × Port Count) × (1 + Cable Loss%)',
    inputs: [
      { id: 'poe15', label: '802.3af Devices (15.4W Max, e.g. VoIP)', type: 'number', defaultValue: 8, min: 0, max: 200, step: 1 },
      { id: 'poe30', label: '802.3at PoE+ Devices (30W Max, e.g. Wi-Fi AP)', type: 'number', defaultValue: 6, min: 0, max: 200, step: 1 },
      { id: 'poe60', label: '802.3bt Type-3 Devices (60W Max, PTZ Cam)', type: 'number', defaultValue: 2, min: 0, max: 100, step: 1 },
      { id: 'headroomPct', label: 'Reserve Headroom Margin', type: 'number', unit: '%', defaultValue: 15, min: 0, max: 50, step: 5 },
    ],
    compute: (n) => {
      const c1 = Math.max(0, Math.trunc(n.poe15));
      const c2 = Math.max(0, Math.trunc(n.poe30));
      const c3 = Math.max(0, Math.trunc(n.poe60));
      if (c1 + c2 + c3 === 0) return { primary: 0, unit: '', label: '', error: 'Add at least 1 PoE endpoint device.' };
      const rawW = c1 * 15.4 + c2 * 30 + c3 * 60;
      const budW = rawW * (1 + Math.max(0, n.headroomPct) / 100);
      return {
        primary: fmtNum(budW, 0),
        unit: 'Watts Switch Budget',
        label: 'Recommended PoE Switch Power Budget',
        secondary: [
          { label: 'Max IEEE Allocation Draw', value: `${fmtNum(rawW, 1)} W` },
          { label: 'Active PoE Ports Used', value: `${c1 + c2 + c3} ports` },
        ],
        steps: [`${c1}×15.4W + ${c2}×30W + ${c3}×60W = ${fmtNum(rawW, 1)}W (+${n.headroomPct}% → ${fmtNum(budW, 0)}W).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'ssd-nvme-tbw-endurance-lifespan-calculator',
    title: 'SSD NVMe Endurance (TBW & DWPD) Lifespan Estimator',
    category: 'home-tech',
    formulaDisplay: 'Years = TBW_TB × 1,000 / (Daily_Write_GB × WAF × 365)',
    inputs: [
      { id: 'driveTbw', label: 'Manufacturer Endurance Rating (TBW)', type: 'number', unit: 'TBW', defaultValue: 600, min: 10, max: 100000, step: 50 },
      { id: 'dailyGb', label: 'Host Daily Writes', type: 'number', unit: 'GB/day', defaultValue: 45, min: 0.5, max: 50000, step: 5 },
      { id: 'waf', label: 'Write Amplification Factor (WAF)', type: 'number', defaultValue: 1.5, min: 1.0, max: 6.0, step: 0.2 },
    ],
    compute: (n) => {
      if (n.driveTbw <= 0 || n.dailyGb <= 0 || n.waf < 1) return { primary: 0, unit: '', label: '', error: 'TBW > 0, daily writes > 0, WAF ≥ 1 required.' };
      const years = (n.driveTbw * 1000) / (n.dailyGb * n.waf * 365);
      return {
        primary: fmtNum(years, 1),
        unit: 'years projected endurance',
        label: 'Estimated Flash Write Lifespan',
        secondary: [{ label: 'Effective NAND Writes / Day', value: `${fmtNum(n.dailyGb * n.waf, 1)} GB/day` }],
        steps: [`${n.driveTbw * 1000} GB ÷ (${fmtNum(n.dailyGb * n.waf, 1)} GB/day × 365) = ${fmtNum(years, 1)} yrs.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'fiber-optic-link-loss-attenuation-budget-calculator',
    title: 'Fiber Optic Link Loss Budget & Power Margin Calculator',
    category: 'home-tech',
    formulaDisplay: 'Loss = d·α_fiber + N_splices·0.1 dB + N_conn·0.5 dB',
    inputs: [
      { id: 'distKm', label: 'Fiber Span Distance', type: 'number', unit: 'km', defaultValue: 12, min: 0.01, max: 500, step: 1 },
      { id: 'attenDbKm', label: 'Fiber Attenuation (SMF 1310nm≈0.35)', type: 'number', unit: 'dB/km', defaultValue: 0.35, min: 0.1, max: 10, step: 0.05 },
      { id: 'connectors', label: 'Mated Connector Pairs', type: 'number', defaultValue: 4, min: 0, max: 50, step: 1 },
      { id: 'splices', label: 'Fusion Splices Count', type: 'number', defaultValue: 3, min: 0, max: 200, step: 1 },
      { id: 'txBudgetDb', label: 'Transceiver Optical Budget', type: 'number', unit: 'dB', defaultValue: 14, min: 1, max: 60, step: 1 },
    ],
    compute: (n) => {
      if (n.distKm <= 0 || n.attenDbKm <= 0 || n.txBudgetDb <= 0) return { primary: 0, unit: '', label: '', error: 'Distance, attenuation, and optical budget must be > 0.' };
      const spanLoss = n.distKm * n.attenDbKm;
      const passiveLoss = Math.max(0, Math.trunc(n.connectors)) * 0.5 + Math.max(0, Math.trunc(n.splices)) * 0.1;
      const totalLoss = spanLoss + passiveLoss;
      const margin = n.txBudgetDb - totalLoss;
      return {
        primary: fmtNum(totalLoss, 2),
        unit: 'dB total path loss',
        label: 'End-to-End Fiber Attenuation',
        secondary: [
          { label: 'Remaining Optical Margin', value: `${fmtNum(margin, 2)} dB (${margin >= 3 ? 'PASS ≥3dB' : margin >= 0 ? 'TIGHT' : 'EXCEEDS BUDGET'})` },
          { label: 'Fiber + Passive Split', value: `${fmtNum(spanLoss, 2)} dB + ${fmtNum(passiveLoss, 2)} dB` },
        ],
        steps: [`${fmtNum(spanLoss, 2)} dB fiber + ${fmtNum(passiveLoss, 2)} dB splices/conn = ${fmtNum(totalLoss, 2)} dB.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'gaming-pc-psu-wattage-efficiency-cost-calculator',
    title: 'PC Power Supply (PSU) Peak Wattage & Efficiency Sizing Calculator',
    category: 'home-tech',
    formulaDisplay: 'Recommended PSU = ceil(((CPU + GPU + System Overhead) ÷ Target Load%) ÷ 50) × 50 W',
    inputs: [
      { id: 'cpuW', label: 'CPU Max Turbo Power (PPT/MTP)', type: 'number', unit: 'W', defaultValue: 170, min: 15, max: 600, step: 10 },
      { id: 'gpuW', label: 'GPU Total Board Power (TBP)', type: 'number', unit: 'W', defaultValue: 320, min: 15, max: 800, step: 20 },
      { id: 'drivesFansW', label: 'Motherboard, RAM, NVMe & Fans', type: 'number', unit: 'W', defaultValue: 85, min: 20, max: 400, step: 10 },
      { id: 'targetLoadPct', label: 'Peak Efficiency Load Target (50–75%)', type: 'number', unit: '%', defaultValue: 70, min: 40, max: 90, step: 5 },
    ],
    compute: (n) => {
      if (n.cpuW <= 0 || n.gpuW <= 0 || n.drivesFansW <= 0 || n.targetLoadPct <= 0) return { primary: 0, unit: '', label: '', error: 'Component wattages and load % must be > 0.' };
      const peakDraw = n.cpuW + n.gpuW + n.drivesFansW;
      const recPsu = Math.ceil((peakDraw / (n.targetLoadPct / 100)) / 50) * 50;
      return {
        primary: recPsu,
        unit: 'Watts PSU rating',
        label: 'Recommended PSU Capacity',
        secondary: [{ label: 'Estimated Combined DC Peak', value: `${peakDraw} W` }],
        steps: [`${peakDraw}W DC peak ÷ ${n.targetLoadPct}% target load → ${recPsu}W ATX PSU.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'cloud-backup-transfer-time-bandwidth-calculator',
    title: 'Data Backup Transfer Time & WAN Bandwidth Calculator',
    category: 'home-tech',
    formulaDisplay: 'Time_s = (Size_GB × 8,000 Mb/GB) / (Mbps × Protocol_Eff)',
    inputs: [
      { id: 'sizeGb', label: 'Dataset Size to Transfer', type: 'number', unit: 'GB', defaultValue: 500, min: 0.01, max: 1e7, step: 50 },
      { id: 'speedMbps', label: 'Sustained Link Bandwidth', type: 'number', unit: 'Mbps', defaultValue: 300, min: 0.1, max: 1e6, step: 25 },
      { id: 'effPct', label: 'TCP/Encryption Throughput Efficiency', type: 'number', unit: '%', defaultValue: 85, min: 20, max: 99, step: 5 },
    ],
    compute: (n) => {
      if (n.sizeGb <= 0 || n.speedMbps <= 0 || n.effPct <= 0) return { primary: 0, unit: '', label: '', error: 'Size, speed, and efficiency must be > 0.' };
      const effMbps = n.speedMbps * (n.effPct / 100);
      const seconds = (n.sizeGb * 8000) / effMbps;
      const hours = seconds / 3600;
      return {
        primary: fmtNum(hours, 2),
        unit: 'hours',
        label: 'Estimated Transfer Duration',
        secondary: [
          { label: 'Duration in Minutes', value: `${fmtNum(seconds / 60, 1)} min` },
          { label: 'Effective Goodput', value: `${fmtNum(effMbps / 8, 2)} MB/s` },
        ],
        steps: [`${n.sizeGb} GB × 8,000 Mb ÷ ${fmtNum(effMbps, 1)} Mbps = ${fmtNum(hours, 2)} hrs.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'ipv4-cidr-wildcard-usable-hosts-calculator',
    title: 'IPv4 CIDR Prefix Host Count & Wildcard Mask Calculator',
    category: 'home-tech',
    formulaDisplay: 'Addresses = 2^(32 − /prefix);  Usable Hosts = max(0, 2^(32 − p) − 2)',
    inputs: [
      { id: 'prefix', label: 'CIDR Subnet Prefix (/1 to /32)', type: 'number', defaultValue: 22, min: 1, max: 32, step: 1 },
    ],
    compute: (n) => {
      const p = Math.trunc(n.prefix);
      if (p < 0 || p > 32) return { primary: 0, unit: '', label: '', error: 'IPv4 CIDR prefix must be between /0 and /32.' };
      const total = Math.pow(2, 32 - p);
      const usable = p === 32 ? 1 : p === 31 ? 2 : Math.max(0, total - 2);
      const maskInt = p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0;
      const mask = [(maskInt >>> 24) & 255, (maskInt >>> 16) & 255, (maskInt >>> 8) & 255, maskInt & 255].join('.');
      const wild = [(~maskInt >>> 24) & 255, (~maskInt >>> 16) & 255, (~maskInt >>> 8) & 255, ~maskInt & 255].join('.');
      return {
        primary: usable,
        unit: 'usable IPv4 addresses',
        label: `Usable Hosts in /${p}`,
        secondary: [
          { label: 'Subnet Mask', value: mask },
          { label: 'ACL Wildcard Mask', value: wild },
          { label: 'Total Block Size', value: fmtStr(total, 0) },
        ],
        steps: [`/${p} → Mask ${mask}, Wildcard ${wild}, ${fmtStr(usable, 0)} usable hosts.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'security-camera-nvr-storage-retention-calculator',
    title: 'IP Security Camera NVR Storage Retention Calculator',
    category: 'home-tech',
    formulaDisplay: 'Daily GB = Cams × Bitrate_Mbps × 86,400 / 8,000 × Activity%',
    inputs: [
      { id: 'cameras', label: 'Number of IP Cameras', type: 'number', defaultValue: 8, min: 1, max: 500, step: 1 },
      { id: 'bitrateMbps', label: 'Stream Bitrate per Camera (H.265)', type: 'number', unit: 'Mbps', defaultValue: 4.0, min: 0.25, max: 50, step: 0.5 },
      { id: 'days', label: 'Desired Retention Days', type: 'number', unit: 'days', defaultValue: 30, min: 1, max: 365, step: 5 },
      { id: 'recPct', label: 'Motion Recording Duty Cycle', type: 'number', unit: '%', defaultValue: 100, min: 5, max: 100, step: 10 },
    ],
    compute: (n) => {
      if (n.cameras < 1 || n.bitrateMbps <= 0 || n.days < 1 || n.recPct <= 0) return { primary: 0, unit: '', label: '', error: 'Positive camera count, bitrate, and days required.' };
      const dailyGb = Math.trunc(n.cameras) * n.bitrateMbps * (86400 / 8000) * (n.recPct / 100);
      const totalTb = (dailyGb * n.days) / 1000;
      return {
        primary: fmtNum(totalTb, 2),
        unit: 'TB storage needed',
        label: `${n.days}-Day NVR Storage Requirement`,
        secondary: [{ label: 'Daily Storage Rate', value: `${fmtNum(dailyGb, 1)} GB/day` }],
        steps: [`${Math.trunc(n.cameras)} cams @ ${n.bitrateMbps} Mbps = ${fmtNum(dailyGb, 1)} GB/day × ${n.days}d = ${fmtNum(totalTb, 2)} TB.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'photography-exposure-ev-triangle-stops-calculator',
    title: 'Photography Exposure Value (EV₁₀₀) & Shutter-Aperture Calculator',
    category: 'home-tech',
    formulaDisplay: 'EV₁₀₀ = log₂(N² / t) − log₂(ISO / 100)',
    inputs: [
      { id: 'apertureF', label: 'Lens f-Number (N)', type: 'number', unit: 'f/', defaultValue: 2.8, min: 0.7, max: 64, step: 0.2 },
      { id: 'shutterInv', label: 'Shutter Speed Denominator (1/x sec)', type: 'number', unit: '1/s', defaultValue: 250, min: 0.01, max: 32000, step: 10 },
      { id: 'iso', label: 'Sensor ISO Sensitivity', type: 'number', defaultValue: 400, min: 25, max: 409600, step: 100 },
    ],
    compute: (n) => {
      if (n.apertureF <= 0 || n.shutterInv <= 0 || n.iso <= 0) return { primary: 0, unit: '', label: '', error: 'Aperture, shutter denominator, and ISO must be > 0.' };
      const t = 1 / n.shutterInv;
      const evIso = Math.log2((n.apertureF * n.apertureF) / t);
      const ev100 = evIso - Math.log2(n.iso / 100);
      return {
        primary: fmtNum(ev100, 2),
        unit: 'EV (at ISO 100)',
        label: 'Scene Luminance Exposure Value (EV₁₀₀)',
        secondary: [
          { label: 'Raw Exposure Value (At Current ISO)', value: `${fmtNum(evIso, 2)} EV` },
          { label: 'Shutter Duration', value: `${fmtNum(t * 1000, 2)} ms` },
        ],
        steps: [`log₂(${n.apertureF}² / (1/${n.shutterInv})) − log₂(${n.iso}/100) = ${fmtNum(ev100, 2)} EV₁₀₀.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'ev-road-trip-charging-stop-time-cost-calculator',
    title: 'EV Long-Distance Road Trip Fast-Charging Stops & Cost Calculator',
    category: 'home-tech',
    formulaDisplay: 'Enroute_kWh = max(0, Miles/Eff − 0.85·Batt_kWh); Stops = ceil(Enroute_kWh ÷ (0.65·Batt_kWh)) [85% start, 15%–80% leg]',
    inputs: [
      { id: 'tripMiles', label: 'Total Road Trip Distance', type: 'number', unit: 'mi', defaultValue: 480, min: 10, max: 20000, step: 20 },
      { id: 'miPerKwh', label: 'Highway EV Efficiency', type: 'number', unit: 'mi/kWh', defaultValue: 3.3, min: 0.5, max: 10, step: 0.1 },
      { id: 'battKwh', label: 'Usable Battery Pack', type: 'number', unit: 'kWh', defaultValue: 75, min: 15, max: 250, step: 5 },
      { id: 'fastKw', label: 'Avg DC Fast Charger Speed', type: 'number', unit: 'kW', defaultValue: 120, min: 10, max: 350, step: 10 },
      { id: 'dcRate', label: 'DC Fast Charging Rate', type: 'number', unit: '$/kWh', defaultValue: 0.42, min: 0.01, max: 2, step: 0.02 },
    ],
    compute: (n) => {
      if (n.tripMiles <= 0 || n.miPerKwh <= 0 || n.battKwh <= 0 || n.fastKw <= 0) return { primary: 0, unit: '', label: '', error: 'All EV parameters must be > 0.' };
      const totalKwh = n.tripMiles / n.miPerKwh;
      const startKwh = n.battKwh * 0.85;
      const enrouteKwh = Math.max(0, totalKwh - startKwh);
      const legKwh = n.battKwh * 0.65;
      const stops = enrouteKwh === 0 ? 0 : Math.ceil(enrouteKwh / legKwh);
      const chargeMin = (enrouteKwh / n.fastKw) * 60;
      const tripCost = enrouteKwh * n.dcRate;
      return {
        primary: fmtNum(chargeMin, 0),
        unit: 'minutes DC fast charging',
        label: 'En-Route DC Fast Charging Time',
        secondary: [
          { label: 'Recommended Fast-Charge Stops', value: `${stops} stops (15%→80% legs)` },
          { label: 'En-Route Energy & Public Cost', value: `${fmtNum(enrouteKwh, 1)} kWh ($${fmtNum(tripCost, 2)})` },
        ],
        steps: [`${fmtNum(totalKwh, 1)} kWh trip − ${fmtNum(startKwh, 1)} kWh departure = ${fmtNum(enrouteKwh, 1)} kWh on road (${stops} stops).`],
      };
    },
  })
];

import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2HomeTechPart3Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'speaker-enclosure-box-internal-volume-port-tuning-calculator',
    title: 'Subwoofer / Speaker Box Net Internal Volume & Cut-List Calculator',
    category: 'home-tech',
    formulaDisplay: 'V_net = (H−2t)(W−2t)(D−2t) / 1728 ft³ − Driver_Disp − Brace_Disp',
    inputs: [
      { id: 'extHIn', label: 'External Box Height (inches)', type: 'number', defaultValue: 18, min: 4, max: 120, step: 1 },
      { id: 'extWIn', label: 'External Box Width (inches)', type: 'number', defaultValue: 22, min: 4, max: 120, step: 1 },
      { id: 'extDIn', label: 'External Box Depth (inches)', type: 'number', defaultValue: 15, min: 4, max: 120, step: 1 },
      { id: 'mdfThickIn', label: 'MDF / Plywood Wall Thickness (0.75" standard)', type: 'number', defaultValue: 0.75, min: 0.25, max: 2.0, step: 0.125 },
      { id: 'dispCuFt', label: 'Woofer + Port + Bracing Displacement (ft³)', type: 'number', defaultValue: 0.25, min: 0, max: 10, step: 0.05 },
    ],
    compute: (n) => {
      const iH = n.extHIn - 2 * n.mdfThickIn;
      const iW = n.extWIn - 2 * n.mdfThickIn;
      const iD = n.extDIn - 2 * n.mdfThickIn;
      if (iH <= 0 || iW <= 0 || iD <= 0 || n.dispCuFt < 0) {
        return { primary: 0, unit: '', label: '', error: 'External dimensions must exceed 2× panel thickness.' };
      }
      const grossCuFt = (iH * iW * iD) / 1728;
      const netCuFt = Math.max(0.01, grossCuFt - n.dispCuFt);
      const liters = netCuFt * 28.31685;
      return {
        primary: fmtNum(netCuFt, 2),
        unit: 'ft³ net',
        label: `Net Internal Acoustic Airspace (${fmtNum(liters, 1)} Liters)`,
        secondary: [
          { label: 'Internal Clearance Dimensions (H×W×D)', value: `${fmtNum(iH, 2)}" × ${fmtNum(iW, 2)}" × ${fmtNum(iD, 2)}"` },
          { label: 'Gross Unsubtracted Box Volume', value: `${fmtNum(grossCuFt, 2)} ft³` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'sourdough-bakers-percentage-hydration-levain-flour-calculator',
    title: "Sourdough Baker's Percentage, True Hydration & Levain Dough Calculator",
    category: 'home-tech',
    formulaDisplay: 'True Hydration = (Water + Levain_Water) / (Dry_Flour + Levain_Flour) × 100%',
    inputs: [
      { id: 'flourG', label: 'Main Recipe Flour Weight (grams)', type: 'number', defaultValue: 900, min: 50, max: 50000, step: 50 },
      { id: 'waterPct', label: 'Target Overall Dough Hydration (%)', type: 'number', defaultValue: 76, min: 50, max: 110, step: 2 },
      { id: 'levainPct', label: '100%-Hydration Ripe Levain Inoculation (%)', type: 'number', defaultValue: 20, min: 2, max: 50, step: 2 },
      { id: 'saltPct', label: 'Sea Salt Percentage (%, typical 2.0–2.2%)', type: 'number', defaultValue: 2.1, min: 0.5, max: 4.0, step: 0.1 },
    ],
    compute: (n) => {
      if (n.flourG <= 0 || n.waterPct < 40 || n.levainPct < 0 || n.saltPct < 0) {
        return { primary: 0, unit: '', label: '', error: 'Positive flour/hydration and non-negative levain/salt required.' };
      }
      // 100% hydration levain = levainPct% of main flour -> total flour = main + levain/2
      const levainG = n.flourG * (n.levainPct / 100);
      const totFlourG = n.flourG + levainG / 2;
      const totWaterNeeded = totFlourG * (n.waterPct / 100);
      const addWaterG = Math.max(0, totWaterNeeded - levainG / 2);
      const saltG = totFlourG * (n.saltPct / 100);
      const totalDoughG = n.flourG + addWaterG + levainG + saltG;
      return {
        primary: fmtNum(addWaterG, 0),
        unit: 'g water to add',
        label: `Recipe Mix (${fmtNum(totalDoughG, 0)} g Total Dough Weight)`,
        secondary: [
          { label: 'Levain & Salt Weights', value: `Levain: ${fmtNum(levainG, 0)} g | Salt: ${fmtNum(saltG, 1)} g` },
          { label: 'True Blended Total Flour / Water', value: `${fmtNum(totFlourG, 0)} g flour | ${fmtNum(totWaterNeeded, 0)} g water (${n.waterPct}%)` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'sous-vide-meat-thickness-pasteurization-core-time-calculator',
    title: 'Sous Vide Thickness Thermal Core Equilibration Time Calculator',
    category: 'home-tech',
    formulaDisplay: 't_core = 1.75 × (Thickness_mm ÷ 25)^1.85 × ShapeFactor (Slab 1.0, Cyl 0.55, Sph 0.38) × FrozenMult (1.5×) [+0.6 hr safety buffer]',
    inputs: [
      { id: 'thickMm', label: 'Minimum Cut Thickness (mm, 25mm ≈ 1 inch)', type: 'number', defaultValue: 38, min: 5, max: 150, step: 5 },
      {
        id: 'shape',
        label: 'Cut Geometry',
        type: 'select',
        defaultValue: 'slab',
        options: [
          { value: 'slab', label: 'Flat Slab (Steak, Chicken Breast, Pork Chop)' },
          { value: 'cyl', label: 'Cylinder (Tenderloin Roast)' },
          { value: 'sph', label: 'Sphere-like Roast' },
        ],
      },
      {
        id: 'startState',
        label: 'Initial Meat State',
        type: 'select',
        defaultValue: 'fridge',
        options: [
          { value: 'fridge', label: 'Refrigerated (4°C / 39°F)' },
          { value: 'frozen', label: 'Frozen Solid (−18°C / 0°F — +50% time)' },
        ],
      },
    ],
    compute: (n, raw) => {
      if (n.thickMm <= 0) return { primary: 0, unit: '', label: '', error: 'Thickness must be positive.' };
      const shapeFactor = raw.shape === 'sph' ? 0.38 : raw.shape === 'cyl' ? 0.55 : 1.0;
      const frozenMult = raw.startState === 'frozen' ? 1.5 : 1.0;
      // Empirical Baldwin 1°C-below-bath core equilibration curve: ~105 min for 25mm slab from 5C
      const coreHrs = ((1.75 * Math.pow(n.thickMm / 25, 1.85)) * shapeFactor * frozenMult);
      const pastBufferHr = 0.6;
      return {
        primary: fmtNum(coreHrs, 2),
        unit: 'hours to core',
        label: 'Time to Reach Bath Core Temperature',
        secondary: [
          { label: 'Recommended Minimum Time incl. Poultry Safety Buffer', value: `${fmtNum(coreHrs + pastBufferHr, 2)} hours` },
          { label: 'Thickness in Inches', value: `${fmtNum(n.thickMm / 25.4, 2)} inches` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'epoxy-resin-river-table-pour-volume-a-b-hardener-calculator',
    title: 'Epoxy Resin Pour Volume (fl oz / mL) & Part A + B Hardener Split Calculator',
    category: 'home-tech',
    formulaDisplay: 'Volume = (L × W × Depth) × 0.55411 fl oz/in³ (+5% cup waste)',
    inputs: [
      { id: 'lenIn', label: 'Void / Mold Length (inches)', type: 'number', defaultValue: 48, min: 1, max: 300, step: 2 },
      { id: 'widIn', label: 'Average Gap / Mold Width (inches)', type: 'number', defaultValue: 4.5, min: 0.25, max: 120, step: 0.5 },
      { id: 'depthIn', label: 'Pour Depth Thickness (inches)', type: 'number', defaultValue: 1.5, min: 0.05, max: 12, step: 0.125 },
      {
        id: 'mixRatio',
        label: 'Epoxy Resin : Hardener Volume Mix Ratio',
        type: 'select',
        defaultValue: '2',
        options: [
          { value: '1', label: '1 : 1 Table-Top / Coating Epoxy' },
          { value: '2', label: '2 : 1 Deep-Pour Casting Resin' },
          { value: '3', label: '3 : 1 Slow Deep-River Resin' },
        ],
      },
    ],
    compute: (n, raw) => {
      if (n.lenIn <= 0 || n.widIn <= 0 || n.depthIn <= 0) return { primary: 0, unit: '', label: '', error: 'Length, width, and depth must be positive.' };
      const cuIn = n.lenIn * n.widIn * n.depthIn;
      const flOz = cuIn * 0.5541126 * 1.05; // +5% mixing cup film waste
      const liters = flOz * 0.0295735;
      const ratio = parseInt(String(raw.mixRatio ?? '2'), 10) || 2;
      const partB = flOz / (ratio + 1);
      const partA = flOz - partB;
      return {
        primary: fmtNum(flOz, 1),
        unit: 'fl oz total',
        label: `Mixed Epoxy Pour Needed (${fmtNum(liters, 2)} L, +5% cup margin)`,
        secondary: [
          { label: `${ratio}:1 Volume Mix Split (Part A : Part B)`, value: `Resin A: ${fmtNum(partA, 1)} fl oz | Hardener B: ${fmtNum(partB, 1)} fl oz` },
          { label: 'Equivalent Gallons / Quarts', value: `${fmtNum(flOz / 128, 2)} gal (${fmtNum(flOz / 32, 2)} qt)` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'sheet-metal-bend-allowance-k-factor-flat-length-calculator',
    title: 'Sheet Metal Press-Brake Bend Allowance & Flat Pattern Length Calculator',
    category: 'home-tech',
    formulaDisplay: 'BA = π · (R + K · T) · (Angle° / 180); Flat Length = Leg₁ + Leg₂ − 2·(R+T)·tan(θ/2) + BA',
    inputs: [
      { id: 'thickMm', label: 'Sheet Thickness T (mm)', type: 'number', defaultValue: 2.0, min: 0.2, max: 25, step: 0.25 },
      { id: 'insideRadMm', label: 'Inside Bend Radius R (mm)', type: 'number', defaultValue: 2.5, min: 0.1, max: 100, step: 0.5 },
      { id: 'bendAngleDeg', label: 'Bend Angle θ (degrees, 90° standard)', type: 'number', defaultValue: 90, min: 5, max: 175, step: 5 },
      { id: 'kFactor', label: 'Material K-Factor (0.33 tight air-bend, 0.44 soft)', type: 'number', defaultValue: 0.4, min: 0.2, max: 0.5, step: 0.02 },
      { id: 'leg1Mm', label: 'Flange Leg 1 Outside Length (mm)', type: 'number', defaultValue: 50, min: 5, max: 2000, step: 5 },
      { id: 'leg2Mm', label: 'Flange Leg 2 Outside Length (mm)', type: 'number', defaultValue: 40, min: 5, max: 2000, step: 5 },
    ],
    compute: (n) => {
      if (n.thickMm <= 0 || n.insideRadMm <= 0 || n.bendAngleDeg <= 0 || n.bendAngleDeg >= 180 || n.kFactor <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Positive dimensions and bend angle 5–175° required.' };
      }
      const rad = (n.bendAngleDeg * Math.PI) / 180;
      const ba = (Math.PI * (n.insideRadMm + n.kFactor * n.thickMm) * n.bendAngleDeg) / 180;
      const ossb = (n.insideRadMm + n.thickMm) * Math.tan(rad / 2);
      const bd = 2 * ossb - ba;
      const flatMm = n.leg1Mm + n.leg2Mm - bd;
      return {
        primary: fmtNum(flatMm, 2),
        unit: 'mm flat cut',
        label: 'Required Total Blank Flat Length',
        secondary: [
          { label: 'Bend Allowance (BA) / Bend Deduction (BD)', value: `BA = ${fmtNum(ba, 2)} mm | BD = ${fmtNum(bd, 2)} mm` },
          { label: 'Minimum V-Die Opening (~8 × T)', value: `${fmtNum(n.thickMm * 8, 1)} mm die` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'solar-portable-power-station-appliance-ac-dc-runtime-calculator',
    title: 'Portable LiFePO4 Power Station AC Inverter & Solar Recharge Calculator',
    category: 'home-tech',
    formulaDisplay: 'AC Runtime = (Wh × 0.85 DoD×Inv) / (Load_W + Inverter_Idle_W)',
    inputs: [
      { id: 'stationWh', label: 'Power Station Battery Rating (Wh, e.g. 1024 Wh)', type: 'number', defaultValue: 1024, min: 50, max: 50000, step: 100 },
      { id: 'acLoadW', label: 'Connected AC Appliance Draw (Watts)', type: 'number', defaultValue: 85, min: 1, max: 10000, step: 10 },
      { id: 'idleW', label: 'AC Inverter Standby Overhead (Watts, ~15–25W)', type: 'number', defaultValue: 18, min: 0, max: 150, step: 5 },
      { id: 'solarInputW', label: 'Optional Portable Solar Panel Peak Watts (0=off)', type: 'number', defaultValue: 200, min: 0, max: 5000, step: 50 },
    ],
    compute: (n) => {
      if (n.stationWh <= 0 || n.acLoadW <= 0 || n.idleW < 0 || n.solarInputW < 0) {
        return { primary: 0, unit: '', label: '', error: 'Positive battery/load and non-negative idle/solar required.' };
      }
      const usableWh = n.stationWh * 0.85;
      const totalDrawW = n.acLoadW + n.idleW;
      const runtimeHrs = usableWh / totalDrawW;
      const rechargeHrs = n.solarInputW > 0 ? n.stationWh / (n.solarInputW * 0.78) : null;
      return {
        primary: fmtNum(runtimeHrs, 1),
        unit: 'hours',
        label: `Continuous AC Runtime (${fmtNum(totalDrawW, 0)}W total draw incl. inverter)`,
        secondary: [
          { label: 'DC 12V Port Bypass Runtime (saves inverter loss)', value: `${fmtNum((n.stationWh * 0.92) / n.acLoadW, 1)} hours if DC-powered` },
          { label: 'Full Solar Recharge Time (78% real panel output)', value: rechargeHrs !== null ? `~${fmtNum(rechargeHrs, 1)} peak sun hours` : 'No solar connected' },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'sauna-heater-kw-room-volume-glass-allowance-calculator',
    title: 'Sauna Heater kW Sizing, Room Volume & Glass Allowance Calculator',
    category: 'home-tech',
    formulaDisplay: 'V_eff_ft³ = (L×W×H) + 4.0·A_glass_ft²; V_eff_m³ = V_eff_ft³ × 0.02831685; raw kW = V_eff_m³ ÷ 1.1 (rounded up to standard heater size: 3–18 kW)',
    inputs: [
      { id: 'lenFt', label: 'Sauna Interior Length (ft)', type: 'number', defaultValue: 7, min: 3, max: 30, step: 0.5 },
      { id: 'widFt', label: 'Sauna Interior Width (ft)', type: 'number', defaultValue: 6, min: 3, max: 30, step: 0.5 },
      { id: 'hgtFt', label: 'Sauna Ceiling Height (ft, 7 ft ideal)', type: 'number', defaultValue: 7, min: 5.5, max: 12, step: 0.5 },
      { id: 'glassSqFt', label: 'Uninsulated Glass Door + Tile/Stone Area (sq ft)', type: 'number', defaultValue: 18, min: 0, max: 300, step: 2 },
    ],
    compute: (n) => {
      if (n.lenFt <= 0 || n.widFt <= 0 || n.hgtFt <= 0 || n.glassSqFt < 0) {
        return { primary: 0, unit: '', label: '', error: 'Sauna room dimensions must be positive and glass area ≥ 0.' };
      }
      const volCuFt = n.lenFt * n.widFt * n.hgtFt;
      const effCuFt = volCuFt + n.glassSqFt * 4.0;
      const effM3 = effCuFt * 0.02831685;
      const rawKw = effM3 / 1.1;
      const stdSizes = [3.0, 4.5, 6.0, 8.0, 9.0, 10.5, 12.0, 15.0, 18.0];
      const recKw = stdSizes.find((s) => s >= rawKw) ?? Math.ceil(rawKw);
      const breakerAmps240v = ((recKw * 1000) / 240) * 1.25;
      return {
        primary: fmtNum(recKw, 1),
        unit: 'kW heater',
        label: `Recommended Commercial/Home Sauna Stove (${fmtNum(rawKw, 2)} kW calculated)`,
        secondary: [
          { label: 'Adjusted Thermal Volume (incl. Glass/Tile Penalty)', value: `${fmtNum(effCuFt, 0)} eff. ft³ (${fmtNum(effM3, 1)} m³)` },
          { label: '240V Dedicated Circuit Breaker (125% NEC Rule)', value: `${Math.ceil(breakerAmps240v / 5) * 5}A 2-pole @ 240V (${fmtNum((recKw * 1000) / 240, 1)}A draw)` },
        ],
      };
    },
  })
];

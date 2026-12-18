import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2HomeTechPart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'radiant-floor-hydronic-pex-loop-length-btu-calculator',
    title: 'Hydronic Radiant Floor PEX Loop Length, Manifold & Flow Rate Calculator',
    category: 'home-tech',
    formulaDisplay: 'Total PEX = (Area_ft² × 12 ÷ Spacing_in) × 1.12 (+12% leaders); Loops = ceil(Total ÷ 280 ft)',
    inputs: [
      { id: 'areaSqft', label: 'Heated Floor Zone Area (sq ft)', type: 'number', defaultValue: 640, min: 20, max: 20000, step: 20 },
      { id: 'spacingIn', label: 'PEX Tube Center-to-Center Spacing (inches, 6–12)', type: 'number', defaultValue: 8, min: 4, max: 18, step: 2 },
      { id: 'btuPerSqft', label: 'Design Heat Output (BTU/(hr·ft²), typical 20–30)', type: 'number', defaultValue: 25, min: 5, max: 60, step: 2 },
      { id: 'deltaTF', label: 'Supply-to-Return Water ΔT (°F, typical 10–15°F)', type: 'number', defaultValue: 12, min: 5, max: 25, step: 1 },
    ],
    compute: (n) => {
      if (n.areaSqft <= 0 || n.spacingIn <= 0 || n.btuPerSqft <= 0 || n.deltaTF <= 0) {
        return { primary: 0, unit: '', label: '', error: 'All floor area, spacing, heat output, and ΔT inputs must be positive.' };
      }
      const floorPexFt = (n.areaSqft * 12) / n.spacingIn;
      const totalPexFt = floorPexFt * 1.12;
      const loops = Math.max(1, Math.ceil(totalPexFt / 280));
      const loopLen = totalPexFt / loops;
      const totalBtuHr = n.areaSqft * n.btuPerSqft;
      const flowGpm = totalBtuHr / (500 * n.deltaTF);
      return {
        primary: fmtNum(totalPexFt, 0),
        unit: 'linear ft 1/2" PEX',
        label: 'Total PEX Tubing Required (incl. 12% manifold leaders)',
        secondary: [
          { label: 'Recommended Balanced Manifold Loops (≤280 ft/loop)', value: `${loops} loops (~${fmtNum(loopLen, 0)} ft each)` },
          { label: 'Design Heat Load & Hydronic Flow', value: `${fmtNum(totalBtuHr, 0)} BTU/hr | ${fmtNum(flowGpm, 2)} GPM total` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'french-drain-perforated-pipe-gravel-volume-calculator',
    title: 'French Drain Trench Excavation, #57 Gravel & Pipe Calculator',
    category: 'home-tech',
    formulaDisplay: 'Gravel Volume = (Trench W × D × L) − Pipe Displacement; Fabric = (2D + 2W + Overlap) × L',
    inputs: [
      { id: 'lengthFt', label: 'Drain Trench Length (ft)', type: 'number', defaultValue: 65, min: 5, max: 2000, step: 5 },
      { id: 'widthIn', label: 'Trench Width (inches, typical 12")', type: 'number', defaultValue: 12, min: 6, max: 36, step: 2 },
      { id: 'depthIn', label: 'Trench Depth (inches, typical 18–24")', type: 'number', defaultValue: 18, min: 8, max: 72, step: 2 },
      { id: 'pipeDiaIn', label: 'Perforated Pipe Outer Diameter (inches)', type: 'number', defaultValue: 4, min: 3, max: 8, step: 1 },
    ],
    compute: (n) => {
      if (n.lengthFt <= 0 || n.widthIn <= 0 || n.depthIn <= 0 || n.pipeDiaIn <= 0) {
        return { primary: 0, unit: '', label: '', error: 'All trench and pipe dimensions must be positive.' };
      }
      const trenchCuFt = (n.widthIn / 12) * (n.depthIn / 12) * n.lengthFt;
      const pipeRadFt = (n.pipeDiaIn / 12) / 2;
      const pipeVolCuFt = Math.PI * pipeRadFt * pipeRadFt * n.lengthFt;
      const gravelCuYd = Math.max(0.1, (trenchCuFt - pipeVolCuFt) / 27);
      const gravelTons = gravelCuYd * 1.35;
      const fabricSqFt = ((2 * n.depthIn + 2 * n.widthIn + 6) / 12) * n.lengthFt;
      return {
        primary: fmtNum(gravelCuYd, 2),
        unit: 'cubic yards (#57 stone)',
        label: 'Washed Crushed Drainage Gravel Needed',
        secondary: [
          { label: 'Estimated Gravel Weight (~1.35 tons/yd³)', value: `${fmtNum(gravelTons, 2)} tons (${Math.ceil(gravelCuYd * 54)} × 0.5-ft³ bags)` },
          { label: 'Non-Woven Geotextile Fabric Wrap', value: `${fmtNum(fabricSqFt, 0)} sq ft` },
          { label: 'Minimum 1% Gravity Slope Drop', value: `${fmtNum(n.lengthFt * 0.12, 1)} inches end-to-end` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'concrete-stairs-steps-rise-run-cubic-yards-calculator',
    title: 'Solid Concrete Exterior Steps & Stoop Cubic Yards Calculator',
    category: 'home-tech',
    formulaDisplay: 'V_yd³ = (W_in÷12) × [Σ_{i=1..N} i·(Rise_in÷12)·(Run_in÷12) + N·(Rise_in÷12)·(Landing_in÷12)] ÷ 27  (0.60 ft³/80-lb bag)',
    inputs: [
      { id: 'steps', label: 'Number of Concrete Risers', type: 'number', defaultValue: 4, min: 1, max: 20, step: 1 },
      { id: 'widthIn', label: 'Staircase Width (inches)', type: 'number', defaultValue: 48, min: 24, max: 240, step: 6 },
      { id: 'riseIn', label: 'Riser Height (inches, IRC max 7.75")', type: 'number', defaultValue: 7.25, min: 4, max: 8.5, step: 0.25 },
      { id: 'runIn', label: 'Tread Run Depth (inches, IRC min 10")', type: 'number', defaultValue: 11, min: 9, max: 18, step: 0.5 },
      { id: 'landingIn', label: 'Top Stoop Landing Depth (inches, 0 if none)', type: 'number', defaultValue: 36, min: 0, max: 180, step: 6 },
    ],
    compute: (n) => {
      const N = Math.floor(n.steps);
      if (N < 1 || n.widthIn <= 0 || n.riseIn <= 0 || n.runIn <= 0 || n.landingIn < 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive stair dimensions and steps ≥ 1.' };
      }
      const w = n.widthIn / 12;
      const r = n.riseIn / 12;
      const t = n.runIn / 12;
      const L = n.landingIn / 12;
      const stepTriSum = ((N * (N + 1)) / 2) * r * t;
      const stoopVol = N * r * L;
      const cuFt = w * (stepTriSum + stoopVol);
      const cuYd = cuFt / 27;
      const bags80lb = Math.ceil(cuFt / 0.6); // 80lb bag = 0.60 cu ft
      return {
        primary: fmtNum(cuYd, 2),
        unit: 'cubic yards',
        label: `Solid Concrete Volume (${fmtNum(cuFt, 1)} ft³)`,
        secondary: [
          { label: '80-lb Concrete Mix Bags (0.60 ft³/bag)', value: `${bags80lb} bags (+${Math.ceil(bags80lb * 1.1)} w/ 10% safety)` },
          { label: 'Total Stair Rise Height', value: `${fmtNum(N * n.riseIn, 1)} inches` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'attic-ridge-soffit-ventilation-nfa-square-inches-calculator',
    title: 'Attic Ridge & Soffit Roof Ventilation (1:150 / 1:300 NFA) Calculator',
    category: 'home-tech',
    formulaDisplay: 'Total NFA (sq in) = (Attic_SqFt × 144) / Ratio (300 w/ vapor retarder, 150 without); Split 50/50',
    inputs: [
      { id: 'atticSqft', label: 'Attic Floor Area (sq ft)', type: 'number', defaultValue: 1600, min: 100, max: 50000, step: 100 },
      {
        id: 'codeRatio',
        label: 'IRC Building Code Ventilation Ratio',
        type: 'select',
        defaultValue: '300',
        options: [
          { value: '300', label: '1:300 (Balanced 50/50 Low-High + Vapor Barrier)' },
          { value: '150', label: '1:150 (No Vapor Retarder / Conservative)' },
        ],
      },
      { id: 'ridgeNfaPerFt', label: 'Ridge Vent NFA Rating (sq in / linear ft, typical 18)', type: 'number', defaultValue: 18, min: 6, max: 30, step: 1 },
    ],
    compute: (n, raw) => {
      if (n.atticSqft <= 0 || n.ridgeNfaPerFt <= 0) return { primary: 0, unit: '', label: '', error: 'Attic area and vent rating must be positive.' };
      const ratio = parseInt(String(raw.codeRatio ?? '300'), 10) || 300;
      const totalNfa = (n.atticSqft * 144) / ratio;
      const intakeNfa = totalNfa / 2;
      const exhaustNfa = totalNfa / 2;
      const minRidgeFt = exhaustNfa / n.ridgeNfaPerFt;
      return {
        primary: fmtNum(totalNfa, 0),
        unit: 'sq in total NFA',
        label: `Required Net Free Ventilation Area (1:${ratio})`,
        secondary: [
          { label: 'Balanced 50% Soffit Intake / 50% Ridge Exhaust', value: `${fmtNum(intakeNfa, 0)} in² soffit + ${fmtNum(exhaustNfa, 0)} in² ridge` },
          { label: 'Minimum Ridge Vent Length Required', value: `${fmtNum(minRidgeFt, 1)} linear ft` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'solar-water-heater-collector-area-glycol-loop-calculator',
    title: 'Solar Thermal Water Heater Collector Area & Storage Tank Calculator',
    category: 'home-tech',
    formulaDisplay: 'Daily Thermal Demand Q = Gal × 8.34 × ΔT; Collector Area = Q / (Insolation × η_col)',
    inputs: [
      { id: 'dailyGal', label: 'Daily Hot Water Demand (gallons/day, ~20 gal/person)', type: 'number', defaultValue: 65, min: 10, max: 2000, step: 5 },
      { id: 'deltaTF', label: 'Cold Supply to 125°F Tank Rise (°F)', type: 'number', defaultValue: 68, min: 20, max: 110, step: 2 },
      { id: 'sunHours', label: 'Peak Solar Thermal Insolation (kWh/m²·day)', type: 'number', defaultValue: 4.8, min: 1.5, max: 8.5, step: 0.2 },
      { id: 'solarFrac', label: 'Target Annual Solar Heating Fraction (%)', type: 'number', defaultValue: 75, min: 20, max: 100, step: 5 },
    ],
    compute: (n) => {
      if (n.dailyGal <= 0 || n.deltaTF <= 0 || n.sunHours <= 0 || n.solarFrac <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Positive demand, ΔT, sun hours, and solar fraction required.' };
      }
      const btuDay = n.dailyGal * 8.34 * n.deltaTF * (n.solarFrac / 100);
      const kwhDay = btuDay / 3412.14;
      const eff = 0.55; // typical glazed flat-plate / evacuated tube net system efficiency
      const m2 = kwhDay / (n.sunHours * eff);
      const sqft = m2 * 10.7639;
      const tankGal = Math.max(50, Math.round((n.dailyGal * 1.4) / 10) * 10);
      return {
        primary: fmtNum(sqft, 1),
        unit: 'sq ft collector',
        label: `Required Solar Collector Aperture (${fmtNum(m2, 2)} m²)`,
        secondary: [
          { label: 'Recommended Solar Storage Tank Size', value: `${tankGal} gallons (~1.4× daily draw)` },
          { label: 'Daily Solar Energy Harvested', value: `${fmtNum(kwhDay, 2)} kWh_th/day (${fmtNum(btuDay, 0)} BTU/day)` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'ceiling-joist-span-deflection-lumber-grade-calculator',
    title: 'Wood Floor Joist Uniform Load Bending & L/360 Deflection Calculator',
    category: 'home-tech',
    formulaDisplay: 'Uniform δ_max = 5 w L⁴ / (384 E I); Section Inertia I = b·d³ / 12 (2×8=1.5"×7.25", 2×10=1.5"×9.25")',
    inputs: [
      { id: 'spanFt', label: 'Clear Joist Span L (ft)', type: 'number', defaultValue: 14, min: 4, max: 32, step: 1 },
      { id: 'ocIn', label: 'Joist Spacing On-Center (12", 16", or 24")', type: 'number', defaultValue: 16, min: 12, max: 24, step: 4 },
      { id: 'actualDepthIn', label: 'Actual Lumber Depth d (2×8=7.25, 2×10=9.25, 2×12=11.25)', type: 'number', defaultValue: 9.25, min: 5.5, max: 14, step: 0.25 },
      { id: 'totalPsf', label: 'Design Live + Dead Floor Load (psf, residential = 50)', type: 'number', defaultValue: 50, min: 20, max: 150, step: 5 },
      { id: 'ePsi', label: 'Lumber Elastic Modulus E (psi, #2 Doug Fir = 1,600,000)', type: 'number', defaultValue: 1600000, min: 800000, max: 2500000, step: 100000 },
    ],
    compute: (n) => {
      if (n.spanFt <= 0 || n.ocIn <= 0 || n.actualDepthIn <= 0 || n.totalPsf <= 0 || n.ePsi <= 0) {
        return { primary: 0, unit: '', label: '', error: 'All structural lumber and load inputs must be positive.' };
      }
      const L = n.spanFt * 12;
      const wLbIn = (n.totalPsf * (n.ocIn / 12)) / 12;
      const I = (1.5 * Math.pow(n.actualDepthIn, 3)) / 12;
      const deltaIn = (5 * wLbIn * Math.pow(L, 4)) / (384 * n.ePsi * I);
      const maxMomentInLb = (wLbIn * L * L) / 8;
      const fbPsi = (maxMomentInLb * (n.actualDepthIn / 2)) / I;
      const ratio = Math.round(L / Math.max(1e-6, deltaIn));
      return {
        primary: fmtNum(deltaIn, 3),
        unit: `in (L/${ratio})`,
        label: 'Mid-Span Elastic Joist Deflection',
        secondary: [
          { label: 'Peak Extreme-Fiber Bending Stress (f_b)', value: `${fmtNum(fbPsi, 0)} psi` },
          { label: 'IRC L/360 Stiffness Check', value: deltaIn <= L / 360 ? 'Passes L/360 (≤ ' + fmtNum(L / 360, 3) + '")' : 'Exceeds L/360 — Use deeper joist or 12" OC' },
        ],
      };
    },
  })
];

import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';
import { roundHalfUp, formatFixedHalfUp } from '../../../utils/decimalRounding';

export const stage2HealthPart3Specs: CalculatorSpec[] = [

  makeFormulaSpec({
    slug: 'barbell-plate-loader-percentage-warmup-calculator',
    title: 'Barbell Plate Loading Per Side & 5-Step Warmup Progression Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Per-Side Load = (Target Weight − Barbell Weight) / 2 decomposed into standard plates',
    inputs: [
      { id: 'target', label: 'Target Working Weight (kg or lb)', type: 'number', defaultValue: 142.5, min: 20, max: 1000, step: 2.5 },
      { id: 'barWt', label: 'Barbell Weight (20 kg or 45 lb)', type: 'number', defaultValue: 20, min: 5, max: 35, step: 2.5 },
      {
        id: 'unitSys',
        label: 'Plate Set Standard',
        type: 'select',
        defaultValue: 'kg',
        options: [
          { value: 'kg', label: 'Metric Plates (25, 20, 15, 10, 5, 2.5, 1.25 kg)' },
          { value: 'lb', label: 'Imperial Plates (45, 35, 25, 10, 5, 2.5 lb)' },
        ],
      },
    ],
    compute: (n, raw) => {
      if (n.target < n.barWt || n.barWt <= 0) return { primary: 0, unit: '', label: '', error: 'Target weight must be ≥ barbell weight.' };
      const unit = raw.unitSys === 'lb' ? 'lb' : 'kg';
      const denoms = unit === 'lb' ? [45, 35, 25, 10, 5, 2.5] : [25, 20, 15, 10, 5, 2.5, 1.25];
      let rem = (n.target - n.barWt) / 2;
      const parts: string[] = [];
      for (const p of denoms) {
        const cnt = Math.floor((rem + 1e-6) / p);
        if (cnt > 0) {
          parts.push(`${cnt}×${p}`);
          rem -= cnt * p;
        }
      }
      const loadedPerSide = (n.target - n.barWt) / 2 - Math.max(0, rem);
      const actualTotal = n.barWt + 2 * loadedPerSide;
      const w50 = Math.max(n.barWt, Math.round((0.5 * n.target) / 2.5) * 2.5);
      const w70 = Math.max(n.barWt, Math.round((0.7 * n.target) / 2.5) * 2.5);
      const w85 = Math.max(n.barWt, Math.round((0.85 * n.target) / 2.5) * 2.5);
      return {
        primary: parts.length ? parts.join(' + ') : 'Empty Bar',
        unit: `${unit} / side`,
        label: 'Plates Required on Each Side',
        secondary: [
          { label: 'Actual Loaded Bar Total', value: `${fmtNum(actualTotal, 2)} ${unit}` },
          { label: 'RAMP Warmup Sets (Bar / 50%×5 / 70%×3 / 85%×1)', value: `${n.barWt} → ${w50} → ${w70} → ${w85} ${unit}` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'coggan-power-to-weight-watts-per-kg-category-calculator',
    title: 'Cycling Power-to-Weight (W/kg) & Coggan Category Benchmark Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Relative Power (W/kg) = Power (W) / Bodyweight (kg)',
    inputs: [
      { id: 'sex', label: 'Category Reference Chart', type: 'select', defaultValue: 'male', options: [{ value: 'male', label: 'Men Road Categories' }, { value: 'female', label: 'Women Road Categories' }] },
      { id: 'ftpW', label: 'Functional Threshold Power FTP (Watts)', type: 'number', defaultValue: 295, min: 40, max: 700, step: 5 },
      { id: 'bwKg', label: 'Rider Bodyweight (kg)', type: 'number', defaultValue: 72, min: 35, max: 180, step: 0.5 },
    ],
    compute: (n, raw) => {
      if (n.ftpW <= 0 || n.bwKg <= 0) return { primary: 0, unit: '', label: '', error: 'FTP and bodyweight must be positive.' };
      const wkg = n.ftpW / n.bwKg;
      const isF = raw.sex === 'female';
      const tier = !isF
        ? wkg >= 5.6 ? 'World Tour / Pro (≥5.6 W/kg)' : wkg >= 4.7 ? 'Cat 1 / Elite Domestic (4.7–5.59)' : wkg >= 3.9 ? 'Cat 2 (3.9–4.69)' : wkg >= 3.2 ? 'Cat 3 (3.2–3.89)' : wkg >= 2.5 ? 'Cat 4 / Strong Recreational (2.5–3.19)' : 'Cat 5 / Novice (<2.5)'
        : wkg >= 4.9 ? 'World Tour / Pro (≥4.9 W/kg)' : wkg >= 4.1 ? 'Cat 1 / Elite (4.1–4.89)' : wkg >= 3.4 ? 'Cat 2 (3.4–4.09)' : wkg >= 2.8 ? 'Cat 3 (2.8–3.39)' : wkg >= 2.1 ? 'Cat 4 / Strong Recreational (2.1–2.79)' : 'Cat 5 / Novice (<2.1)';
      return {
        primary: fmtNum(wkg, 2),
        unit: 'W/kg',
        label: 'FTP Power-to-Weight Ratio',
        secondary: [
          { label: 'Coggan Competitive Tier', value: tier },
          { label: 'Est. Climb Speed Penalty per +1 kg', value: `~${fmtNum((1 / n.bwKg) * 100, 2)}% power/weight drop` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'hiking-naismith-tobler-pace-elevation-time-calculator',
    title: "Hiking Trail Time (Tobler's Function & Naismith's Rule) Calculator",
    category: 'health-fitness',
    formulaDisplay: 'Tobler v = 6·exp(−3.5|slope + 0.05|); Naismith = dist/5kmh + climb/600m',
    inputs: [
      { id: 'distKm', label: 'Horizontal Trail Distance (km)', type: 'number', defaultValue: 14, min: 0.1, max: 500, step: 0.5 },
      { id: 'gainM', label: 'Cumulative Elevation Gain (meters)', type: 'number', defaultValue: 750, min: 0, max: 20000, step: 50 },
      { id: 'fitnessMult', label: 'Pack / Terrain Factor (1.0 = trail, 1.25 = heavy pack)', type: 'number', defaultValue: 1.0, min: 0.6, max: 2.5, step: 0.05 },
    ],
    compute: (n) => {
      if (n.distKm <= 0 || n.gainM < 0 || n.fitnessMult <= 0) return { primary: 0, unit: '', label: '', error: 'Require positive distance, gain ≥ 0, and factor > 0.' };
      const naismithHrs = (n.distKm / 5 + n.gainM / 600) * n.fitnessMult;
      const avgSlope = n.gainM / (n.distKm * 1000);
      const toblerSpeed = 6 * Math.exp(-3.5 * Math.abs(avgSlope + 0.05));
      const toblerHrs = (n.distKm / toblerSpeed) * n.fitnessMult;
      const hrs = Math.floor(naismithHrs);
      const mins = Math.round((naismithHrs - hrs) * 60);
      return {
        primary: `${hrs}h ${String(mins).padStart(2, '0')}m`,
        unit: '',
        label: "Naismith Moving Trail Time",
        secondary: [
          { label: "Tobler's Exponential Uphill Estimate", value: `${fmtNum(toblerHrs, 2)} hrs (${fmtNum(toblerSpeed, 2)} km/h)` },
          { label: 'Average Uphill Gradient', value: `${fmtNum(avgSlope * 100, 1)}%` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'rucking-calorie-pandolf-load-carriage-calculator',
    title: 'Rucking Calorie Burn (USARIEM Pandolf Load-Carriage Equation) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'M = 1.5W + 2.0(W+L)(L/W)² + η(W+L)(1.5V² + 0.35VG) [W], V = km/h÷3.6; Total_kcal = M × 0.01433 × Minutes',
    inputs: [
      { id: 'bodyKg', label: 'Body Weight (kg)', type: 'number', defaultValue: 80, min: 30, max: 250, step: 1 },
      { id: 'loadKg', label: 'Ruck / Backpack Weight (kg)', type: 'number', defaultValue: 20, min: 0, max: 100, step: 1 },
      { id: 'speedKmh', label: 'Marching Speed (km/h)', type: 'number', defaultValue: 5.2, min: 1, max: 12, step: 0.2 },
      { id: 'gradePct', label: 'Trail Grade (%)', type: 'number', defaultValue: 4, min: 0, max: 40, step: 1 },
      {
        id: 'terrain',
        label: 'Surface Terrain Factor (η)',
        type: 'select',
        defaultValue: '1.2',
        options: [
          { value: '1.0', label: '1.0 — Paved Road' },
          { value: '1.1', label: '1.1 — Packed Dirt Trail' },
          { value: '1.2', label: '1.2 — Light Brush / Gravel' },
          { value: '1.5', label: '1.5 — Heavy Brush / Soft Mud' },
          { value: '2.1', label: '2.1 — Loose Dry Sand' },
        ],
      },
      { id: 'minutes', label: 'Ruck Duration (minutes)', type: 'number', defaultValue: 60, min: 5, max: 1440, step: 5 },
    ],
    compute: (n, raw) => {
      if (n.bodyKg <= 0 || n.loadKg < 0 || n.speedKmh <= 0 || n.gradePct < 0 || n.minutes <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive weight, speed, duration, and non-negative load/grade.' };
      }
      const eta = parseFloat(String(raw.terrain || '1.2')) || 1.2;
      const V = n.speedKmh / 3.6; // m/s
      const WL = n.bodyKg + n.loadKg;
      const watts = 1.5 * n.bodyKg + 2.0 * WL * Math.pow(n.loadKg / n.bodyKg, 2) + eta * WL * (1.5 * V * V + 0.35 * V * n.gradePct);
      const kcalPerMin = watts * 0.01433;
      const totalKcal = kcalPerMin * n.minutes;
      return {
        primary: fmtNum(totalKcal, 0),
        unit: 'kcal',
        label: 'Total Rucking Energy Expenditure',
        secondary: [
          { label: 'Burn Rate', value: `${fmtNum(kcalPerMin * 60, 0)} kcal/hr (${fmtNum(watts, 0)} W)` },
          { label: 'Pack-to-Bodyweight Ratio', value: `${fmtNum((n.loadKg / n.bodyKg) * 100, 1)}%` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'rowing-erg-weight-adjusted-score-watt-pace-calculator',
    title: 'Concept2 Rowing Weight-Adjusted Score & Watts-to-500m Split Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Watts = 2.80 / (split_sec / 500)³; Wf = (Bodyweight_lb / 270)^0.222',
    inputs: [
      { id: 'splitSec', label: 'Average 500m Split Time (seconds, e.g., 105 = 1:45.0)', type: 'number', defaultValue: 105, min: 65, max: 300, step: 0.5 },
      { id: 'bwKg', label: 'Rower Bodyweight (kg)', type: 'number', defaultValue: 78, min: 35, max: 200, step: 0.5 },
      { id: 'distM', label: 'Piece Distance (meters)', type: 'number', defaultValue: 2000, min: 100, max: 42195, step: 100 },
    ],
    compute: (n) => {
      if (n.splitSec <= 0 || n.bwKg <= 0 || n.distM <= 0) return { primary: 0, unit: '', label: '', error: 'Split, weight, and distance must be positive.' };
      const pacePerM = n.splitSec / 500;
      const watts = 2.8 / Math.pow(pacePerM, 3);
      const bwLb = n.bwKg * 2.20462;
      const wf = Math.pow(bwLb / 270, 0.222);
      const totalSec = (n.distM / 500) * n.splitSec;
      const adjSec = totalSec * wf;
      const fmtClock = (s: number) => `${Math.floor(s / 60)}:${formatFixedHalfUp(s % 60, 1).padStart(4, '0')}`;
      return {
        primary: fmtNum(watts, 1),
        unit: 'Watts',
        label: 'Average Ergometer Power',
        secondary: [
          { label: `${n.distM}m Raw Finish Time`, value: fmtClock(totalSec) },
          { label: 'Concept2 Weight-Adjusted Time', value: `${fmtClock(adjSec)} (Wf=${fmtNum(wf, 4)})` },
          { label: 'Watts per kg Bodyweight', value: `${fmtNum(watts / n.bwKg, 2)} W/kg` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'triathlon-finish-time-split-transition-calculator',
    title: 'Triathlon Total Finish Time & Discipline Split Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Total = Swim + T1 + Bike + T2 + Run across Sprint, Olympic, 70.3, and Ironman distances',
    inputs: [
      {
        id: 'race',
        label: 'Triathlon Distance',
        type: 'select',
        defaultValue: '70.3',
        options: [
          { value: 'sprint', label: 'Sprint (750m / 20km / 5km)' },
          { value: 'olympic', label: 'Olympic (1.5km / 40km / 10km)' },
          { value: '70.3', label: 'Half Ironman 70.3 (1.9km / 90km / 21.1km)' },
          { value: '140.6', label: 'Full Ironman 140.6 (3.8km / 180km / 42.2km)' },
        ],
      },
      { id: 'swimPaceSec', label: 'Swim Pace (sec / 100m, e.g., 105 = 1:45)', type: 'number', defaultValue: 105, min: 50, max: 300, step: 1 },
      { id: 'bikeKmh', label: 'Average Bike Speed (km/h)', type: 'number', defaultValue: 33, min: 12, max: 55, step: 0.5 },
      { id: 'runPaceMin', label: 'Run Pace (min / km)', type: 'number', defaultValue: 5.0, min: 2.8, max: 12, step: 0.1 },
      { id: 'transitionsMin', label: 'Combined T1 + T2 Transition Time (min)', type: 'number', defaultValue: 7, min: 0, max: 60, step: 0.5 },
    ],
    compute: (n, raw) => {
      if (n.swimPaceSec <= 0 || n.bikeKmh <= 0 || n.runPaceMin <= 0 || n.transitionsMin < 0) {
        return { primary: 0, unit: '', label: '', error: 'All paces, speed, and transitions must be valid.' };
      }
      const distMap: Record<string, [number, number, number]> = {
        sprint: [750, 20, 5],
        olympic: [1500, 40, 10],
        '70.3': [1900, 90, 21.0975],
        '140.6': [3800, 180, 42.195],
      };
      const [sM, bKm, rKm] = distMap[String(raw.race || '70.3')] || distMap['70.3'];
      const swimMin = ((sM / 100) * n.swimPaceSec) / 60;
      const bikeMin = (bKm / n.bikeKmh) * 60;
      const runMin = rKm * n.runPaceMin;
      const totalMin = swimMin + bikeMin + runMin + n.transitionsMin;
      const fmtHMS = (m: number) => {
        const totS = Math.round(m * 60);
        const h = Math.floor(totS / 3600);
        const mm = Math.floor((totS % 3600) / 60);
        const ss = totS % 60;
        return `${h}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
      };
      return {
        primary: fmtHMS(totalMin),
        unit: 'h:mm:ss',
        label: 'Projected Triathlon Finish Time',
        secondary: [
          { label: 'Swim Split', value: fmtHMS(swimMin) },
          { label: 'Bike Split', value: fmtHMS(bikeMin) },
          { label: 'Run Split', value: fmtHMS(runMin) },
          { label: 'Transitions (T1+T2)', value: fmtHMS(n.transitionsMin) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'running-cadence-stride-length-speed-calculator',
    title: 'Running Cadence, Stride Length & Speed Biomechanics Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Speed (m/min) = Cadence (spm) × Stride Length (m); Pace = 1000 / Speed',
    inputs: [
      { id: 'cadence', label: 'Step Cadence (steps / min)', type: 'number', defaultValue: 176, min: 100, max: 250, step: 2 },
      { id: 'strideM', label: 'Step Length (meters per step)', type: 'number', defaultValue: 1.25, min: 0.4, max: 2.5, step: 0.02 },
      { id: 'heightCm', label: 'Runner Height (cm, optional ratio check)', type: 'number', defaultValue: 175, min: 120, max: 220, step: 1 },
    ],
    compute: (n) => {
      if (n.cadence <= 0 || n.strideM <= 0 || n.heightCm <= 0) return { primary: 0, unit: '', label: '', error: 'Cadence, step length, and height must be positive.' };
      const speedMPerMin = n.cadence * n.strideM;
      const speedKmh = (speedMPerMin * 60) / 1000;
      const paceMinKm = 1000 / speedMPerMin;
      const paceMin = Math.floor(paceMinKm);
      const paceSec = Math.round((paceMinKm - paceMin) * 60);
      const stepToHeight = n.strideM / (n.heightCm / 100);
      return {
        primary: `${paceMin}:${String(paceSec).padStart(2, '0')}`,
        unit: '/ km',
        label: 'Running Pace from Cadence × Step Length',
        secondary: [
          { label: 'Running Speed', value: `${fmtNum(speedKmh, 2)} km/h (${fmtNum(speedKmh / 1.60934, 2)} mph)` },
          { label: 'Step Length / Height Ratio', value: fmtNum(stepToHeight, 2) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'max-heart-rate-tanaka-gulati-hunt-age-calculator',
    title: 'Age-Predicted Maximum Heart Rate (Tanaka, Gulati & Nes Consensus) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Tanaka = 208 − 0.7·Age; Gulati (Women) = 206 − 0.88·Age; HUNT = 211 − 0.64·Age',
    inputs: [
      { id: 'age', label: 'Age (years)', type: 'number', defaultValue: 38, min: 10, max: 100, step: 1 },
      { id: 'sex', label: 'Biological Sex', type: 'select', defaultValue: 'male', options: [{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }] },
    ],
    compute: (n, raw) => {
      if (n.age < 10 || n.age > 110) return { primary: 0, unit: '', label: '', error: 'Require age between 10 and 110.' };
      const tanaka = 208 - 0.7 * n.age;
      const hunt = 211 - 0.64 * n.age;
      const gulati = 206 - 0.88 * n.age;
      const fox = 220 - n.age;
      const primaryHr = raw.sex === 'female' ? gulati : tanaka;
      return {
        primary: fmtNum(primaryHr, 0),
        unit: 'bpm',
        label: raw.sex === 'female' ? 'Gulati Women-Specific Max HR' : 'Tanaka Regression Max HR',
        secondary: [
          { label: 'Tanaka / HUNT Fit Adult', value: `${fmtNum(tanaka, 0)} / ${fmtNum(hunt, 0)} bpm` },
          { label: 'Legacy 220 − Age (Fox)', value: `${fmtNum(fox, 0)} bpm` },
          { label: 'Zone 2 (65–75%) / Zone 4 (85–90%)', value: `${fmtNum(0.65 * primaryHr, 0)}–${fmtNum(0.75 * primaryHr, 0)} / ${fmtNum(0.85 * primaryHr, 0)}–${fmtNum(0.9 * primaryHr, 0)} bpm` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'relative-energy-deficiency-sport-ea-red-s-calculator',
    title: 'Energy Availability (RED-S / IOC Athlete Fueling) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'EA = (Energy Intake − Exercise Energy Expenditure) / Fat-Free Mass (kcal/kg FFM/day)',
    inputs: [
      { id: 'intakeKcal', label: 'Daily Dietary Energy Intake (kcal)', type: 'number', defaultValue: 2400, min: 500, max: 10000, step: 50 },
      { id: 'eeeKcal', label: 'Planned Exercise Energy Expenditure (kcal)', type: 'number', defaultValue: 750, min: 0, max: 6000, step: 25 },
      { id: 'ffmKg', label: 'Fat-Free Mass FFM (kg)', type: 'number', defaultValue: 55, min: 20, max: 140, step: 0.5 },
    ],
    compute: (n) => {
      if (n.intakeKcal <= 0 || n.eeeKcal < 0 || n.ffmKg <= 0) return { primary: 0, unit: '', label: '', error: 'Require positive intake and FFM.' };
      const ea = (n.intakeKcal - n.eeeKcal) / n.ffmKg;
      const status =
        ea < 30 ? 'Low Energy Availability (<30 kcal/kg FFM) — elevated RED-S hormonal, bone & immune risk' :
        ea < 45 ? 'Sub-Optimal / Weight-Loss Zone (30–44 kcal/kg FFM)' :
        'Optimal Physiological Availability (≥45 kcal/kg FFM)';
      return {
        primary: fmtNum(ea, 1),
        unit: 'kcal/kg FFM',
        label: 'Daily Energy Availability (EA)',
        secondary: [
          { label: 'IOC Clinical RED-S Threshold', value: status },
          { label: 'Target Intake for 45 kcal/kg FFM', value: `${fmtNum(45 * n.ffmKg + n.eeeKcal, 0)} kcal/day` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'wind-chill-frostbite-risk-exposure-time-calculator',
    title: 'NWS Wind Chill Temperature & Frostbite Exposure Time Calculator',
    category: 'health-fitness',
    formulaDisplay: 'WCT (°F) = 35.74 + 0.6215·T − 35.75·V^0.16 + 0.4275·T·V^0.16',
    inputs: [
      { id: 'tempC', label: 'Air Temperature (°C, ≤ 10°C)', type: 'number', defaultValue: -15, min: -60, max: 15, step: 1 },
      { id: 'windKmh', label: 'Sustained Wind Speed (km/h, ≥ 4.8)', type: 'number', defaultValue: 35, min: 0, max: 200, step: 2 },
    ],
    compute: (n) => {
      const vSafe = Math.max(4.8, n.windKmh);
      const wctC =
        n.tempC <= 10 && n.windKmh >= 4.8
          ? 13.12 + 0.6215 * n.tempC - 11.37 * Math.pow(vSafe, 0.16) + 0.3965 * n.tempC * Math.pow(vSafe, 0.16)
          : n.tempC;
      const wctF = (wctC * 9) / 5 + 32;
      const risk =
        wctC <= -55 ? 'Extreme Hazard: Exposed skin freezes in < 2 minutes' :
        wctC <= -40 ? 'Severe Hazard: Frostbite in 5–10 minutes' :
        wctC <= -28 ? 'High Hazard: Frostbite in 10–30 minutes' :
        wctC <= -10 ? 'Moderate Cold Risk: Dress in windproof layers' :
        'Low Frostbite Risk';
      return {
        primary: fmtNum(wctC, 1),
        unit: '°C',
        label: 'NWS Wind Chill Equivalent Temperature',
        secondary: [
          { label: 'Wind Chill in Fahrenheit', value: `${fmtNum(wctF, 1)} °F` },
          { label: 'NWS Frostbite Onset Guidance', value: risk },
        ],
      };
    },
  })
];

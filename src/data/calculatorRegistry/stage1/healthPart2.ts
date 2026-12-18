import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1HealthPart2Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'jack-daniels-vdot-running-fitness-calculator',
    title: "Jack Daniels' VDOT Running Fitness & Training Pace Estimator",
    category: 'health-fitness',
    formulaDisplay: 'VO₂(v) = −4.60 + 0.182258v + 0.000104v²;  VDOT = VO₂ / %VO₂max(t)',
    inputs: [
      { id: 'distM', label: 'Race Distance', type: 'number', unit: 'meters', defaultValue: 5000, min: 800, max: 42195, step: 500 },
      { id: 'timeMin', label: 'Finish Time', type: 'number', unit: 'minutes', defaultValue: 22.5, min: 2, max: 400, step: 0.5 },
    ],
    compute: (n) => {
      if (n.distM <= 0 || n.timeMin <= 0) return { primary: 0, unit: '', label: '', error: 'Distance and finish time must be > 0.' };
      const v = n.distM / n.timeMin;
      const vo2 = -4.6 + 0.182258 * v + 0.000104 * v * v;
      const pctMax = 0.8 + 0.1894393 * Math.exp(-0.012778 * n.timeMin) + 0.2989558 * Math.exp(-0.1932605 * n.timeMin);
      const vdot = vo2 / pctMax;
      const paceKm = n.timeMin / (n.distM / 1000);
      return {
        primary: fmtNum(vdot, 1),
        unit: 'VDOT',
        label: 'Estimated Running VDOT Score',
        secondary: [
          { label: 'Race Pace', value: `${fmtNum(paceKm, 2)} min/km (${fmtNum(paceKm * 1.60934, 2)} min/mi)` },
          { label: 'Aerobic Threshold Pace (~88% VDOT)', value: `${fmtNum(paceKm * 1.04, 2)} min/km` },
        ],
        steps: [`Velocity ${fmtNum(v, 1)} m/min → VO₂=${fmtNum(vo2, 1)} at ${fmtNum(pctMax * 100, 1)}% max → VDOT ${fmtNum(vdot, 1)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'running-economy-oxygen-cost-calculator',
    title: 'Running Economy (mL O₂/kg/km) Efficiency Calculator',
    category: 'health-fitness',
    formulaDisplay: 'RE = (Steady-State VO₂ [mL/kg/min] × 60) / Speed [km/h]',
    inputs: [
      { id: 'vo2', label: 'Steady Submaximal VO₂ Uptake', type: 'number', unit: 'mL/kg/min', defaultValue: 44, min: 15, max: 85, step: 1 },
      { id: 'speedKmh', label: 'Treadmill / Track Running Speed', type: 'number', unit: 'km/h', defaultValue: 13.5, min: 4, max: 25, step: 0.5 },
    ],
    compute: (n) => {
      if (n.vo2 <= 0 || n.speedKmh <= 0) return { primary: 0, unit: '', label: '', error: 'VO₂ and running speed must be > 0.' };
      const re = (n.vo2 * 60) / n.speedKmh;
      const tier = re < 190 ? 'Elite Running Economy (<190)' : re <= 215 ? 'Good / Competitive (190–215)' : 'Developing Economy (>215)';
      return {
        primary: fmtNum(re, 1),
        unit: 'mL O₂ / kg / km',
        label: 'Oxygen Cost per Kilometer (RE)',
        secondary: [{ label: 'Efficiency Benchmark', value: tier }],
        steps: [`(${n.vo2} × 60) ÷ ${n.speedKmh} = ${fmtNum(re, 1)} mL/kg/km.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'triathlon-bike-tss-intensity-factor-calculator',
    title: 'Cycling Training Stress Score (TSS) & Intensity Factor (IF) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'IF = NP / FTP;  TSS = [(sec × NP × IF) / (FTP × 3,600)] × 100',
    inputs: [
      { id: 'npWatts', label: 'Normalized Power (NP)', type: 'number', unit: 'W', defaultValue: 215, min: 20, max: 1000, step: 5 },
      { id: 'ftpWatts', label: 'Functional Threshold Power (FTP)', type: 'number', unit: 'W', defaultValue: 260, min: 50, max: 600, step: 5 },
      { id: 'minutes', label: 'Ride Moving Duration', type: 'number', unit: 'min', defaultValue: 90, min: 1, max: 1440, step: 5 },
    ],
    compute: (n) => {
      if (n.npWatts <= 0 || n.ftpWatts <= 0 || n.minutes <= 0) return { primary: 0, unit: '', label: '', error: 'Power and duration must be > 0.' };
      const intensity = n.npWatts / n.ftpWatts;
      const tss = ((n.minutes * 60 * n.npWatts * intensity) / (n.ftpWatts * 3600)) * 100;
      return {
        primary: fmtNum(tss, 0),
        unit: 'TSS points',
        label: 'Workout Training Stress Score',
        secondary: [
          { label: 'Intensity Factor (IF)', value: fmtNum(intensity, 3) },
          { label: 'Total Mechanical Work', value: `${fmtStr((n.npWatts * n.minutes * 60) / 1000, 0)} kJ` },
        ],
        steps: [`IF = ${fmtNum(intensity, 3)}; TSS = (${n.minutes}/60) × IF² × 100 = ${fmtNum(tss, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'swimming-swolf-stroke-efficiency-calculator',
    title: 'Swimming SWOLF Score & Distance-Per-Stroke (DPS) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'SWOLF = Lap Seconds + Strokes per Lap;  DPS = Pool Length / Strokes',
    inputs: [
      { id: 'poolM', label: 'Pool Length', type: 'number', unit: 'meters', defaultValue: 25, min: 15, max: 100, step: 25 },
      { id: 'lapSec', label: 'Time per Pool Length', type: 'number', unit: 'sec', defaultValue: 21, min: 7, max: 120, step: 0.5 },
      { id: 'strokes', label: 'Arm Strokes per Length', type: 'number', defaultValue: 17, min: 5, max: 80, step: 1 },
    ],
    compute: (n) => {
      if (n.poolM <= 0 || n.lapSec <= 0 || n.strokes <= 0) return { primary: 0, unit: '', label: '', error: 'Pool length, time, and strokes must be > 0.' };
      const swolf = n.lapSec + n.strokes;
      const dps = n.poolM / n.strokes;
      return {
        primary: fmtNum(swolf, 1),
        unit: 'SWOLF score (lower = better)',
        label: 'Pool SWOLF Efficiency Index',
        secondary: [
          { label: 'Distance Per Stroke (DPS)', value: `${fmtNum(dps, 2)} m/stroke` },
          { label: 'Projected 100m Pace', value: `${fmtNum((100 / n.poolM) * n.lapSec, 1)} s` },
        ],
        steps: [`SWOLF = ${n.lapSec}s + ${n.strokes} strokes = ${fmtNum(swolf, 1)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'rowing-ergometer-500m-split-watts-calculator',
    title: 'Rowing Ergometer 500m Pace Split ↔ Watts Power Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Watts = 2.80 / (Split_sec / 500)³',
    inputs: [
      { id: 'splitMin', label: '500m Split Minutes', type: 'number', unit: 'min', defaultValue: 1, min: 0, max: 10, step: 1 },
      { id: 'splitSec', label: '500m Split Seconds', type: 'number', unit: 'sec', defaultValue: 55, min: 0, max: 59.9, step: 1 },
    ],
    compute: (n) => {
      const totSec = n.splitMin * 60 + n.splitSec;
      if (totSec <= 20) return { primary: 0, unit: '', label: '', error: '500m split must exceed 20 seconds.' };
      const paceMs = 500 / totSec;
      const watts = 2.8 * Math.pow(paceMs, 3);
      const est2kSec = totSec * 4;
      const m2 = Math.floor(est2kSec / 60);
      const s2 = Math.round(est2kSec % 60);
      return {
        primary: fmtNum(watts, 1),
        unit: 'Watts',
        label: 'Concept2 Ergometer Power Output',
        secondary: [{ label: '2,000m Finish Time at Split', value: `${m2}:${String(s2).padStart(2, '0')}` }],
        steps: [`Pace ${fmtNum(paceMs, 3)} m/s → 2.80 × (${fmtNum(paceMs, 3)})³ = ${fmtNum(watts, 1)} W.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'cycling-cda-drag-watt-speed-calculator',
    title: 'Cycling Aerodynamic CdA Power Demand & Flat Speed Calculator',
    category: 'health-fitness',
    formulaDisplay: 'P_total = [½ρ·CdA·v³ + Crr·m·g·v + m·g·grade·v] / (1 − DrivetrainLoss)',
    inputs: [
      { id: 'massKg', label: 'Total Rider + Bike Mass', type: 'number', unit: 'kg', defaultValue: 80, min: 35, max: 200, step: 2 },
      { id: 'speedKmh', label: 'Target Riding Speed', type: 'number', unit: 'km/h', defaultValue: 35, min: 5, max: 85, step: 1 },
      { id: 'cda', label: 'Drag Area (CdA: 0.23 TT / 0.32 Drops)', type: 'number', unit: 'm²', defaultValue: 0.32, min: 0.15, max: 0.7, step: 0.02 },
      { id: 'gradePct', label: 'Road Gradient', type: 'number', unit: '%', defaultValue: 0, min: -15, max: 25, step: 0.5 },
    ],
    compute: (n) => {
      if (n.massKg <= 0 || n.speedKmh <= 0 || n.cda <= 0) return { primary: 0, unit: '', label: '', error: 'Mass, speed, and CdA must be > 0.' };
      const v = n.speedKmh / 3.6;
      const pAero = 0.5 * 1.225 * n.cda * v * v * v;
      const pRoll = 0.004 * n.massKg * 9.80665 * v;
      const pGrav = n.massKg * 9.80665 * (n.gradePct / 100) * v;
      const pPedal = Math.max(0, (pAero + pRoll + pGrav) / 0.975);
      return {
        primary: fmtNum(pPedal, 0),
        unit: 'Watts at pedals',
        label: 'Required Cycling Power',
        secondary: [
          { label: 'Aerodynamic vs. Rolling Share', value: `${fmtNum(pAero, 0)} W aero / ${fmtNum(pRoll, 0)} W rolling` },
          { label: 'Watts per kg', value: `${fmtNum(pPedal / n.massKg, 2)} W/kg` },
        ],
        steps: [`Aero ${fmtNum(pAero, 0)}W + Roll ${fmtNum(pRoll, 0)}W + Slope ${fmtNum(pGrav, 0)}W → ${fmtNum(pPedal, 0)}W.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'wingate-anaerobic-peak-mean-power-calculator',
    title: 'Wingate 30-Second Anaerobic Power & Fatigue Index Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Fatigue Index % = [(Peak W − Min W) / Peak W] × 100',
    inputs: [
      { id: 'massKg', label: 'Athlete Body Mass', type: 'number', unit: 'kg', defaultValue: 75, min: 30, max: 180, step: 1 },
      { id: 'peakW', label: 'Peak 5-Sec Power', type: 'number', unit: 'W', defaultValue: 920, min: 50, max: 3000, step: 20 },
      { id: 'minW', label: 'Final 5-Sec Power', type: 'number', unit: 'W', defaultValue: 540, min: 20, max: 2500, step: 20 },
    ],
    compute: (n) => {
      if (n.massKg <= 0 || n.peakW <= 0 || n.minW < 0 || n.minW > n.peakW) return { primary: 0, unit: '', label: '', error: 'Require 0 ≤ Min Power ≤ Peak Power.' };
      const fi = ((n.peakW - n.minW) / n.peakW) * 100;
      return {
        primary: fmtNum(n.peakW / n.massKg, 2),
        unit: 'W/kg relative peak',
        label: 'Relative Wingate Peak Power',
        secondary: [
          { label: 'Anaerobic Fatigue Index', value: `${fmtNum(fi, 1)}% drop` },
          { label: 'Estimated Mean 30s Power', value: `${fmtNum((n.peakW + n.minW) / 2, 0)} W` },
        ],
        steps: [`${n.peakW} W ÷ ${n.massKg} kg = ${fmtNum(n.peakW / n.massKg, 2)} W/kg; FI = ${fmtNum(fi, 1)}%.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'acwr-acute-chronic-workload-ratio-calculator',
    title: 'ACWR (Acute:Chronic Workload Ratio) Athlete Injury Risk Calculator',
    category: 'health-fitness',
    formulaDisplay: 'ACWR = Acute 7-Day Load / Chronic 28-Day Weekly Average Load',
    inputs: [
      { id: 'acuteLoad', label: 'Last 7 Days Total Load (km or sRPE)', type: 'number', defaultValue: 3400, min: 1, max: 100000, step: 100 },
      { id: 'chronicWeeklyAvg', label: '4-Week Chronic Weekly Average Load', type: 'number', defaultValue: 2700, min: 1, max: 100000, step: 100 },
    ],
    compute: (n) => {
      if (n.acuteLoad <= 0 || n.chronicWeeklyAvg <= 0) return { primary: 0, unit: '', label: '', error: 'Acute and chronic loads must be > 0.' };
      const acwr = n.acuteLoad / n.chronicWeeklyAvg;
      const zone = acwr < 0.8 ? 'Undertraining Zone (<0.8)' : acwr <= 1.3 ? 'Optimal Sweet Spot (0.8–1.3)' : acwr <= 1.5 ? 'Moderate Spike Caution' : 'High Soft-Tissue Injury Danger (>1.5)';
      return {
        primary: fmtNum(acwr, 2),
        unit: 'ACWR ratio',
        label: 'Acute:Chronic Workload Ratio',
        secondary: [{ label: 'Gabbett Workload Zone', value: zone }],
        steps: [`${n.acuteLoad} ÷ ${n.chronicWeeklyAvg} = ${fmtNum(acwr, 2)} (${zone}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'sweat-rate-fluid-replacement-running-calculator',
    title: 'Athlete Sweat Rate & Hourly Hydration Loss Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Sweat Rate (L/hr) = [(Wt_pre − Wt_post)_kg + Fluid_In_L − Urine_L] / Hours',
    inputs: [
      { id: 'preKg', label: 'Pre-Exercise Body Weight', type: 'number', unit: 'kg', defaultValue: 72.0, min: 25, max: 250, step: 0.2 },
      { id: 'postKg', label: 'Post-Exercise Body Weight', type: 'number', unit: 'kg', defaultValue: 70.9, min: 25, max: 250, step: 0.2 },
      { id: 'fluidL', label: 'Fluids Consumed During Session', type: 'number', unit: 'L', defaultValue: 0.6, min: 0, max: 10, step: 0.1 },
      { id: 'hours', label: 'Exercise Duration', type: 'number', unit: 'hours', defaultValue: 1.5, min: 0.2, max: 24, step: 0.25 },
    ],
    compute: (n) => {
      if (n.preKg <= 0 || n.postKg <= 0 || n.fluidL < 0 || n.hours <= 0) return { primary: 0, unit: '', label: '', error: 'Positive weights and duration required.' };
      const netLostL = Math.max(0, n.preKg - n.postKg + n.fluidL);
      const rateLhr = netLostL / n.hours;
      const dehydPct = ((n.preKg - n.postKg) / n.preKg) * 100;
      return {
        primary: fmtNum(rateLhr, 2),
        unit: 'L / hour sweat rate',
        label: 'Hourly Sweat Loss Rate',
        secondary: [
          { label: 'Body Mass Dehydration Shift', value: `${fmtNum(dehydPct, 2)}%` },
          { label: 'Total Fluid Lost', value: `${fmtNum(netLostL * 1000, 0)} mL` },
        ],
        steps: [`(${n.preKg} − ${n.postKg} + ${n.fluidL}) ÷ ${n.hours}h = ${fmtNum(rateLhr, 2)} L/hr.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'carbohydrate-loading-race-week-grams-calculator',
    title: 'Marathon Carbohydrate Loading & Hourly Gel Fueling Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Daily Load = Mass_kg × (8–10 g/kg);  Race Fuel = Hours × Target g/hr',
    inputs: [
      { id: 'massKg', label: 'Runner Body Weight', type: 'number', unit: 'kg', defaultValue: 68, min: 30, max: 180, step: 1 },
      { id: 'loadGkg', label: 'Pre-Race Load Target (8–12 g/kg)', type: 'number', unit: 'g/kg', defaultValue: 9, min: 5, max: 12, step: 0.5 },
      { id: 'raceHrs', label: 'Projected Race Duration', type: 'number', unit: 'hours', defaultValue: 3.5, min: 0.5, max: 24, step: 0.25 },
      { id: 'carbHr', label: 'In-Race Intake Target (30–90 g/hr)', type: 'number', unit: 'g/hr', defaultValue: 60, min: 20, max: 120, step: 5 },
    ],
    compute: (n) => {
      if (n.massKg <= 0 || n.loadGkg <= 0 || n.raceHrs <= 0 || n.carbHr <= 0) return { primary: 0, unit: '', label: '', error: 'All nutrition targets must be > 0.' };
      const dailyLoadG = n.massKg * n.loadGkg;
      const raceCarbsG = n.raceHrs * n.carbHr;
      const gels22 = Math.ceil(raceCarbsG / 22);
      return {
        primary: fmtNum(dailyLoadG, 0),
        unit: 'grams carbs/day (48h pre-race)',
        label: 'Daily Carb-Loading Target',
        secondary: [
          { label: 'Total Race-Day Carbs Needed', value: `${fmtNum(raceCarbsG, 0)} g (~${gels22} standard 22g gels)` },
          { label: 'Daily Carb Energy Alone', value: `${fmtStr(dailyLoadG * 4, 0)} kcal` },
        ],
        steps: [`${n.massKg}kg × ${n.loadGkg} g/kg = ${fmtNum(dailyLoadG, 0)} g/day.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'electrolyte-hyponatremia-sodium-loss-calculator',
    title: 'Endurance Sweat Sodium Loss & Electrolyte Replacement Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Na⁺ Loss (mg/hr) = Sweat Rate (L/hr) × Sweat [Na⁺] (mg/L)',
    inputs: [
      { id: 'sweatLhr', label: 'Hourly Sweat Rate', type: 'number', unit: 'L/hr', defaultValue: 1.2, min: 0.1, max: 4.5, step: 0.1 },
      { id: 'sweatNaMgL', label: 'Sweat Sodium Concentration (Avg ~950)', type: 'number', unit: 'mg/L', defaultValue: 950, min: 200, max: 2500, step: 50 },
      { id: 'replacePct', label: 'Target Replacement Share (50–70%)', type: 'number', unit: '%', defaultValue: 60, min: 20, max: 100, step: 5 },
    ],
    compute: (n) => {
      if (n.sweatLhr <= 0 || n.sweatNaMgL <= 0 || n.replacePct <= 0) return { primary: 0, unit: '', label: '', error: 'Positive sweat & sodium inputs required.' };
      const lossHr = n.sweatLhr * n.sweatNaMgL;
      const recHr = lossHr * (n.replacePct / 100);
      return {
        primary: fmtNum(recHr, 0),
        unit: 'mg Na⁺ / hour target intake',
        label: 'Recommended Sodium Replacement',
        secondary: [{ label: 'Gross Hourly Sweat Na⁺ Loss', value: `${fmtNum(lossHr, 0)} mg/hr` }],
        steps: [`Loss = ${fmtNum(lossHr, 0)} mg/hr × ${n.replacePct}% = ${fmtNum(recHr, 0)} mg/hr.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'conicity-index-central-obesity-calculator',
    title: 'Valdez Conicity Index (Abdominal Adiposity Geometry) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'CI = Waist(m) / [0.109 × √(Weight_kg / Height_m)]',
    inputs: [
      { id: 'waistCm', label: 'Waist Circumference', type: 'number', unit: 'cm', defaultValue: 88, min: 40, max: 200, step: 1 },
      { id: 'weightKg', label: 'Body Mass', type: 'number', unit: 'kg', defaultValue: 76, min: 25, max: 300, step: 1 },
      { id: 'heightCm', label: 'Standing Height', type: 'number', unit: 'cm', defaultValue: 174, min: 100, max: 240, step: 1 },
    ],
    compute: (n) => {
      if (n.waistCm <= 0 || n.weightKg <= 0 || n.heightCm <= 0) return { primary: 0, unit: '', label: '', error: 'Positive waist, weight, and height required.' };
      const ci = (n.waistCm / 100) / (0.109 * Math.sqrt(n.weightKg / (n.heightCm / 100)));
      return {
        primary: fmtNum(ci, 3),
        unit: 'Conicity Index (1.0–1.73)',
        label: 'Valdez Abdominal Conicity Index',
        secondary: [{ label: 'Geometric Risk Profile', value: ci >= 1.25 ? 'Elevated Central Accumulation (≥1.25)' : 'Lower Abdominal Risk (<1.25)' }],
        steps: [`${n.waistCm / 100} ÷ (0.109×√(${n.weightKg}/${n.heightCm / 100})) = ${fmtNum(ci, 3)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'lung-age-morris-spirometry-calculator',
    title: 'Morris & Temple Spirometric Lung Age Estimator',
    category: 'health-fitness',
    formulaDisplay: 'M: 2.87×H_in − 31.25×FEV₁ − 39.375;  F: 3.56×H_in − 40×FEV₁ − 77.28',
    inputs: [
      { id: 'sex', label: 'Biological Sex', type: 'select', defaultValue: 'male', options: [{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }] },
      { id: 'heightCm', label: 'Height', type: 'number', unit: 'cm', defaultValue: 175, min: 130, max: 220, step: 1 },
      { id: 'fev1L', label: 'Measured FEV₁', type: 'number', unit: 'L', defaultValue: 3.1, min: 0.4, max: 7, step: 0.1 },
    ],
    compute: (n, raw) => {
      if (n.heightCm <= 0 || n.fev1L <= 0) return { primary: 0, unit: '', label: '', error: 'Height and FEV1 must be > 0.' };
      const htIn = n.heightCm / 2.54;
      const rawAge =
        raw.sex === 'female'
          ? 3.56 * htIn - 40 * n.fev1L - 77.28
          : 2.87 * htIn - 31.25 * n.fev1L - 39.375;
      const clamped = Math.max(20, Math.min(100, rawAge));
      return {
        primary: fmtNum(clamped, 0),
        unit: 'years spirometric lung age',
        label: 'Morris Predicted Lung Age',
        secondary: [{ label: 'Height in Inches', value: `${fmtNum(htIn, 1)} in` }],
        steps: [`Height ${fmtNum(htIn, 1)} in, FEV₁ ${n.fev1L} L → ${fmtNum(clamped, 0)} years.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'peak-expiratory-flow-pefr-predicted-calculator',
    title: 'Nunn & Gregg Predicted Peak Expiratory Flow (PEFR) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'EU Scale Adult Predicted Peak Flow L/min by Age & Height (Stochastic Norm)',
    inputs: [
      { id: 'sex', label: 'Sex', type: 'select', defaultValue: 'male', options: [{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }] },
      { id: 'age', label: 'Age', type: 'number', unit: 'years', defaultValue: 38, min: 15, max: 95, step: 1 },
      { id: 'heightCm', label: 'Height', type: 'number', unit: 'cm', defaultValue: 176, min: 130, max: 220, step: 1 },
      { id: 'measuredPef', label: 'Personal Measured Peak Flow (Optional Ref)', type: 'number', unit: 'L/min', defaultValue: 520, min: 50, max: 950, step: 10 },
    ],
    compute: (n, raw) => {
      if (n.age < 15 || n.heightCm <= 0 || n.measuredPef <= 0) return { primary: 0, unit: '', label: '', error: 'Valid adult age ≥15, height, and PEFR required.' };
      const hm = n.heightCm / 100;
      const pred =
        raw.sex === 'female'
          ? Math.exp(0.376 * Math.log(n.age) - 0.012 * n.age - 58.8 / n.heightCm + 5.63)
          : Math.exp(0.544 * Math.log(n.age) - 0.0151 * n.age - 74.7 / n.heightCm + 5.48);
      const pct = (n.measuredPef / pred) * 100;
      return {
        primary: fmtNum(pred, 0),
        unit: 'L/min predicted PEFR',
        label: 'Predicted Peak Expiratory Flow',
        secondary: [
          { label: 'Measured % of Predicted', value: `${fmtNum(pct, 1)}% (${pct >= 80 ? 'Green Zone ≥80%' : pct >= 50 ? 'Yellow Zone 50–79%' : 'Red Zone <50%'})` },
          { label: 'Height (m)', value: `${fmtNum(hm, 2)} m` },
        ],
        steps: [`Nunn & Gregg predicted = ${fmtNum(pred, 0)} L/min (Measured ${fmtNum(pct, 1)}%).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'alveolar-gas-equation-pao2-gradient-calculator',
    title: 'Alveolar Gas Equation (PAO₂) & Barometric Altitude Oxygen Calculator',
    category: 'health-fitness',
    formulaDisplay: 'PAO₂ = FiO₂ × (P_atm − 47) − (PaCO₂ / RQ)',
    inputs: [
      { id: 'fio2Pct', label: 'Inspired Oxygen (FiO₂)', type: 'number', unit: '%', defaultValue: 21, min: 21, max: 100, step: 1 },
      { id: 'patm', label: 'Barometric Pressure (Sea Level=760)', type: 'number', unit: 'mmHg', defaultValue: 760, min: 200, max: 800, step: 10 },
      { id: 'paco2', label: 'Arterial PaCO₂', type: 'number', unit: 'mmHg', defaultValue: 40, min: 10, max: 120, step: 2 },
      { id: 'rq', label: 'Respiratory Quotient (RQ)', type: 'number', defaultValue: 0.8, min: 0.6, max: 1.2, step: 0.05 },
    ],
    compute: (n) => {
      if (n.fio2Pct < 21 || n.patm <= 47 || n.paco2 <= 0 || n.rq <= 0) return { primary: 0, unit: '', label: '', error: 'Valid FiO2 ≥21%, Patm > 47, PaCO2 > 0, RQ > 0 required.' };
      const pao2 = (n.fio2Pct / 100) * (n.patm - 47) - n.paco2 / n.rq;
      return {
        primary: fmtNum(pao2, 1),
        unit: 'mmHg alveolar O₂',
        label: 'Alveolar Oxygen Tension (PAO₂)',
        secondary: [{ label: 'Inspired Tracheal O₂ (PiO₂)', value: `${fmtNum((n.fio2Pct / 100) * (n.patm - 47), 1)} mmHg` }],
        steps: [`${n.fio2Pct / 100}×(${n.patm}−47) − ${n.paco2}/${n.rq} = ${fmtNum(pao2, 1)} mmHg.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'iron-ganzoni-deficit-infusion-dose-calculator',
    title: 'Ganzoni Total Iron Deficit IV Replenishment Dose Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Iron Deficit (mg) = Weight(kg) × (Target Hb − Actual Hb) × 2.4 + Iron Stores',
    inputs: [
      { id: 'weightKg', label: 'Body Weight', type: 'number', unit: 'kg', defaultValue: 65, min: 10, max: 200, step: 2 },
      { id: 'actualHb', label: 'Actual Hemoglobin', type: 'number', unit: 'g/dL', defaultValue: 9.2, min: 3, max: 18, step: 0.2 },
      { id: 'targetHb', label: 'Target Hemoglobin', type: 'number', unit: 'g/dL', defaultValue: 13.0, min: 8, max: 17, step: 0.5 },
      { id: 'stores', label: 'Replenishment Store Allowance (500 adult)', type: 'number', unit: 'mg', defaultValue: 500, min: 0, max: 1000, step: 100 },
    ],
    compute: (n) => {
      if (n.weightKg <= 0 || n.actualHb <= 0 || n.targetHb <= n.actualHb) return { primary: 0, unit: '', label: '', error: 'Require Target Hb > Actual Hb > 0 and Weight > 0.' };
      const deficit = n.weightKg * (n.targetHb - n.actualHb) * 2.4 + n.stores;
      return {
        primary: fmtNum(deficit, 0),
        unit: 'mg elemental iron',
        label: 'Calculated Total Iron Deficit',
        secondary: [{ label: 'Hemoglobin Gap Deficit Alone', value: `${fmtNum(deficit - n.stores, 0)} mg` }],
        steps: [`${n.weightKg} × (${n.targetHb}−${n.actualHb}) × 2.4 + ${n.stores} = ${fmtNum(deficit, 0)} mg.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'corrected-reticulocyte-crc-index-calculator',
    title: 'Corrected Reticulocyte Count (CRC) Anemia Marrow Response Calculator',
    category: 'health-fitness',
    formulaDisplay: 'CRC (%) = Measured Retic (%) × (Patient Hematocrit / 45%)',
    inputs: [
      { id: 'reticPct', label: 'Measured Reticulocyte Percentage', type: 'number', unit: '%', defaultValue: 3.6, min: 0.1, max: 40, step: 0.2 },
      { id: 'hctPct', label: 'Patient Hematocrit (Hct)', type: 'number', unit: '%', defaultValue: 25, min: 8, max: 65, step: 1 },
      { id: 'normHct', label: 'Normal Reference Hematocrit', type: 'number', unit: '%', defaultValue: 45, min: 35, max: 50, step: 1 },
    ],
    compute: (n) => {
      if (n.reticPct < 0 || n.hctPct <= 0 || n.normHct <= 0) return { primary: 0, unit: '', label: '', error: 'Positive hematocrit and non-negative retic % required.' };
      const crc = n.reticPct * (n.hctPct / n.normHct);
      return {
        primary: fmtNum(crc, 2),
        unit: '% corrected reticulocyte',
        label: 'Corrected Reticulocyte Count (CRC)',
        secondary: [{ label: 'Bone Marrow Response', value: crc >= 2.0 ? 'Appropriate Marrow Response (≥2%)' : 'Hypoproliferative Response (<2%)' }],
        steps: [`${n.reticPct}% × (${n.hctPct}/${n.normHct}) = ${fmtNum(crc, 2)}%.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'calcium-phosphate-product-ckd-mineral-calculator',
    title: 'Calcium × Phosphate Product (CKD Calcification Risk) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Ca × P = Serum Calcium (mg/dL) × Serum Phosphate (mg/dL)',
    inputs: [
      { id: 'caMgDl', label: 'Serum Total/Corrected Calcium', type: 'number', unit: 'mg/dL', defaultValue: 9.4, min: 4, max: 18, step: 0.2 },
      { id: 'phosMgDl', label: 'Serum Inorganic Phosphorus', type: 'number', unit: 'mg/dL', defaultValue: 5.2, min: 0.5, max: 16, step: 0.2 },
    ],
    compute: (n) => {
      if (n.caMgDl <= 0 || n.phosMgDl <= 0) return { primary: 0, unit: '', label: '', error: 'Calcium and phosphate must be > 0.' };
      const prod = n.caMgDl * n.phosMgDl;
      return {
        primary: fmtNum(prod, 1),
        unit: 'mg²/dL²',
        label: 'Calcium-Phosphate Product',
        secondary: [{ label: 'KDOQI Vascular Calcification Band', value: prod < 55 ? 'Within Target (<55 mg²/dL²)' : 'Elevated Metastatic Calcification Risk (≥55)' }],
        steps: [`${n.caMgDl} × ${n.phosMgDl} = ${fmtNum(prod, 1)} mg²/dL².`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'sodium-correction-hyperglycemia-katz-calculator',
    title: 'Corrected Sodium for Hyperglycemia (Katz & Hillier) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Katz = Na + 0.016(Glu−100);  Hillier = Na + 0.024(Glu−100)',
    inputs: [
      { id: 'measuredNa', label: 'Measured Serum Sodium', type: 'number', unit: 'mEq/L', defaultValue: 129, min: 95, max: 180, step: 1 },
      { id: 'glucoseMgDl', label: 'Serum Glucose', type: 'number', unit: 'mg/dL', defaultValue: 550, min: 50, max: 2000, step: 25 },
    ],
    compute: (n) => {
      if (n.measuredNa <= 0 || n.glucoseMgDl <= 0) return { primary: 0, unit: '', label: '', error: 'Sodium and glucose must be > 0.' };
      const katz = n.measuredNa + 0.016 * Math.max(0, n.glucoseMgDl - 100);
      const hillier = n.measuredNa + 0.024 * Math.max(0, n.glucoseMgDl - 100);
      return {
        primary: fmtNum(katz, 1),
        unit: 'mEq/L (Katz 1.6 factor)',
        label: 'Glucose-Corrected Serum Sodium',
        secondary: [{ label: 'Hillier 2.4 Factor (Severe >400 mg/dL)', value: `${fmtNum(hillier, 1)} mEq/L` }],
        steps: [`${n.measuredNa} + 0.016×(${n.glucoseMgDl}−100) = ${fmtNum(katz, 1)} mEq/L.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'anc-absolute-neutrophil-count-neutropenia-calculator',
    title: 'ANC (Absolute Neutrophil Count) & Neutropenia Grade Calculator',
    category: 'health-fitness',
    formulaDisplay: 'ANC (/µL) = WBC (K/µL) × (%Segs + %Bands) × 10',
    inputs: [
      { id: 'wbcK', label: 'White Blood Cell Count (WBC)', type: 'number', unit: '×10³/µL', defaultValue: 3.2, min: 0.1, max: 200, step: 0.2 },
      { id: 'segsPct', label: 'Segmented Neutrophils (%)', type: 'number', unit: '%', defaultValue: 38, min: 0, max: 100, step: 2 },
      { id: 'bandsPct', label: 'Bands / Stabs (%)', type: 'number', unit: '%', defaultValue: 4, min: 0, max: 50, step: 1 },
    ],
    compute: (n) => {
      if (n.wbcK <= 0 || n.segsPct < 0 || n.bandsPct < 0 || n.segsPct + n.bandsPct > 100) {
        return { primary: 0, unit: '', label: '', error: 'WBC > 0 and Segs% + Bands% ≤ 100% required.' };
      }
      const anc = n.wbcK * (n.segsPct + n.bandsPct) * 10;
      const grade = anc >= 1500 ? 'Normal (≥1,500 /µL)' : anc >= 1000 ? 'Mild Neutropenia (1,000–1,499)' : anc >= 500 ? 'Moderate Neutropenia (500–999)' : 'Severe Neutropenia (<500 /µL)';
      return {
        primary: fmtNum(anc, 0),
        unit: 'cells / µL',
        label: 'Absolute Neutrophil Count (ANC)',
        secondary: [{ label: 'Clinical Neutropenia Severity', value: grade }],
        steps: [`${n.wbcK} × (${n.segsPct}+${n.bandsPct}) × 10 = ${fmtNum(anc, 0)} cells/µL.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'sunscreen-spf-uv-burn-time-protection-calculator',
    title: 'Sunscreen SPF Protection Duration & UVB Transmittance Calculator',
    category: 'health-fitness',
    formulaDisplay: 'UVB Blocked % = (1 − 1/SPF)×100;  Safe Exposure ≈ Unprotected_Min × SPF × 0.7',
    inputs: [
      { id: 'spf', label: 'Sunscreen SPF Rating', type: 'number', defaultValue: 30, min: 2, max: 100, step: 5 },
      { id: 'baseBurnMin', label: 'Unprotected Skin Erythema Time', type: 'number', unit: 'min', defaultValue: 15, min: 3, max: 120, step: 5 },
    ],
    compute: (n) => {
      if (n.spf < 1 || n.baseBurnMin <= 0) return { primary: 0, unit: '', label: '', error: 'SPF ≥ 1 and base burn time > 0 required.' };
      const blocked = (1 - 1 / n.spf) * 100;
      const estSafe = Math.min(120, n.baseBurnMin * n.spf * 0.65);
      return {
        primary: fmtNum(blocked, 1),
        unit: '% UVB photons filtered',
        label: 'Photoprotection UVB Attenuation',
        secondary: [
          { label: 'Realistic Single-Coat Window (2h Max Reapply)', value: `${fmtNum(estSafe, 0)} min (reapply ≤ 120 min)` },
          { label: 'Full-Body Adult Application Amount', value: '~30 mL (1 oz shot glass)' },
        ],
        steps: [`(1 − 1/${n.spf})×100 = ${fmtNum(blocked, 1)}% UVB filtered.`],
      };
    },
  })
];

import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

function parseUtcDate(s: unknown): Date | null {
  const str = String(s ?? '').trim();
  const m = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return dt;
}

function fmtIso(dt: Date): string {
  return dt.toISOString().slice(0, 10);
}

export const stage2DateTimePart2Specs: CalculatorSpec[] = [

  makeFormulaSpec({
    slug: 'podcast-audiobook-speed-finish-time-calculator',
    title: 'Audiobook & Podcast Playback Speed Finish Time & Daily Quota Calculator',
    category: 'date-time',
    formulaDisplay: 'Listen Time = Total Remaining Minutes / Speed; Days = Listen Time / Daily Budget',
    inputs: [
      { id: 'remHours', label: 'Remaining Audio Hours', type: 'number', defaultValue: 14, min: 0, max: 500, step: 1 },
      { id: 'remMins', label: 'Remaining Audio Minutes', type: 'number', defaultValue: 30, min: 0, max: 59, step: 5 },
      { id: 'speed', label: 'Playback Speed Multiplier (1.0–3.0×)', type: 'number', defaultValue: 1.5, min: 0.5, max: 3.5, step: 0.1 },
      { id: 'dailyMin', label: 'Daily Listening Budget (minutes/day)', type: 'number', defaultValue: 45, min: 5, max: 720, step: 5 },
    ],
    compute: (n) => {
      if (n.remHours < 0 || n.remMins < 0 || n.speed <= 0 || n.dailyMin <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require non-negative duration and positive speed/daily budget.' };
      }
      const baseMin = n.remHours * 60 + n.remMins;
      const adjMin = baseMin / n.speed;
      const savedMin = baseMin - adjMin;
      const days = adjMin / n.dailyMin;
      return {
        primary: `${Math.floor(adjMin / 60)}h ${Math.round(adjMin % 60)}m`,
        unit: 'effective audio',
        label: `Adjusted Listening Runtime at ${n.speed}×`,
        secondary: [
          { label: 'Time Saved vs 1.0× Speed', value: `${fmtNum(savedMin / 60, 2)} hours (${fmtNum(savedMin, 0)} min)` },
          { label: 'Days to Complete at Daily Budget', value: `${fmtNum(days, 1)} days` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'book-reading-days-finish-date-planner-calculator',
    title: 'Book Reading Pages-per-Day Completion Date & Daily Goal Planner',
    category: 'date-time',
    formulaDisplay: 'Days Needed = ⌈(Total Pages − Pages Read) / (Pages per Day × Reading Days/Wk / 7)⌉',
    inputs: [
      { id: 'totalPages', label: 'Total Book / Syllabus Pages', type: 'number', defaultValue: 420, min: 1, max: 50000, step: 10 },
      { id: 'readPages', label: 'Pages Already Completed', type: 'number', defaultValue: 65, min: 0, max: 50000, step: 5 },
      { id: 'pagesPerDay', label: 'Target Pages per Active Day', type: 'number', defaultValue: 25, min: 1, max: 1000, step: 5 },
      { id: 'daysPerWk', label: 'Reading Days per Week (1–7)', type: 'number', defaultValue: 6, min: 1, max: 7, step: 1 },
      { id: 'startDate', label: 'Plan Start Date (YYYY-MM-DD)', type: 'text', defaultValue: '2026-06-01' },
    ],
    compute: (n, raw) => {
      const dt = parseUtcDate(raw.startDate);
      if (!dt || n.totalPages < 1 || n.readPages < 0 || n.pagesPerDay <= 0 || n.daysPerWk < 1 || n.daysPerWk > 7) {
        return { primary: 0, unit: '', label: '', error: 'Enter valid start YYYY-MM-DD and positive reading targets.' };
      }
      const rem = Math.max(0, n.totalPages - n.readPages);
      const activeDays = Math.ceil(rem / n.pagesPerDay);
      const calDays = Math.ceil(activeDays * (7 / n.daysPerWk));
      const finish = new Date(dt.getTime() + calDays * 86400000);
      return {
        primary: fmtIso(finish),
        unit: '',
        label: 'Estimated Book Completion Date',
        secondary: [
          { label: 'Pages Remaining', value: `${fmtNum(rem, 0)} pages` },
          { label: 'Active Sessions / Calendar Span', value: `${activeDays} sessions across ${calDays} calendar days` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'double-age-milestone-date-two-people-calculator',
    title: 'Twice-As-Old Milestone Date Calculator (Between Two Birthdates)',
    category: 'date-time',
    formulaDisplay: 'Target Date = Younger Birthdate + (Older Birthdate − Younger Birthdate in reverse) = Younger + Age_Gap',
    inputs: [
      { id: 'olderDob', label: 'Older Person Birthdate (YYYY-MM-DD)', type: 'text', defaultValue: '1992-04-10' },
      { id: 'youngerDob', label: 'Younger Person Birthdate (YYYY-MM-DD)', type: 'text', defaultValue: '2018-09-22' },
    ],
    compute: (_n, raw) => {
      const o = parseUtcDate(raw.olderDob);
      const y = parseUtcDate(raw.youngerDob);
      if (!o || !y || y <= o) {
        return { primary: 0, unit: '', label: '', error: 'Enter valid YYYY-MM-DD dates with Younger Birthdate strictly after Older Birthdate.' };
      }
      const gapMs = y.getTime() - o.getTime();
      const target = new Date(y.getTime() + gapMs);
      const gapDays = Math.round(gapMs / 86400000);
      const youngerAgeYr = gapDays / 365.2425;
      return {
        primary: fmtIso(target),
        unit: '',
        label: 'Exact Date Older Person Is Twice as Old',
        secondary: [
          { label: 'Exact Age Gap', value: `${gapDays} days (${fmtNum(youngerAgeYr, 2)} years)` },
          { label: 'Ages on Milestone Date', value: `Younger: ${fmtNum(youngerAgeYr, 2)} yrs | Older: ${fmtNum(youngerAgeYr * 2, 2)} yrs` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'life-milestones-10000-days-1b-seconds-date-calculator',
    title: '10,000 Days Alive, 1 Billion Seconds & Half-Birthday Date Finder',
    category: 'date-time',
    formulaDisplay: '10,000 days ≈ 27.38 yrs; 1,000,000,000 sec = 11,574.074 days ≈ 31.69 yrs',
    inputs: [{ id: 'dob', label: 'Birthdate (YYYY-MM-DD)', type: 'text', defaultValue: '1998-05-14' }],
    compute: (_n, raw) => {
      const dob = parseUtcDate(raw.dob);
      if (!dob) return { primary: 0, unit: '', label: '', error: 'Enter valid birthdate as YYYY-MM-DD.' };
      const addDays = (d: number) => fmtIso(new Date(dob.getTime() + d * 86400000));
      const oneBillionSecDays = 1e9 / 86400; // 11574.074 days
      const halfBday = new Date(Date.UTC(dob.getUTCFullYear(), dob.getUTCMonth() + 6, dob.getUTCDate()));
      return {
        primary: addDays(10000),
        unit: '',
        label: '10,000 Days Alive Milestone Date',
        secondary: [
          { label: '1,000,000,000 Seconds (1B sec ≈ 31.7 yrs)', value: addDays(Math.round(oneBillionSecDays)) },
          { label: '20,000 Days Alive (~54.8 yrs)', value: addDays(20000) },
          { label: '1,000,000 Minutes (~1.9 yrs)', value: addDays(Math.round(1e6 / 1440)) },
          { label: 'Half-Birthday Month/Day', value: halfBday.toISOString().slice(5, 10) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'comparative-cat-horse-rabbit-human-age-calculator',
    title: 'Comparative Cat, Horse & Rabbit Equivalent Human Age Calculator',
    category: 'date-time',
    formulaDisplay: 'Cat: Yr1=15, Yr2=+9, then +4/yr; Horse: Yr1=6.5, Yr2=13, Yr3=18, then +2.5/yr; Rabbit: Yr1=20, +6/yr',
    inputs: [
      {
        id: 'species',
        label: 'Animal Species',
        type: 'select',
        defaultValue: 'cat',
        options: [
          { value: 'cat', label: 'Domestic Cat (AAHA/AVMA curve)' },
          { value: 'horse', label: 'Horse (Equine maturity curve)' },
          { value: 'rabbit', label: 'Domestic Rabbit' },
        ],
      },
      { id: 'petYears', label: 'Animal Chronological Age (years)', type: 'number', defaultValue: 6, min: 0.1, max: 60, step: 0.5 },
    ],
    compute: (n, raw) => {
      if (n.petYears <= 0 || n.petYears > 60) return { primary: 0, unit: '', label: '', error: 'Animal age must be between 0.1 and 60 years.' };
      const sp = String(raw.species ?? 'cat');
      const a = n.petYears;
      let human = 0;
      if (sp === 'cat') {
        if (a <= 1) human = a * 15;
        else if (a <= 2) human = 15 + (a - 1) * 9;
        else human = 24 + (a - 2) * 4;
      } else if (sp === 'horse') {
        if (a <= 1) human = a * 6.5;
        else if (a <= 2) human = 6.5 + (a - 1) * 6.5;
        else if (a <= 3) human = 13 + (a - 2) * 5;
        else human = 18 + (a - 3) * 2.5;
      } else {
        if (a <= 1) human = a * 20;
        else human = 20 + (a - 1) * 6;
      }
      return {
        primary: fmtNum(human, 1),
        unit: 'human years',
        label: `Estimated Equivalent Human Age (${sp.charAt(0).toUpperCase() + sp.slice(1)})`,
        secondary: [
          { label: 'Life Stage Classification', value: human < 18 ? 'Juvenile / Adolescent' : human < 55 ? 'Prime Adult' : 'Senior / Geriatric' },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'gestational-age-trimester-milestone-dates-calculator',
    title: 'Pregnancy Gestational Age (Weeks + Days) & Trimester Milestone Calculator',
    category: 'date-time',
    formulaDisplay: 'Naegele EDD = LMP + 280 days (40w 0d); T2 starts at 14w 0d; T3 starts at 28w 0d',
    inputs: [
      { id: 'lmp', label: 'Last Menstrual Period Date (YYYY-MM-DD)', type: 'text', defaultValue: '2026-02-01' },
      { id: 'refDate', label: 'Evaluation / Today Date (YYYY-MM-DD)', type: 'text', defaultValue: '2026-05-15' },
    ],
    compute: (_n, raw) => {
      const lmp = parseUtcDate(raw.lmp);
      const ref = parseUtcDate(raw.refDate);
      if (!lmp || !ref || ref < lmp) {
        return { primary: 0, unit: '', label: '', error: 'Require valid dates with evaluation date ≥ LMP date.' };
      }
      const days = Math.round((ref.getTime() - lmp.getTime()) / 86400000);
      const wks = Math.floor(days / 7);
      const remD = days % 7;
      const edd = new Date(lmp.getTime() + 280 * 86400000);
      const t2 = new Date(lmp.getTime() + 98 * 86400000);
      const t3 = new Date(lmp.getTime() + 196 * 86400000);
      const tri = wks < 14 ? '1st Trimester' : wks < 28 ? '2nd Trimester' : '3rd Trimester';
      return {
        primary: `${wks}w ${remD}d`,
        unit: `(${tri})`,
        label: 'Current Gestational Age',
        secondary: [
          { label: 'Estimated Due Date (EDD, 40w 0d)', value: fmtIso(edd) },
          { label: '2nd / 3rd Trimester Start Dates', value: `T2: ${fmtIso(t2)} | T3: ${fmtIso(t3)}` },
          { label: 'Days Remaining to 40 Weeks', value: `${Math.max(0, 280 - days)} days` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'special-relativity-time-dilation-twin-paradox-calculator',
    title: 'Special Relativity Time Dilation & Twin Paradox Clock Drift Calculator',
    category: 'date-time',
    formulaDisplay: 'γ = 1 / √(1 − β²); Coordinate Time Δt = γ · Δτ (Ship Proper Time)',
    inputs: [
      { id: 'beta', label: 'Spacecraft Speed as Fraction of c (v/c, 0–0.9999)', type: 'number', defaultValue: 0.8, min: 0.0001, max: 0.9999, step: 0.05 },
      { id: 'shipYears', label: 'Traveler Proper Time Elapsed on Ship (years)', type: 'number', defaultValue: 5, min: 0.01, max: 1000, step: 0.5 },
    ],
    compute: (n) => {
      if (n.beta <= 0 || n.beta >= 1 || n.shipYears <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require 0 < v/c < 1 and positive proper time.' };
      }
      const gamma = 1 / Math.sqrt(1 - n.beta * n.beta);
      const earthYears = gamma * n.shipYears;
      const ageDiff = earthYears - n.shipYears;
      return {
        primary: fmtNum(earthYears, 3),
        unit: 'Earth years',
        label: 'Elapsed Earth Coordinate Time (Δt)',
        secondary: [
          { label: 'Lorentz Factor (γ)', value: fmtNum(gamma, 4) },
          { label: 'Twin Paradox Age Difference', value: `Earth twin ages +${fmtNum(ageDiff, 3)} yrs more` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'light-travel-time-au-parsec-latency-calculator',
    title: 'Astronomical Light-Travel Delay (AU, Light-Years & Parsecs) Calculator',
    category: 'date-time',
    formulaDisplay: '1 AU = 499.0048 light-seconds; 1 parsec = 3.26156 light-years; Round-trip = 2 × One-way',
    inputs: [
      { id: 'dist', label: 'Distance Value', type: 'number', defaultValue: 1.524, min: 0.0001, max: 1e12, step: 0.1 },
      {
        id: 'unit',
        label: 'Distance Unit',
        type: 'select',
        defaultValue: 'au',
        options: [
          { value: 'km', label: 'Kilometers (km)' },
          { value: 'au', label: 'Astronomical Units (AU)' },
          { value: 'ly', label: 'Light-Years (ly)' },
          { value: 'pc', label: 'Parsecs (pc)' },
        ],
      },
    ],
    compute: (n, raw) => {
      if (n.dist <= 0) return { primary: 0, unit: '', label: '', error: 'Distance must be positive.' };
      const u = String(raw.unit ?? 'au');
      const secPerUnit: Record<string, number> = {
        km: 1 / 299792.458,
        au: 499.004784,
        ly: 31557600,
        pc: 31557600 * 3.26156378,
      };
      const sec = n.dist * (secPerUnit[u] ?? 499.004784);
      const mins = sec / 60;
      const yrs = sec / 31557600;
      const display = sec < 120 ? `${fmtNum(sec, 3)} sec` : sec < 7200 ? `${fmtNum(mins, 2)} min` : sec < 86400 * 30 ? `${fmtNum(sec / 3600, 2)} hrs` : `${fmtNum(yrs, 4)} yrs`;
      return {
        primary: display,
        unit: '(one-way)',
        label: 'One-Way Photon / Radio Signal Time',
        secondary: [
          { label: 'Two-Way Round-Trip Comm Latency', value: sec < 7200 ? `${fmtNum(mins * 2, 2)} min` : `${fmtNum(yrs * 2, 4)} yrs` },
          { label: 'Exact One-Way Seconds', value: `${fmtNum(sec, 2)} s` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'solar-equation-of-time-sundial-correction-calculator',
    title: 'Solar Equation of Time (EoT) & Sundial-to-Clock Correction Calculator',
    category: 'date-time',
    formulaDisplay: 'EoT = 9.87·sin(2B) − 7.53·cos(B) − 1.5·sin(B) min, where B = 360°(N − 81)/365',
    inputs: [{ id: 'dayOfYear', label: 'Day of Year (1 = Jan 1, 365 = Dec 31)', type: 'number', defaultValue: 306, min: 1, max: 366, step: 1 }],
    compute: (n) => {
      if (n.dayOfYear < 1 || n.dayOfYear > 366) return { primary: 0, unit: '', label: '', error: 'Day of year must be 1–366.' };
      const B = ((2 * Math.PI) / 365) * (n.dayOfYear - 81);
      const eotMin = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
      const decl = 23.44 * Math.sin(B);
      return {
        primary: `${eotMin >= 0 ? '+' : ''}${fmtNum(eotMin, 2)}`,
        unit: 'minutes',
        label: 'Equation of Time (Apparent Solar − Mean Time)',
        secondary: [
          { label: 'Sundial Reading Note', value: eotMin >= 0 ? 'Sundial runs FAST vs local mean noon' : 'Sundial runs SLOW vs local mean noon' },
          { label: 'Approximate Solar Declination', value: `${fmtNum(decl, 2)}°` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'habit-formation-66-day-automation-target-date-calculator',
    title: '66-Day Habit Automaticity Target Date & Streak Milestone Calculator',
    category: 'date-time',
    formulaDisplay: 'Lally et al. median habit automaticity = 66 days (adjusted for missed-day buffer)',
    inputs: [
      { id: 'startDate', label: 'Habit Start Date (YYYY-MM-DD)', type: 'text', defaultValue: '2026-05-01' },
      { id: 'complexityDays', label: 'Habit Automaticity Target (18–254 days, median 66)', type: 'number', defaultValue: 66, min: 18, max: 254, step: 1 },
      { id: 'adherencePct', label: 'Expected Weekly Adherence (%)', type: 'number', defaultValue: 90, min: 30, max: 100, step: 5 },
    ],
    compute: (n, raw) => {
      const dt = parseUtcDate(raw.startDate);
      if (!dt || n.complexityDays < 18 || n.adherencePct < 30 || n.adherencePct > 100) {
        return { primary: 0, unit: '', label: '', error: 'Enter valid YYYY-MM-DD start date, target 18–254 days, adherence 30–100%.' };
      }
      const calDays = Math.ceil(n.complexityDays / (n.adherencePct / 100));
      const target = new Date(dt.getTime() + calDays * 86400000);
      const day21 = new Date(dt.getTime() + 21 * 86400000);
      return {
        primary: fmtIso(target),
        unit: '',
        label: 'Projected Habit Automaticity Date',
        secondary: [
          { label: 'Adjusted Calendar Days Needed', value: `${calDays} days (vs ${Math.round(n.complexityDays)} ideal reps)` },
          { label: '21-Day Initial Cue Checkpoint', value: fmtIso(day21) },
        ],
      };
    },
  })
];

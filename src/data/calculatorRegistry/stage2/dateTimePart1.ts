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

function toJulianDay(y: number, m: number, d: number, utHours = 12): number {
  let yr = y;
  let mo = m;
  if (mo <= 2) {
    yr -= 1;
    mo += 12;
  }
  const A = Math.floor(yr / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (yr + 4716)) + Math.floor(30.6001 * (mo + 1)) + d + utHours / 24 + B - 1524.5;
}

export const stage2DateTimePart1Specs: CalculatorSpec[] = [

  makeFormulaSpec({
    slug: 'lunar-phase-illumination-synodic-age-calculator',
    title: 'Moon Phase, Illumination Percentage & Lunar Synodic Age Calculator',
    category: 'date-time',
    formulaDisplay: 'Synodic cycle = 29.530588853 days from J2000 reference New Moon (JD 2451550.1)',
    inputs: [{ id: 'date', label: 'Observation Date (YYYY-MM-DD)', type: 'text', defaultValue: '2026-08-15' }],
    compute: (_n, raw) => {
      const dt = parseUtcDate(raw.date);
      if (!dt) return { primary: 0, unit: '', label: '', error: 'Enter date as YYYY-MM-DD.' };
      const jd = toJulianDay(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate(), 12);
      const synodic = 29.530588853;
      const cycles = (jd - 2451550.09766) / synodic;
      const frac = ((cycles % 1) + 1) % 1;
      const age = frac * synodic;
      const illum = 0.5 * (1 - Math.cos(2 * Math.PI * frac)) * 100;
      const phaseNames = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];
      const phase = phaseNames[Math.round(frac * 8) % 8];
      return {
        primary: phase,
        unit: '',
        label: 'Approximate Lunar Phase',
        secondary: [
          { label: 'Illuminated Fraction', value: `${fmtNum(illum, 1)}%` },
          { label: 'Lunar Age in Cycle', value: `${fmtNum(age, 2)} / 29.53 days` },
          { label: 'Days to Next Full Moon', value: `${fmtNum(((0.5 - frac + 1) % 1) * synodic, 1)} days` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'golden-hour-blue-hour-solar-twilight-calculator',
    title: 'Photography Golden Hour, Blue Hour & Civil Twilight Duration Calculator',
    category: 'date-time',
    formulaDisplay: 'Solar altitude angle inversion for −6° (Civil), −4° (Blue), +6° (Golden Hour)',
    inputs: [
      { id: 'latDeg', label: 'Observer Latitude (° North +, South −)', type: 'number', defaultValue: 40.7, min: -66, max: 66, step: 1 },
      { id: 'dayOfYear', label: 'Day of Year (1–365)', type: 'number', defaultValue: 172, min: 1, max: 366, step: 1 },
    ],
    compute: (n) => {
      if (Math.abs(n.latDeg) > 66 || n.dayOfYear < 1 || n.dayOfYear > 366) {
        return { primary: 0, unit: '', label: '', error: 'Require |latitude| ≤ 66° and day of year 1–366.' };
      }
      const declRad = (23.44 * Math.PI / 180) * Math.sin(((2 * Math.PI) / 365) * (n.dayOfYear - 81));
      const latRad = (n.latDeg * Math.PI) / 180;
      const hourAngleMin = (altDeg: number) => {
        const cosH = (Math.sin((altDeg * Math.PI) / 180) - Math.sin(latRad) * Math.sin(declRad)) / (Math.cos(latRad) * Math.cos(declRad));
        if (cosH <= -1) return 720;
        if (cosH >= 1) return 0;
        return (Math.acos(cosH) * 180 * 4) / Math.PI; // minutes from solar noon
      };
      const tMinus6 = hourAngleMin(-6);
      const tMinus4 = hourAngleMin(-4);
      const tZero = hourAngleMin(-0.833);
      const tPlus6 = hourAngleMin(6);
      const goldenMin = Math.max(0, tZero - tPlus6);
      const blueMin = Math.max(0, tMinus4 - tZero);
      const civilMin = Math.max(0, tMinus6 - tZero);
      const dayLenHrs = (2 * tZero) / 60;
      return {
        primary: fmtNum(goldenMin, 0),
        unit: 'min (each side)',
        label: 'Morning / Evening Golden Hour Window (−0.8° to +6°)',
        secondary: [
          { label: 'Blue Hour Duration (−4° to sunrise/set)', value: `${fmtNum(blueMin, 0)} min` },
          { label: 'Civil Twilight Duration (−6° to horizon)', value: `${fmtNum(civilMin, 0)} min` },
          { label: 'Total Daylight Length', value: `${fmtNum(dayLenHrs, 2)} hours` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'easter-gregorian-computus-pentecost-date-calculator',
    title: 'Gregorian Easter Sunday Computus, Good Friday & Pentecost Date Calculator',
    category: 'date-time',
    formulaDisplay: 'Anonymous Gregorian Meeus/Jones/Butcher Computus algorithm (1583–4099)',
    inputs: [{ id: 'year', label: 'Gregorian Year (1583–4099)', type: 'number', defaultValue: 2026, min: 1583, max: 4099, step: 1 }],
    compute: (n) => {
      const Y = Math.floor(n.year);
      if (Y < 1583 || Y > 4099) return { primary: 0, unit: '', label: '', error: 'Year must be between 1583 and 4099.' };
      const a = Y % 19;
      const b = Math.floor(Y / 100);
      const c = Y % 100;
      const d = Math.floor(b / 4);
      const e = b % 4;
      const f = Math.floor((b + 8) / 25);
      const g = Math.floor((b - f + 1) / 3);
      const h = (19 * a + b - d - g + 15) % 30;
      const i = Math.floor(c / 4);
      const k = c % 4;
      const l = (32 + 2 * e + 2 * i - h - k) % 7;
      const m = Math.floor((a + 11 * h + 22 * l) / 451);
      const month = Math.floor((h + l - 7 * m + 114) / 31);
      const day = ((h + l - 7 * m + 114) % 31) + 1;
      const easter = new Date(Date.UTC(Y, month - 1, day));
      const addDays = (dt: Date, delta: number) => fmtIso(new Date(dt.getTime() + delta * 86400000));
      return {
        primary: fmtIso(easter),
        unit: '',
        label: `Gregorian Easter Sunday (${Y})`,
        secondary: [
          { label: 'Ash Wednesday (−46 days)', value: addDays(easter, -46) },
          { label: 'Good Friday (−2 days)', value: addDays(easter, -2) },
          { label: 'Ascension Day (+39 days)', value: addDays(easter, 39) },
          { label: 'Pentecost Sunday (+49 days)', value: addDays(easter, 49) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'islamic-hijri-gregorian-umm-al-qura-converter',
    title: 'Gregorian to Islamic (Hijri) Calendar Converter (Umm al-Qura)',
    category: 'date-time',
    formulaDisplay: 'Umm al-Qura official Saudi calendar (Intl islamic-umalqura, 1356–1500 AH)',
    inputs: [{ id: 'date', label: 'Gregorian Date (YYYY-MM-DD, 1937–2077)', type: 'text', defaultValue: '2025-06-26' }],
    compute: (_n, raw) => {
      const dt = parseUtcDate(raw.date);
      if (!dt) return { primary: 0, unit: '', label: '', error: 'Enter a valid Gregorian date as YYYY-MM-DD.' };
      const minMs = Date.UTC(1937, 2, 14); // 1937-03-14 (1 Muharram 1356 AH)
      const maxMs = Date.UTC(2077, 10, 16); // 2077-11-16 (30 Dhu al-Hijjah 1500 AH)
      const ms = dt.getTime();
      if (ms < minMs || ms > maxMs) {
        return {
          primary: 0,
          unit: '',
          label: '',
          error: 'Supported Umm al-Qura range is 1937-03-14 to 2077-11-16 (1356–1500 AH).',
        };
      }
      // Use noon UTC to prevent any local timezone day-boundary drift
      const noonUtc = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate(), 12, 0, 0));
      const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
        timeZone: 'UTC',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
      }).formatToParts(noonUtc);
      const hYear = Number(parts.find((p) => p.type === 'year')?.value ?? NaN);
      const hMonth = Number(parts.find((p) => p.type === 'month')?.value ?? NaN);
      const hDay = Number(parts.find((p) => p.type === 'day')?.value ?? NaN);
      if (!Number.isFinite(hYear) || !Number.isFinite(hMonth) || !Number.isFinite(hDay)) {
        return { primary: 0, unit: '', label: '', error: 'Umm al-Qura calendar data unavailable in this runtime.' };
      }
      const months = [
        'Muharram',
        'Safar',
        "Rabi' al-Awwal",
        "Rabi' al-Thani",
        'Jumada al-Ula',
        'Jumada al-Thani',
        'Rajab',
        "Sha'ban",
        'Ramadan',
        'Shawwal',
        "Dhu al-Qi'dah",
        'Dhu al-Hijjah',
      ];
      const mName = months[Math.max(0, Math.min(11, hMonth - 1))];
      return {
        primary: `${hDay} ${mName} ${hYear} AH`,
        unit: '',
        label: 'Umm al-Qura Hijri Date (Saudi Arabia)',
        secondary: [
          { label: 'Numeric Hijri (YYYY-MM-DD)', value: `${hYear}-${String(hMonth).padStart(2, '0')}-${String(hDay).padStart(2, '0')}` },
          { label: 'Method', value: 'Umm al-Qura (ICU islamic-umalqura)' },
          { label: 'Supported Year Range', value: '1937-03-14 to 2077-11-16 (1356–1500 AH)' },
          { label: 'Sighting Variance Note', value: 'Local moon-sighting can differ by ±1 day' },
        ],
        steps: [
          `Parse Gregorian date ${fmtIso(dt)} at 12:00 UTC.`,
          `Convert via ICU Intl.DateTimeFormat('en-u-ca-islamic-umalqura') → ${hDay} ${mName} ${hYear} AH.`,
          'Local crescent moon-sighting declarations may differ by ±1 day.',
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'modified-julian-date-mjd-gps-week-seconds-converter',
    title: 'Modified Julian Date (MJD) & GPS Week / Time-of-Week Calculator',
    category: 'date-time',
    formulaDisplay: 'MJD = JD − 2,400,000.5; GPS Week = ⌊(Date − 1980-01-06) / 7 days⌋',
    inputs: [{ id: 'date', label: 'UTC Date (YYYY-MM-DD)', type: 'text', defaultValue: '2026-05-01' }],
    compute: (_n, raw) => {
      const dt = parseUtcDate(raw.date);
      if (!dt) return { primary: 0, unit: '', label: '', error: 'Enter valid YYYY-MM-DD date.' };
      const jd0 = toJulianDay(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate(), 0);
      const mjd = jd0 - 2400000.5;
      const gpsEpoch = Date.UTC(1980, 0, 6);
      const diffDays = Math.floor((dt.getTime() - gpsEpoch) / 86400000);
      const gpsWeek = Math.floor(diffDays / 7);
      const towDays = ((diffDays % 7) + 7) % 7;
      const rolloverCycle = Math.floor(gpsWeek / 1024);
      return {
        primary: fmtNum(mjd, 0),
        unit: 'MJD',
        label: 'Modified Julian Date (00:00 UTC)',
        secondary: [
          { label: 'Full Julian Date (00:00 UTC)', value: fmtNum(jd0, 1) },
          { label: 'GPS Week & Day-of-Week', value: `Week ${gpsWeek} (Mod-1024: ${gpsWeek % 1024}, Cycle #${rolloverCycle})` },
          { label: 'GPS Time-of-Week at 00:00 UTC', value: `${towDays * 86400} sec` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'compressed-workweek-4x10-vs-5x8-commute-savings-calculator',
    title: '4×10 Compressed Workweek vs 5×8 Commute Time & Fuel Savings Calculator',
    category: 'date-time',
    formulaDisplay: 'Weekly Commutes Saved = 1 round-trip/wk (~50 wks/yr); Annual Hours & Fuel Saved',
    inputs: [
      { id: 'roundTripMin', label: 'Daily Round-Trip Commute Time (minutes)', type: 'number', defaultValue: 64, min: 0, max: 360, step: 5 },
      { id: 'roundTripKm', label: 'Daily Round-Trip Distance (km)', type: 'number', defaultValue: 48, min: 0, max: 400, step: 2 },
      { id: 'costPerKm', label: 'Vehicle Cost per km ($/km, fuel + wear)', type: 'number', defaultValue: 0.4, min: 0, max: 5, step: 0.05 },
      { id: 'workWeeks', label: 'Active On-Site Work Weeks per Year', type: 'number', defaultValue: 48, min: 1, max: 52, step: 1 },
    ],
    compute: (n) => {
      if (n.roundTripMin < 0 || n.roundTripKm < 0 || n.costPerKm < 0 || n.workWeeks < 1) {
        return { primary: 0, unit: '', label: '', error: 'Commute inputs cannot be negative and weeks ≥ 1.' };
      }
      const tripsSaved = n.workWeeks;
      const hoursSavedYr = (tripsSaved * n.roundTripMin) / 60;
      const kmSavedYr = tripsSaved * n.roundTripKm;
      const moneySavedYr = kmSavedYr * n.costPerKm;
      return {
        primary: fmtNum(hoursSavedYr, 1),
        unit: 'hrs / year',
        label: 'Annual Commute Hours Reclaimed (4×10 vs 5×8)',
        secondary: [
          { label: 'Commute Days Eliminated / Year', value: `${tripsSaved} round-trips` },
          { label: 'Driving Distance / Cash Saved', value: `${fmtNum(kmSavedYr, 0)} km ($${fmtNum(moneySavedYr, 0)}/yr)` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'maternity-parental-leave-return-date-calculator',
    title: 'Parental / Maternity Leave End Date & Return-to-Work Calculator',
    category: 'date-time',
    formulaDisplay: 'Return Date = Leave Start + (Paid Weeks + Unpaid FMLA Weeks) × 7 + Holiday Extension Days',
    inputs: [
      { id: 'startDate', label: 'Leave Start Date (YYYY-MM-DD)', type: 'text', defaultValue: '2026-04-06' },
      { id: 'paidWeeks', label: 'Paid Leave Duration (weeks)', type: 'number', defaultValue: 12, min: 0, max: 104, step: 1 },
      { id: 'unpaidWeeks', label: 'Additional Unpaid / FMLA Weeks', type: 'number', defaultValue: 4, min: 0, max: 104, step: 1 },
      { id: 'holidayDays', label: 'Company Holiday Extension Days', type: 'number', defaultValue: 2, min: 0, max: 30, step: 1 },
    ],
    compute: (n, raw) => {
      const dt = parseUtcDate(raw.startDate);
      if (!dt || n.paidWeeks < 0 || n.unpaidWeeks < 0 || n.holidayDays < 0) {
        return { primary: 0, unit: '', label: '', error: 'Enter valid YYYY-MM-DD start date and non-negative durations.' };
      }
      const totalCalDays = Math.round((n.paidWeeks + n.unpaidWeeks) * 7 + n.holidayDays);
      let ret = new Date(dt.getTime() + totalCalDays * 86400000);
      // Roll forward off weekend
      if (ret.getUTCDay() === 6) ret = new Date(ret.getTime() + 2 * 86400000);
      else if (ret.getUTCDay() === 0) ret = new Date(ret.getTime() + 86400000);
      return {
        primary: fmtIso(ret),
        unit: '',
        label: 'Scheduled Return-to-Work Date',
        secondary: [
          { label: 'Total Leave Calendar Days', value: `${totalCalDays} days (${fmtNum(n.paidWeeks + n.unpaidWeeks, 1)} wks)` },
          { label: 'Return Day of Week', value: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][ret.getUTCDay()] },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'half-life-elapsed-time-remaining-fraction-calculator',
    title: 'Exponential Decay Half-Life Elapsed Time & Remaining Percentage Calculator',
    category: 'date-time',
    formulaDisplay: 'N(t) = N₀ · (1/2)^(t / t₁/₂); Half-Lives Elapsed = Δt / t₁/₂',
    inputs: [
      { id: 'n0', label: 'Initial Quantity / Concentration (N₀)', type: 'number', defaultValue: 100, min: 0.001, max: 1e12, step: 5 },
      { id: 'halfLifeHrs', label: 'Half-Life Duration (hours)', type: 'number', defaultValue: 5.5, min: 0.001, max: 1e9, step: 0.5 },
      { id: 'elapsedHrs', label: 'Elapsed Time Since Dose/Start (hours)', type: 'number', defaultValue: 16.5, min: 0, max: 1e9, step: 1 },
    ],
    compute: (n) => {
      if (n.n0 <= 0 || n.halfLifeHrs <= 0 || n.elapsedHrs < 0) {
        return { primary: 0, unit: '', label: '', error: 'Require N₀ > 0, half-life > 0, and elapsed time ≥ 0.' };
      }
      const hlCount = n.elapsedHrs / n.halfLifeHrs;
      const remFrac = Math.pow(0.5, Math.min(100, hlCount));
      const remQty = n.n0 * remFrac;
      const steadyClearance97 = 5 * n.halfLifeHrs;
      return {
        primary: fmtNum(remQty, 4),
        unit: 'units left',
        label: 'Remaining Quantity N(t)',
        secondary: [
          { label: 'Percentage Remaining / Eliminated', value: `${fmtNum(remFrac * 100, 2)}% left (${fmtNum((1 - remFrac) * 100, 2)}% decayed)` },
          { label: 'Half-Lives Elapsed', value: fmtNum(hlCount, 2) },
          { label: 'Time to ~97% Elimination (5 t₁/₂)', value: `${fmtNum(steadyClearance97, 1)} hrs` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'little-law-wip-lead-time-throughput-kanban-calculator',
    title: "Little's Law Kanban WIP, Lead Time & Throughput Calculator",
    category: 'date-time',
    formulaDisplay: 'Lead Time (L) = Work in Progress (WIP) / Throughput Rate (λ)',
    inputs: [
      { id: 'wip', label: 'Average Work-in-Progress (WIP items)', type: 'number', defaultValue: 18, min: 1, max: 1e6, step: 1 },
      { id: 'throughputWeek', label: 'Delivery Throughput (items / week)', type: 'number', defaultValue: 6, min: 0.1, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      if (n.wip < 0 || n.throughputWeek <= 0) return { primary: 0, unit: '', label: '', error: 'Require WIP ≥ 0 and positive throughput.' };
      const leadWeeks = n.wip / n.throughputWeek;
      const leadDays = leadWeeks * 7;
      const leadWorkdays = leadWeeks * 5;
      return {
        primary: fmtNum(leadDays, 1),
        unit: 'calendar days',
        label: 'Expected End-to-End Lead Time',
        secondary: [
          { label: 'Lead Time in Business Days / Weeks', value: `${fmtNum(leadWorkdays, 1)} workdays (${fmtNum(leadWeeks, 2)} wks)` },
          { label: 'WIP Limit for 7-Day Lead Time Target', value: `${fmtNum(n.throughputWeek, 1)} items` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'mttr-mtta-incident-response-error-budget-calculator',
    title: 'Incident MTTA / MTTR & Monthly SLA Error Budget Burn Calculator',
    category: 'date-time',
    formulaDisplay: 'Total Incident Downtime = N × (MTTA + MTTR); Availability = 1 − Downtime / Period',
    inputs: [
      { id: 'incidentsMo', label: 'Sev-1 Outages per Month', type: 'number', defaultValue: 2, min: 0, max: 1000, step: 1 },
      { id: 'mttaMin', label: 'Mean Time to Acknowledge MTTA (min)', type: 'number', defaultValue: 5, min: 0, max: 1440, step: 1 },
      { id: 'mttrMin', label: 'Mean Time to Resolve MTTR (min)', type: 'number', defaultValue: 28, min: 0, max: 10000, step: 5 },
      { id: 'sloPct', label: 'Monthly Availability SLO Target (%)', type: 'number', defaultValue: 99.9, min: 90, max: 99.999, step: 0.05 },
    ],
    compute: (n) => {
      if (n.incidentsMo < 0 || n.mttaMin < 0 || n.mttrMin < 0 || n.sloPct <= 0 || n.sloPct >= 100) {
        return { primary: 0, unit: '', label: '', error: 'Require non-negative counts/durations and 0 < SLO < 100%.' };
      }
      const minsMo = 30.4375 * 1440; // 43,830 min
      const budgetMin = minsMo * (1 - n.sloPct / 100);
      const downMin = n.incidentsMo * (n.mttaMin + n.mttrMin);
      const achievedPct = Math.max(0, (1 - downMin / minsMo) * 100);
      const burnPct = (downMin / budgetMin) * 100;
      return {
        primary: fmtNum(downMin, 1),
        unit: 'min / month',
        label: 'Total Monthly Outage Downtime',
        secondary: [
          { label: `${n.sloPct}% SLO Monthly Error Budget`, value: `${fmtNum(budgetMin, 1)} min (${fmtNum(burnPct, 1)}% consumed)` },
          { label: 'Achieved Monthly Availability', value: `${fmtNum(achievedPct, 4)}%` },
        ],
      };
    },
  })
];

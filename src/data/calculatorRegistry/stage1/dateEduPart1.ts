import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1DateEduSpecs: CalculatorSpec[] = [
  // 15 Date & Time Calculators
  makeFormulaSpec({
    slug: 'pert-three-point-project-schedule-calculator',
    title: 'PERT Three-Point Project Schedule & Standard Deviation Calculator',
    category: 'date-time',
    formulaDisplay: 't_E = (O + 4M + P) / 6;  σ = (P − O) / 6',
    inputs: [
      { id: 'optimisticDays', label: 'Optimistic Duration (O)', type: 'number', unit: 'days', defaultValue: 10, min: 0.1, max: 10000, step: 1 },
      { id: 'likelyDays', label: 'Most Likely Duration (M)', type: 'number', unit: 'days', defaultValue: 16, min: 0.1, max: 10000, step: 1 },
      { id: 'pessimisticDays', label: 'Pessimistic Duration (P)', type: 'number', unit: 'days', defaultValue: 34, min: 0.1, max: 20000, step: 1 },
    ],
    compute: (n) => {
      if (n.optimisticDays <= 0 || n.likelyDays < n.optimisticDays || n.pessimisticDays < n.likelyDays) {
        return { primary: 0, unit: '', label: '', error: 'Require 0 < Optimistic ≤ Most Likely ≤ Pessimistic.' };
      }
      const te = (n.optimisticDays + 4 * n.likelyDays + n.pessimisticDays) / 6;
      const sd = (n.pessimisticDays - n.optimisticDays) / 6;
      return {
        primary: fmtNum(te, 2),
        unit: 'expected days',
        label: 'PERT Weighted Expected Duration',
        secondary: [
          { label: 'Schedule Standard Deviation (σ)', value: `${fmtNum(sd, 2)} days` },
          { label: '95% Confidence Deadline (t_E + 2σ)', value: `${fmtNum(te + 2 * sd, 1)} days` },
        ],
        steps: [`(${n.optimisticDays} + 4×${n.likelyDays} + ${n.pessimisticDays}) ÷ 6 = ${fmtNum(te, 2)} days.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'earned-value-management-cpi-spi-calculator',
    title: 'Earned Value Management (CPI, SPI & EAC Cost Forecast) Calculator',
    category: 'date-time',
    formulaDisplay: 'CPI = EV / AC;  SPI = EV / PV;  EAC = BAC / CPI',
    inputs: [
      { id: 'bac', label: 'Total Project Budget (BAC)', type: 'number', prefix: '$', defaultValue: 200000, min: 100, max: 1e9, step: 5000 },
      { id: 'pv', label: 'Planned Value to Date (PV)', type: 'number', prefix: '$', defaultValue: 100000, min: 1, max: 1e9, step: 5000 },
      { id: 'ev', label: 'Earned Value Completed (EV)', type: 'number', prefix: '$', defaultValue: 85000, min: 0, max: 1e9, step: 5000 },
      { id: 'ac', label: 'Actual Cost Spent (AC)', type: 'number', prefix: '$', defaultValue: 95000, min: 1, max: 1e9, step: 5000 },
    ],
    compute: (n) => {
      if (n.pv <= 0 || n.ac <= 0 || n.bac <= 0) return { primary: 0, unit: '', label: '', error: 'BAC, PV, and AC must be > 0.' };
      const cpi = n.ev / n.ac;
      const spi = n.ev / n.pv;
      const eac = cpi > 0 ? n.bac / cpi : Infinity;
      if (!Number.isFinite(eac)) return { primary: 0, unit: '', label: '', error: 'Earned Value must be > 0 to forecast EAC.' };
      return {
        primary: fmtNum(cpi, 3),
        unit: 'CPI ratio',
        label: 'Cost Performance Index (CPI)',
        secondary: [
          { label: 'Schedule Performance Index (SPI)', value: fmtNum(spi, 3) },
          { label: 'Estimate at Completion (EAC)', value: `$${fmtNum(eac, 0)}` },
        ],
        steps: [`CPI = ${n.ev}/${n.ac} = ${fmtNum(cpi, 3)}, SPI = ${fmtNum(spi, 3)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'sprint-velocity-capacity-allocation-calculator',
    title: 'Agile Scrum Sprint Team Capacity & Story Point Planner',
    category: 'date-time',
    formulaDisplay: 'Effective Dev Days = (Devs × SprintDays − PTO) × FocusFactor%',
    inputs: [
      { id: 'devs', label: 'Active Engineers', type: 'number', defaultValue: 6, min: 1, max: 100, step: 1 },
      { id: 'sprintDays', label: 'Working Days in Sprint', type: 'number', unit: 'days', defaultValue: 10, min: 1, max: 30, step: 1 },
      { id: 'ptoDays', label: 'Combined Team PTO / Holidays', type: 'number', unit: 'person-days', defaultValue: 4, min: 0, max: 500, step: 1 },
      { id: 'focusPct', label: 'Meeting-Net Focus Factor %', type: 'number', unit: '%', defaultValue: 75, min: 20, max: 100, step: 5 },
      { id: 'ptsPerDay', label: 'Historical Story Points / Focus Day', type: 'number', defaultValue: 1.2, min: 0.1, max: 10, step: 0.1 },
    ],
    compute: (n) => {
      if (n.devs <= 0 || n.sprintDays <= 0 || n.focusPct <= 0) return { primary: 0, unit: '', label: '', error: 'Devs, sprint days, and focus % must be > 0.' };
      const netDays = Math.max(0, n.devs * n.sprintDays - n.ptoDays) * (n.focusPct / 100);
      const pts = netDays * n.ptsPerDay;
      return {
        primary: fmtNum(pts, 1),
        unit: 'story points',
        label: 'Recommended Sprint Commitment Target',
        secondary: [{ label: 'Effective Engineering Focus Days', value: fmtNum(netDays, 1) }],
        steps: [`(${n.devs}×${n.sprintDays} − ${n.ptoDays}) × ${n.focusPct}% = ${fmtNum(netDays, 1)} focus days → ${fmtNum(pts, 1)} pts.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'unix-epoch-seconds-utc-converter',
    title: 'Unix Timestamp Epoch Seconds ↔ ISO Date Breakdown Calculator',
    category: 'date-time',
    formulaDisplay: 'Epoch Seconds Since 1970-01-01T00:00:00Z',
    inputs: [
      { id: 'epochSec', label: 'Unix Epoch Timestamp (Seconds)', type: 'number', unit: 's', defaultValue: 1795521600, min: 0, max: 4102444800, step: 3600 },
    ],
    compute: (n) => {
      if (n.epochSec < 0 || n.epochSec > 32503680000) return { primary: 0, unit: '', label: '', error: 'Enter Unix epoch seconds between 0 and 32503680000.' };
      const d = new Date(n.epochSec * 1000);
      const iso = d.toISOString();
      const daysSince = n.epochSec / 86400;
      return {
        primary: iso.replace('.000Z', 'Z'),
        unit: 'UTC ISO-8601',
        label: 'UTC Timestamp',
        secondary: [
          { label: 'Milliseconds Since Epoch', value: Math.round(n.epochSec * 1000) },
          { label: 'Days Since 1970-01-01', value: fmtNum(daysSince, 2) },
        ],
        steps: [`${n.epochSec} s × 1000 ms → ${iso}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'pomodoro-deep-work-block-scheduler-calculator',
    title: 'Deep Work Pomodoro Sessions & Total Focus Output Calculator',
    category: 'date-time',
    formulaDisplay: 'Cycle = Work + ShortBreak (Long Break Every 4th Round)',
    inputs: [
      { id: 'cycles', label: 'Planned Pomodoro Rounds', type: 'number', defaultValue: 8, min: 1, max: 24, step: 1 },
      { id: 'workMin', label: 'Focus Work Interval (Min)', type: 'number', unit: 'min', defaultValue: 25, min: 10, max: 120, step: 5 },
      { id: 'breakMin', label: 'Short Break (Min)', type: 'number', unit: 'min', defaultValue: 5, min: 2, max: 30, step: 1 },
      { id: 'longBreakMin', label: 'Long Break After Every 4 Rounds', type: 'number', unit: 'min', defaultValue: 20, min: 5, max: 60, step: 5 },
    ],
    compute: (n) => {
      const cyc = Math.max(1, Math.min(24, Math.trunc(n.cycles)));
      if (n.workMin <= 0) return { primary: 0, unit: '', label: '', error: 'Focus interval must be > 0.' };
      const focusMin = cyc * n.workMin;
      const longBreaks = Math.floor((cyc - 1) / 4);
      const shortBreaks = Math.max(0, cyc - 1 - longBreaks);
      const totalMin = focusMin + shortBreaks * n.breakMin + longBreaks * n.longBreakMin;
      return {
        primary: fmtNum(totalMin / 60, 2),
        unit: 'hours total block',
        label: 'Total Wall-Clock Session Duration',
        secondary: [
          { label: 'Pure Deep Focus Minutes', value: `${focusMin} min (${fmtNum(focusMin / 60, 2)} hrs)` },
          { label: 'Focus Efficiency Ratio', value: `${fmtNum((focusMin / totalMin) * 100, 1)}%` },
        ],
        steps: [`${cyc} × ${n.workMin}m = ${focusMin}m focus + breaks = ${totalMin}m total.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'sleep-debt-cumulative-recovery-hours-calculator',
    title: 'Weekly Sleep Debt Accumulation & Safe Recovery Nights Calculator',
    category: 'date-time',
    formulaDisplay: 'Weekly Debt = 7 × TargetHours − (5 × Weekday + 2 × Weekend)',
    inputs: [
      { id: 'targetHrs', label: 'Target Nightly Sleep Need', type: 'number', unit: 'hrs', defaultValue: 8.0, min: 5, max: 11, step: 0.5 },
      { id: 'weekdayHrs', label: 'Weekday Average Sleep (5 Nights)', type: 'number', unit: 'hrs', defaultValue: 6.2, min: 2, max: 12, step: 0.25 },
      { id: 'weekendHrs', label: 'Weekend Average Sleep (2 Nights)', type: 'number', unit: 'hrs', defaultValue: 7.5, min: 2, max: 14, step: 0.25 },
    ],
    compute: (n) => {
      if (n.targetHrs <= 0) return { primary: 0, unit: '', label: '', error: 'Target sleep hours must be > 0.' };
      const weeklyNeed = 7 * n.targetHrs;
      const weeklyGot = 5 * n.weekdayHrs + 2 * n.weekendHrs;
      const debt = Math.max(0, weeklyNeed - weeklyGot);
      const recNights = debt > 0 ? Math.ceil(debt / 1.0) : 0;
      return {
        primary: fmtNum(debt, 1),
        unit: 'hours weekly debt',
        label: 'Net Weekly Sleep Deficit',
        secondary: [{ label: 'Recovery Nights (+1 hr/night)', value: `${recNights} nights` }],
        steps: [`Need ${weeklyNeed}h − Slept ${fmtNum(weeklyGot, 1)}h = ${fmtNum(debt, 1)}h debt.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'aviation-flight-eta-utc-timezones-calculator',
    title: 'Flight Block Time, UTC Elapsed & Arrival Local Clock Calculator',
    category: 'date-time',
    formulaDisplay: 'Local Arrival = DepartLocal + FlightHrs + (DestUTC − OrigUTC)',
    inputs: [
      { id: 'depHour', label: 'Departure Local Hour (0–23.99)', type: 'number', unit: 'hr', defaultValue: 18.5, min: 0, max: 23.99, step: 0.5 },
      { id: 'origUtc', label: 'Origin UTC Offset (e.g. −5 EST)', type: 'number', unit: 'hrs', defaultValue: -5, min: -12, max: 14, step: 1 },
      { id: 'destUtc', label: 'Destination UTC Offset (e.g. +1 CET)', type: 'number', unit: 'hrs', defaultValue: 1, min: -12, max: 14, step: 1 },
      { id: 'flightHrs', label: 'Block Flight Duration', type: 'number', unit: 'hrs', defaultValue: 7.5, min: 0.2, max: 24, step: 0.25 },
    ],
    compute: (n) => {
      if (n.flightHrs <= 0) return { primary: 0, unit: '', label: '', error: 'Flight duration must be > 0.' };
      const rawArr = n.depHour + n.flightHrs + (n.destUtc - n.origUtc);
      const dayShift = Math.floor(rawArr / 24);
      const modHr = ((rawArr % 24) + 24) % 24;
      const hh = Math.floor(modHr);
      const mm = Math.round((modHr - hh) * 60);
      const timeStr = `${String(hh).padStart(2, '0')}:${String(mm % 60).padStart(2, '0')}`;
      return {
        primary: timeStr,
        unit: dayShift === 0 ? 'Same Day' : dayShift > 0 ? `+${dayShift} Day(s)` : `${dayShift} Day`,
        label: 'Local Arrival Clock Time',
        secondary: [{ label: 'Time Zone Difference', value: `${n.destUtc - n.origUtc >= 0 ? '+' : ''}${n.destUtc - n.origUtc} hrs` }],
        steps: [`${n.depHour}h + ${n.flightHrs}h + (${n.destUtc}−${n.origUtc}) = ${timeStr} (${dayShift >= 0 ? '+' : ''}${dayShift}d).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'solar-noon-daylight-length-latitude-calculator',
    title: 'Solar Declination, Sunrise/Sunset & Daylight Hours Calculator',
    category: 'date-time',
    formulaDisplay: 'cos(ω₀) = −tan(φ) tan(δ);  Daylight = (2ω₀ / 15°)',
    inputs: [
      { id: 'latDeg', label: 'Observer Latitude φ (−66° to +66°)', type: 'number', unit: '°', defaultValue: 40.7, min: -66, max: 66, step: 1 },
      { id: 'dayOfYear', label: 'Day of Year (1 Jan 1 – 365 Dec 31)', type: 'number', defaultValue: 172, min: 1, max: 366, step: 1 },
    ],
    compute: (n) => {
      if (Math.abs(n.latDeg) > 89 || n.dayOfYear < 1 || n.dayOfYear > 366) return { primary: 0, unit: '', label: '', error: 'Latitude ∈ [−89, 89] and Day ∈ [1, 366] required.' };
      const decl = 23.44 * Math.sin(((360 / 365) * (n.dayOfYear - 81) * Math.PI) / 180);
      const cosW = -Math.tan((n.latDeg * Math.PI) / 180) * Math.tan((decl * Math.PI) / 180);
      const clamped = Math.max(-1, Math.min(1, cosW));
      const wDeg = (Math.acos(clamped) * 180) / Math.PI;
      const daylightHrs = (2 * wDeg) / 15;
      return {
        primary: fmtNum(daylightHrs, 2),
        unit: 'hours daylight',
        label: 'Astronomical Daylight Duration',
        secondary: [
          { label: 'Solar Declination δ', value: `${fmtNum(decl, 2)}°` },
          { label: 'Night Duration', value: `${fmtNum(24 - daylightHrs, 2)} hrs` },
        ],
        steps: [`Day ${n.dayOfYear}: δ = ${fmtNum(decl, 2)}° at lat ${n.latDeg}° → ${fmtNum(daylightHrs, 2)} hrs daylight.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'quarterly-tax-calendar-iso-week-calculator',
    title: 'ISO Week Number & Fiscal Quarter Date Mapper Calculator',
    category: 'date-time',
    formulaDisplay: 'ISO-8601 Week 1 Contains First Thursday of Calendar Year',
    inputs: [
      { id: 'year', label: 'Year', type: 'number', defaultValue: 2026, min: 1970, max: 2100, step: 1 },
      { id: 'month', label: 'Month (1–12)', type: 'number', defaultValue: 11, min: 1, max: 12, step: 1 },
      { id: 'day', label: 'Day (1–31)', type: 'number', defaultValue: 24, min: 1, max: 31, step: 1 },
    ],
    compute: (n) => {
      const y = Math.trunc(n.year), m = Math.trunc(n.month), d = Math.trunc(n.day);
      if (m < 1 || m > 12 || d < 1 || d > 31 || y < 1900 || y > 2200) return { primary: 0, unit: '', label: '', error: 'Enter valid date (Year 1900–2200).' };
      const dt = new Date(Date.UTC(y, m - 1, d));
      const dayNum = dt.getUTCDay() || 7;
      dt.setUTCDate(dt.getUTCDate() + 4 - dayNum);
      const yearStart = new Date(Date.UTC(dt.getUTCFullYear(), 0, 1));
      const weekNo = Math.ceil((((dt.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
      const qtr = Math.ceil(m / 3);
      return {
        primary: `W${String(weekNo).padStart(2, '0')}`,
        unit: `ISO-${dt.getUTCFullYear()}`,
        label: 'ISO-8601 Week Number',
        secondary: [{ label: 'Calendar Quarter', value: `Q${qtr} ${y}` }],
        steps: [`Date ${y}-${m}-${d} sits in ISO Week ${weekNo} (Q${qtr}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'dog-human-age-ucsd-calculator',
    title: 'Dog Age in Human Years (UCSD 2020 Formula)',
    category: 'date-time',
    formulaDisplay: 'Human Years ≈ 16 × ln(Dog Age) + 31 (Wang et al., UCSD 2020; valid for age ≥ 1 yr)',
    inputs: [
      { id: 'dogAge', label: 'Dog Chronological Age (Years, 0.5–25)', type: 'number', unit: 'yrs', defaultValue: 7, min: 0.5, max: 25, step: 0.5 },
    ],
    compute: (n) => {
      if (n.dogAge < 0.5 || n.dogAge > 25) {
        return { primary: 0, unit: '', label: '', error: 'Valid input range is 0.5 to 25 dog years (logarithmic curve calibrated for adult dogs ≥ 1 year).' };
      }
      const ucsdAge = 16 * Math.log(n.dogAge) + 31;
      const trad = n.dogAge <= 2 ? n.dogAge * 10.5 : 21 + (n.dogAge - 2) * 4;
      return {
        primary: fmtNum(Math.max(1, ucsdAge), 2),
        unit: 'human years',
        label: 'Estimated Human-Year Equivalent (UCSD 2020)',
        secondary: [
          { label: 'Traditional 10.5 / 4 Rule', value: `${fmtNum(trad, 1)} yrs` },
          { label: 'Study Basis', value: '2020 UCSD Labrador retriever study (estimate, not veterinary advice)' },
          { label: 'Valid Input Range', value: '0.5–25 years (formula calibrated for ≥ 1 yr)' },
        ],
        steps: [
          `Compute natural log: ln(${n.dogAge}) = ${fmtNum(Math.log(n.dogAge), 6)}.`,
          `Multiply by 16 and add 31: 16 × ${fmtNum(Math.log(n.dogAge), 4)} + 31 = ${fmtNum(ucsdAge, 2)} human years.`,
          'Estimate based on a 2020 study of Labrador retrievers; not veterinary advice.',
        ],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'german-bavarian-grade-gpa-converter',
    title: 'German University Grade (1.0–5.0) ↔ US GPA Bavarian Formula Converter',
    category: 'education',
    formulaDisplay: 'German Grade = 1 + 3 × (Max − Score) / (Max − MinPass)',
    inputs: [
      { id: 'score', label: 'Your Obtained Score / GPA', type: 'number', defaultValue: 3.6, min: 0, max: 100, step: 0.1 },
      { id: 'maxScore', label: 'Maximum Possible Score (e.g. 4.0 or 100)', type: 'number', defaultValue: 4.0, min: 1, max: 1000, step: 0.5 },
      { id: 'minPass', label: 'Minimum Passing Score (e.g. 2.0 or 50)', type: 'number', defaultValue: 2.0, min: 0, max: 999, step: 0.5 },
    ],
    compute: (n) => {
      if (n.maxScore <= n.minPass || n.score > n.maxScore) {
        return { primary: 0, unit: '', label: '', error: 'Require Max > MinPass and Score ≤ Max.' };
      }
      const ger = 1 + 3 * ((n.maxScore - n.score) / (n.maxScore - n.minPass));
      const band = ger <= 1.5 ? 'Sehr Gut (Very Good)' : ger <= 2.5 ? 'Gut (Good)' : ger <= 3.5 ? 'Befriedigend' : ger <= 4.0 ? 'Ausreichend (Pass)' : 'Nicht Ausreichend (Fail)';
      return {
        primary: fmtNum(ger, 2),
        unit: `DE (${band})`,
        label: 'Bavarian Converted German Grade',
        secondary: [{ label: 'Honours Standing', value: band }],
        steps: [`1 + 3×(${n.maxScore}−${n.score})/(${n.maxScore}−${n.minPass}) = ${fmtNum(ger, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'high-school-weighted-ap-ib-gpa-calculator',
    title: 'Weighted High School GPA (Regular 4.0 + Honors 4.5 + AP/IB 5.0) Calculator',
    category: 'education',
    formulaDisplay: 'Weighted GPA = Total Weighted Points / Total Credits',
    inputs: [
      { id: 'regCredits', label: 'Standard Regular Credits (Base 4.0)', type: 'number', defaultValue: 12, min: 0, max: 100, step: 1 },
      { id: 'honCredits', label: 'Honors Credits (+0.5 Boost)', type: 'number', defaultValue: 6, min: 0, max: 100, step: 1 },
      { id: 'apCredits', label: 'AP / IB / Dual-Enrollment Credits (+1.0)', type: 'number', defaultValue: 6, min: 0, max: 100, step: 1 },
      { id: 'unweightedAvg', label: 'Average Unweighted Grade (0.0–4.0)', type: 'number', defaultValue: 3.7, min: 0, max: 4, step: 0.05 },
    ],
    compute: (n) => {
      const totCr = n.regCredits + n.honCredits + n.apCredits;
      if (totCr <= 0) return { primary: 0, unit: '', label: '', error: 'Total credits must be > 0.' };
      const pts = n.regCredits * n.unweightedAvg + n.honCredits * (n.unweightedAvg + 0.5) + n.apCredits * (n.unweightedAvg + 1.0);
      const wgpa = pts / totCr;
      return {
        primary: fmtNum(wgpa, 3),
        unit: '/ 5.0 weighted',
        label: 'Weighted High School GPA',
        secondary: [{ label: 'Total Weighted Grade Boost', value: `+${fmtNum(wgpa - n.unweightedAvg, 3)}` }],
        steps: [`(${fmtNum(pts, 2)} pts) ÷ ${totCr} credits = ${fmtNum(wgpa, 3)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'flesch-kincaid-grade-level-readability-calculator',
    title: 'Flesch-Kincaid Readability Score & US Grade Level Calculator',
    category: 'education',
    formulaDisplay: 'FK Grade = 0.39(Words/Sentences) + 11.8(Syllables/Words) − 15.59',
    inputs: [
      { id: 'words', label: 'Total Word Count', type: 'number', defaultValue: 600, min: 10, max: 1e6, step: 50 },
      { id: 'sentences', label: 'Total Sentence Count', type: 'number', defaultValue: 35, min: 1, max: 1e5, step: 5 },
      { id: 'syllables', label: 'Total Syllable Count', type: 'number', defaultValue: 920, min: 10, max: 5e6, step: 50 },
    ],
    compute: (n) => {
      if (n.words <= 0 || n.sentences <= 0 || n.syllables <= 0) return { primary: 0, unit: '', label: '', error: 'Counts must be > 0.' };
      const wps = n.words / n.sentences;
      const spw = n.syllables / n.words;
      const fk = 0.39 * wps + 11.8 * spw - 15.59;
      const ease = 206.835 - 1.015 * wps - 84.6 * spw;
      return {
        primary: fmtNum(Math.max(1, fk), 1),
        unit: 'US grade level',
        label: 'Flesch-Kincaid Grade Level',
        secondary: [{ label: 'Flesch Reading Ease (0–100)', value: fmtNum(ease, 1) }],
        steps: [`ASL=${fmtNum(wps, 2)}, ASW=${fmtNum(spw, 2)} → Grade ${fmtNum(fk, 1)}, Ease ${fmtNum(ease, 1)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'grade-curve-linear-sqrt-adjustment-calculator',
    title: 'Exam Square-Root Curve (10√Score) & Linear Boost Calculator',
    category: 'education',
    formulaDisplay: 'Sqrt Curve = 10 × √(Raw%)',
    inputs: [
      { id: 'rawPct', label: 'Raw Uncurved Score %', type: 'number', unit: '%', defaultValue: 64, min: 0, max: 100, step: 1 },
      { id: 'flatBoost', label: 'Alternative Flat Linear Boost %', type: 'number', unit: '%', defaultValue: 10, min: 0, max: 50, step: 2 },
    ],
    compute: (n) => {
      const clamped = Math.max(0, Math.min(100, n.rawPct));
      const sqrtCurved = 10 * Math.sqrt(clamped);
      const linCurved = Math.min(100, clamped + n.flatBoost);
      return {
        primary: fmtNum(sqrtCurved, 1),
        unit: '% curved grade',
        label: 'Square-Root Curved Exam Grade',
        secondary: [{ label: 'Flat Boost Score', value: `${fmtNum(linCurved, 1)}%` }],
        steps: [`10 × √${clamped} = ${fmtNum(sqrtCurved, 1)}%.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'student-loan-grace-interest-capitalization-calculator',
    title: 'Student Loan In-School & Grace Period Interest Accrual Calculator',
    category: 'education',
    formulaDisplay: 'Daily Interest = Principal × APR / 365.25',
    inputs: [
      { id: 'principal', label: 'Unsubsidized Loan Disbursed', type: 'number', prefix: '$', defaultValue: 22000, min: 100, max: 500000, step: 1000 },
      { id: 'aprPct', label: 'Student Loan Fixed APR %', type: 'number', unit: '%', defaultValue: 6.53, min: 0, max: 20, step: 0.25 },
      { id: 'monthsInSchool', label: 'Months Until Repayment Starts', type: 'number', unit: 'mos', defaultValue: 42, min: 1, max: 120, step: 6 },
    ],
    compute: (n) => {
      const accrued = n.principal * (n.aprPct / 100) * (n.monthsInSchool / 12);
      return {
        primary: fmtNum(accrued, 2),
        unit: '$ interest accrued',
        label: 'Total Accrued Unpaid Interest Before Repayment',
        secondary: [{ label: 'New Balance at Repayment Start', value: `$${fmtNum(n.principal + accrued, 2)}` }],
        steps: [`$${n.principal} × ${n.aprPct}% × (${n.monthsInSchool}/12) = $${fmtNum(accrued, 2)}.`],
      };
    },
  })
];

import type { CalculationResult } from '../../data/calculatorRegistry/types';
import { calcError, fmtNum, fmtStr } from './common';

export function computeUnitConversion(
  val: number,
  fromFactor: number,
  toFactor: number,
  fromUnitLabel: string,
  toUnitLabel: string,
  offsetFrom = 0,
  offsetTo = 0
): CalculationResult {
  if (!Number.isFinite(val)) return calcError('Enter a valid finite number to convert.');
  if (fromFactor === 0 || toFactor === 0) return calcError('Conversion factor cannot be zero.');
  const base = (val + offsetFrom) * fromFactor;
  const converted = base / toFactor - offsetTo;
  if (!Number.isFinite(converted)) return calcError('Converted quantity exceeds finite range.');
  return {
    primaryValue: fmtNum(converted, 6),
    primaryUnit: toUnitLabel,
    primaryLabel: `Converted Value (${toUnitLabel})`,
    secondaryOutputs: [
      { label: 'Input Quantity', value: `${fmtNum(val, 6)} ${fromUnitLabel}` },
      { label: 'Base SI Equivalent', value: fmtNum(base, 6) },
      { label: 'Unit Scale Factor', value: fmtNum(fromFactor / toFactor, 6) },
    ],
    steps: [
      `Convert ${val} ${fromUnitLabel} → base unit (${fmtNum(base, 6)}) → target ${fmtNum(converted, 6)} ${toUnitLabel}.`,
    ],
    formulaUsed: `y = (x × ${fromFactor}) ÷ ${toFactor}`,
  };
}

export function computeReadability(
  words: number,
  sentences: number,
  syllablesOrChars: number,
  indexType: 'flesch' | 'fk-grade' | 'ari' | 'coleman'
): CalculationResult {
  if (words <= 0 || sentences <= 0 || syllablesOrChars <= 0) {
    return calcError('Word, sentence, and syllable/character counts must all be > 0.');
  }
  const wps = words / sentences;
  if (indexType === 'flesch') {
    const spw = syllablesOrChars / words;
    const score = 206.835 - 1.015 * wps - 84.6 * spw;
    const band =
      score >= 80 ? 'Easy (Conversational)' : score >= 60 ? 'Plain English (Standard)' : score >= 30 ? 'Academic / Technical' : 'Postgraduate Dense';
    return {
      primaryValue: fmtNum(score, 2),
      primaryUnit: 'Flesch Score',
      primaryLabel: 'Flesch Reading Ease',
      secondaryOutputs: [
        { label: 'Readability Level', value: band },
        { label: 'Avg Words / Sentence', value: fmtNum(wps, 1) },
        { label: 'Avg Syllables / Word', value: fmtNum(spw, 2) },
      ],
      steps: [`206.835 − 1.015×(${fmtNum(wps, 2)}) − 84.6×(${fmtNum(spw, 2)}) = ${fmtNum(score, 2)}.`],
      formulaUsed: 'RE = 206.835 − 1.015(W/S) − 84.6(Syl/W)',
    };
  }
  if (indexType === 'fk-grade') {
    const spw = syllablesOrChars / words;
    const grade = 0.39 * wps + 11.8 * spw - 15.59;
    return {
      primaryValue: fmtNum(Math.max(0, grade), 2),
      primaryUnit: 'US Grade',
      primaryLabel: 'Flesch-Kincaid Grade Level',
      secondaryOutputs: [
        { label: 'Avg Words / Sentence', value: fmtNum(wps, 1) },
        { label: 'Avg Syllables / Word', value: fmtNum(spw, 2) },
      ],
      steps: [`0.39×(${fmtNum(wps, 2)}) + 11.8×(${fmtNum(spw, 2)}) − 15.59 = Grade ${fmtNum(Math.max(0, grade), 2)}.`],
      formulaUsed: 'FKGL = 0.39(W/S) + 11.8(Syl/W) − 15.59',
    };
  }
  if (indexType === 'ari') {
    const cpw = syllablesOrChars / words;
    const grade = 4.71 * cpw + 0.5 * wps - 21.43;
    return {
      primaryValue: fmtNum(Math.max(1, grade), 2),
      primaryUnit: 'Grade Level',
      primaryLabel: 'Automated Readability Index (ARI)',
      secondaryOutputs: [
        { label: 'Chars / Word', value: fmtNum(cpw, 2) },
        { label: 'Words / Sentence', value: fmtNum(wps, 1) },
      ],
      steps: [`4.71×(${fmtNum(cpw, 2)}) + 0.5×(${fmtNum(wps, 2)}) − 21.43 = ${fmtNum(Math.max(1, grade), 2)}.`],
      formulaUsed: 'ARI = 4.71(Chars/W) + 0.5(W/S) − 21.43',
    };
  }
  const L = (syllablesOrChars / words) * 100;
  const S = (sentences / words) * 100;
  const cli = 0.0588 * L - 0.296 * S - 15.8;
  return {
    primaryValue: fmtNum(Math.max(1, cli), 2),
    primaryUnit: 'Grade Level',
    primaryLabel: 'Coleman-Liau Index',
    secondaryOutputs: [
      { label: 'Letters / 100 Words (L)', value: fmtNum(L, 1) },
      { label: 'Sentences / 100 Words (S)', value: fmtNum(S, 1) },
    ],
    steps: [`0.0588×${fmtNum(L, 1)} − 0.296×${fmtNum(S, 1)} − 15.8 = ${fmtNum(Math.max(1, cli), 2)}.`],
    formulaUsed: 'CLI = 0.0588·L − 0.296·S − 15.8',
  };
}

export function computeEarnedValue(
  bac: number,
  pv: number,
  ev: number,
  ac: number,
  currency = '$'
): CalculationResult {
  if (bac <= 0 || pv <= 0 || ac <= 0) {
    return calcError('Budget at Completion (BAC), Planned Value (PV), and Actual Cost (AC) must be > 0.');
  }
  const cpi = ev / ac;
  const spi = ev / pv;
  const cv = ev - ac;
  const sv = ev - pv;
  const eac = cpi > 0 ? bac / cpi : bac;
  const vac = bac - eac;
  return {
    primaryValue: fmtNum(cpi, 3),
    primaryUnit: 'CPI',
    primaryLabel: 'Cost Performance Index (CPI)',
    secondaryOutputs: [
      { label: 'Schedule Performance (SPI)', value: fmtNum(spi, 3) },
      { label: 'Estimate at Completion (EAC)', value: `${currency}${fmtStr(eac, 2)}` },
      { label: 'Cost Variance (CV)', value: `${currency}${fmtStr(cv, 2)}` },
      { label: 'Schedule Variance (SV)', value: `${currency}${fmtStr(sv, 2)}` },
      { label: 'Variance at Completion', value: `${currency}${fmtStr(vac, 2)}` },
    ],
    steps: [
      `CPI = EV/AC = ${fmtNum(cpi, 3)} (${cpi >= 1 ? 'Under/On Budget' : 'Over Budget'}).`,
      `SPI = EV/PV = ${fmtNum(spi, 3)}; EAC = BAC/CPI = ${currency}${fmtStr(eac, 2)}.`,
    ],
    formulaUsed: 'CPI = EV / AC, SPI = EV / PV, EAC = BAC / CPI',
  };
}

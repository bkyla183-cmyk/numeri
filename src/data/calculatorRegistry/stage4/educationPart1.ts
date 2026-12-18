import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage4EducationPart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'italian-30-point-lode-degree-110-grade-converter',
    title: 'Italian University 30-Point GPA to 110 Laurea & US 4.0 Scale Converter',
    category: 'education',
    formulaDisplay: 'Laurea Base = (WeightedMean_30 / 30) × 110; US GPA ≈ 1.0 + 3.0 × ((Mean − 18) / 12)',
    inputs: [
      { id: 'weightedMean30', label: 'Italian CFU-Weighted Mean (18.0–30.0)', type: 'number', defaultValue: 27.5, min: 18, max: 30, step: 0.25 },
      { id: 'thesisBonus', label: 'Thesis Defense & Lode Bonus Points (0–11)', type: 'number', defaultValue: 6, min: 0, max: 11, step: 1 },
    ],
    compute: (n) => {
      if (n.weightedMean30 < 18 || n.weightedMean30 > 30 || n.thesisBonus < 0 || n.thesisBonus > 15) {
        return { error: 'Enter Italian university mean in 18–30 and thesis bonus 0–15.' };
      }
      const base110 = (n.weightedMean30 / 30) * 110;
      const final110 = Math.min(110, base110 + n.thesisBonus);
      const usGpa = 1.0 + 3.0 * ((n.weightedMean30 - 18) / 12);
      return {
        primary: fmtNum(base110, 2),
        unit: '/ 110 (Base Degree Score)',
        label: `Projected Final Laurea = ${Math.round(final110)}/110`,
        secondary: [
          { label: 'Equivalent US 4.0 GPA Estimate', value: `${fmtNum(usGpa, 2)} / 4.00` },
          { label: '110 e Lode Eligibility', value: base110 + n.thesisBonus >= 110 ? 'Eligible for 110 cum laude' : `${fmtNum(110 - (base110 + n.thesisBonus), 1)} pts below 110` },
        ],
        steps: [`Base = (${n.weightedMean30}/30)×110 = ${fmtNum(base110, 2)}; Final ≈ ${Math.round(final110)}/110`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'korean-4-5-gpa-to-us-4-0-gpa-scale-converter',
    title: 'South Korean 4.5-Point University GPA to US 4.0 & Percentage Converter',
    category: 'education',
    formulaDisplay: 'US 4.0 ≈ (KoreanGPA / 4.5) × 4.0; Korean % ≈ 55 + 10 × KoreanGPA',
    inputs: [
      { id: 'koreanGpa', label: 'Korean University GPA (0.0–4.5 scale)', type: 'number', defaultValue: 3.85, min: 0, max: 4.5, step: 0.05 },
      { id: 'creditsDone', label: 'Completed University Credits', type: 'number', defaultValue: 96, min: 1, max: 200, step: 3 },
    ],
    compute: (n) => {
      if (n.koreanGpa < 0 || n.koreanGpa > 4.5 || n.creditsDone <= 0) {
        return { error: 'Enter Korean GPA between 0 and 4.5 and positive credits.' };
      }
      const us40 = (n.koreanGpa / 4.5) * 4.0;
      const pct100 = n.koreanGpa === 0 ? 0 : Math.min(100, 55 + 10 * n.koreanGpa);
      const standing = n.koreanGpa >= 4.0 ? 'Summa / Top 5% Standing' : n.koreanGpa >= 3.5 ? 'Strong Scholarship Standing (B+ / A0)' : 'Satisfactory Academic Standing';
      return {
        primary: fmtNum(us40, 2),
        unit: '/ 4.00 US GPA',
        label: standing,
        secondary: [
          { label: 'Approximate 100-Point Korean Score', value: `${fmtNum(pct100, 1)} / 100` },
          { label: 'Total Grade Points Earned (4.5 Scale)', value: fmtNum(n.koreanGpa * n.creditsDone, 1) },
        ],
        steps: [`US 4.0 = (${n.koreanGpa}/4.5)×4.0 = ${fmtNum(us40, 2)}`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'polish-2-to-5-university-grade-ects-gpa-converter',
    title: 'Polish University 2.0–5.0 Grade Scale to US 4.0 & ECTS Converter',
    category: 'education',
    formulaDisplay: 'US GPA ≈ 1.0 + 3.0 × ((PolishGrade − 3.0) / 2.0) for Passing Grades (≥ 3.0)',
    inputs: [
      { id: 'polishGrade', label: 'Polish University Grade Average (2.0–5.0)', type: 'number', defaultValue: 4.25, min: 2.0, max: 5.0, step: 0.25 },
    ],
    compute: (n) => {
      if (n.polishGrade < 2.0 || n.polishGrade > 5.0) {
        return { error: 'Polish grading scale spans 2.0 (Niedostateczny) to 5.0 (Bardzo dobry).' };
      }
      const usGpa = n.polishGrade < 3.0 ? 0 : 1.0 + 3.0 * ((n.polishGrade - 3.0) / 2.0);
      const ects = n.polishGrade >= 4.75 ? 'A (Excellent)' : n.polishGrade >= 4.25 ? 'B (Very Good)' : n.polishGrade >= 3.75 ? 'C (Good)' : n.polishGrade >= 3.25 ? 'D (Satisfactory)' : n.polishGrade >= 3.0 ? 'E (Sufficient)' : 'F (Fail)';
      return {
        primary: fmtNum(usGpa, 2),
        unit: '/ 4.00 US GPA',
        label: `ECTS Equivalent: ${ects}`,
        secondary: [
          { label: 'Polish Academic Distinction', value: n.polishGrade >= 4.5 ? 'Bardzo dobry (4.5–5.0)' : n.polishGrade >= 3.5 ? 'Dobry (3.5–4.0)' : n.polishGrade >= 3.0 ? 'Dostateczny (3.0)' : 'Failing (< 3.0)' },
        ],
        steps: [`Polish ${n.polishGrade} → US ${fmtNum(usGpa, 2)} (${ects})`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'uk-gcse-1-to-9-attainment-8-progress-score-calculator',
    title: 'UK GCSE (Grades 1–9) Attainment 8 Basket Score Calculator',
    category: 'education',
    formulaDisplay: 'Attainment 8 = (English × 2) + (Maths × 2) + EBacc_Sum(3) + Open_Sum(3)',
    inputs: [
      { id: 'englishBest', label: 'Best English GCSE Grade (1–9, double-weighted)', type: 'number', defaultValue: 7, min: 0, max: 9, step: 1 },
      { id: 'mathsGrade', label: 'Mathematics GCSE Grade (1–9, double-weighted)', type: 'number', defaultValue: 8, min: 0, max: 9, step: 1 },
      { id: 'ebacc3Avg', label: 'Average of Best 3 EBacc Grades (Sci/Hum/Lang, 0–9)', type: 'number', defaultValue: 7.0, min: 0, max: 9, step: 0.5 },
      { id: 'open3Avg', label: 'Average of Best 3 Open Slot Grades (0–9)', type: 'number', defaultValue: 6.5, min: 0, max: 9, step: 0.5 },
    ],
    compute: (n) => {
      if (n.englishBest < 0 || n.englishBest > 9 || n.mathsGrade < 0 || n.mathsGrade > 9 || n.ebacc3Avg < 0 || n.ebacc3Avg > 9 || n.open3Avg < 0 || n.open3Avg > 9) {
        return { error: 'GCSE grades must be between 0 and 9.' };
      }
      const a8 = n.englishBest * 2 + n.mathsGrade * 2 + n.ebacc3Avg * 3 + n.open3Avg * 3;
      const avgGrade = a8 / 10;
      return {
        primary: fmtNum(a8, 1),
        unit: '/ 90 Attainment 8',
        label: `Average GCSE Grade Across 10 Slots = ${fmtNum(avgGrade, 2)}`,
        secondary: [
          { label: 'Core Double-Weighted Contribution (Eng+Math)', value: `${fmtNum(n.englishBest * 2 + n.mathsGrade * 2, 0)} / 36` },
          { label: 'Sixth Form Selective Benchmark (≥ 60)', value: a8 >= 60 ? 'Meets Typical Selective Entry' : 'Standard Sixth Form Track' },
        ],
        steps: [`A8 = 2×${n.englishBest} + 2×${n.mathsGrade} + 3×${n.ebacc3Avg} + 3×${n.open3Avg} = ${fmtNum(a8, 1)}`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'hong-kong-hkdse-best-5-jupas-admission-points-calculator',
    title: 'Hong Kong HKDSE Best-5 JUPAS University Admission Score Calculator',
    category: 'education',
    formulaDisplay: 'Score = Σ Best 5 Subjects (5**=8.5 or 7, 5*=7 or 6, 5=5.5 or 5, 4=4, 3=3, 2=2, 1=1)',
    inputs: [
      { id: 'subj1', label: 'Best Subject 1 Points (1–7; HKU/CUHK 5**=8.5)', type: 'number', defaultValue: 6, min: 0, max: 8.5, step: 0.5 },
      { id: 'subj2', label: 'Best Subject 2 Points (1–8.5)', type: 'number', defaultValue: 5.5, min: 0, max: 8.5, step: 0.5 },
      { id: 'subj3', label: 'Best Subject 3 Points (1–8.5)', type: 'number', defaultValue: 5, min: 0, max: 8.5, step: 0.5 },
      { id: 'subj4', label: 'Best Subject 4 Points (1–8.5)', type: 'number', defaultValue: 4, min: 0, max: 8.5, step: 0.5 },
      { id: 'subj5', label: 'Best Subject 5 Points (1–8.5)', type: 'number', defaultValue: 4, min: 0, max: 8.5, step: 0.5 },
    ],
    compute: (n) => {
      const vals = [n.subj1, n.subj2, n.subj3, n.subj4, n.subj5];
      if (vals.some((v) => v < 0 || v > 8.5)) {
        return { error: 'Each HKDSE subject score must be between 0 and 8.5.' };
      }
      const best5 = vals.reduce((a, b) => a + b, 0);
      return {
        primary: fmtNum(best5, 1),
        unit: 'Best-5 JUPAS Score',
        label: best5 >= 28 ? 'Competitive Top UGC Flagship Range' : best5 >= 22 ? 'Solid UGC Degree Range' : 'Sub-Degree / Self-Financed Range',
        secondary: [
          { label: 'Average Points per Best-5 Subject', value: fmtNum(best5 / 5, 2) },
          { label: 'Share of Standard 35-Point Cap', value: `${fmtNum((best5 / 35) * 100, 1)}%` },
        ],
        steps: [`Best-5 = ${vals.join(' + ')} = ${fmtNum(best5, 1)}`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'usmle-comlex-practice-nbme-equated-percent-pass-margin-calculator',
    title: 'Medical Board Exam (NBME Practice EPC) Pass Probability & Margin Calculator',
    category: 'education',
    formulaDisplay: 'Margin = EPC_% − 62%; P(Pass) ≈ Φ((EPC − 62) / SE_EPC)',
    inputs: [
      { id: 'nbmeEpcPct', label: 'NBME Self-Assessment Equated Percent Correct (%)', type: 'number', defaultValue: 68, min: 20, max: 99, step: 1 },
      { id: 'daysToExam', label: 'Remaining Dedicated Study Days', type: 'number', defaultValue: 21, min: 0, max: 180, step: 3 },
    ],
    compute: (n) => {
      if (n.nbmeEpcPct < 10 || n.nbmeEpcPct > 100 || n.daysToExam < 0) {
        return { error: 'Enter NBME EPC 10–100% and non-negative study days.' };
      }
      const passCutPct = 62; // ~196 passing equates near ~61-62% EPC
      const margin = n.nbmeEpcPct - passCutPct;
      const z = margin / 3.8;
      const pPass = 1 / (1 + Math.exp(-1.7 * z));
      return {
        primary: `${fmtNum(pPass * 100, 1)}%`,
        unit: 'Estimated Pass Probability',
        label: n.nbmeEpcPct >= 66 ? 'Strong Pass Cushion (≥ 66% EPC)' : n.nbmeEpcPct >= 62 ? 'Borderline Pass — Target +4% Buffer' : 'Below Pass Threshold — Extend Prep',
        secondary: [
          { label: 'Point Cushion Above ~62% Pass Cut', value: `${margin >= 0 ? '+' : ''}${fmtNum(margin, 1)}% EPC` },
          { label: 'Projected Exam Day Score (+0.2%/day gain)', value: `${fmtNum(Math.min(98, n.nbmeEpcPct + n.daysToExam * 0.2), 1)}% EPC` },
        ],
        steps: [`EPC=${n.nbmeEpcPct}% vs 62% cut → z=${fmtNum(z, 2)} → P(Pass)≈${fmtNum(pPass * 100, 1)}%`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'dat-dental-admission-academic-average-total-science-calculator',
    title: 'DAT Dental Admission Test Academic Average (AA) & Total Science (TS) Calculator',
    category: 'education',
    formulaDisplay: 'AA = round((Bio + GC + OC + RC + QR) / 5); TS = round((Bio + GC + OC) / 3)',
    inputs: [
      { id: 'bio', label: 'Biology Score (1–30)', type: 'number', defaultValue: 22, min: 1, max: 30, step: 1 },
      { id: 'genChem', label: 'General Chemistry Score (1–30)', type: 'number', defaultValue: 21, min: 1, max: 30, step: 1 },
      { id: 'orgChem', label: 'Organic Chemistry Score (1–30)', type: 'number', defaultValue: 20, min: 1, max: 30, step: 1 },
      { id: 'rc', label: 'Reading Comprehension Score (1–30)', type: 'number', defaultValue: 22, min: 1, max: 30, step: 1 },
      { id: 'qr', label: 'Quantitative Reasoning Score (1–30)', type: 'number', defaultValue: 20, min: 1, max: 30, step: 1 },
    ],
    compute: (n) => {
      const arr = [n.bio, n.genChem, n.orgChem, n.rc, n.qr];
      if (arr.some((v) => v < 1 || v > 30)) {
        return { error: 'Each DAT section score spans 1 to 30.' };
      }
      const aaExact = arr.reduce((a, b) => a + b, 0) / 5;
      const tsExact = (n.bio + n.genChem + n.orgChem) / 3;
      return {
        primary: `${Math.round(aaExact)} AA`,
        unit: `(${Math.round(tsExact)} TS)`,
        label: `Academic Average ${fmtNum(aaExact, 1)} | Total Science ${fmtNum(tsExact, 1)}`,
        secondary: [
          { label: 'Admissions Competitiveness Tier', value: Math.round(aaExact) >= 22 ? 'Highly Competitive (90th+ Percentile)' : Math.round(aaExact) >= 20 ? 'Above Matriculant Mean' : 'Review Retake Strategy' },
        ],
        steps: [`AA = (${arr.join('+')})/5 = ${fmtNum(aaExact, 1)} → ${Math.round(aaExact)}`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'jlpt-japanese-language-proficiency-n1-n5-pass-margin-calculator',
    title: 'JLPT Japanese Proficiency (N1–N5) Sectional Minimum & Pass Threshold Calculator',
    category: 'education',
    formulaDisplay: 'Pass iff Total ≥ LevelCutoff AND Every Section ≥ 19/60 (Lang/Read/Listen)',
    inputs: [
      { id: 'vocabGrammar', label: 'Language Knowledge (Vocab/Grammar) (0–60)', type: 'number', defaultValue: 38, min: 0, max: 60, step: 2 },
      { id: 'reading', label: 'Reading Comprehension (0–60)', type: 'number', defaultValue: 34, min: 0, max: 60, step: 2 },
      { id: 'listening', label: 'Listening Comprehension (0–60)', type: 'number', defaultValue: 36, min: 0, max: 60, step: 2 },
      { id: 'levelCutoff', label: 'Target Level Overall Cutoff (N1=100, N2=90, N3=95, N4=90, N5=80)', type: 'number', defaultValue: 100, min: 80, max: 110, step: 5 },
    ],
    compute: (n) => {
      if (n.vocabGrammar < 0 || n.vocabGrammar > 60 || n.reading < 0 || n.reading > 60 || n.listening < 0 || n.listening > 60 || n.levelCutoff < 50) {
        return { error: 'Each JLPT section is 0–60 points.' };
      }
      const total = n.vocabGrammar + n.reading + n.listening;
      const minSection = Math.min(n.vocabGrammar, n.reading, n.listening);
      const passed = total >= n.levelCutoff && minSection >= 19;
      return {
        primary: `${total} / 180`,
        unit: passed ? 'PASS (Cleared Cutoff & Sectionals)' : 'FAIL',
        label: passed ? `+${total - n.levelCutoff} Above Cutoff` : minSection < 19 ? 'Failed Section Minimum (< 19/60)' : `${n.levelCutoff - total} Points Short of Overall Cutoff`,
        secondary: [
          { label: 'Lowest Section Score (Min 19/60)', value: `${minSection} / 60` },
        ],
        steps: [`${n.vocabGrammar}+${n.reading}+${n.listening} = ${total}/180 vs ${n.levelCutoff} cutoff`],
      };
    },
  })
];

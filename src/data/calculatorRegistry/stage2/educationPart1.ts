import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2EducationPart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'amcas-bcpm-medical-school-gpa-calculator',
    title: 'AMCAS Medical School BCPM Science vs All-Other (AO) GPA Calculator',
    category: 'education',
    formulaDisplay: 'Cumulative GPA = (BCPM_Credits·BCPM_GPA + AO_Credits·AO_GPA) / Total_Credits',
    inputs: [
      { id: 'bcpmCredits', label: 'BCPM Science Credits (Bio/Chem/Phys/Math)', type: 'number', defaultValue: 54, min: 0, max: 300, step: 1 },
      { id: 'bcpmGpa', label: 'Current BCPM Science GPA (0.00–4.00)', type: 'number', defaultValue: 3.74, min: 0, max: 4, step: 0.01 },
      { id: 'aoCredits', label: 'All-Other (AO) Non-Science Credits', type: 'number', defaultValue: 72, min: 0, max: 300, step: 1 },
      { id: 'aoGpa', label: 'All-Other (AO) GPA (0.00–4.00)', type: 'number', defaultValue: 3.88, min: 0, max: 4, step: 0.01 },
      { id: 'addBcpmCr', label: 'Planned Additional BCPM Credits', type: 'number', defaultValue: 12, min: 0, max: 120, step: 1 },
      { id: 'addBcpmGpa', label: 'Expected GPA on Planned BCPM Credits', type: 'number', defaultValue: 3.9, min: 0, max: 4, step: 0.05 },
    ],
    compute: (n) => {
      const totCr = n.bcpmCredits + n.aoCredits + n.addBcpmCr;
      if (totCr <= 0 || n.bcpmGpa < 0 || n.bcpmGpa > 4 || n.aoGpa < 0 || n.aoGpa > 4 || n.addBcpmGpa < 0 || n.addBcpmGpa > 4) {
        return { primary: 0, unit: '', label: '', error: 'Require positive total credits and GPAs on 0.00–4.00 AMCAS scale.' };
      }
      const newBcpmCr = n.bcpmCredits + n.addBcpmCr;
      const newBcpmPts = n.bcpmCredits * n.bcpmGpa + n.addBcpmCr * n.addBcpmGpa;
      const newBcpmGpa = newBcpmCr > 0 ? newBcpmPts / newBcpmCr : 0;
      const cumGpa = (newBcpmPts + n.aoCredits * n.aoGpa) / totCr;
      return {
        primary: fmtNum(newBcpmGpa, 3),
        unit: 'BCPM GPA',
        label: 'Projected AMCAS BCPM Science GPA',
        secondary: [
          { label: 'Projected AMCAS Cumulative Total GPA', value: fmtNum(cumGpa, 3) },
          { label: 'Total Counted Semester Credits', value: `${fmtNum(totCr, 1)} credits (${fmtNum(newBcpmCr, 1)} BCPM)` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'lsac-law-school-converted-gpa-calculator',
    title: 'LSAC Law School Converted GPA Calculator (A+ = 4.33 Scale)',
    category: 'education',
    formulaDisplay: 'LSAC Weighted Points: A+=4.33, A=4.00, A−=3.67, B+=3.33, B=3.00, B−=2.67, C+=2.33, C=2.00',
    inputs: [
      { id: 'aplusCr', label: 'A+ Credits (4.33 pts/cr)', type: 'number', defaultValue: 9, min: 0, max: 200, step: 1 },
      { id: 'aCr', label: 'A Credits (4.00 pts/cr)', type: 'number', defaultValue: 54, min: 0, max: 200, step: 1 },
      { id: 'aminusCr', label: 'A− Credits (3.67 pts/cr)', type: 'number', defaultValue: 30, min: 0, max: 200, step: 1 },
      { id: 'bplusCr', label: 'B+ Credits (3.33 pts/cr)', type: 'number', defaultValue: 18, min: 0, max: 200, step: 1 },
      { id: 'bAndBelowCr', label: 'B or Lower Credits', type: 'number', defaultValue: 9, min: 0, max: 200, step: 1 },
      { id: 'bAndBelowAvg', label: 'Average Grade Points for B-or-Lower Credits', type: 'number', defaultValue: 2.85, min: 0, max: 3.0, step: 0.05 },
    ],
    compute: (n) => {
      const tot = n.aplusCr + n.aCr + n.aminusCr + n.bplusCr + n.bAndBelowCr;
      if (tot <= 0 || n.aplusCr < 0 || n.aCr < 0 || n.aminusCr < 0 || n.bplusCr < 0 || n.bAndBelowCr < 0 || n.bAndBelowAvg < 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive total credits and non-negative credit buckets.' };
      }
      const lsacPts = n.aplusCr * 4.33 + n.aCr * 4.0 + n.aminusCr * 3.67 + n.bplusCr * 3.33 + n.bAndBelowCr * n.bAndBelowAvg;
      const stdPts = n.aplusCr * 4.0 + n.aCr * 4.0 + n.aminusCr * 3.67 + n.bplusCr * 3.33 + n.bAndBelowCr * n.bAndBelowAvg;
      const lsacGpa = lsacPts / tot;
      const stdGpa = stdPts / tot;
      return {
        primary: fmtNum(lsacGpa, 3),
        unit: 'LSAC GPA',
        label: 'Converted LSAC Degree GPA (4.33 Max)',
        secondary: [
          { label: 'Standard 4.00 Max Transcript Equivalent', value: fmtNum(stdGpa, 3) },
          { label: 'A+ Uplift Bonus from LSAC Policy', value: `+${fmtNum(lsacGpa - stdGpa, 3)} points` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'french-baccalaureat-coefficient-average-calculator',
    title: 'French Baccalauréat Weighted Coefficient Average & Mention Calculator',
    category: 'education',
    formulaDisplay: 'Moyenne (/20) = Σ(Note × Coef) / 100 (2021+ Reform 100-Coefficient Basis)',
    inputs: [
      { id: 'controlePct', label: 'Contrôle Continu Avg (/20, Coef 40)', type: 'number', defaultValue: 14.5, min: 0, max: 20, step: 0.25 },
      { id: 'spe1', label: 'Spécialité 1 Final Exam (/20, Coef 16)', type: 'number', defaultValue: 15, min: 0, max: 20, step: 0.5 },
      { id: 'spe2', label: 'Spécialité 2 Final Exam (/20, Coef 16)', type: 'number', defaultValue: 14, min: 0, max: 20, step: 0.5 },
      { id: 'frOralWritten', label: 'Français Écrit + Oral Avg (/20, Coef 10)', type: 'number', defaultValue: 13.5, min: 0, max: 20, step: 0.5 },
      { id: 'philo', label: 'Philosophie (/20, Coef 8)', type: 'number', defaultValue: 13, min: 0, max: 20, step: 0.5 },
      { id: 'grandOral', label: 'Grand Oral (/20, Coef 10)', type: 'number', defaultValue: 16, min: 0, max: 20, step: 0.5 },
    ],
    compute: (n) => {
      const vals = [n.controlePct, n.spe1, n.spe2, n.frOralWritten, n.philo, n.grandOral];
      if (vals.some((v) => v < 0 || v > 20)) {
        return { primary: 0, unit: '', label: '', error: 'All French grading notes must be between 0 and 20.' };
      }
      const totalPts = n.controlePct * 40 + n.spe1 * 16 + n.spe2 * 16 + n.frOralWritten * 10 + n.philo * 8 + n.grandOral * 10;
      const avg = totalPts / 100;
      const mention =
        avg >= 16 ? 'Mention Très Bien (≥16/20)'
        : avg >= 14 ? 'Mention Bien (14–15.99/20)'
        : avg >= 12 ? 'Mention Assez Bien (12–13.99/20)'
        : avg >= 10 ? 'Admis Sans Mention (10–11.99/20)'
        : avg >= 8 ? 'Rattrapage Second Groupe (8–9.99/20)'
        : 'Ajourné (<8/20)';
      return {
        primary: fmtNum(avg, 2),
        unit: '/ 20',
        label: 'Baccalauréat Weighted Final Average',
        secondary: [
          { label: 'Total Weighted Points', value: `${fmtNum(totalPts, 1)} / 2000 (Pass = 1000)` },
          { label: 'Honor Distinction (Mention)', value: mention },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'australian-university-wam-gpa-7-calculator',
    title: 'Australian University Weighted Average Mark (WAM) & 7-Point GPA Calculator',
    category: 'education',
    formulaDisplay: 'WAM = Σ(Mark × Credit Points) / ΣCredits; Grade Tiers: HD(85+)=7, D(75+)=6, C(65+)=5, P(50+)=4',
    inputs: [
      { id: 'hdMarks', label: 'High Distinction (85–100) Units Credits', type: 'number', defaultValue: 24, min: 0, max: 400, step: 6 },
      { id: 'dMarks', label: 'Distinction (75–84) Units Credits', type: 'number', defaultValue: 36, min: 0, max: 400, step: 6 },
      { id: 'cMarks', label: 'Credit (65–74) Units Credits', type: 'number', defaultValue: 24, min: 0, max: 400, step: 6 },
      { id: 'pMarks', label: 'Pass (50–64) Units Credits', type: 'number', defaultValue: 12, min: 0, max: 400, step: 6 },
    ],
    compute: (n) => {
      const tot = n.hdMarks + n.dMarks + n.cMarks + n.pMarks;
      if (tot <= 0 || n.hdMarks < 0 || n.dMarks < 0 || n.cMarks < 0 || n.pMarks < 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive total credits and non-negative unit counts.' };
      }
      const gpa7 = (n.hdMarks * 7 + n.dMarks * 6 + n.cMarks * 5 + n.pMarks * 4) / tot;
      const estWam = (n.hdMarks * 90 + n.dMarks * 79.5 + n.cMarks * 69.5 + n.pMarks * 57) / tot;
      return {
        primary: fmtNum(gpa7, 2),
        unit: '/ 7.0',
        label: 'Australian 7-Point University GPA',
        secondary: [
          { label: 'Estimated Midpoint WAM (%)', value: `${fmtNum(estWam, 1)}%` },
          { label: 'Honours Class Equivalent', value: estWam >= 80 ? 'First Class Honours (H1)' : estWam >= 75 ? 'Second Class Div A (H2A)' : estWam >= 65 ? 'Second Class Div B (H2B)' : 'Pass / Third Class' },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'canadian-omsas-medical-gpa-scale-calculator',
    title: 'Canadian OMSAS 4.00 Medical School GPA Conversion Calculator',
    category: 'education',
    formulaDisplay: 'OMSAS Scale 3: 90–100%=4.00, 85–89%=3.90, 80–84%=3.70, 77–79%=3.30, 73–76%=3.00, 70–72%=2.70',
    inputs: [
      { id: 'c90', label: 'Full/Half Courses ≥90% (4.00)', type: 'number', defaultValue: 6, min: 0, max: 80, step: 0.5 },
      { id: 'c85', label: 'Courses 85–89% (3.90)', type: 'number', defaultValue: 8, min: 0, max: 80, step: 0.5 },
      { id: 'c80', label: 'Courses 80–84% (3.70)', type: 'number', defaultValue: 4, min: 0, max: 80, step: 0.5 },
      { id: 'c77', label: 'Courses 77–79% (3.30)', type: 'number', defaultValue: 2, min: 0, max: 80, step: 0.5 },
      { id: 'c73', label: 'Courses 73–76% (3.00)', type: 'number', defaultValue: 0, min: 0, max: 80, step: 0.5 },
    ],
    compute: (n) => {
      const tot = n.c90 + n.c85 + n.c80 + n.c77 + n.c73;
      if (tot <= 0 || n.c90 < 0 || n.c85 < 0 || n.c80 < 0 || n.c77 < 0 || n.c73 < 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive total course weights.' };
      }
      const pts = n.c90 * 4.0 + n.c85 * 3.9 + n.c80 * 3.7 + n.c77 * 3.3 + n.c73 * 3.0;
      const gpa = pts / tot;
      return {
        primary: fmtNum(gpa, 3),
        unit: 'OMSAS GPA',
        label: 'Converted OMSAS Cumulative GPA',
        secondary: [
          { label: 'Total Weighted Course Units', value: fmtNum(tot, 1) },
          { label: 'A-Range (80%+) Course Share', value: `${fmtNum(((n.c90 + n.c85 + n.c80) / tot) * 100, 1)}%` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'indian-cbse-cgpa-10-point-percentage-converter',
    title: 'Indian 10-Point CGPA to Percentage & University Division Tool',
    category: 'education',
    formulaDisplay: 'CBSE Standard: % = CGPA × 9.5; AICTE Engineering: % = (CGPA − 0.75) × 10 or (CGPA − 0.5) × 10',
    inputs: [
      { id: 'cgpa', label: 'Cumulative CGPA (0.0–10.0)', type: 'number', defaultValue: 8.6, min: 0, max: 10, step: 0.1 },
      {
        id: 'board',
        label: 'University / Board Formula',
        type: 'select',
        defaultValue: 'cbse',
        options: [
          { value: 'cbse', label: 'CBSE Standard (CGPA × 9.5)' },
          { value: 'aicte', label: 'AICTE / VTU Engineering ((CGPA − 0.75) × 10)' },
          { value: 'mumbai', label: 'SPPU / MU Formula (7.1 × CGPA + 11)' },
        ],
      },
    ],
    compute: (n, raw) => {
      if (n.cgpa < 0 || n.cgpa > 10) return { primary: 0, unit: '', label: '', error: 'CGPA must be between 0.0 and 10.0.' };
      const b = String(raw.board ?? 'cbse');
      let pct = n.cgpa * 9.5;
      if (b === 'aicte') pct = Math.max(0, (n.cgpa - 0.75) * 10);
      else if (b === 'mumbai') pct = Math.min(100, 7.1 * n.cgpa + 11);
      const div = pct >= 75 ? 'First Class with Distinction (≥75%)' : pct >= 60 ? 'First Division (60–74.9%)' : pct >= 50 ? 'Second Division (50–59.9%)' : 'Third / Pass Division';
      return {
        primary: fmtNum(pct, 2),
        unit: '%',
        label: 'Converted Percentage Equivalent',
        secondary: [
          { label: 'Academic Division Classification', value: div },
          { label: 'Direct 10× Linear Reference', value: `${fmtNum(n.cgpa * 10, 1)}%` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'college-degree-net-worth-opportunity-cost-roi-calculator',
    title: 'University Degree Opportunity Cost & Lifetime Earnings ROI Calculator',
    category: 'education',
    formulaDisplay: 'Total Investment = Net Tuition + Foregone Wages; Payback = Investment / Annual Salary Premium',
    inputs: [
      { id: 'netTuitionYr', label: 'Annual Net Out-of-Pocket Tuition + Fees ($/yr)', type: 'number', defaultValue: 22000, min: 0, max: 150000, step: 1000 },
      { id: 'yearsSchool', label: 'Degree Duration (years)', type: 'number', defaultValue: 4, min: 1, max: 10, step: 0.5 },
      { id: 'foregoneSalary', label: 'Foregone Full-Time Pre-Degree Wage ($/yr)', type: 'number', defaultValue: 34000, min: 0, max: 300000, step: 2000 },
      { id: 'gradSalary', label: 'Expected Starting Post-Degree Salary ($/yr)', type: 'number', defaultValue: 68000, min: 1000, max: 500000, step: 2000 },
    ],
    compute: (n) => {
      if (n.netTuitionYr < 0 || n.yearsSchool <= 0 || n.foregoneSalary < 0 || n.gradSalary <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive duration/grad salary and non-negative costs.' };
      }
      const directCost = n.netTuitionYr * n.yearsSchool;
      const oppCost = n.foregoneSalary * n.yearsSchool;
      const totInvest = directCost + oppCost;
      const annualGain = n.gradSalary - n.foregoneSalary;
      const paybackYrs = annualGain > 0 ? totInvest / annualGain : Infinity;
      const gain20Yr = annualGain * 20 - totInvest;
      return {
        primary: Number.isFinite(paybackYrs) ? fmtNum(paybackYrs, 1) : 'No Payback',
        unit: Number.isFinite(paybackYrs) ? 'years post-grad' : '',
        label: 'Full Opportunity-Cost Breakeven Period',
        secondary: [
          { label: 'Total Economic Cost (Tuition + Foregone Pay)', value: `$${fmtNum(totInvest, 0)} ($${fmtNum(directCost, 0)} tuition)` },
          { label: '20-Year Net Career Earnings Advantage', value: `$${fmtNum(gain20Yr, 0)}` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: '529-college-tuition-inflation-savings-gap-calculator',
    title: '529 College Savings Plan & Future Tuition Inflation Gap Calculator',
    category: 'education',
    formulaDisplay: 'FV = P(1+r)^n + PMT·[(1+r)^n − 1]/r; Target 4-Yr Cost = C₀·Σ(1+i)^(n+k)',
    inputs: [
      { id: 'currentBal', label: 'Current 529 / Education Savings Balance ($)', type: 'number', defaultValue: 18000, min: 0, max: 1e7, step: 1000 },
      { id: 'monthlyAdd', label: 'Monthly Contribution ($/mo)', type: 'number', defaultValue: 400, min: 0, max: 50000, step: 50 },
      { id: 'yearsToEnroll', label: 'Years Until University Enrollment', type: 'number', defaultValue: 10, min: 1, max: 25, step: 1 },
      { id: 'investReturn', label: 'Expected Annual Investment Return (%)', type: 'number', defaultValue: 6.5, min: 0, max: 20, step: 0.5 },
      { id: 'todayAnnualCost', label: "Today's Annual College Cost ($/yr, 5% infl.)", type: 'number', defaultValue: 32000, min: 1000, max: 200000, step: 1000 },
    ],
    compute: (n) => {
      if (n.currentBal < 0 || n.monthlyAdd < 0 || n.yearsToEnroll < 1 || n.investReturn < 0 || n.todayAnnualCost <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive enrollment years and tuition cost.' };
      }
      const rm = n.investReturn / 100 / 12;
      const months = Math.round(n.yearsToEnroll * 12);
      const fvBal = n.currentBal * Math.pow(1 + rm, months) + (rm > 0 ? n.monthlyAdd * ((Math.pow(1 + rm, months) - 1) / rm) : n.monthlyAdd * months);
      let future4YrCost = 0;
      for (let k = 0; k < 4; k++) {
        future4YrCost += n.todayAnnualCost * Math.pow(1.05, n.yearsToEnroll + k);
      }
      const coveragePct = (fvBal / future4YrCost) * 100;
      const gap = Math.max(0, future4YrCost - fvBal);
      return {
        primary: `$${fmtNum(fvBal, 0)}`,
        unit: `(${fmtNum(coveragePct, 1)}% funded)`,
        label: 'Projected 529 Balance at Freshman Enrollment',
        secondary: [
          { label: 'Projected 4-Year Total Tuition Cost (@ 5%/yr)', value: `$${fmtNum(future4YrCost, 0)}` },
          { label: 'Funding Surplus / Shortfall Gap', value: gap === 0 ? `Surplus +$${fmtNum(fvBal - future4YrCost, 0)}` : `Shortfall −$${fmtNum(gap, 0)}` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'pass-fail-credit-gpa-impact-shield-calculator',
    title: 'Pass/Fail (P/NP) Election vs Letter Grade Cumulative GPA Shield Calculator',
    category: 'education',
    formulaDisplay: 'Letter GPA includes course in denominator; Pass (P) preserves current GPA unchanged',
    inputs: [
      { id: 'currGpa', label: 'Current Cumulative GPA', type: 'number', defaultValue: 3.68, min: 0, max: 4.3, step: 0.01 },
      { id: 'currCredits', label: 'Completed Graded Credits', type: 'number', defaultValue: 75, min: 1, max: 300, step: 1 },
      { id: 'courseCredits', label: 'Target Course Credits', type: 'number', defaultValue: 4, min: 1, max: 12, step: 1 },
      { id: 'expectedGrade', label: 'Expected Letter Grade if Kept Graded (0–4.0)', type: 'number', defaultValue: 2.7, min: 0, max: 4.3, step: 0.1 },
    ],
    compute: (n) => {
      if (n.currCredits < 1 || n.courseCredits < 1 || n.currGpa < 0 || n.expectedGrade < 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive credits and non-negative GPAs.' };
      }
      const letterGpa = (n.currGpa * n.currCredits + n.expectedGrade * n.courseCredits) / (n.currCredits + n.courseCredits);
      const diff = letterGpa - n.currGpa;
      const advice = diff < -0.005 ? 'Elect Pass/Fail (Shields GPA from drop)' : diff > 0.005 ? 'Keep Letter Grade (Boosts GPA)' : 'Neutral Impact';
      return {
        primary: fmtNum(letterGpa, 3),
        unit: 'if taken graded',
        label: `Projected GPA vs ${fmtNum(n.currGpa, 3)} with Pass/Fail`,
        secondary: [
          { label: 'Net GPA Change if Graded', value: `${diff >= 0 ? '+' : ''}${fmtNum(diff, 4)} points` },
          { label: 'Strategic Recommendation', value: advice },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'graduation-gpa-target-remaining-credits-calculator',
    title: 'Target Graduation GPA Minimum Required Average in Remaining Credits',
    category: 'education',
    formulaDisplay: 'Required GPA = [Target × (Done + Remaining) − Current × Done] / Remaining',
    inputs: [
      { id: 'currGpa', label: 'Current Cumulative GPA', type: 'number', defaultValue: 3.32, min: 0, max: 4.3, step: 0.01 },
      { id: 'doneCredits', label: 'Completed Graded Credits', type: 'number', defaultValue: 72, min: 1, max: 300, step: 1 },
      { id: 'remCredits', label: 'Remaining Graded Credits Until Graduation', type: 'number', defaultValue: 48, min: 1, max: 300, step: 1 },
      { id: 'targetGpa', label: 'Target Graduation GPA', type: 'number', defaultValue: 3.55, min: 0.5, max: 4.3, step: 0.01 },
    ],
    compute: (n) => {
      if (n.doneCredits < 1 || n.remCredits < 1 || n.currGpa < 0 || n.targetGpa <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive credits and valid GPAs.' };
      }
      const req = (n.targetGpa * (n.doneCredits + n.remCredits) - n.currGpa * n.doneCredits) / n.remCredits;
      const maxPossible = (n.currGpa * n.doneCredits + 4.0 * n.remCredits) / (n.doneCredits + n.remCredits);
      return {
        primary: fmtNum(req, 3),
        unit: 'GPA needed',
        label: 'Minimum Average GPA Required on Remaining Credits',
        secondary: [
          { label: 'Feasibility on 4.00 Scale', value: req <= 4.0 ? 'Achievable within standard 4.00 grading' : `Mathematically impossible (4.0 cap yields ${fmtNum(maxPossible, 3)})` },
          { label: 'Maximum Possible Final GPA (all 4.0s)', value: fmtNum(maxPossible, 3) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'repeat-course-grade-forgiveness-gpa-recovery-calculator',
    title: 'Course Retake & Grade Replacement Policy GPA Recovery Calculator',
    category: 'education',
    formulaDisplay: 'Replaced GPA = (Total Points − Old_Grade×Cr + New_Grade×Cr) / Total Credits',
    inputs: [
      { id: 'currGpa', label: 'Current Cumulative GPA', type: 'number', defaultValue: 2.85, min: 0, max: 4.0, step: 0.01 },
      { id: 'totalCredits', label: 'Total Attempted Credits (incl. old course)', type: 'number', defaultValue: 60, min: 4, max: 300, step: 1 },
      { id: 'courseCr', label: 'Retaken Course Credit Hours', type: 'number', defaultValue: 4, min: 1, max: 12, step: 1 },
      { id: 'oldGrade', label: 'Original Course Grade Points (e.g. D=1.0, F=0)', type: 'number', defaultValue: 1.0, min: 0, max: 3.7, step: 0.3 },
      { id: 'newGrade', label: 'Expected Retake Grade Points (e.g. A=4.0)', type: 'number', defaultValue: 3.7, min: 0, max: 4.0, step: 0.3 },
    ],
    compute: (n) => {
      if (n.totalCredits < n.courseCr || n.courseCr < 1) {
        return { primary: 0, unit: '', label: '', error: 'Total attempted credits must exceed retaken course credits.' };
      }
      const oldPts = n.currGpa * n.totalCredits;
      const forgiveGpa = (oldPts - n.oldGrade * n.courseCr + n.newGrade * n.courseCr) / n.totalCredits;
      const avgGpa = (oldPts + n.newGrade * n.courseCr) / (n.totalCredits + n.courseCr);
      return {
        primary: fmtNum(forgiveGpa, 3),
        unit: 'GPA (Replacement)',
        label: 'GPA with Full Grade-Forgiveness Replacement',
        secondary: [
          { label: 'GPA if Both Attempts Averaged (AMCAS/LSAC)', value: fmtNum(avgGpa, 3) },
          { label: 'Net Recovery Gain (Forgiveness)', value: `+${fmtNum(forgiveGpa - n.currGpa, 3)} points` },
        ],
      };
    },
  })
];

/**
 * Archive of verification checks removed from scripts/verify-independent-formulas.ts
 * (177 -> 147) and scripts/verify-calculations.ts because their target calculator
 * slugs belong to the 3,000 excluded calculators in archive/excluded_3000_calculators.json.
 * Kept out of the active build and test suite; do not delete.
 */

export interface ArchivedCheckSpec {
  domain:
    | 'Financial'
    | 'Tax & Business'
    | 'Health & Clinical'
    | 'Engineering & Science'
    | 'Statistics & Probability'
    | 'Complex Math & Geometry';
  slug: string;
  formulaLabel: string;
  sourceMethod: string;
  inputs: Record<string, number | string>;
  expected: number | string;
  tolerance?: number;
}

export const removedIndependentFormulaChecks: ArchivedCheckSpec[] = [
  {
    domain: 'Financial',
    slug: 'treynor-ratio-calculator',
    formulaLabel: 'Treynor = (Rp - Rf) / beta',
    sourceMethod: 'Systematic risk-adjusted return',
    inputs: { portfolioReturnPct: 12.0, riskFreePct: 4.0, beta: 1.25 },
    expected: (12.0 - 4.0) / 1.25,
    tolerance: 0.1,
  },
  {
    domain: 'Financial',
    slug: 'bond-ytm-yield-to-maturity-approximate-bisection-calculator',
    formulaLabel: 'PV(YTM) = sum C/(1+y/2)^t + Par/(1+y/2)^N',
    sourceMethod: 'Semiannual bond pricing root verification',
    inputs: { parValue: 1000, marketPrice: 935, couponPct: 4.5, yearsToMat: 8 },
    expected: 5.515,
    tolerance: 0.15,
  },
  {
    domain: 'Financial',
    slug: 'espp-employee-stock-purchase-plan-annualized-return-calculator',
    formulaLabel: 'Gain = Shares*(P_end - P_purchase)',
    sourceMethod: 'Sec 423 lookback purchase discount arithmetic',
    inputs: { contribution: 8500, startPrice: 100, endPrice: 118, discountPct: 15, lookback: 'yes' },
    expected: (8500 / 85) * 118 - 8500,
    tolerance: 5,
  },
  {
    domain: 'Financial',
    slug: 'pension-lump-sum-vs-monthly-annuity-breakeven-calculator',
    formulaLabel: 'IRR hurdle r such that PV(Annuity, r, N) = LumpSum',
    sourceMethod: 'Annuity IRR replication solver (bisection verification)',
    inputs: { lumpSum: 540000, monthlyAnnuity: 3000, expectancyYrs: 24 },
    expected: (() => {
      let lo = 1e-6, hi = 0.05;
      for (let i = 0; i < 80; i++) {
        const mid = (lo + hi) / 2;
        const pv = (3000 * (1 - Math.pow(1 + mid, -288))) / mid;
        if (pv > 540000) lo = mid;
        else hi = mid;
      }
      return ((lo + hi) / 2) * 12 * 100;
    })(),
    tolerance: 0.1,
  },
  {
    domain: 'Tax & Business',
    slug: 'macrs-5-year-7-year-half-year-depreciation-calculator',
    formulaLabel: 'Year 1 Half-Year 200% DB = 20% of cost basis',
    sourceMethod: 'IRS Pub 946 Table A-1 5-Year 200% DB',
    inputs: { costBasis: 120000, recoveryClass: '5', taxRatePct: 24 },
    expected: 120000 * 0.2,
    tolerance: 1,
  },
  {
    domain: 'Tax & Business',
    slug: 'deferred-revenue-asc-606-waterfall-calculator',
    formulaLabel: 'Deferred Balance = Contract - Contract * (MonthsElapsed / TermMos)',
    sourceMethod: 'ASC 606 ratable unearned revenue liability',
    inputs: { contractValue: 48000, termMos: 12, monthsElapsed: 5 },
    expected: 48000 - (48000 / 12) * 5,
    tolerance: 1,
  },
  {
    domain: 'Tax & Business',
    slug: 'churned-arr-contraction-net-dollar-retention-bridge-calculator',
    formulaLabel: 'Ending ARR = Start + New + Expansion - Contraction - Churn',
    sourceMethod: 'Enterprise SaaS ARR waterfall bridge',
    inputs: { startArr: 4000000, newArr: 950000, expArr: 620000, contractArr: 110000, churnArr: 240000 },
    expected: 4000000 + 950000 + 620000 - 110000 - 240000,
    tolerance: 1,
  },
  {
    domain: 'Tax & Business',
    slug: 'current-ratio-quick-acid-test-calculator',
    formulaLabel: 'Quick Ratio = (CashSec + AR) / CurrentLiabilities',
    sourceMethod: 'GAAP acid-test short-term solvency ratio',
    inputs: { cashSec: 180000, ar: 220000, inventory: 160000, curLiab: 280000 },
    expected: (180000 + 220000) / 280000,
    tolerance: 0.02,
  },
  {
    domain: 'Health & Clinical',
    slug: 'ttkg-transtubular-potassium-gradient-calculator',
    formulaLabel: 'TTKG = (uK / sK) / (uOsm / sOsm)',
    sourceMethod: 'West et al. transtubular potassium gradient equation',
    inputs: { uK: 48, sK: 5.8, uOsm: 520, sOsm: 290 },
    expected: (48 / 5.8) / (520 / 290),
    tolerance: 0.05,
  },
  {
    domain: 'Health & Clinical',
    slug: 'feurea-fractional-excretion-urea-aki-calculator',
    formulaLabel: 'FEUrea (%) = 100 * (uUrea * sCr) / (sBun * uCr)',
    sourceMethod: 'Carvounis et al. (2002) fractional excretion of urea',
    inputs: { uUrea: 320, sBun: 48, uCr: 75, sCr: 2.4 },
    expected: 100 * ((320 * 2.4) / (48 * 75)),
    tolerance: 0.2,
  },
  {
    domain: 'Health & Clinical',
    slug: 'urine-anion-gap-renal-tubular-acidosis-calculator',
    formulaLabel: 'UAG = uNa + uK - uCl',
    sourceMethod: 'Batlle et al. (1988) urine net charge surrogate for NH4+',
    inputs: { uNa: 64, uK: 38, uCl: 72 },
    expected: 64 + 38 - 72,
    tolerance: 0.1,
  },
  {
    domain: 'Health & Clinical',
    slug: 'sinclair-olympic-weightlifting-total-calculator',
    formulaLabel: 'Sinclair = Total * 10^(A * (log10(BW / b))^2)',
    sourceMethod: 'IWF 2021-2024 Olympic cycle male Sinclair coefficient',
    inputs: { sex: 'male', bwKg: 81, snatchKg: 135, cjKg: 165 },
    expected: 300 * Math.pow(10, 0.722762521 * Math.pow(Math.log10(81 / 193.609), 2)),
    tolerance: 0.5,
  },
  {
    domain: 'Engineering & Science',
    slug: 'wavelength-frequency-photon-energy-calculator',
    formulaLabel: 'E_eV = (h * c / lambda) / e',
    sourceMethod: 'Planck-Einstein photon energy relation (SI 2019 exact constants)',
    inputs: { wavelengthNm: 532 },
    expected: ((6.62607015e-34 * 299792458) / 532e-9) / 1.602176634e-19,
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'radioactive-decay-half-life-dating-calculator',
    formulaLabel: 'N(t) = N0 * 0.5^(t / t_half)',
    sourceMethod: 'Exponential radioactive decay after 2 half-lives',
    inputs: { n0: 100, halfLife: 5730, elapsed: 11460 },
    expected: 100 * Math.pow(0.5, 11460 / 5730),
    tolerance: 0.01,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'six-sigma-dpmo-cpk-calculator',
    formulaLabel: 'Cpk = min((USL - mu)/(3*sd), (mu - LSL)/(3*sd))',
    sourceMethod: 'Process capability index Cpk',
    inputs: { usl: 10.5, lsl: 9.5, mean: 10.05, sd: 0.1 },
    expected: Math.min((10.5 - 10.05) / (3 * 0.1), (10.05 - 9.5) / (3 * 0.1)),
    tolerance: 0.01,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'elo-rating-expected-score-k-factor-update-calculator',
    formulaLabel: 'E_A = 1 / (1 + 10^((R_B - R_A) / 400))',
    sourceMethod: 'Arpad Elo logistic expected score (%)',
    inputs: { rA: 1650, rB: 1800, kFactor: 32, outcome: '1' },
    expected: (1 / (1 + Math.pow(10, (1800 - 1650) / 400))) * 100,
    tolerance: 0.2,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'matrix-2x2-cayley-hamilton-power-calculator',
    formulaLabel: 'Fibonacci Q-matrix [[1,1],[1,0]]^10 = [[89,55],[55,34]]',
    sourceMethod: 'Binary matrix exponentiation identity',
    inputs: { a: 1, b: 1, c: 1, d: 0, powerN: 10 },
    expected: '[[89, 55], [55, 34]]',
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'bell-number-set-partitions-calculator',
    formulaLabel: 'B_8 = 4140 via Bell triangle recurrence',
    sourceMethod: 'Combinatorial Bell number B_8',
    inputs: { n: 8 },
    expected: 4140,
    tolerance: 0.5,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'integer-partition-function-p-n-calculator',
    formulaLabel: 'p(25) = 1958 integer partitions',
    sourceMethod: 'Euler pentagonal / DP integer partition count p(25)',
    inputs: { n: 25 },
    expected: 1958,
    tolerance: 0.5,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'kissing-circles-descartes-soddy-curvature-calculator',
    formulaLabel: 'k4 = k1+k2+k3 + 2*sqrt(k1k2 + k2k3 + k3k1)',
    sourceMethod: 'Descartes Soddy theorem (r=1,2,3 -> r4=6/23)',
    inputs: { r1: 1, r2: 2, r3: 3 },
    expected: 6 / 23,
    tolerance: 0.01,
  },
  {
    domain: 'Financial',
    slug: 'backdoor-roth-ira-pro-rata-taxable-ratio-calculator',
    formulaLabel: 'Taxable = Basis * (PreTax / (Basis + PreTax))',
    sourceMethod: 'IRS Form 8606 pro-rata aggregation rule',
    inputs: { basisContrib: 7000, existingPreTax: 63000, marginalRatePct: 24 },
    expected: 7000 * (63000 / 70000),
    tolerance: 1,
  },
  {
    domain: 'Financial',
    slug: 'bond-convexity-second-order-price-impact-calculator',
    formulaLabel: 'dP/P = -D_mod * dy + 0.5 * C * dy^2',
    sourceMethod: 'Second-order Taylor expansion of bond price-yield',
    inputs: { modDuration: 8, convexity: 80, yieldShiftPct: 2, bondValue: 100000 },
    expected: (-8 * 0.02 + 0.5 * 80 * 0.02 * 0.02) * 100,
    tolerance: 0.05,
  },
  {
    domain: 'Tax & Business',
    slug: 'eva-economic-value-added-spread-calculator',
    formulaLabel: 'EVA = NOPAT - InvestedCapital * WACC',
    sourceMethod: 'Stern Stewart Economic Value Added',
    inputs: { nopat: 1500000, investedCap: 10000000, waccPct: 10 },
    expected: 1500000 - 10000000 * 0.1,
    tolerance: 1,
  },
  {
    domain: 'Tax & Business',
    slug: 'employer-total-compensation-burden-rate-calculator',
    formulaLabel: 'Total = Base * (1 + PayrollTax) + Benefits + Overhead',
    sourceMethod: 'Fully loaded FTE employer burden accounting',
    inputs: { baseSalary: 100000, payrollTaxPct: 10, healthBenefits: 15000, seatOverhead: 5000 },
    expected: 100000 * 1.1 + 15000 + 5000,
    tolerance: 1,
  },
  {
    domain: 'Health & Clinical',
    slug: 'centor-mcisaac-strep-throat-score-calculator',
    formulaLabel: 'Score = AgeMod + Exudate + Nodes + Fever + NoCough',
    sourceMethod: 'McIsaac (1998) modified Centor criteria',
    inputs: { ageMod: '1', exudate: '1', nodes: '1', fever: '1', noCough: '1' },
    expected: 5,
    tolerance: 0.01,
  },
  {
    domain: 'Health & Clinical',
    slug: 'braden-pressure-injury-risk-scale-calculator',
    formulaLabel: 'Braden Total = Sensory + Moisture + Activity + Mobility + Nutrition + Friction',
    sourceMethod: 'Bergstrom et al. (1987) Braden scale sum',
    inputs: { sensory: '2', moisture: '3', activity: '2', mobility: '2', nutrition: '3', friction: '1' },
    expected: 13,
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'diffraction-grating-spectral-order-angle-calculator',
    formulaLabel: 'theta = asin(m * lambda / d)',
    sourceMethod: 'Fraunhofer grating equation d*sin(theta) = m*lambda',
    inputs: { linesPerMm: 500, wavelengthNm: 500, orderM: 1 },
    expected: (Math.asin((1 * 500e-9) / (1e-3 / 500)) * 180) / Math.PI,
    tolerance: 0.05,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'monte-carlo-pi-standard-error-trials-calculator',
    formulaLabel: 'N = ceil((sigma / targetErr)^2)',
    sourceMethod: 'Central Limit Theorem Monte Carlo sample requirement',
    inputs: { sigma: 30, targetErr: 0.5 },
    expected: Math.pow(30 / 0.5, 2),
    tolerance: 1,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'poisson-rate-exact-two-sample-z-test-calculator',
    formulaLabel: 'IRR = (c1 / t1) / (c2 / t2)',
    sourceMethod: 'Person-time incidence rate ratio',
    inputs: { c1: 60, t1: 1000, c2: 30, t2: 1000 },
    expected: (60 / 1000) / (30 / 1000),
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'rodrigues-3d-axis-angle-vector-rotation-calculator',
    formulaLabel: 'v_rot = v*cos(a) + (k x v)*sin(a) + k*(k.v)*(1 - cos(a))',
    sourceMethod: 'Rodrigues 3D SO(3) rotation by 90 deg about Y axis',
    inputs: { vx: 0, vy: 0, vz: 1, kx: 0, ky: 1, kz: 0, thetaDeg: 90 },
    expected: '(1, 0, 0)',
  },
];

export const removedVerifyCalculationsCases = [
  {
    slug: 'current-ratio-quick-acid-test-calculator',
    inputs: { cashSec: 180000, ar: 220000, inventory: 160000, curLiab: 280000 },
    expectedPrimaryValue: 1.43,
    boundaryInputs: { cashSec: 180000, ar: 220000, inventory: 160000, curLiab: 0 },
  },
  {
    slug: 'sat-raw-to-1600-scaled-score-estimator',
    inputs: { rwCorrect: 46, mathCorrect: 39 },
    expectedPrimaryValue: 1440,
  },
];

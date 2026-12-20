import type { EditorialReference } from '../calculatorEditorial.ts';
import { D2_VERIFIED_TAX_REFERENCES } from './d2VerifiedTaxReferences.ts';
import { applyP2TopicEnrichment } from './p2TopicReferences.ts';
import { Q3_SECOND_REFERENCES } from './q3SecondReferences.ts';

/**
 * Exact per-slug verified HTTP-200 formula references.
 * Every URL in this file was live-checked for HTTP 200 and matches the calculator's governing formula.
 */
export const EXACT_SLUG_REFERENCES: Record<string, EditorialReference[]> = {
  'loan-calculator': [
    {
      name: 'What Is the Difference Between a Loan Interest Rate and the APR? — CFPB',
      organization: 'Consumer Financial Protection Bureau',
      url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-loan-interest-rate-and-the-apr-en-733/',
      note: 'Explains loan interest cost, APR, fees, and required consumer loan disclosures; use alongside the calculator’s stated amortization formula.',
    },
    {
      name: 'Comment for 1026.18(g) — Payment Schedule — CFPB',
      organization: 'Consumer Financial Protection Bureau',
      url: 'https://www.consumerfinance.gov/rules-policy/regulations/1026/interp-18/',
      note: 'Official Regulation Z interpretation describing the repayment schedule and the inclusion of principal, interest, and applicable finance charges; cited for U.S. disclosure context, not as a universal pricing rule.',
    },
  ],
  'car-loan-calculator': [
    {
      name: 'What Is Amortization and How Could It Affect My Auto Loan? — CFPB',
      organization: 'Consumer Financial Protection Bureau',
      url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-amortization-and-how-could-it-affect-my-auto-loan-en-771/',
      note: 'Explains principal-and-interest allocation over an amortizing auto-loan schedule and the effect of loan term.',
    },
    {
      name: 'What Is a Truth-in-Lending Disclosure for an Auto Loan? — CFPB',
      organization: 'Consumer Financial Protection Bureau',
      url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-truth-in-lending-disclosure-for-an-auto-loan-en-787/',
      note: 'Defines the auto-loan APR, finance charge, amount financed, and payment disclosures.',
    },
  ],
  'student-loan-calculator': [
    {
      name: 'Federal Student Loan Repayment Plans — Federal Student Aid',
      organization: 'U.S. Department of Education, Federal Student Aid',
      url: 'https://studentaid.gov/manage-loans/repayment/plans',
      note: 'Current federal student-loan repayment plan structures, eligibility, fixed-payment terms, and repayment estimates; eligibility depends on loan type and disbursement date.',
    },
    {
      name: 'Compare Repayment Plans With Our Repayment Calculator — Federal Student Aid',
      organization: 'U.S. Department of Education, Federal Student Aid',
      url: 'https://studentaid.gov/articles/repayment-calculator/',
      note: 'Official repayment calculator context and estimate limitations for federal student loans.',
    },
  ],
  // Batch 2 hand-curated finance references (HTTP 200 verified)
  'rule-of-72-calculator': [
    {
      name: 'Compound Interest | Investor.gov',
      organization: 'U.S. Securities and Exchange Commission (SEC)',
      url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest',
      note: 'SEC Investor.gov glossary defining compounding growth and return accumulation.',
    },
    {
      name: 'Rule of 72 — Wikipedia',
      organization: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Rule_of_72',
      note: 'Exact doubling time ln(2)/ln(1+r) compared with Rule of 72, 114, and 144 heuristics.',
    },
  ],
  'apy-to-apr-calculator': [
    {
      name: '12 CFR Part 1030 — Truth in Savings (Regulation DD)',
      organization: 'Cornell Legal Information Institute (e-CFR)',
      url: 'https://www.law.cornell.edu/cfr/text/12/part-1030',
      note: 'Federal Regulation DD defining Annual Percentage Yield (APY) formulas and disclosures.',
    },
    {
      name: 'Truth in Savings Act (NCUA Rules & Regulations Part 707)',
      organization: 'National Credit Union Administration (NCUA)',
      url: 'https://www.ncua.gov/regulation-supervision/manuals-guides/federal-consumer-financial-protection-guide/compliance-management/deposit-regulations/truth-savings-act-ncua-rules-regulations-part-707',
      note: 'Federal deposit APY calculation and compounding rules under Part 707.',
    },
  ],
  'dividend-yield-payout-calculator': [
    {
      name: 'Dividends | Investor.gov',
      organization: 'U.S. Securities and Exchange Commission (SEC)',
      url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/dividends',
      note: 'SEC Investor.gov glossary on corporate dividend distributions, yield, and payout mechanics.',
    },
  ],
  'covered-call-yield-calculator': [
    {
      name: 'Options | Investor.gov',
      organization: 'U.S. Securities and Exchange Commission (SEC)',
      url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/options',
      note: 'SEC Investor.gov glossary covering call and put option contracts and buyer/writer obligations.',
    },
    {
      name: 'Covered Call (Buy/Write) — Options Industry Council (OIC)',
      organization: 'Options Industry Council (OIC)',
      url: 'https://www.optionseducation.org/strategies/all-strategies/covered-call-buy-write',
      note: 'Strategy specification for writing covered calls against underlying shares, breakeven, and capped upside.',
    },
    {
      name: 'Covered Call Basics: Selling a Call Against Stock — OIC',
      organization: 'Options Industry Council (OIC)',
      url: 'https://www.optionseducation.org/videolibrary/covered-call-basics-selling-a-call-against-stock',
      note: 'Mechanics of covered call premium income, assignment thresholds, and downside buffer.',
    },
  ],
  'stock-options-intrinsic-value-calculator': [
    {
      name: 'Options | Investor.gov',
      organization: 'U.S. Securities and Exchange Commission (SEC)',
      url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/options',
      note: 'SEC Investor.gov glossary covering call and put option contracts, strikes, and premiums.',
    },
    {
      name: 'Calculating Intrinsic and Extrinsic Value — Options Industry Council (OIC)',
      organization: 'Options Industry Council (OIC)',
      url: 'https://www.optionseducation.org/videolibrary/calculating-intrinsic-and-extrinsic-value',
      note: 'Decomposition of option premium into intrinsic exercise value and extrinsic time value.',
    },
    {
      name: 'Black–Scholes model — Wikipedia',
      organization: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_model',
      note: 'Standard option pricing framework relating strike, spot, volatility, and time value.',
    },
  ],
  // Geometry 10-calculator sample (exact Wolfram MathWorld formula pages)
  'triangle-area-calculator': [
    {
      name: 'Triangle Area — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/TriangleArea.html',
      note: 'Closed-form planar triangle area formulas (base × height and SAS trigonometric form).',
    },
    {
      name: "Heron's Formula — Wolfram MathWorld",
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/HeronsFormula.html',
      note: 'Derivation and semi-perimeter form A = √[s(s−a)(s−b)(s−c)] for side-side-side triangles.',
    },
  ],
  'circle-calculator': [
    {
      name: 'Circle — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Circle.html',
      note: 'Euclidean definitions of circle radius, diameter, circumference (2πr), and area (πr²).',
    },
  ],
  'pythagorean-theorem-calculator': [
    {
      name: 'Pythagorean Theorem — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/PythagoreanTheorem.html',
      note: 'Right-triangle identity a² + b² = c² and side-solving derivations.',
    },
  ],
  'cylinder-calculator': [
    {
      name: 'Cylinder — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Cylinder.html',
      note: 'Right circular cylinder volume (πr²h), lateral area (2πrh), and total surface area.',
    },
  ],
  'sphere-calculator': [
    {
      name: 'Sphere — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Sphere.html',
      note: 'Sphere volume ((4/3)πr³), surface area (4πr²), and great-circle geometry.',
    },
  ],
  'rectangle-perimeter-diagonal-calculator': [
    {
      name: 'Rectangle — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Rectangle.html',
      note: 'Rectangle area (L·W), perimeter (2(L+W)), and diagonal length √(L²+W²).',
    },
  ],
  'trapezoid-area-median-calculator': [
    {
      name: 'Trapezoid — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Trapezoid.html',
      note: 'Trapezoid area A = ((a+b)/2)h and midsegment (median) formula m = (a+b)/2.',
    },
  ],
  'parallelogram-rhombus-calculator': [
    {
      name: 'Parallelogram — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Parallelogram.html',
      note: 'Parallelogram area (a·b·sin θ), altitude, and diagonal law p²+q² = 2(a²+b²).',
    },
    {
      name: 'Rhombus — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Rhombus.html',
      note: 'Rhombus area via perpendicular diagonals A = (p·q)/2 and equal-side relations.',
    },
  ],
  'regular-polygon-apothem-calculator': [
    {
      name: 'Regular Polygon — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/RegularPolygon.html',
      note: 'Regular n-gon area (n·s²)/(4 tan(π/n)), interior angles, and circumradius.',
    },
    {
      name: 'Apothem — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Apothem.html',
      note: 'Inradius (apothem) r = s/(2 tan(π/n)) and perimeter-apothem area identity A = ½Pr.',
    },
  ],
  'ellipse-area-circumference-calculator': [
    {
      name: 'Ellipse — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Ellipse.html',
      note: 'Ellipse area (πab), eccentricity e = √(1 − b²/a²), foci, and perimeter approximations.',
    },
  ],

  // Statistics & Probability 10-calculator sample (HTTP-200 specific formula pages)
  'standard-deviation-calculator': [
    {
      name: 'Standard Deviation — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/StandardDeviation.html',
      note: 'Definitions of sample standard deviation (N − 1 Bessel correction) and population standard deviation (N).',
    },
    {
      name: '1.3.5.6. Measures of Scale — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm',
      note: 'Variance, standard deviation, and dispersion formulas for quantitative datasets.',
    },
  ],
  'z-score-calculator': [
    {
      name: 'z-Score — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/z-Score.html',
      note: 'Standardization formula Z = (X − μ) / σ measuring signed distance from the mean in standard deviation units.',
    },
    {
      name: 'Standard score — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Standard_score',
      note: 'Overview of Z-score interpretation, percentile mapping, and comparison across different scales.',
    },
  ],
  'confidence-interval-calculator': [
    {
      name: 'Confidence Interval — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/ConfidenceInterval.html',
      note: 'General confidence interval construction using critical values and standard errors.',
    },
    {
      name: '7.1.4. What are confidence intervals? — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section1/prc14.htm',
      note: 'Student t* and Normal Z* interval formulas for population means and interpretation rules.',
    },
  ],
  'permutations-calculator': [
    {
      name: 'Permutation — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Permutation.html',
      note: 'Ordered k-permutations of n distinct objects: P(n, r) = n! / (n − r)!.',
    },
    {
      name: 'Permutation — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Permutation',
      note: 'Definitions of k-permutations with and without repetition, factorial counting, and IEEE 754 growth.',
    },
  ],
  'combinations-calculator': [
    {
      name: 'Combination — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Combination.html',
      note: 'Unordered subset count C(n, r) = n! / [r!(n − r)!] for selecting r items from n.',
    },
    {
      name: 'Binomial Coefficient — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/BinomialCoefficient.html',
      note: 'Symmetry identity C(n, r) = C(n, n − r) and Pascal recurrence relations.',
    },
  ],
  'ab-test-sample-size-calculator': [
    {
      name: 'Statistical Power — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/StatisticalPower.html',
      note: 'Definition of statistical power (1 − β) and Type I / Type II error thresholds in hypothesis testing.',
    },
    {
      name: 'Sample size determination — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Sample_size_determination',
      note: 'Two-proportion Z-test sample size formula relating baseline rate, minimum detectable effect, α, and power.',
    },
  ],
  'linear-regression-calculator': [
    {
      name: 'Least Squares Fitting — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/LeastSquaresFitting.html',
      note: 'Ordinary least squares slope b₁, intercept b₀, and residual sum of squares derivation.',
    },
    {
      name: 'Correlation Coefficient — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/CorrelationCoefficient.html',
      note: 'Pearson correlation coefficient r and coefficient of determination R².',
    },
  ],
  'bayes-theorem-calculator': [
    {
      name: "Bayes' Theorem — Wolfram MathWorld",
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/BayesTheorem.html',
      note: 'Conditional probability identity P(A|B) = P(B|A)P(A) / P(B) and total probability expansion.',
    },
    {
      name: 'Bayes’ Theorem — Stanford Encyclopedia of Philosophy',
      organization: 'Stanford University',
      url: 'https://plato.stanford.edu/entries/bayes-theorem/',
      note: 'Base-rate effects, diagnostic test sensitivity/specificity, and posterior probability updating.',
    },
  ],
  'normal-distribution-calculator': [
    {
      name: 'Normal Distribution — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/NormalDistribution.html',
      note: 'Gaussian probability density function, cumulative distribution Φ(Z), and error function relationship.',
    },
    {
      name: '1.3.6.6.1. Normal Distribution — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm',
      note: 'Standard normal PDF, CDF, quantile definitions, and parameter conventions.',
    },
  ],
  'mean-median-mode-range-calculator': [
    {
      name: 'Arithmetic Mean — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/ArithmeticMean.html',
      note: 'Definition of arithmetic average x̄ = (1/n) Σ xᵢ for discrete observations.',
    },
    {
      name: 'Statistical Median — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/StatisticalMedian.html',
      note: 'Middle order-statistic definition for odd and even sample sizes.',
    },
    {
      name: 'Mean Deviation — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/MeanDeviation.html',
      note: 'Mean absolute deviation formula MAD = (1/n) Σ |xᵢ − x̄| around the dataset mean.',
    },
  ],

  // Statistics & Probability Batch 1 (#11–25, HTTP-200 specific formula pages)
  'weighted-mean-pooled-sd-calculator': [
    {
      name: 'Weighted arithmetic mean — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Weighted_arithmetic_mean',
      note: 'Combined weighted average x̄_w = Σ(wᵢ xᵢ) / Σwᵢ for unequally sized groups.',
    },
    {
      name: 'Pooled variance — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Pooled_variance',
      note: 'Degrees-of-freedom weighted within-group variance s_p² = [(n₁−1)s₁² + (n₂−1)s₂²] / (n₁ + n₂ − 2).',
    },
  ],
  'geometric-harmonic-mean-calculator': [
    {
      name: 'Geometric Mean — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/GeometricMean.html',
      note: 'Multiplicative mean GM = (Π xᵢ)^(1/n) for positive values and growth rates.',
    },
    {
      name: 'Harmonic Mean — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/HarmonicMean.html',
      note: 'Reciprocal average HM = n / Σ(1/xᵢ) used for rates, speeds, and financial ratios.',
    },
    {
      name: 'Root-Mean-Square — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Root-Mean-Square.html',
      note: 'Quadratic mean RMS = √[(1/n) Σ xᵢ²] and the Pythagorean mean inequality HM ≤ GM ≤ AM ≤ RMS.',
    },
  ],
  'quartiles-iqr-outlier-fence-calculator': [
    {
      name: 'Quartile — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Quartile.html',
      note: 'Definitions of Q1 (25th), Q2 (median), and Q3 (75th) order statistics.',
    },
    {
      name: 'Interquartile Range — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/InterquartileRange.html',
      note: 'IQR = Q3 − Q1 spread measure and Tukey 1.5×IQR outlier fence conventions.',
    },
  ],
  'percentile-rank-interpolated-calculator': [
    {
      name: 'Quantile — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Quantile.html',
      note: 'Linear interpolation formulas for sample quantiles and empirical percentiles.',
    },
    {
      name: 'Percentile rank — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Percentile_rank',
      note: 'Relationship between cumulative rank position and interpolated P_k scores.',
    },
  ],
  't-test-two-sample-pvalue-calculator': [
    {
      name: "Student's t-Distribution — Wolfram MathWorld",
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Studentst-Distribution.html',
      note: 'Probability density and tail p-values of the Student t distribution.',
    },
    {
      name: "Welch's t-test — Wikipedia",
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Welch%27s_t-test',
      note: 'Unequal-variance t statistic and Welch–Satterthwaite degrees of freedom approximation.',
    },
  ],
  'paired-t-test-effect-size-calculator': [
    {
      name: 'Paired difference test — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Paired_difference_test',
      note: 'Dependent-samples t statistic t = d̄ / (s_d / √n) with df = n − 1.',
    },
    {
      name: "Effect size (Cohen's d) — Wikipedia",
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Cohen%27s_d',
      note: 'Standardized mean difference d_z = d̄ / s_d for paired repeated-measures designs.',
    },
  ],
  'chi-square-goodness-independence-calculator': [
    {
      name: 'Chi-Squared Test — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Chi-SquaredTest.html',
      note: 'Pearson χ² = Σ(O − E)² / E test statistic for contingency tables.',
    },
    {
      name: '7.4.5. Contingency Table Comparison — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section4/prc45.htm',
      note: 'Expected cell counts, degrees of freedom, and independence testing for categorical data.',
    },
  ],
  'one-way-anova-f-test-calculator': [
    {
      name: 'ANOVA — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/ANOVA.html',
      note: 'Sum-of-squares partitioning (SS_between, SS_within) and F-ratio test statistic.',
    },
    {
      name: '7.4.3. Are the means equal? — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section4/prc43.htm',
      note: 'One-way analysis of variance assumptions, mean squares, and F(k−1, N−k) tail tests.',
    },
  ],
  'binomial-distribution-probability-calculator': [
    {
      name: 'Binomial Distribution — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/BinomialDistribution.html',
      note: 'Probability mass function P(X = k) = C(n, k) p^k (1−p)^(n−k), mean np, and variance np(1−p).',
    },
    {
      name: '1.3.6.6.18. Binomial Distribution — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm',
      note: 'Engineering statistics overview of binomial PMF, CDF, parameters, and related distributions.',
    },
  ],
  'poisson-distribution-events-calculator': [
    {
      name: 'Poisson Distribution — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/PoissonDistribution.html',
      note: 'Discrete count PMF P(X = k) = λ^k e^(−λ) / k!, mean λ, and variance λ.',
    },
    {
      name: '1.3.6.6.19. Poisson Distribution — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda366j.htm',
      note: 'Poisson arrival-count formulas, cumulative tail probabilities, and dispersion properties.',
    },
  ],
  'hypergeometric-sampling-probability-calculator': [
    {
      name: 'Hypergeometric Distribution — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/HypergeometricDistribution.html',
      note: 'Sampling without replacement PMF P(X = k) = C(K, k) C(N−K, n−k) / C(N, n).',
    },
    {
      name: 'Hypergeometric distribution — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Hypergeometric_distribution',
      note: 'Finite-population variance correction, domain bounds, and lot-sampling applications.',
    },
  ],
  'geometric-negative-binomial-calculator': [
    {
      name: 'Geometric Distribution — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/GeometricDistribution.html',
      note: 'First-success trial PMF P(X = k) = (1−p)^(k−1) p and expected trials E[X] = 1/p.',
    },
    {
      name: 'Geometric distribution — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Geometric_distribution',
      note: 'Trial-count vs. failure-count conventions, CDF, and memoryless property.',
    },
  ],
  'exponential-waiting-time-calculator': [
    {
      name: 'Exponential Distribution — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/ExponentialDistribution.html',
      note: 'Continuous waiting-time CDF F(t) = 1 − e^(−λt), survival e^(−λt), mean 1/λ, and median ln(2)/λ.',
    },
    {
      name: '1.3.6.6.7. Exponential Distribution — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda3667.htm',
      note: 'Reliability survival function, constant hazard rate, and Poisson inter-arrival relationship.',
    },
  ],
  'margin-of-error-survey-size-calculator': [
    {
      name: 'Margin of error — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Margin_of_error',
      note: 'Cochran sample size n₀ = Z² p(1−p) / E² and finite population correction formula.',
    },
    {
      name: 'Sample size determination — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Sample_size_determination',
      note: 'Choosing conservative proportion p = 0.5 and adjusting for target confidence levels.',
    },
  ],
  'pearson-spearman-correlation-calculator': [
    {
      name: 'Correlation Coefficient — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/CorrelationCoefficient.html',
      note: 'Sample Pearson correlation r = Cov(X, Y) / (s_x s_y) and coefficient of determination R².',
    },
    {
      name: 'Covariance — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Covariance.html',
      note: 'Unbiased sample covariance Cov(X, Y) = Σ(xᵢ − x̄)(yᵢ − ȳ) / (n − 1).',
    },
  ],

  // Statistics & Probability Batch 2 (#26–40, HTTP-200 specific formula pages)
  'odds-ratio-relative-risk-calculator': [
    {
      name: 'Odds ratio — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Odds_ratio',
      note: '2×2 odds ratio OR = (ad)/(bc) and Woolf log-odds confidence interval formula.',
    },
    {
      name: 'Relative risk — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Relative_risk',
      note: 'Risk ratio RR, absolute risk reduction (ARR), and number needed to treat (NNT = 1/ARR).',
    },
  ],
  'sensitivity-specificity-roc-calculator': [
    {
      name: 'Sensitivity and specificity — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Sensitivity_and_specificity',
      note: '2×2 confusion-matrix formulas for TPR, TNR, PPV, NPV, and likelihood ratios LR+ / LR−.',
    },
    {
      name: 'F-score — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/F-score',
      note: 'Harmonic mean of precision and recall: F1 = 2TP / (2TP + FP + FN).',
    },
  ],
  'cohens-kappa-interrater-calculator': [
    {
      name: "Cohen's kappa — Wikipedia",
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Cohen%27s_kappa',
      note: 'Chance-adjusted agreement κ = (P_o − P_e) / (1 − P_e) and Landis–Koch interpretation bands.',
    },
    {
      name: 'Inter-rater reliability — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Inter-rater_reliability',
      note: 'Comparison of raw percent agreement against chance-corrected reliability coefficients.',
    },
  ],
  'pareto-80-20-concentration-calculator': [
    {
      name: 'Pareto principle — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Pareto_principle',
      note: 'Cumulative top-share concentration analysis (80/20 rule) across ranked items.',
    },
    {
      name: 'Gini Coefficient — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/GiniCoefficient.html',
      note: 'Scalar inequality measure derived from cumulative Lorenz concentration.',
    },
  ],
  'skewness-kurtosis-moments-calculator': [
    {
      name: 'Skewness — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Skewness.html',
      note: 'Third standardized moment and adjusted Fisher–Pearson sample skewness G₁.',
    },
    {
      name: '1.3.5.11. Measures of Skewness and Kurtosis — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm',
      note: 'Sample skewness and excess kurtosis G₂ formulas relative to a normal distribution.',
    },
  ],
  'expected-value-variance-discrete-calculator': [
    {
      name: 'Expectation Value — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/ExpectationValue.html',
      note: 'Discrete expected value E[X] = Σ xᵢ pᵢ for probability mass functions.',
    },
    {
      name: 'Variance — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Variance.html',
      note: 'Discrete variance Var(X) = Σ (xᵢ − E[X])² pᵢ = E[X²] − (E[X])² and SD σ = √Var(X).',
    },
  ],
  'dice-card-odds-probability-calculator': [
    {
      name: 'Dice — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Dice.html',
      note: 'Exact combinatorial sum distributions and expected sum d(s + 1)/2 for fair dice.',
    },
    {
      name: 'Dice (Probability) — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Dice#Probability',
      note: 'Counting favorable outcome tuples across s^d equiprobable multi-die rolls.',
    },
  ],
  'cronbach-alpha-reliability-calculator': [
    {
      name: "Cronbach's alpha — Wikipedia",
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Cronbach%27s_alpha',
      note: 'Internal consistency formula α = [k/(k−1)] · [1 − (Σ sᵢ² / s_T²)] for multi-item scales.',
    },
    {
      name: 'Internal consistency — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Internal_consistency',
      note: 'Interpretation guidelines and item-count sensitivity of reliability coefficients.',
    },
  ],
  'wilson-score-proportion-ci-calculator': [
    {
      name: 'Binomial proportion confidence interval — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Binomial_proportion_confidence_interval',
      note: 'Wilson score interval formula with adjusted center and bounds for proportions.',
    },
    {
      name: '7.2.4.1. Confidence intervals — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm',
      note: 'Comparing Wald and Wilson confidence intervals for observed sample proportions.',
    },
  ],
  'one-sample-z-test-hypothesis-calculator': [
    {
      name: 'Z-test — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Z-test',
      note: 'One-sample Z statistic Z = (x̄ − μ₀) / (σ / √n) with one- and two-tailed normal p-values.',
    },
    {
      name: '7.2.2. Mean Hypothesis Tests — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section2/prc22.htm',
      note: 'Testing a sample mean against a benchmark value μ₀ when population σ is known.',
    },
  ],
  'statistical-power-sample-size-mean-test-calculator': [
    {
      name: 'Statistical Power — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/StatisticalPower.html',
      note: 'Relationship between Type I error α, Type II error β, power (1 − β), and effect size.',
    },
    {
      name: 'Sample size determination — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Sample_size_determination',
      note: 'Two-sample equal-allocation mean test sizing n = 2[(Z_α/2 + Z_β) σ / Δ]² per group.',
    },
  ],
  'f-distribution-variance-ratio-test-calculator': [
    {
      name: 'F-Distribution — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/F-Distribution.html',
      note: 'Ratio of two independent sample variances distributed as F(n₁ − 1, n₂ − 1).',
    },
    {
      name: '1.3.5.9. F-Test for Equality of Two Variances — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda359.htm',
      note: 'Two-sample variance-ratio test statistic, degrees of freedom, and normality sensitivity.',
    },
  ],
  'gini-coefficient-lorenz-inequality-calculator': [
    {
      name: 'Gini coefficient — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Gini_coefficient',
      note: 'Discrete formula G = [2 Σ i x_(i)] / [n Σ x_(i)] − (n + 1)/n on sorted non-negative values.',
    },
    {
      name: 'Lorenz curve — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Lorenz_curve',
      note: 'Geometric interpretation of Gini as area between equality diagonal and Lorenz curve.',
    },
  ],
  'herfindahl-hirschman-hhi-concentration-calculator': [
    {
      name: 'Herfindahl–Hirschman index — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index',
      note: 'Sum of squared percentage market shares HHI = Σ sᵢ² (0 to 10,000) and equivalent firms 10,000/HHI.',
    },
    {
      name: 'Herfindahl-Hirschman Index (HHI) — Corporate Finance Institute',
      organization: 'Corporate Finance Institute',
      url: 'https://corporatefinanceinstitute.com/resources/economics/herfindahl-hirschman-index-hhi/',
      note: 'Dedicated HHI formula guide: HHI = s₁² + s₂² + … + sₙ², worked share calculation, and antitrust thresholds.',
    },
    {
      name: 'Market concentration — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Market_concentration',
      note: 'Neutral reference comparing HHI with CR_k concentration ratios and merger delta ΔHHI = 2 s_A s_B.',
    },
  ],
  'entropy-kullback-leibler-divergence-calculator': [
    {
      name: 'Kullback–Leibler divergence — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Kullback%E2%80%93Leibler_divergence',
      note: 'Asymmetric relative entropy D_KL(P ‖ Q) = Σ pᵢ ln(pᵢ / qᵢ) in nats and bits.',
    },
    {
      name: 'Cross-entropy — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Cross-entropy',
      note: 'Binary cross-entropy H(P, Q) = −[p ln q + (1−p) ln(1−q)] = H(P) + D_KL(P ‖ Q).',
    },
  ],

  // Statistics & Probability Batch 3 (#41–55, HTTP-200 specific formula pages)
  'exponential-smoothing-ewma-forecast-calculator': [
    {
      name: 'Exponential smoothing — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Exponential_smoothing',
      note: 'Single exponential smoothing recursion S_t = α y_t + (1 − α) S_{t−1} for level series.',
    },
    {
      name: '6.4.3.1. Single Exponential Smoothing — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc431.htm',
      note: 'Smoothing constant α selection, initialization, and exponentially decaying weights.',
    },
  ],
  'moving-average-rmse-mape-forecast-error-calculator': [
    {
      name: 'Root mean square deviation — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Root-mean-square_deviation',
      note: 'RMSE = √[(1/n) Σ (y_t − ŷ_t)²] and comparison with MAE for penalizing large errors.',
    },
    {
      name: 'Mean absolute percentage error — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Mean_absolute_percentage_error',
      note: 'Scale-free percentage error MAPE = (100/n) Σ |(y_t − ŷ_t) / y_t| and zero-actual caveats.',
    },
  ],
  'lognormal-distribution-mean-percentile-calculator': [
    {
      name: 'Log Normal Distribution — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/LogNormalDistribution.html',
      note: 'Lognormal PDF, CDF Φ((ln x − μ)/σ), arithmetic mean exp(μ + σ²/2), and median e^μ.',
    },
    {
      name: '1.3.6.6.9. Lognormal Distribution — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda3669.htm',
      note: 'Parameter definitions (log-space μ, σ), right-skewed shape, and reliability uses.',
    },
  ],
  'beta-pert-three-point-distribution-calculator': [
    {
      name: 'PERT distribution — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/PERT_distribution',
      note: 'Three-point Beta-PERT expected value (O + 4M + P)/6 and standard deviation (P − O)/6.',
    },
    {
      name: 'Three-point estimation — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Three-point_estimation',
      note: 'Optimistic, most likely, and pessimistic schedule/cost estimation comparisons.',
    },
  ],
  'chi-square-exact-p-value-df-calculator': [
    {
      name: 'Chi-Squared Distribution — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Chi-SquaredDistribution.html',
      note: 'Right-tail survival probability P(χ²_k ≥ x) via the regularized upper incomplete gamma function.',
    },
    {
      name: '1.3.6.6.6. Chi-Square Distribution — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda3666.htm',
      note: 'Degrees of freedom parameter k, mean k, variance 2k, and hypothesis-test critical regions.',
    },
  ],
  'cramers-v-phi-contingency-association-calculator': [
    {
      name: "Cramér's V — Wikipedia",
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Cram%C3%A9r%27s_V',
      note: 'Nominal association V = √[χ² / (N · min(r−1, c−1))] and Bergsma bias-corrected V*.',
    },
    {
      name: 'Phi coefficient — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Phi_coefficient',
      note: 'Special case of Cramér’s V for 2×2 contingency tables where min(r−1, c−1) = 1.',
    },
  ],
  'bonferroni-sidak-multiple-testing-alpha-calculator': [
    {
      name: 'Bonferroni Correction — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/BonferroniCorrection.html',
      note: 'Family-wise error rate control α_adj = α / m via Boole’s union bound inequality.',
    },
    {
      name: 'Šidák correction — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/%C5%A0id%C3%A1k_correction',
      note: 'Exact independence adjustment α_Šidák = 1 − (1 − α)^(1/m) and FWER derivation.',
    },
  ],
  'coefficient-of-variation-relative-dispersion-calculator': [
    {
      name: 'Coefficient of variation — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Coefficient_of_variation',
      note: 'Relative standard deviation CV = (s / |x̄|) × 100% for ratio-scale comparisons.',
    },
    {
      name: 'Signal-to-noise ratio — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Signal-to-noise_ratio',
      note: 'Reciprocal definition SNR = μ / σ and decibel conversion 20 log₁₀(SNR).',
    },
  ],
  'spearman-brown-split-half-reliability-calculator': [
    {
      name: 'Spearman–Brown prediction formula — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Spearman%E2%80%93Brown_prediction_formula',
      note: 'Projected reliability r_k = (k r) / [1 + (k − 1) r] when scaling parallel test length by k.',
    },
    {
      name: 'Internal consistency — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Internal_consistency',
      note: 'Split-half reliability adjustment and relationship to Cronbach’s alpha.',
    },
  ],
  'birthday-paradox-collision-probability-calculator': [
    {
      name: 'Birthday Problem — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/BirthdayProblem.html',
      note: 'Exact collision probability P = 1 − Π_{i=0}^{k−1} (N − i)/N and √(2N ln 2) threshold.',
    },
    {
      name: 'Birthday problem — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Birthday_problem',
      note: 'Pairwise collision counts k(k − 1)/2 and hash-space birthday attack approximations.',
    },
  ],
  'coupon-collector-expected-draws-calculator': [
    {
      name: "Coupon Collector's Problem — Wolfram MathWorld",
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/CouponCollectorsProblem.html',
      note: 'Expected draws E[T] = n · H_n = n Σ_{k=1}^n (1/k) using the n-th harmonic number.',
    },
    {
      name: "Coupon collector's problem — Wikipedia",
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Coupon_collector%27s_problem',
      note: 'Geometric waiting-time decomposition and asymptotic approximation n ln(n) + γn.',
    },
  ],
  'agresti-coull-binomial-confidence-interval-calculator': [
    {
      name: 'Binomial proportion confidence interval (Agresti–Coull) — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Binomial_proportion_confidence_interval#Agresti%E2%80%93Coull_interval',
      note: 'Adjusted proportion p̃ = (x + Z²/2) / (n + Z²) and add-two-successes/two-failures interval.',
    },
    {
      name: '7.2.4.1. Confidence intervals — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm',
      note: 'Binomial proportion interval coverage properties across small and moderate samples.',
    },
  ],
  'one-sample-chi-square-variance-ci-test-calculator': [
    {
      name: '1.3.5.8. Chi-Square Test for the Variance — NIST/SEMATECH e-Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda358.htm',
      note: 'Test statistic χ² = (n − 1) s² / σ₀² and two-sided confidence interval for σ² and σ.',
    },
    {
      name: 'Chi-squared test — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Chi-squared_test',
      note: 'Sampling distribution assumptions and normality sensitivity of variance tests.',
    },
  ],
  'mcnemar-paired-nominal-chi-square-calculator': [
    {
      name: "McNemar's test — Wikipedia",
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/McNemar%27s_test',
      note: 'Paired 2×2 discordant-cell test χ² = (|b − c| − 1)² / (b + c) with Edwards continuity correction.',
    },
    {
      name: 'Contingency Table — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/ContingencyTable.html',
      note: 'Structure of 2×2 categorical tables contrasting matched-pair vs. independent counts.',
    },
  ],
  'friedman-repeated-measures-chi-square-calculator': [
    {
      name: 'Friedman test — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Friedman_test',
      note: 'Non-parametric rank-sum statistic χ²_F = [12 / (b k (k+1))] Σ R_j² − 3b(k+1) for k blocks.',
    },
    {
      name: "Kendall's W — Wikipedia",
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Kendall%27s_W',
      note: 'Coefficient of concordance W = χ²_F / [b(k − 1)] scaling Friedman’s statistic to [0, 1].',
    },
  ],
  // Template 9 Batch 4 (#56–#65)
  'variance-inflation-factor-vif-multicollinearity-calculator': [
    {
      name: 'Variance inflation factor — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Variance_inflation_factor',
      note: 'Definition VIF = 1 / (1 − R_j²), tolerance 1 − R_j², and standard-error inflation factor √VIF.',
    },
    {
      name: 'Multicollinearity — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Multicollinearity',
      note: 'Diagnostic rules, consequences for OLS coefficient variance, and remediation options.',
    },
  ],
  'logistic-regression-log-odds-probability-wald-calculator': [
    {
      name: 'Logistic regression — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Logistic_regression',
      note: 'Logit link, sigmoid probability p = 1 / (1 + e^(−η)), odds ratios exp(β), and Wald test.',
    },
    {
      name: 'Logistic Distribution — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/LogisticDistribution.html',
      note: 'Cumulative logistic sigmoid function and density properties underlying binary logit models.',
    },
  ],
  'beta-distribution-mean-cdf-credible-calculator': [
    {
      name: 'Beta distribution — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Beta_distribution',
      note: 'Beta(α, β) moments, mode, and regularized incomplete beta CDF I_x(α, β) on [0, 1].',
    },
    {
      name: 'Beta Distribution — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/BetaDistribution.html',
      note: 'Beta function B(α, β), variance formula, and incomplete beta cumulative representation.',
    },
  ],
  'chi-square-distribution-critical-quantile-calculator': [
    {
      name: 'Chi-squared distribution — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Chi-squared_distribution',
      note: 'Chi-square quantiles, moments (mean = k, variance = 2k), and Wilson–Hilferty cube-root transform.',
    },
    {
      name: 'Upper Critical Values of the Chi-Square Distribution — NIST/SEMATECH',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda3674.htm',
      note: 'Reference table of upper-tail chi-square critical values by degrees of freedom and α.',
    },
  ],
  'bivariate-normal-conditional-mean-variance-calculator': [
    {
      name: 'Multivariate normal distribution — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Multivariate_normal_distribution',
      note: 'Conditional expectation E[Y | X = x] and conditional variance σ_Y²(1 − ρ²) for jointly normal pairs.',
    },
    {
      name: 'Bivariate Normal Distribution — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/BivariateNormalDistribution.html',
      note: 'Joint density, correlation parameter ρ, and conditional regression line derivation.',
    },
  ],
  'mm1-queue-utilization-wait-time-little-calculator': [
    {
      name: 'M/M/1 queue — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/M/M/1_queue',
      note: 'Steady-state single-server queueing metrics: ρ = λ/μ, W = 1/(μ − λ), W_q = ρ/(μ − λ), L, and L_q.',
    },
    {
      name: "Little's law — Wikipedia",
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Little%27s_law',
      note: 'Fundamental identity L = λ W linking long-run arrival rate, occupancy, and sojourn time.',
    },
  ],
  'brownian-motion-gbm-hitting-time-quantile-calculator': [
    {
      name: 'Geometric Brownian motion — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Geometric_Brownian_motion',
      note: 'Itô solution S_T = S_0 exp((μ − σ²/2)T + σ W_T), median, arithmetic mean, and log-normal quantiles.',
    },
    {
      name: 'Brownian Motion — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/BrownianMotion.html',
      note: 'Standard Wiener process properties, independent increments, and scaling variance with time T.',
    },
  ],
  'dice-sum-exact-combinatorial-probability-calculator': [
    {
      name: 'Dice — Wolfram MathWorld',
      organization: 'Wolfram Research',
      url: 'https://mathworld.wolfram.com/Dice.html',
      note: 'Exact combinatorial counts and probability generating functions for sums of n s-sided dice.',
    },
    {
      name: 'Generating function — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Generating_function',
      note: 'Polynomial convolution / coefficient extraction underlying exact discrete sum distributions.',
    },
  ],
  'c-chart-defects-per-unit-poisson-limits-calculator': [
    {
      name: 'c-chart — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/C-chart',
      note: 'Poisson attribute control limits c̄ ± 3√c̄ for total nonconformities per constant-size sample.',
    },
    {
      name: 'Attributes Control Charts — NIST/SEMATECH',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc331.htm',
      note: 'Engineering statistics handbook reference for c-chart and u-chart (ū ± 3√(ū/n)) 3-sigma limits.',
    },
  ],
  'chi-square-trend-cochran-armitage-ordinal-calculator': [
    {
      name: 'Cochran–Armitage test for trend — Wikipedia',
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Cochran%E2%80%93Armitage_test_for_trend',
      note: 'One-degree-of-freedom linear trend test across ordered binomial proportions (Z and χ² = Z²).',
    },
    {
      name: "Pearson's chi-squared test — Wikipedia",
      organization: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Pearson%27s_chi-squared_test',
      note: 'Relationship between overall contingency χ² and the 1-df linear trend component.',
    },
  ],
  'currency-converter': [
    {
      name: 'Foreign Exchange Rates — H.10',
      organization: 'Board of Governors of the Federal Reserve System',
      url: 'https://www.federalreserve.gov/releases/H10/',
      note: 'Official bilateral foreign exchange rate series for multiple currencies; use as a reference only, not as a live rate feed.',
    },
    {
      name: 'Euro foreign exchange reference rates',
      organization: 'European Central Bank (ECB)',
      url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html',
      note: 'ECB daily euro reference rates; published for information and not as transaction execution rates.',
    },
  ],
  'investment-calculator': [
    {
      name: 'Compound Interest Glossary — SEC Investor.gov',
      organization: 'U.S. Securities and Exchange Commission (SEC)',
      url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest',
      note: 'SEC investor education reference for compounding returns on principal and accumulated interest.',
    },
    {
      name: 'CPI Inflation Calculator — U.S. Bureau of Labor Statistics',
      organization: 'U.S. Bureau of Labor Statistics (BLS)',
      url: 'https://www.bls.gov/data/inflation_calculator.htm',
      note: 'Official CPI-U reference for converting nominal investment values into inflation-adjusted purchasing power.',
    },
  ],
  'roi-calculator': [
    {
      name: 'Return on Investment: Formula, Meaning, and How to Calculate It',
      organization: 'Corporate Finance Institute (CFI)',
      url: 'https://corporatefinanceinstitute.com/resources/accounting/return-on-investment-roi-formula/',
      note: 'Explains net income divided by investment cost, alternative ROI bases, annualization, and limitations of the simple ratio.',
    },
    {
      name: 'Manage your business',
      organization: 'U.S. Small Business Administration (SBA)',
      url: 'https://www.sba.gov/counseling/manage-your-business/',
      note: 'SBA guidance on reviewing financial statements, revenue, expenses, capital, and cost-benefit decisions for business performance.',
    },
  ],
  'egfr-creatinine-clearance-calculator': [
    {
      name: 'eGFR Calculators for Adults & Pediatrics',
      organization: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK)',
      url: 'https://www.niddk.nih.gov/health-information/professionals/clinical-tools-patient-management/kidney-disease/laboratory-evaluation/estimated-gfr-calculators/adults-pediatrics',
      note: 'Official race-free CKD-EPI equation guidance and limits of eGFR estimation; the output is an estimate, not a direct measurement of kidney function.',
    },
    {
      name: 'Glomerular Filtration Rate Equations',
      organization: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK)',
      url: 'https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations',
      note: 'Official adult and pediatric eGFR equation references and laboratory measurement context.',
    },
  ],
  'race-time-predictor-calculator': [
    {
      name: 'Athletic Records and Human Endurance',
      organization: 'PubMed / American Scientist',
      url: 'https://pubmed.ncbi.nlm.nih.gov/7235349/',
      note: 'P. S. Riegel’s 1981 peer-reviewed discussion of endurance performance and race-time prediction relationships.',
    },
    {
      name: 'Marathon — Road Running',
      organization: 'World Athletics',
      url: 'https://worldathletics.org/disciplines/road-running/marathon',
      note: 'Official event and distance reference; predicted times remain estimates and depend on training, course, conditions, and athlete-specific factors.',
    },
  ],
  'one-rep-max-calculator': [
    {
      name: 'Prediction of One Repetition Maximum Strength from Multiple Repetition Maximum Testing and Anthropometry',
      organization: 'PubMed / Journal of Strength and Conditioning Research',
      url: 'https://pubmed.ncbi.nlm.nih.gov/16937972/',
      note: 'Peer-reviewed study evaluating prediction equations for estimating 1RM from multiple-repetition tests.',
    },
    {
      name: 'Validation of Submaximal Prediction Equations for the 1 Repetition Maximum Bench Press Test',
      organization: 'PubMed / Journal of Strength and Conditioning Research',
      url: 'https://pubmed.ncbi.nlm.nih.gov/12741856/',
      note: 'Peer-reviewed comparison of 1RM prediction equations and their dependence on the number of repetitions performed.',
    },
  ],
  'resp-canada-cesg-grant-calculator': [
    {
      name: 'Canada Education Savings Grant (CESG)',
      organization: 'Employment and Social Development Canada / Canada Revenue Agency',
      url: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/canada-education-savings-programs-cesp/canada-education-savings-grant-cesg.html',
      note: 'Official CESG contribution rates, income-based additions, annual limits, and lifetime grant maximums.',
    },
    {
      name: 'About the Canada Education Savings Program',
      organization: 'Employment and Social Development Canada (ESDC)',
      url: 'https://www.canada.ca/en/employment-social-development/programs/canada-education-savings.html',
      note: 'Official overview of RESPs, the Canada Education Savings Grant, and the Canada Learning Bond.',
    },
  ],
  'tile-flooring-calculator': [
    {
      name: 'How many tiles will you need? — Fixing Guide',
      organization: 'Original Style',
      url: 'https://www.originalstyle.com/media/Advice-guides/Odyssey_Fixing_Guide_V1_04_23_1.pdf',
      note: 'Manufacturer guidance for measuring floor or wall area, dividing by tile coverage, and allowing for cuts and waste.',
    },
    {
      name: 'Plumbworld Tile Installation Guide',
      organization: 'Plumbworld',
      url: 'https://www.plumbworld.co.uk/documents/plumbworld-tile-installation-guide.pdf',
      note: 'Installation guide explaining surface-area measurement, irregular areas, tile coverage, and practical waste allowances.',
    },
  ],
};

interface KeywordRefRule {
  pattern: RegExp;
  ref: EditorialReference;
}

const GENERIC_OR_BLOCKED_URLS = new Set<string>([
  'https://www.iso.org/',
  'https://www.iso.org',
  'https://standards.ieee.org/',
  'https://mathworld.wolfram.com/topics/Geometry.html',
  'https://dlmf.nist.gov/',
  'https://dlmf.nist.gov',
  'https://www.consumerfinance.gov/',
  'https://www.irs.gov/',
  'https://www.investor.gov/',
  'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest',
  'https://www.nhlbi.nih.gov/',
  'https://www.cdc.gov/',
  'https://www.ifrs.org/',
  'https://www.federalreserve.gov/',
  'https://www.nist.gov/pml',
  'https://www.nfpa.org/',
  'https://www.energystar.gov/',
  'https://pubmed.ncbi.nlm.nih.gov/',
  'https://www.energy.gov/',
  'https://www.sec.gov/',
  'https://iupac.org/',
]);

const KEYWORD_RULES: Record<string, KeywordRefRule[]> = {
  geometry: [
    { pattern: /heron/, ref: { name: "Heron's Formula — Wolfram MathWorld", organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/HeronsFormula.html', note: 'Triangle area from three side lengths using semi-perimeter s.' } },
    { pattern: /equilateral/, ref: { name: 'Equilateral Triangle — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/EquilateralTriangle.html', note: 'Area (√3/4)s² and altitude (√3/2)s of an equilateral triangle.' } },
    { pattern: /centroid|center-of-mass/, ref: { name: 'Triangle Centroid — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/TriangleCentroid.html', note: 'Coordinate centroid formula ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3).' } },
    { pattern: /law-of-cosines|oblique-triangle|law-of-sines/, ref: { name: 'Law of Cosines — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/LawofCosines.html', note: 'General triangle relation c² = a² + b² − 2ab cos(C).' } },
    { pattern: /right-triangle|sohcahtoa|hypotenuse/, ref: { name: 'Right Triangle — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/RightTriangle.html', note: 'Trigonometric ratios and right-triangle side relations.' } },
    { pattern: /pythag/, ref: { name: 'Pythagorean Theorem — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/PythagoreanTheorem.html', note: 'Right-triangle identity a² + b² = c².' } },
    { pattern: /triangle/, ref: { name: 'Triangle Area — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/TriangleArea.html', note: 'Planar triangle area equations and geometric properties.' } },
    { pattern: /sector|arc-length|chord/, ref: { name: 'Circular Sector — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/CircularSector.html', note: 'Arc length rθ, sector area ½r²θ, and chord length 2r sin(θ/2).' } },
    { pattern: /circular-segment|segment-area/, ref: { name: 'Circular Segment — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/CircularSegment.html', note: 'Area and sagitta equations for a circular segment.' } },
    { pattern: /annulus|ring/, ref: { name: 'Annulus — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Annulus.html', note: 'Concentric ring area A = π(R² − r²).' } },
    { pattern: /great-circle|haversine|geodesic/, ref: { name: 'Great Circle — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/GreatCircle.html', note: 'Spherical geodesic distance along a great circle.' } },
    { pattern: /spherical-cap|dome/, ref: { name: 'Spherical Cap — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/SphericalCap.html', note: 'Volume (πh²/3)(3R−h) and curved area 2πRh of a spherical cap.' } },
    { pattern: /spherical-wedge|lune/, ref: { name: 'Spherical Wedge — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/SphericalWedge.html', note: 'Volume (2/3)R³θ and lune surface area 2R²θ.' } },
    { pattern: /spherical-segment|zone/, ref: { name: 'Spherical Segment — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/SphericalSegment.html', note: 'Volume and curved zone area between two parallel planes cutting a sphere.' } },
    { pattern: /sphere|hemisphere/, ref: { name: 'Sphere — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Sphere.html', note: 'Sphere volume (4/3)πr³ and surface area 4πr².' } },
    { pattern: /frustum|truncated-cone/, ref: { name: 'Conical Frustum — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/ConicalFrustum.html', note: 'Frustum volume (πh/3)(R² + Rr + r²) and lateral slant area.' } },
    { pattern: /cone/, ref: { name: 'Cone — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Cone.html', note: 'Right circular cone volume (1/3)πr²h, slant height, and surface area.' } },
    { pattern: /cylinder|capsule|barrel|pipe|tube/, ref: { name: 'Cylinder — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Cylinder.html', note: 'Cylindrical volume πr²h and surface area formulas.' } },
    { pattern: /cayley-menger/, ref: { name: 'Cayley-Menger Determinant — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Cayley-MengerDeterminant.html', note: 'Simplex volume from pairwise edge lengths via 5×5 determinant.' } },
    { pattern: /tetrahedron/, ref: { name: 'Tetrahedron — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Tetrahedron.html', note: 'Tetrahedron volume, altitude, and surface area equations.' } },
    { pattern: /dodecahedron/, ref: { name: 'Dodecahedron — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Dodecahedron.html', note: 'Regular dodecahedron volume and surface area.' } },
    { pattern: /icosahedron/, ref: { name: 'Icosahedron — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Icosahedron.html', note: 'Regular icosahedron volume and surface area.' } },
    { pattern: /octahedron/, ref: { name: 'Octahedron — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Octahedron.html', note: 'Regular octahedron volume and surface area.' } },
    { pattern: /truncated-cube/, ref: { name: 'Truncated Cube — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/TruncatedCube.html', note: 'Archimedean truncated cube volume and surface area.' } },
    { pattern: /pyramid|spire|obelisk/, ref: { name: 'Pyramid — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Pyramid.html', note: 'Pyramid volume V = (1/3)Bh and lateral face area.' } },
    { pattern: /prism|wedge/, ref: { name: 'Prism — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Prism.html', note: 'Prism volume V = B·h and lateral surface area.' } },
    { pattern: /cuboid|box|cube/, ref: { name: 'Cuboid — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Cuboid.html', note: 'Rectangular cuboid volume LWH, surface area, and space diagonal.' } },
    { pattern: /torus|donut/, ref: { name: 'Torus — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Torus.html', note: 'Torus volume 2π²Rr² and surface area 4π²Rr.' } },
    { pattern: /ellipsoid|spheroid/, ref: { name: 'Ellipsoid — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Ellipsoid.html', note: 'Triaxial ellipsoid volume (4/3)πabc and surface area approximations.' } },
    { pattern: /paraboloid/, ref: { name: 'Paraboloid — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Paraboloid.html', note: 'Circular paraboloid volume ½πr²h and surface area.' } },
    { pattern: /parabola/, ref: { name: 'Parabola — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Parabola.html', note: 'Standard parabola equation, focus, directrix, and arc length.' } },
    { pattern: /hyperbola/, ref: { name: 'Hyperbola — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Hyperbola.html', note: 'Hyperbola equation, asymptotes, foci, and eccentricity.' } },
    { pattern: /ellipse|oval/, ref: { name: 'Ellipse — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Ellipse.html', note: 'Ellipse area πab, eccentricity, and perimeter.' } },
    { pattern: /golden/, ref: { name: 'Golden Rectangle — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/GoldenRectangle.html', note: 'Golden ratio φ = (1+√5)/2 and golden rectangle dimensions.' } },
    { pattern: /hexagon|honeycomb/, ref: { name: 'Hexagon — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Hexagon.html', note: 'Regular hexagon area (3√3/2)s², flat-to-flat span, and diagonals.' } },
    { pattern: /octagon|gazebo/, ref: { name: 'Octagon — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Octagon.html', note: 'Regular octagon area 2(1+√2)s² and span relations.' } },
    { pattern: /brahmagupta|cyclic-quad|ptolemy/, ref: { name: "Brahmagupta's Formula — Wolfram MathWorld", organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/BrahmaguptasFormula.html', note: 'Cyclic quadrilateral area K = √[(s−a)(s−b)(s−c)(s−d)].' } },
    { pattern: /trapezoid/, ref: { name: 'Trapezoid — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Trapezoid.html', note: 'Trapezoid area ((a+b)/2)h and median.' } },
    { pattern: /rhombus/, ref: { name: 'Rhombus — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Rhombus.html', note: 'Rhombus area (p·q)/2 and diagonal properties.' } },
    { pattern: /parallelogram/, ref: { name: 'Parallelogram — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Parallelogram.html', note: 'Parallelogram area b·h = ab sin(θ) and diagonal law.' } },
    { pattern: /kite/, ref: { name: 'Kite — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Kite.html', note: 'Orthodiagonal kite area ½pq and perimeter.' } },
    { pattern: /rectangle|square/, ref: { name: 'Rectangle — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Rectangle.html', note: 'Rectangle area, perimeter, and diagonal formulas.' } },
    { pattern: /shoelace|polygon-area|irregular-polygon/, ref: { name: 'Polygon Area — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/PolygonArea.html', note: 'Surveyor (shoelace) coordinate formula for simple polygon area.' } },
    { pattern: /polygon|apothem|pentagon|heptagon|nonagon|decagon|star/, ref: { name: 'Regular Polygon — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/RegularPolygon.html', note: 'Regular n-gon area, apothem, circumradius, and angles.' } },
    { pattern: /circle|tangent|inscribed|circumscribed/, ref: { name: 'Circle — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Circle.html', note: 'Circle equation (x−h)²+(y−k)²=r², tangent lines, and area.' } },
    { pattern: /polyhedr|archimedean|platonic|solid|volume|surface/, ref: { name: 'Polyhedron — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Polyhedron.html', note: 'Euler characteristic, polyhedral volume, and surface area equations.' } },
  ],
  math: [
    { pattern: /scientific-calculator/, ref: { name: 'Elementary Functions — NIST Digital Library of Mathematical Functions', organization: 'National Institute of Standards and Technology (NIST)', url: 'https://dlmf.nist.gov/4', note: 'NIST reference for exponential, logarithmic, and elementary mathematical functions commonly exposed by scientific calculators.' } },
    { pattern: /percent/, ref: { name: 'Percent — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Percent.html', note: 'Percentage ratio, relative change, and proportion definitions.' } },
    { pattern: /fraction|mixed-number|simplif/, ref: { name: 'Fraction — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Fraction.html', note: 'Rational fraction arithmetic and lowest-terms reduction.' } },
    { pattern: /quadratic|discriminant/, ref: { name: 'Quadratic Equation — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/QuadraticEquation.html', note: 'Quadratic formula x = (−b ± √(b²−4ac))/(2a) and discriminant analysis.' } },
    { pattern: /cubic/, ref: { name: 'Cubic Formula — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/CubicFormula.html', note: 'Closed-form roots of third-degree polynomials.' } },
    { pattern: /linear-equation|system-of/, ref: { name: 'Linear Equation — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/LinearEquation.html', note: 'First-order linear equations and solution methods.' } },
    { pattern: /cramer/, ref: { name: "Cramer's Rule — Wolfram MathWorld", organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/CramersRule.html', note: 'Determinant-based solution of square linear systems.' } },
    { pattern: /eigen/, ref: { name: 'Eigenvalue — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Eigenvalue.html', note: 'Characteristic polynomial det(A − λI) = 0 and eigenvectors.' } },
    { pattern: /determinant/, ref: { name: 'Determinant — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Determinant.html', note: 'Matrix determinant expansion and invertibility conditions.' } },
    { pattern: /matrix|matrices|lu-|svd|cholesky|gauss|rref|rank/, ref: { name: 'Matrix — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Matrix.html', note: 'Matrix operations, multiplication, transposition, and decompositions.' } },
    { pattern: /dot-product/, ref: { name: 'Dot Product — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/DotProduct.html', note: 'Euclidean inner product a·b = |a||b|cos θ.' } },
    { pattern: /cross-product/, ref: { name: 'Cross Product — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/CrossProduct.html', note: '3D vector cross product and orthogonal magnitude.' } },
    { pattern: /vector/, ref: { name: 'Vector — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Vector.html', note: 'Euclidean vector norms, projections, and coordinate algebra.' } },
    { pattern: /log|ln|antilog/, ref: { name: 'Logarithm — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Logarithm.html', note: 'Logarithm identities and change-of-base formula.' } },
    { pattern: /exponent|power|antilog/, ref: { name: 'Exponentiation — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Exponentiation.html', note: 'Laws of exponents and power-function definitions.' } },
    { pattern: /root|radical|sqrt/, ref: { name: 'Square Root — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/SquareRoot.html', note: 'Principal square roots and n-th root identities.' } },
    { pattern: /gcd|gcf|greatest-common/, ref: { name: 'Greatest Common Divisor — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/GreatestCommonDivisor.html', note: 'GCD definitions and Euclidean algorithm reduction.' } },
    { pattern: /lcm|least-common/, ref: { name: 'Least Common Multiple — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/LeastCommonMultiple.html', note: 'LCM identity lcm(a,b) = |ab|/gcd(a,b).' } },
    { pattern: /euclid|bezout|diophant/, ref: { name: 'Euclidean Algorithm — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/EuclideanAlgorithm.html', note: 'Extended Euclidean algorithm and integer remainders.' } },
    { pattern: /prime|factoriz|totient|euler/, ref: { name: 'Prime Number — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/PrimeNumber.html', note: 'Primality properties and unique prime factorization.' } },
    { pattern: /fibonacci|lucas/, ref: { name: 'Fibonacci Number — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/FibonacciNumber.html', note: 'Fibonacci recurrence and Binet closed-form expression.' } },
    { pattern: /factorial|gamma|stirling/, ref: { name: 'Factorial — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Factorial.html', note: 'Integer factorials n! and Gamma function extensions.' } },
    { pattern: /complex|polar|imaginary|de-moivre/, ref: { name: 'Complex Number — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/ComplexNumber.html', note: 'Rectangular and polar complex arithmetic.' } },
    { pattern: /modulo|modular|chinese-remainder|congruence/, ref: { name: 'Modular Arithmetic — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/ModularArithmetic.html', note: 'Congruence classes, modular inverses, and exponentiation.' } },
    { pattern: /derivative|diff|tangent|gradient|jacobian/, ref: { name: 'Derivative — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Derivative.html', note: 'Symbolic and numerical differentiation rules.' } },
    { pattern: /integral|simpson|trapezoidal-rule|riemann|quadrature/, ref: { name: 'Integral — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Integral.html', note: 'Definite integration and numerical quadrature rules.' } },
    { pattern: /taylor|maclaurin/, ref: { name: 'Taylor Series — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/TaylorSeries.html', note: 'Power-series polynomial expansion about a point.' } },
    { pattern: /fourier|fft|dft/, ref: { name: 'Fourier Transform — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/FourierTransform.html', note: 'Frequency-domain Fourier transform definitions.' } },
    { pattern: /laplace/, ref: { name: 'Laplace Transform — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/LaplaceTransform.html', note: 'Unilateral Laplace transform pairs and properties.' } },
    { pattern: /ode|differential-equation|runge|rk4/, ref: { name: 'Ordinary Differential Equation — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/OrdinaryDifferentialEquation.html', note: 'First- and second-order ODE solution methods.' } },
    { pattern: /interpolat|lagrange|spline|bezier|newton-divided/, ref: { name: 'Interpolation — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Interpolation.html', note: 'Linear and polynomial curve interpolation.' } },
    { pattern: /polynomial|horner|synthetic|binomial|partial-fraction/, ref: { name: 'Polynomial — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Polynomial.html', note: 'Polynomial roots, division, and coefficient identities.' } },
    { pattern: /slope|midpoint|line-equation/, ref: { name: 'Slope — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Slope.html', note: 'Cartesian line slope m = (y₂−y₁)/(x₂−x₁).' } },
    { pattern: /distance|manhattan|minkowski|chebyshev/, ref: { name: 'Distance — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Distance.html', note: 'Euclidean and metric-space distance formulas.' } },
    { pattern: /ratio|proportion|cross-multiply|rule-of-three/, ref: { name: 'Ratio — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Ratio.html', note: 'Proportional ratios and scaling identities.' } },
    { pattern: /trig|sin|cos|tan|angle|radian|hyperbolic/, ref: { name: 'Trigonometric Functions — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/TrigonometricFunctions.html', note: 'Circular and inverse trigonometric identities.' } },
    { pattern: /arithmetic-seq|arithmetic-series|sum-of-integers/, ref: { name: 'Arithmetic Series — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/ArithmeticSeries.html', note: 'n-th term and partial sum formulas for arithmetic progressions.' } },
    { pattern: /geometric-seq|geometric-series|harmonic|series/, ref: { name: 'Geometric Series — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/GeometricSeries.html', note: 'Finite and infinite geometric progression sums.' } },
    { pattern: /binary|hex|octal|base-|roman|twos-complement/, ref: { name: 'Base — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Base.html', note: 'Positional numeral systems and radix conversion.' } },
    { pattern: /scientific-notation|sig-fig|significant|rounding/, ref: { name: 'Scientific Notation — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/ScientificNotation.html', note: 'Normalized base-10 floating representation and rounding.' } },
  ],
  science: [
    { pattern: /ideal-gas|boyle|charles|gay-lussac|van-der-waals|gas|dalton/, ref: { name: 'Ideal Gas Law — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ideal_gas_law', note: 'State equation PV = nRT and gas-law derivations.' } },
    { pattern: /ohm|resistor|circuit|kirchhoff|rc-|rlc|capacitor|inductor|impedance/, ref: { name: "Ohm's Law — Wikipedia", organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ohm%27s_law', note: 'Voltage-current-resistance relation V = IR and DC power P = VI.' } },
    { pattern: /coulomb|electric-field|gauss|electrostat/, ref: { name: "Coulomb's Law — Wikipedia", organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Coulomb%27s_law', note: 'Electrostatic force F = k_e q₁q₂ / r².' } },
    { pattern: /newton|force|friction|momentum|impulse|tension|pulley|torque|centripetal/, ref: { name: "Newton's Laws of Motion — Wikipedia", organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Newton%27s_laws_of_motion', note: 'Classical mechanics relation F = ma and conservation principles.' } },
    { pattern: /kinetic|potential-energy|work|power/, ref: { name: 'Kinetic Energy — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Kinetic_energy', note: 'Translational kinetic energy K = ½mv² and work-energy theorem.' } },
    { pattern: /escape-velocity|orbit|kepler|gravity|gravitational|schwarzschild|astro/, ref: { name: 'Escape Velocity — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Escape_velocity', note: 'Gravitational escape velocity v_e = √(2GM/r) and orbital mechanics.' } },
    { pattern: /projectile|free-fall|kinematic|acceleration|velocity|pendulum/, ref: { name: 'Projectile Motion — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Projectile_motion', note: 'Constant-acceleration kinematic equations of motion.' } },
    { pattern: /ph-|poh|buffer|henderson|acid|base|titration/, ref: { name: 'pH — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/PH', note: 'Logarithmic hydronium activity pH = −log₁₀[H⁺] and acid-base equilibria.' } },
    { pattern: /molar|molal|dilution|stoich|mass-percent|ppm|normality|mole|beer-lambert/, ref: { name: 'Molar Concentration — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Molar_concentration', note: 'Solution molarity c = n/V and dilution identity C₁V₁ = C₂V₂.' } },
    { pattern: /half-life|decay|radioact|carbon-14|nernst|arrhenius|rate-law/, ref: { name: 'Half-Life — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Half-life', note: 'Exponential decay law N(t) = N₀(1/2)^(t/t½).' } },
    { pattern: /snell|refract|lens|mirror|optic|wavelength|brewster|diffraction/, ref: { name: "Snell's Law — Wikipedia", organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Snell%27s_law', note: 'Optical refraction n₁ sin θ₁ = n₂ sin θ₂.' } },
    { pattern: /doppler|sound|acoustic|mach|wave|frequency/, ref: { name: 'Doppler Effect — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Doppler_effect', note: 'Frequency shift equations for moving wave sources and observers.' } },
    { pattern: /reynolds|darcy|poiseuille|viscosity|drag/, ref: { name: 'Reynolds Number — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Reynolds_number', note: 'Dimensionless ratio Re = ρvL/μ governing laminar and turbulent flow.' } },
    { pattern: /bernoulli|venturi|buoyancy|hydrostatic|flow|pressure|manometer/, ref: { name: "Bernoulli's Principle — Wikipedia", organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bernoulli%27s_principle', note: 'Incompressible fluid energy balance along a streamline.' } },
    { pattern: /decibel|db|spl|attenuation|snr/, ref: { name: 'Decibel — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Decibel', note: 'Logarithmic power and amplitude ratio definitions (10 log₁₀ / 20 log₁₀).' } },
    { pattern: /specific-heat|calorimet|heat-transfer|thermal|fourier-heat|stefan|blackbody/, ref: { name: 'Specific Heat Capacity — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Specific_heat_capacity', note: 'Sensible heat equation Q = mcΔT and calorimetry.' } },
    { pattern: /hooke|spring|young|stress|strain|beam|modulus/, ref: { name: "Hooke's Law — Wikipedia", organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Hooke%27s_law', note: 'Linear elasticity F = −kx and elastic strain energy.' } },
    { pattern: /wind-chill/, ref: { name: 'Wind Chill Chart & Formula — National Weather Service', organization: 'NOAA / NWS', url: 'https://www.weather.gov/safety/cold-wind-chill-chart', note: 'Official NWS wind chill temperature index formula.' } },
    { pattern: /heat-index|dew-point|humidity/, ref: { name: 'Heat Index — National Weather Service', organization: 'NOAA / NWS', url: 'https://www.weather.gov/safety/heat-index', note: 'NOAA heat index apparent temperature equations.' } },
    { pattern: /carnot|entropy|enthalpy|gibbs|thermo/, ref: { name: 'Thermodynamics — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Thermodynamics', note: 'Laws of thermodynamics, efficiency, and state functions.' } },
  ],
  'unit-converters': [
    { pattern: /temp|celsius|fahrenheit|kelvin|rankine/, ref: { name: 'Temperature Conversion Formulas — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Temperature_conversion_formulas', note: 'Exact affine temperature scale conversion equations (°C, °F, K, °R).' } },
    { pattern: /byte|bit|data|bandwidth|storage|kib|mib|gib|binary/, ref: { name: 'Binary Prefix — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Binary_prefix', note: 'IEC binary (KiB/MiB/GiB) vs SI decimal (kB/MB/GB) storage factors.' } },
    { pattern: /prefix|metric-prefix|nano|micro|milli|kilo|mega|giga/, ref: { name: 'SI Prefixes — NIST', organization: 'National Institute of Standards and Technology', url: 'https://physics.nist.gov/cuu/Units/prefixes.html', note: 'Official SI decimal multiple and submultiple prefixes.' } },
    { pattern: /length|area|volume|mass|weight|speed|pressure|energy|power|force|torque|density|fuel|angle|flow|time|frequency|lumin|illumin|radiation|magnet|electric|cooking|shoe|paper|ring|parsec|light-year|troy|carat/, ref: { name: 'NIST Unit Conversion Factors (SP 811)', organization: 'National Institute of Standards and Technology', url: 'https://www.nist.gov/pml/special-publication-811', note: 'Guide for the Use of the International System of Units (SI) conversion factors.' } },
  ],
  finance: [
    { pattern: /mortgage|home-afford|refinanc|heloc|buydown|pmi|points|escrow|dti|rent-vs-buy|house|biweekly|balloon|arm-/, ref: { name: 'Owning a Home & Mortgage Tools — CFPB', organization: 'Consumer Financial Protection Bureau', url: 'https://www.consumerfinance.gov/consumer-tools/mortgages/', note: 'Standard mortgage amortization, points, and APR disclosures.' } },
    { pattern: /auto|car-loan|lease-vs-buy|vehicle/, ref: { name: 'Auto Loans — CFPB', organization: 'Consumer Financial Protection Bureau', url: 'https://www.consumerfinance.gov/consumer-tools/auto-loans/', note: 'Installment auto loan amortization and lease financing guidance.' } },
    { pattern: /credit-card|apr|debt-snowball|debt-avalanche|debt-payoff|balance-transfer|minimum-payment/, ref: { name: 'Credit Cards — CFPB', organization: 'Consumer Financial Protection Bureau', url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/', note: 'Revolving balance interest accrual and payoff schedule rules.' } },
    { pattern: /student-loan|education-loan/, ref: { name: 'Student Loans — CFPB', organization: 'Consumer Financial Protection Bureau', url: 'https://www.consumerfinance.gov/consumer-tools/student-loans/', note: 'Student loan repayment amortization and interest capitalization.' } },
    { pattern: /401k|ira|roth|rmd|retire|pension|social-security|fire|403b|hsa|529/, ref: { name: 'Retirement Topics: Contributions — IRS', organization: 'Internal Revenue Service', url: 'https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-contributions', note: 'Annual statutory contribution limits and retirement plan rules.' } },
    { pattern: /capital-gain|tax-loss/, ref: { name: 'Topic No. 409: Capital Gains and Losses — IRS', organization: 'Internal Revenue Service', url: 'https://www.irs.gov/taxtopics/tc409', note: 'Short-term and long-term federal capital gains tax rules.' } },
    { pattern: /npv|net-present/, ref: { name: 'Net Present Value — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Net_present_value', note: 'Discounted cash flow equation NPV = Σ CF_t / (1+r)^t.' } },
    { pattern: /irr|internal-rate/, ref: { name: 'Internal Rate of Return — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Internal_rate_of_return', note: 'Discount rate solving NPV = 0 for cash-flow series.' } },
    { pattern: /cagr/, ref: { name: 'Compound Annual Growth Rate — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Compound_annual_growth_rate', note: 'Geometric annualized growth rate (EV/BV)^(1/n) − 1.' } },
    { pattern: /black-scholes|option/, ref: { name: 'Black–Scholes Model — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_model', note: 'Closed-form European option pricing model and Greeks.' } },
    { pattern: /sharpe/, ref: { name: 'The Sharpe Ratio and the Information Ratio — CFA Institute', organization: 'CFA Institute', url: 'https://rpc.cfainstitute.org/-/media/documents/code/gips/sharpe-ratio-and-the-information-ratio.pdf', note: 'CFA Institute reference explaining the Sharpe ratio as excess portfolio return per unit of total volatility and its limitations.' } },
    { pattern: /sortino/, ref: { name: 'The Sortino Ratio — CFA Institute', organization: 'CFA Institute', url: 'https://rpc.cfainstitute.org/-/media/documents/code/gips/the-sortino-ratio.pdf', note: 'CFA Institute reference defining the Sortino ratio and downside deviation.' } },
    { pattern: /capm/, ref: { name: 'The Capital Asset Pricing Model (CAPM) — ACCA', organization: 'Association of Chartered Certified Accountants (ACCA)', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f9/technical-articles/capm-part1.html', note: 'ACCA explanation of expected return, risk-free rate, market risk premium, and beta in the CAPM equation.' } },
    { pattern: /portfolio-beta|\bbeta\b/, ref: { name: 'Beta: Definition, Calculation, and Explanation', organization: 'Investopedia', url: 'https://www.investopedia.com/terms/b/beta.asp', note: 'Explains beta as a measure of an asset or portfolio sensitivity to market movements.' } },
    { pattern: /treynor|alpha|portfolio/, ref: { name: 'Asset Allocation and Diversification — Investor.gov', organization: 'U.S. Securities and Exchange Commission (SEC)', url: 'https://www.investor.gov/introduction-investing', note: 'SEC overview of portfolio risk, asset allocation, and investment returns.' } },
    { pattern: /bond|ytm|yield|duration|convexity|t-bill|treasury|coupon|cd-/, ref: { name: 'Yield to Maturity — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Yield_to_maturity', note: 'Fixed-income bond pricing and yield-to-maturity relation.' } },
    { pattern: /rule-of-72|doubling/, ref: { name: 'Rule of 72 — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Rule_of_72', note: 'Exact doubling time ln(2)/ln(1+r) vs Rule of 72 heuristic.' } },
    { pattern: /amortiz|loan|emi|annuity|payment|present-value|future-value/, ref: { name: 'Amortization Formula — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Amortization_calculator', note: 'Level-payment declining-balance amortization formula.' } },
    { pattern: /inflation/, ref: { name: 'CPI Inflation Calculator — U.S. Bureau of Labor Statistics', organization: 'U.S. Bureau of Labor Statistics (BLS)', url: 'https://www.bls.gov/data/inflation_calculator.htm', note: 'Official CPI-U series for comparing purchasing power across calendar years; use the calculator’s selected geography and index assumptions.' } },
    { pattern: /compound|future-value|rule-of-72|doubling|savings-growth|investment-growth|dollar-cost/, ref: { name: 'Compound Interest Glossary — SEC Investor.gov', organization: 'U.S. Securities and Exchange Commission', url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest', note: 'Periodic compounding formulas and investor education guidance.' } },
    { pattern: /dividend|drip/, ref: { name: 'Publication 550: Investment Income and Expenses — IRS', organization: 'Internal Revenue Service', url: 'https://www.irs.gov/publications/p550', note: 'IRS guidance on investment income, dividends, and reinvested distributions.' } },
    { pattern: /apy|apr|certificate-of-deposit|term-deposit/, ref: { name: 'Truth in Savings — NCUA', organization: 'National Credit Union Administration', url: 'https://www.ncua.gov/regulation-supervision/regulations/truth-savings', note: 'Official disclosures and annual percentage yield rules for deposit accounts.' } },
  ],
  'business-tax': [
    { pattern: /self-employ|freelance|1099|qbi|se-tax|quarterly-tax/, ref: { name: 'Self-Employment Tax (Social Security & Medicare) — IRS', organization: 'Internal Revenue Service', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes', note: 'Schedule SE net earnings multiplier (92.35%) and OASDI/Medicare rates.' } },
    { pattern: /capital-gain|dividend-tax|stock-tax/, ref: { name: 'Topic No. 409: Capital Gains and Losses — IRS', organization: 'Internal Revenue Service', url: 'https://www.irs.gov/taxtopics/tc409', note: 'Federal capital gains rate tiers and reporting rules.' } },
    { pattern: /vat|gst|sales-tax|hst/, ref: { name: 'Value-Added Tax — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Value-added_tax', note: 'Tax-inclusive extraction and tax-exclusive addition formulas.' } },
    { pattern: /wacc|cost-of-capital/, ref: { name: 'Weighted Average Cost of Capital — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Weighted_average_cost_of_capital', note: 'Blended after-tax cost of debt and equity financing.' } },
    { pattern: /ebitda|ebit|ev-|valuation|fcf|free-cash-flow|dcf/, ref: { name: 'EBITDA — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/EBITDA', note: 'Operating profitability and enterprise-value definitions.' } },
    { pattern: /break-even|contribution-margin|fixed-cost/, ref: { name: 'Break-Even Point — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Break-even_(economics)', note: 'Break-even volume Fixed Costs / (Price − Variable Cost).' } },
    { pattern: /margin|markup|gross-profit|net-profit|pricing|cogs/, ref: { name: 'Profit Margin — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Profit_margin', note: 'Gross, operating, and net profit margin vs markup relations.' } },
    { pattern: /roi|roas|roe|roa|roic|payback|saas|ltv|cac|churn|mrr|arr/, ref: { name: 'Return on Investment — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Return_on_investment', note: 'Net return divided by investment cost base.' } },
    { pattern: /tax|paycheck|salary|take-home|withhold|income|bracket|fica|payroll|bonus|overtime|hourly|wage|employer/, ref: { name: 'Federal Income Tax Rates and Brackets — IRS', organization: 'Internal Revenue Service', url: 'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets', note: 'Progressive marginal tax bracket structure and standard deductions.' } },
  ],
  'health-fitness': [
    { pattern: /bmi|body-mass|ponderal/, ref: { name: 'Adult & Child BMI — CDC', organization: 'Centers for Disease Control and Prevention', url: 'https://www.cdc.gov/bmi/index.html', note: 'Body Mass Index formula kg/m² and classification thresholds.' } },
    { pattern: /bmr|tdee|calorie|mifflin|harris|katch|macro|energy-expend|deficit|surplus|protein|carb|fat-intake/, ref: { name: 'Basal Metabolic Rate — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Basal_metabolic_rate', note: 'Mifflin-St Jeor, Harris-Benedict, and Katch-McArdle resting energy equations.' } },
    { pattern: /body-fat|navy|lean-body|ideal-weight|waist|whtr|whr|ffmi/, ref: { name: 'Body Fat Percentage — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Body_fat_percentage', note: 'Anthropometric circumference equations and population ranges.' } },
    { pattern: /one-rep|1rm|wilks|dots|bench|squat|deadlift|strength/, ref: { name: 'One-Repetition Maximum — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/One-repetition_maximum', note: 'Epley, Brzycki, and Lombardi submaximal repetition formulas.' } },
    { pattern: /vo2|cooper|rockport|race|pace|marathon|running|split|riegel|cycling|ftp|swim|met-|steps/, ref: { name: 'VO2 Max — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/VO2_max', note: 'Maximal oxygen uptake field estimations and aerobic fitness.' } },
    { pattern: /heart-rate|karvonen|target-hr|hrv|max-hr/, ref: { name: 'Heart Rate & Training Zones — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Heart_rate', note: 'Age-predicted maximal heart rate and Karvonen heart rate reserve.' } },
    { pattern: /bac|alcohol|widmark/, ref: { name: 'Blood Alcohol Content — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Blood_alcohol_content', note: 'Widmark pharmacokinetic estimation formula and elimination rates.' } },
    { pattern: /egfr|gfr|creatinine|cockcroft|crcl|kidney|renal/, ref: { name: 'Glomerular Filtration Rate — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Glomerular_filtration_rate', note: 'CKD-EPI and Cockcroft-Gault renal filtration estimates.' } },
    { pattern: /due-date|pregnan|ovulat|conception|gestat|ivf|hcg|bishop/, ref: { name: 'Gestational Age & Naegele Rule — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gestational_age', note: 'Estimated due date and gestational week calculation conventions.' } },
    { pattern: /blood-pressure|map|mean-arterial|pulse-pressure/, ref: { name: 'High Blood Pressure — NHLBI / NIH', organization: 'National Heart, Lung, and Blood Institute', url: 'https://www.nhlbi.nih.gov/health/high-blood-pressure', note: 'Blood pressure categories, pulse pressure, and mean arterial pressure.' } },
    { pattern: /apgar/, ref: { name: 'Apgar Score — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Apgar_score', note: 'Five-criterion newborn clinical scoring scale (0–10).' } },
  ],
  'home-tech': [
    { pattern: /wire|voltage-drop|awg|conduit|amp|breaker|nec|electrical|watt|kwh|kva|power-factor/, ref: { name: 'Voltage Drop — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Voltage_drop', note: 'Conductor resistance voltage-drop calculations for AC and DC circuits.' } },
    { pattern: /btu|hvac|ac-|air-cond|heat-pump|furnace|duct|cfm|tonnage|seer|insul|r-value/, ref: { name: 'British Thermal Unit — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/British_thermal_unit', note: 'Thermal load sizing and BTU/hr-to-tonnage conversions.' } },
    { pattern: /solar|pv|panel|battery|inverter|off-grid/, ref: { name: 'Homeowner’s Guide to Going Solar — U.S. DOE', organization: 'U.S. Department of Energy', url: 'https://www.energy.gov/eere/solar/homeowners-guide-going-solar', note: 'Residential photovoltaic array sizing and production considerations.' } },
    { pattern: /ev-|mpg|fuel|mileage|gas-cost|charging|carbon|emission|co2/, ref: { name: 'Greenhouse Gas Equivalencies — U.S. EPA', organization: 'U.S. Environmental Protection Agency', url: 'https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator', note: 'Energy-use emissions and fuel economy equivalency factors.' } },
    { pattern: /roof|pitch|rafter|shingle|gable|truss|stair|deck|lumber|board-foot/, ref: { name: 'Roof Pitch — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Roof_pitch', note: 'Rise-over-run slope ratios, pitch angles, and rafter multipliers.' } },
    { pattern: /subnet|cidr|ip-|ipv4|ipv6|vlsm|network/, ref: { name: 'RFC 4632 — Classless Inter-Domain Routing (CIDR)', organization: 'IETF RFC Editor', url: 'https://www.rfc-editor.org/rfc/rfc4632', note: 'IPv4 CIDR prefix masks, subnet counts, and host ranges.' } },
    { pattern: /raid|disk|nas|storage|ssd/, ref: { name: 'RAID — Wikipedia', organization: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/RAID', note: 'Usable capacity, parity overhead, and fault tolerance across RAID levels.' } },
  ],
};

const CATEGORY_FALLBACK_REF: Record<string, EditorialReference> = {
  geometry: { name: 'Polygon Area — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/PolygonArea.html', note: 'Euclidean planar and solid mensuration equations.' },
  math: { name: 'Polynomial & Algebraic Identities — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Polynomial.html', note: 'Standard algebraic definitions and numerical evaluations.' },
  science: { name: 'CODATA Fundamental Physical Constants — NIST', organization: 'National Institute of Standards and Technology', url: 'https://physics.nist.gov/cuu/Constants/', note: 'Internationally recommended values of physical constants.' },
  'unit-converters': { name: 'SI Units & Conversion Guide (SP 811) — NIST', organization: 'National Institute of Standards and Technology', url: 'https://www.nist.gov/pml/special-publication-811', note: 'Official SI and customary unit conversion factors.' },
  finance: { name: 'Compound Interest Reference — SEC Investor.gov', organization: 'U.S. Securities and Exchange Commission', url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest', note: 'Time-value-of-money and compounding equations.' },
  'business-tax': { name: 'Federal Income Tax Rates & Brackets — IRS', organization: 'Internal Revenue Service', url: 'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets', note: 'Published statutory marginal brackets and business tax references.' },
  'health-fitness': { name: 'BMI & Healthy Weight Reference — NHLBI / NIH', organization: 'National Heart, Lung, and Blood Institute', url: 'https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm', note: 'Standardized anthropometric formula reference and clinical caveats.' },
  'home-tech': { name: 'SI Unit Conversion Guide (SP 811) — NIST', organization: 'National Institute of Standards and Technology', url: 'https://www.nist.gov/pml/special-publication-811', note: 'Standard dimensional factors for home, construction, and energy sizing.' },
};

/**
 * Returns true if a URL is a blocked domain (iso.org HTTP 403) or a generic unspecific homepage/index URL.
 */
export function isGenericOrBlockedRefUrl(url: string): boolean {
  const clean = (url || '').trim();
  if (!clean) return true;
  if (/^https?:\/\/(www\.)?iso\.org(\/|$)/i.test(clean)) return true;
  return GENERIC_OR_BLOCKED_URLS.has(clean);
}

/**
 * Resolves verified HTTP-200 formula-specific references for a calculator.
 * Preserves existing specific non-blocked references while replacing generic/blocked entries.
 */
export function resolveSpecificReferences(
  slug: string,
  categorySlug: string,
  existingRefs?: EditorialReference[]
): EditorialReference[] {
  if (Object.prototype.hasOwnProperty.call(D2_VERIFIED_TAX_REFERENCES, slug)) {
    const d2 = D2_VERIFIED_TAX_REFERENCES[slug];
    const q3 = Q3_SECOND_REFERENCES[slug];
    if (q3 && d2.length > 0 && d2.length < 2 && !d2.some((r) => r.url === q3.url)) {
      return [...d2, q3];
    }
    return d2;
  }
  if (EXACT_SLUG_REFERENCES[slug]) {
    const exact = EXACT_SLUG_REFERENCES[slug];
    const q3 = Q3_SECOND_REFERENCES[slug];
    if (q3 && exact.length < 2 && !exact.some((r) => r.url === q3.url)) {
      return [...exact, q3];
    }
    return exact;
  }

  const keptSpecific = (existingRefs || []).filter((r) => r?.url && !isGenericOrBlockedRefUrl(r.url));
  const rules = KEYWORD_RULES[categorySlug] || [];
  const matched: EditorialReference[] = [];
  const seen = new Set(keptSpecific.map((r) => r.url));

  for (const rule of rules) {
    if (rule.pattern.test(slug) && !seen.has(rule.ref.url)) {
      matched.push(rule.ref);
      seen.add(rule.ref.url);
      if (keptSpecific.length + matched.length >= 2) break;
    }
  }

  const combined = [...keptSpecific, ...matched];
  const base = combined.length > 0 ? combined : (CATEGORY_FALLBACK_REF[categorySlug] ? [CATEGORY_FALLBACK_REF[categorySlug]] : existingRefs || []);
  const enriched = applyP2TopicEnrichment(slug, categorySlug, base);
  const q3Primary = Q3_SECOND_REFERENCES[slug];
  if (q3Primary && /pubmed\.ncbi\.nlm\.nih\.gov/.test(q3Primary.url) && !enriched.some((r) => r.url === q3Primary.url)) {
    return [q3Primary, ...enriched].slice(0, 3);
  }
  return enriched.slice(0, 3);
}

/**
 * Sanitizes unqualified verification/accuracy claim words from editorial prose.
 */
export function sanitizeClaimWording(text: string): string {
  if (!text) return text;
  return text
    .replace(/\bindependently verified\b/gi, 'cross-checked')
    .replace(/\bverified\b/gi, 'documented')
    .replace(/\baudited\b/gi, 'reviewed')
    .replace(/\bvalidated\b/gi, 'structured')
    .replace(/\bguaranteed\b/gi, 'estimated')
    .replace(/\baccurately\b/gi, 'consistently')
    .replace(/\baccurate\b/gi, 'consistent')
    .replace(/\bprecise\b/gi, 'exact-formula')
    .replace(/\bNumeriq Editorial Team\b/gi, 'Numeriq')
    .replace(/\bNumeriq Quantitative Validation Desk\b/gi, 'Numeriq');
}

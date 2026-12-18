import type { CalculatorSpec } from '../src/data/calculatorRegistry/types.ts';
import { executeCalculatorSpec } from '../src/engine/runtime.ts';
import { scrubDoubledWords, type RichCalcSeed } from './stage-builder-utils.ts';

interface SubdomainProfile {
  test: RegExp;
  categories?: string[];
  subcategory: string;
  audience: string;
  contextPhrase: string;
  standardNote: string;
  mistakeHint: string;
  tipHint: string;
}

const SUBDOMAIN_PROFILES: SubdomainProfile[] = [
  // FINANCE
  {
    test: /mortgage|heloc|refi|escrow|pmi|fha|va-loan|amortiz|balloon|buydown|home-equity|rent-vs-buy/,
    categories: ['finance'],
    subcategory: 'Residential & Commercial Mortgage Finance',
    audience: 'homebuyers, loan officers, and real estate portfolio analysts',
    contextPhrase: 'comparing lender term sheets, prepayment schedules, or refinance breakeven timelines',
    standardNote: 'Applies standard monthly periodic compounding (r/12) and declining-balance amortization conventions consistent with TILA disclosures.',
    mistakeHint: 'Entering annual property taxes or insurance into monthly payment fields, or mixing nominal APR with effective APY.',
    tipHint: 'Test sensitivity to +50 bps rate shifts and shorter amortization horizons before locking loan terms.',
  },
  {
    test: /bond|duration|convexity|yield|treasury|coupon|credit-spread|fixed-income|macaulay|ytm|zero-coupon|oas/,
    categories: ['finance'],
    subcategory: 'Fixed Income & Bond Analytics',
    audience: 'fixed-income analysts, treasury managers, and bond portfolio builders',
    contextPhrase: 'evaluating interest-rate sensitivity, duration hedging, or yield-to-maturity spreads across maturities',
    standardNote: 'Assumes clean coupon reinvestment at the quoted yield to maturity and standard day-count conventions.',
    mistakeHint: 'Entering semi-annual coupon rates as annual cash flows without aligning compounding frequency.',
    tipHint: 'Combine modified duration with convexity adjustment when projecting price changes for parallel rate moves above 100 bps.',
  },
  {
    test: /option|black-scholes|delta|gamma|theta|vega|rho|put-call|straddle|strangle|iron-condor|implied-vol|futures|forward|swap/,
    categories: ['finance'],
    subcategory: 'Derivatives, Options & Hedging',
    audience: 'options traders, derivatives structurers, and quantitative risk analysts',
    contextPhrase: 'pricing multi-leg payoff bounds, hedging Greek exposures, or checking parity relationships before trade execution',
    standardNote: 'Models continuous risk-free discounting (e^(-rT)) and annualized volatility √T scaling under frictionless pricing assumptions.',
    mistakeHint: 'Supplying expiration time in calendar days rather than annualized trading/calendar years (DTE / 365).',
    tipHint: 'Verify bid-ask liquidity and implied volatility skew across strikes prior to sizing multi-leg delta-neutral spreads.',
  },
  {
    test: /sharpe|sortino|treynor|beta|alpha|capm|var|cvar|kelly|drawdown|efficient-frontier|portfolio|rebalanc|risk-parity|ulcer/,
    categories: ['finance'],
    subcategory: 'Portfolio Risk & Quantitative Asset Allocation',
    audience: 'portfolio managers, quantitative researchers, and systematic investors',
    contextPhrase: 'benchmarking risk-adjusted returns, downside tail risk, or position sizing limits across multi-asset sleeves',
    standardNote: 'Evaluates annualized excess return and variance covariance identities over matching measurement horizons.',
    mistakeHint: 'Comparing daily return volatility against an annual risk-free rate without multiplying standard deviation by √252.',
    tipHint: 'Pair Sortino or CVaR downside metrics with Sharpe ratio when strategies exhibit negatively skewed option-like payoffs.',
  },
  {
    test: /retire|401k|roth|ira|fire|swr|annuity|pension|social-security|rmd|coast|sequence-risk|superannuation/,
    categories: ['finance'],
    subcategory: 'Retirement & Longevity Planning',
    audience: 'retirement savers, financial planners, and household wealth builders',
    contextPhrase: 'sizing sustainable withdrawal rates, tax-deferred contribution paths, and inflation-adjusted nest eggs',
    standardNote: 'Separates nominal compounding from real inflation-adjusted purchasing power using Fisher relation real rates.',
    mistakeHint: 'Forgetting to deflate nominal retirement balances into today’s dollars when planning future living expenses.',
    tipHint: 'Stress-test early-retirement portfolios against adverse sequence-of-returns shocks during the first five withdrawal years.',
  },
  {
    test: /cap-rate|noi|dscr|cash-on-cash|brrrr|1031|rental|reit|real-estate|vacancy|ltv|gross-rent/,
    categories: ['finance'],
    subcategory: 'Real Estate Investment & Underwriting',
    audience: 'property investors, commercial sponsors, and real estate underwriters',
    contextPhrase: 'screening acquisition yields, debt-service coverage ratios, and cash-on-cash leverage effects',
    standardNote: 'Distinguishes property-level unlevered Net Operating Income (NOI) from post-debt levered cash flows.',
    mistakeHint: 'Subtracting mortgage debt service inside NOI or omitting vacancy and capital expenditure reserves.',
    tipHint: 'Underwrite exit cap rates 50–100 bps wider than acquisition cap rates to ensure margin of safety.',
  },
  {
    test: /staking|crypto|defi|impermanent-loss|halving|hashrate|mining|token|apr-apy/,
    categories: ['finance'],
    subcategory: 'Digital Assets & Yield Mechanics',
    audience: 'digital asset analysts, protocol researchers, and treasury operators',
    contextPhrase: 'measuring compounding APY yields, liquidity-pool divergence loss, or validator payback economics',
    standardNote: 'Models deterministic token-denominated reward emission and constant-product AMM invariants.',
    mistakeHint: 'Measuring nominal token staking yield without factoring emission dilution or quote-currency price volatility.',
    tipHint: 'Check whether quoted APR compounds continuously, daily, or per epoch before comparing across venues.',
  },

  // BUSINESS & TAX
  {
    test: /tax|irs|hmrc|vat|gst|hst|fica|payroll|withholding|capital-gains|s-corp|1099|w2|section-179|macrs|amt|estate/,
    categories: ['business-tax'],
    subcategory: 'Taxation, Payroll & Statutory Compliance',
    audience: 'tax planners, small-business owners, controllers, and payroll administrators',
    contextPhrase: 'projecting marginal vs. effective statutory obligations, withholding gaps, or asset depreciation shields',
    standardNote: 'Reflects progressive bracket indexing, statutory wage-base ceilings, and net-vs-gross indirect tax extraction formulas.',
    mistakeHint: 'Applying the top marginal tax bracket across entire gross income instead of marginal bracket slicing.',
    tipHint: 'Reconcile pre-tax retirement or HSA deductions first to test whether adjusted income drops below phase-out cliffs.',
  },
  {
    test: /saas|mrr|arr|ltv|cac|churn|nrr|rule-of-40|burn|runway|cohort|magic-number|payback/,
    categories: ['business-tax'],
    subcategory: 'SaaS Metrics & Venture Finance',
    audience: 'SaaS founders, FP&A leaders, and venture analysts',
    contextPhrase: 'auditing unit-economics health, net dollar retention, and cash runway across growth scenarios',
    standardNote: 'Uses gross-margin-adjusted contribution LTV rather than raw top-line revenue multiples.',
    mistakeHint: 'Computing customer LTV on gross revenue without multiplying by gross margin percentage.',
    tipHint: 'Segment CAC payback and monthly churn separately for SMB and enterprise cohorts to prevent blended distortion.',
  },
  {
    test: /wacc|dcf|ebitda|fcf|dupont|roic|roe|roa|altman|ev-|peg|working-capital|npv|irr|payback|valuation|dilution|equity/,
    categories: ['business-tax', 'finance'],
    subcategory: 'Corporate Valuation & Financial Modeling',
    audience: 'corporate finance analysts, CFOs, M&A advisors, and equity researchers',
    contextPhrase: 'discounting enterprise cash flows, decomposing capital efficiency, or modeling financing dilution',
    standardNote: 'Maintains enterprise-value vs. equity-value consistency across cash flow denominators and cost-of-capital weights.',
    mistakeHint: 'Mixing pre-debt Free Cash Flow to Firm (FCFF) with levered cost of equity instead of after-tax WACC.',
    tipHint: 'Cross-check terminal-value share of total DCF valuation; keep perpetual growth rates below long-run nominal GDP.',
  },
  {
    test: /eoq|inventory|safety-stock|reorder|supply|freight|lead-time|turn|dio|dso|dpo|ccc|lean|oee|takt|kanban/,
    categories: ['business-tax'],
    subcategory: 'Operations, Supply Chain & Inventory Control',
    audience: 'supply-chain planners, procurement managers, and operations directors',
    contextPhrase: 'balancing holding vs. ordering costs, sizing buffer stock against demand variance, and shortening cash conversion cycles',
    standardNote: 'Evaluates classic Harris-Wilson EOQ, service-level Z-factor safety stock, and working-capital turnover days.',
    mistakeHint: 'Using average daily demand without aligning lead-time units (days vs. weeks) inside safety-stock square-root terms.',
    tipHint: 'Track cash conversion cycle components (DIO + DSO − DPO) quarterly to unlock trapped working capital.',
  },
  {
    test: /margin|markup|breakeven|elasticity|roas|cpc|cpm|fba|merchant|commission|pricing|discount|profit|cogs/,
    categories: ['business-tax'],
    subcategory: 'Commercial Pricing, Margin & Unit Economics',
    audience: 'e-commerce operators, product managers, and commercial sales teams',
    contextPhrase: 'setting profitable price floors, comparing gross margin vs. markup, or evaluating marketing ROAS breakevens',
    standardNote: 'Distinguishes profit margin (Profit / Selling Price) cleanly from cost markup (Profit / COGS).',
    mistakeHint: 'Confusing a 50% cost markup with a 50% gross margin (a 50% markup yields a 33.3% gross margin).',
    tipHint: 'Compute breakeven ROAS directly as 1 ÷ Contribution Margin % before scaling paid acquisition budgets.',
  },

  // MATH
  {
    test: /matrix|eigen|determinant|svd|vector|cross|dot|linear|system|cramer|cholesky|lu-|qr-|gram-schmidt|projection|rank/,
    categories: ['math'],
    subcategory: 'Linear Algebra & Matrix Computations',
    audience: 'applied mathematicians, graphics programmers, control engineers, and STEM undergraduates',
    contextPhrase: 'solving linear systems, verifying orthogonality, or computing spectral decompositions and geometric transforms',
    standardNote: 'Evaluates exact determinant, trace, and orthonormal algebraic identities in double-precision arithmetic.',
    mistakeHint: 'Checking near-singular matrices without inspecting determinant magnitude or condition ratio.',
    tipHint: 'Verify matrix invertibility (det ≠ 0) and unit-vector normalization before chaining downstream transforms.',
  },
  {
    test: /prime|modulo|mod|gcd|lcm|totient|crt|chinese|rsa|fermat|diophantine|fibonacci|catalan|partition|collatz|base-/,
    categories: ['math'],
    subcategory: 'Number Theory & Discrete Mathematics',
    audience: 'computer scientists, cryptography students, and competition mathematicians',
    contextPhrase: 'testing modular congruences, integer factorization properties, and recurrence sequence identities',
    standardNote: 'Uses Euclidean GCD/extended-GCD reductions and overflow-guarded modular exponentiation.',
    mistakeHint: 'Expecting modular inverses to exist when modulus m and base a share a common factor greater than 1.',
    tipHint: 'Always verify gcd(a, m) = 1 before applying Fermat/Euler modular inverse reductions.',
  },
  {
    test: /integral|derivative|taylor|maclaurin|series|ode|runge|newton|bisection|simpson|trapezoidal|gradient|laplace|fourier/,
    categories: ['math'],
    subcategory: 'Calculus & Numerical Analysis',
    audience: 'numerical analysts, physics students, and scientific software engineers',
    contextPhrase: 'approximating definite integrals, root convergence rates, or polynomial series truncation bounds',
    standardNote: 'Implements canonical finite-difference, quadrature, and iterative root/ODE stepping schemes.',
    mistakeHint: 'Choosing overly coarse step sizes Δx on oscillatory functions or dividing by zero-slope stationary derivatives.',
    tipHint: 'Halve step size h and compare output delta to verify numerical convergence stability empirically.',
  },
  {
    test: /complex|mobius|euler|polar|roots-of-unity|mandelbrot|quaternion|hyperbolic|trig|logarithm|polynomial|quadratic|cubic/,
    categories: ['math'],
    subcategory: 'Complex Analysis, Algebra & Transcendental Functions',
    audience: 'electrical engineers, mathematicians, and STEM educators',
    contextPhrase: 'mapping Argand-plane vectors, extracting polynomial roots, or evaluating transcendental identities',
    standardNote: 'Applies principal-branch radian trigonometry and exact Cartesian-to-polar modulus/phase conversions.',
    mistakeHint: 'Mixing degree and radian angular arguments when plugging phase values into Euler exponential identities.',
    tipHint: 'Keep phase angles normalized within (−π, π] or [0°, 360°) to avoid branch-cut discontinuities.',
  },

  // STATISTICS & PROBABILITY
  {
    test: /t-test|anova|chi-square|mann-whitney|wilcoxon|kruskal|z-test|p-value|power|sample-size|ab-test|cohen|effect-size|bonferroni/,
    categories: ['statistics-probability'],
    subcategory: 'Hypothesis Testing & Experimental Design',
    audience: 'biostatisticians, product experimentation teams, and academic researchers',
    contextPhrase: 'sizing A/B test sample requirements, computing test statistics, or controlling family-wise false-positive rates',
    standardNote: 'Uses Bessel-corrected (n − 1) variance estimators and two-tailed/one-tailed asymptotic distribution approximations.',
    mistakeHint: 'Peeking at sequential test p-values early or ignoring unequal group variances in two-sample comparisons.',
    tipHint: 'Report standardized effect size and confidence interval width alongside p-values to gauge practical significance.',
  },
  {
    test: /binomial|poisson|normal|gaussian|exponential|weibull|gamma|beta|hypergeometric|chi|student|pareto|lognormal|markov|bayes|dice/,
    categories: ['statistics-probability'],
    subcategory: 'Probability Distributions & Stochastic Modeling',
    audience: 'actuaries, reliability analysts, data scientists, and probability students',
    contextPhrase: 'modeling rare-event counts, waiting-time hazards, or Bayesian posterior likelihood updates',
    standardNote: 'Evaluates exact PMF/PDF/CDF closed forms and log-gamma factorial identities to guard against overflow.',
    mistakeHint: 'Confusing Poisson rate parameter λ per unit interval with mean inter-arrival waiting time 1/λ.',
    tipHint: 'Verify whether your problem asks for exact point mass P(X = k) or cumulative tail probability P(X ≤ k).',
  },
  {
    test: /sigma|cpk|dpmo|control-chart|reliability|mtbf|weibull|survival|kaplan|roc|auc|sensitivity|specificity|kappa|cronbach|entropy/,
    categories: ['statistics-probability'],
    subcategory: 'Quality Engineering, Reliability & Diagnostic Metrics',
    audience: 'Six Sigma black belts, clinical diagnostic evaluators, and ML evaluation engineers',
    contextPhrase: 'auditing manufacturing capability indices, diagnostic confusion-matrix trade-offs, or system reliability',
    standardNote: 'Evaluates standard Six Sigma process capability indices, diagnostic predictive values, and inter-rater agreement.',
    mistakeHint: 'Ignoring disease/class prevalence when interpreting positive predictive value (PPV) from raw sensitivity/specificity.',
    tipHint: 'Inspect Cpk alongside Cp to detect whether process mean drift rather than raw spread is causing defects.',
  },
  {
    test: /regression|correlation|pearson|spearman|r-squared|vif|skew|kurtosis|quartile|iqr|percentile|mean|variance|sd|gini|entropy/,
    categories: ['statistics-probability'],
    subcategory: 'Descriptive Statistics, Regression & Econometrics',
    audience: 'data analysts, economists, and social-science researchers',
    contextPhrase: 'summarizing skewed empirical samples, diagnosing multicollinearity, or fitting least-squares trends',
    standardNote: 'Distinguishes sample estimators (n − 1 denominator) from finite-population parameters (N denominator).',
    mistakeHint: 'Relying on arithmetic mean and standard deviation on heavily skewed income or latency distributions.',
    tipHint: 'Pair IQR/median robust summaries with skewness and kurtosis checks before assuming Gaussian residuals.',
  },

  // GEOMETRY
  {
    test: /tetrahedr|octahedr|dodecahedr|icosahedr|polyhedr|frustum|prism|pyramid|torus|capsule|cylinder|cone|sphere|ellipsoid|wedge/,
    categories: ['geometry'],
    subcategory: '3D Solid Mensuration & Polyhedra',
    audience: 'mechanical engineers, industrial fabricators, packaging designers, and geometry students',
    contextPhrase: 'computing enclosed volumes, sheet cladding surface areas, and tank or hopper fill capacities',
    standardNote: 'Evaluates exact Euclidean solid mensuration identities using double-precision π and exact polyhedral radicals.',
    mistakeHint: 'Substituting diameter for radius or perpendicular slant height for vertical solid altitude.',
    tipHint: 'Verify that every input dimension uses identical linear units so area outputs as unit² and volume as unit³ cleanly.',
  },
  {
    test: /geodesic|haversine|bearing|azimuth|spherical-excess|lat|lon|great-circle/,
    categories: ['geometry'],
    subcategory: 'Geodesy & Spherical Navigation',
    audience: 'GIS developers, aviation/maritime navigators, and RF link planners',
    contextPhrase: 'calculating great-circle distances, compass forward bearings, or spherical triangle excess over curved planetary radii',
    standardNote: 'Uses signed decimal degrees (North/East positive) projected on standard WGS84 mean spherical radius.',
    mistakeHint: 'Entering DMS (degrees-minutes-seconds) directly into decimal-degree fields or omitting minus signs for West/South.',
    tipHint: 'Convert bearing angles modulo 360° when plotting compass azimuths or antenna dish alignments.',
  },
  {
    test: /ellipse|hyperbola|parabola|conic|dihedral|plane|shoelace|polygon|triangle|circle|segment|annulus|spiral|reuleaux|helix/,
    categories: ['geometry'],
    subcategory: 'Planar Curves, Conics & Coordinate Geometry',
    audience: 'CAD drafters, CNC machinists, surveyors, and analytic geometry learners',
    contextPhrase: 'laying out conic tolerances, polygon parcel areas via vertex coordinates, or sheet-metal bend sectors',
    standardNote: 'Applies closed-form conic, trigonometric, and Gauss determinant coordinate identities.',
    mistakeHint: 'Entering polygon vertices out of sequential perimeter order, which causes self-intersecting bowtie areas.',
    tipHint: 'Plot vertex coordinates or chord spans roughly to scale to catch sign flips immediately.',
  },

  // HEALTH & FITNESS
  {
    test: /egfr|creatinine|anion-gap|osmol|meld|qtc|wells|cha2ds2|curb|fena|calcium|glasgow|a1c|homa|bilirubin|map|apgar|clinical|bsa|pediatric/,
    categories: ['health-fitness'],
    subcategory: 'Clinical Scores & Medical Reference Equations',
    audience: 'clinicians, medical trainees, pharmacists, and health informatics teams (educational reference)',
    contextPhrase: 'cross-checking published clinical risk equations, lab correction formulas, and physiological indices',
    standardNote: 'Implements peer-reviewed clinical formulas verbatim; always interpret outputs within full patient clinical context.',
    mistakeHint: 'Mixing US conventional lab units (mg/dL) with SI molar units (mmol/L or µmol/L) without unit conversion.',
    tipHint: 'Verify unit labels beside each lab input field before comparing scores against clinical guideline thresholds.',
  },
  {
    test: /bmr|tdee|calorie|macro|protein|carb|keto|fasting|body-fat|navy|ffmi|bmi|hydration|electrolyte|water|weight/,
    categories: ['health-fitness'],
    subcategory: 'Nutrition, Metabolism & Body Composition',
    audience: 'sports dietitians, fitness coaches, and individuals tracking energy balance',
    contextPhrase: 'setting daily caloric targets, protein floors, hydration replacement, or anthropometric body-fat estimates',
    standardNote: 'Uses validated Mifflin-St Jeor / Katch-McArdle resting expenditure and anthropometric circumference models.',
    mistakeHint: 'Double-counting exercise sessions when both a high activity multiplier and separate workout calories are added.',
    tipHint: 'Reassess caloric maintenance targets every 4–6 weeks using moving-average body weight trends rather than daily fluctuations.',
  },
  {
    test: /1rm|one-rep|wilks|dots|barbell|ftp|vo2|pace|marathon|css|swim|karvonen|heart-rate|met|cycling|running|vo2max/,
    categories: ['health-fitness'],
    subcategory: 'Sports Performance & Strength Conditioning',
    audience: 'endurance coaches, strength athletes, runners, and cyclists',
    contextPhrase: 'calibrating training power/pace zones, estimating 1-rep max loads, or scoring relative strength across weight classes',
    standardNote: 'Implements established sports physiology models (Epley/Brzycki 1RM, Karvonen HRR, Riegel race scaling, Coggan FTP zones).',
    mistakeHint: 'Extrapolating high-rep sets (>12 reps) linearly into 1RM predictions where muscular endurance skews strength ratios.',
    tipHint: 'Anchor training zones to recent field time trials rather than unverified theoretical age-predicted heart-rate caps.',
  },
  {
    test: /pregnan|due-date|ovulation|ivf|gestational|ponderal|sleep|caffeine|creatine|bac|smoking/,
    categories: ['health-fitness'],
    subcategory: 'Preventive Wellness, Chronobiology & Biometrics',
    audience: 'health-conscious individuals, wellness educators, and clinical learners',
    contextPhrase: 'estimating pharmacokinetic clearance curves, circadian sleep cycles, or gestational milestones',
    standardNote: 'Uses standard population pharmacokinetic half-lives, 90-minute ultradian cycles, and clinical dating conventions.',
    mistakeHint: 'Assuming population average drug half-lives apply identically regardless of hepatic, renal, or genetic variance.',
    tipHint: 'Track personal responses consistently over multiple days rather than relying on a single point estimate.',
  },

  // UNIT CONVERTERS
  {
    test: /pressure|torque|force|viscosity|stress|pascal|psi|bar|newton|power|energy|btu|joule|watt|calorie/,
    categories: ['unit-converters'],
    subcategory: 'Mechanical, Fluid & Thermal Unit Metrology',
    audience: 'mechanical engineers, HVAC technicians, lab researchers, and machinists',
    contextPhrase: 'translating engineering spec sheets cleanly between SI metric and US customary/imperial units',
    standardNote: 'Applies exact NIST SP 811 and international legal yard/pound definitions without intermediate rounding.',
    mistakeHint: 'Confusing gauge pressure (psig) with absolute pressure (psia) or confusing lbf (force) with lbm (mass).',
    tipHint: 'Keep at least 4–5 significant digits during intermediate multi-step engineering unit conversions.',
  },
  {
    test: /dbm|dbw|volt|amp|ohm|capacit|induct|rf|antenna|lumen|lux|candela|frequency|ghz|wavelength|baud|bitrate|dpi|ppi|data|storage/,
    categories: ['unit-converters'],
    subcategory: 'Electrical, RF, Optical & Digital Signal Converters',
    audience: 'RF engineers, embedded developers, AV integrators, and network architects',
    contextPhrase: 'converting logarithmic dB/dBm power ratios, display pixel densities, or SI vs. IEC binary storage scales',
    standardNote: 'Strictly distinguishes base-1000 SI prefixes (GB/Mbps) from base-1024 binary IEC prefixes (GiB/MiB).',
    mistakeHint: 'Treating 50-ohm dBm-to-Vrms formulas as valid in 75-ohm coaxial video/CATV systems without impedance adjustment.',
    tipHint: 'Remember +3 dB doubles linear power while +10 dB multiplies linear power by exactly 10×.',
  },
  {
    test: /ppm|mg-m3|molar|concentration|flow|gpm|cfm|lpm|freight|cbm|dim-weight|lumber|board-foot|paper|gsm|tex|denier|cooking|baking|fuel|mpg/,
    categories: ['unit-converters'],
    subcategory: 'Industrial, Scientific & Trade Unit Conversions',
    audience: 'logistics coordinators, chemists, textile buyers, and commercial trades',
    contextPhrase: 'normalizing global trade weights, air/water flow capacities, or material linear densities across borders',
    standardNote: 'Uses published ISO, IATA volumetric divisors, and NIST volumetric/mass equivalence constants.',
    mistakeHint: 'Converting US liquid gallons/ounces as if they equal UK Imperial gallons/fluid ounces (~20% larger).',
    tipHint: 'Verify whether carrier quotes use IATA 6,000 cm³/kg or express courier 5,000 cm³/kg dimensional divisors.',
  },

  // DATE & TIME
  {
    test: /epoch|unix|iso|utc|timezone|dst|leap|julian|sidereal|solar-noon|daylight|lunar|moon/,
    categories: ['date-time'],
    subcategory: 'Chronology, Timekeeping & Astronomical Calendars',
    audience: 'software engineers, astronomers, distributed DevOps teams, and schedulers',
    contextPhrase: 'reconciling UTC timestamps, Gregorian leap rules, or celestial daylight/solar transit timing',
    standardNote: 'Evaluates calendar offsets in UTC / proleptic Gregorian coordinates to avoid local DST 23-hour/25-hour anomalies.',
    mistakeHint: 'Assuming Unix timestamps count milliseconds when standard POSIX seconds are expected (or vice versa, ×1,000).',
    tipHint: 'Store and compute intervals in UTC first, applying local IANA time-zone offsets only at display time.',
  },
  {
    test: /business-days|sla|sprint|workday|shift|payroll-period|billing-cycle|age|anniversary|countdown|deadline/,
    categories: ['date-time'],
    subcategory: 'Business Calendars, Scheduling & Project Timelines',
    audience: 'project managers, HR/operations coordinators, and legal/SLA compliance teams',
    contextPhrase: 'counting net working days, shift rotations, SLA target windows, or milestone anniversaries',
    standardNote: 'Handles calendar month-length variations cleanly while separating weekend exclusions from custom regional holidays.',
    mistakeHint: 'Counting inclusive vs. exclusive start/end boundary dates inconsistently across contract SLAs.',
    tipHint: 'Always document whether bank holidays are excluded manually when estimating cross-border settlement dates.',
  },

  // EDUCATION
  {
    test: /gpa|grade|exam|curve|bell|percentile|sat|act|rubric|weighted|credits|transcript|pass-fail/,
    categories: ['education'],
    subcategory: 'Academic Grading, GPA & Assessment Analytics',
    audience: 'students, academic advisors, registrars, and university instructors',
    contextPhrase: 'modeling cumulative GPA trajectories, final exam score targets, or curved exam distributions',
    standardNote: 'Follows standard credit-hour quality-point weighting and syllabus category percentage summation.',
    mistakeHint: 'Averaging course letter grades equally without weighting each course by its credit hours.',
    tipHint: 'Verify your institution’s exact A+ and plus/minus quality-point scale (4.0 vs 4.33) in the student handbook.',
  },
  {
    test: /reading|wpm|typing|word-count|readability|flesch|spaced-repetition|anki|study|tuition|scholarship|student-ratio|flashcard/,
    categories: ['education'],
    subcategory: 'Learning Efficiency, Literacy & Educational Planning',
    audience: 'educators, technical writers, lifelong learners, and school administrators',
    contextPhrase: 'planning study schedules, benchmarking reading fluency or readability scores, and sizing instructional resources',
    standardNote: 'Implements established readability indices, syllable/word pacing benchmarks, and spaced-interval retention curves.',
    mistakeHint: 'Setting study pace targets based on peak skimming speed rather than sustainable comprehension reading rate.',
    tipHint: 'Include a 15–20% review buffer in exam prep schedules to absorb high-difficulty topics.',
  },

  // SCIENCE
  {
    test: /molar|ph|pka|buffer|henderson|titration|nernst|arrhenius|ideal-gas|stoich|enthalpy|gibbs|osmotic|boyle|charles|raoult|henry/,
    categories: ['science'],
    subcategory: 'Chemistry, Solutions & Chemical Thermodynamics',
    audience: 'chemists, chemical engineers, lab technicians, and AP/university chemistry students',
    contextPhrase: 'preparing buffer solutions, solving equilibrium pH/pKa shifts, or evaluating gas-law state transitions',
    standardNote: 'Applies IUPAC SI constants (R = 8.3144626 J/mol·K), molar concentration balances, and Kelvin absolute temperatures.',
    mistakeHint: 'Entering Celsius directly into ideal-gas or Nernst equations without converting to Kelvin (T_K = °C + 273.15).',
    tipHint: 'Check whether ionic strength or non-ideal gas compressibility becomes significant above ~1 M or high pressures.',
  },
  {
    test: /ohm|watt|capacitor|inductor|rc-|rlc|impedance|resonance|transformer|wheatstone|divider|diode|led|decibel|antenna|skin-depth|faraday/,
    categories: ['science'],
    subcategory: 'Electromagnetism, Circuits & Electronics Physics',
    audience: 'electrical engineers, circuit designers, electronics hobbyists, and physics students',
    contextPhrase: 'sizing passive filter cutoffs, calculating AC reactance/impedance, or verifying power dissipation limits',
    standardNote: 'Uses RMS AC phasor relationships, 2πf angular frequency conversions, and standard CODATA electromagnetic constants.',
    mistakeHint: 'Using peak amplitude instead of RMS voltage inside AC average power calculations (P_rms = V_rms² / R).',
    tipHint: 'Derate resistor and capacitor voltage/wattage ratings by at least 2× above nominal steady-state calculations.',
  },
  {
    test: /velocity|accel|kinetic|momentum|projectile|pendulum|spring|reynolds|bernoulli|drag|mach|buoyancy|carnot|heat-transfer|conduction|stefan/,
    categories: ['science'],
    subcategory: 'Classical Mechanics, Fluid Dynamics & Heat Transfer',
    audience: 'mechanical/aerospace engineers, physicists, and STEM undergraduates',
    contextPhrase: 'analyzing projectile trajectories, laminar-vs-turbulent Reynolds flow regimes, or Carnot thermal limits',
    standardNote: 'Evaluates Newtonian, Bernoulli, Fourier conduction, and Carnot identities in consistent SI units (m, kg, s, K).',
    mistakeHint: 'Applying frictionless/incompressible textbook formulas where supersonic Mach compressibility or high turbulence dominates.',
    tipHint: 'Check dimensionless numbers (Reynolds, Mach, Prandtl) first to confirm which physical regime applies.',
  },
  {
    test: /quantum|photon|planck|de-broglie|snell|lens|doppler|half-life|radioactive|schwarzschild|orbital|kepler|escape-velocity|exoplanet|redshift|astro/,
    categories: ['science'],
    subcategory: 'Optics, Quantum Physics & Astrophysics',
    audience: 'physicists, optical engineers, astronomers, and advanced science students',
    contextPhrase: 'calculating optical refraction/focal conjugates, relativistic Doppler shifts, or planetary orbital mechanics',
    standardNote: 'Uses 2022 CODATA fundamental constants (c, h, G, k_B, e) with double-precision scientific scaling.',
    mistakeHint: 'Forgetting to convert wavelength nanometers (×10⁻⁹ m) or photon eV energy (×1.602×10⁻¹⁹ J) into base SI meters/joules.',
    tipHint: 'Perform quick order-of-magnitude sanity checks on exponents when mixing atomic-scale and astronomical quantities.',
  },

  // HOME & TECH
  {
    test: /solar|battery|ups|lifepo4|generator|inverter|breaker|nec|wire|conduit|watt|kwh|btu|hvac|sauna|heat-pump|insulation|r-value|u-value/,
    categories: ['home-tech'],
    subcategory: 'Home Energy, Solar Power & Electrical Systems',
    audience: 'homeowners, solar DIYers, electricians, and HVAC estimators',
    contextPhrase: 'sizing backup LiFePO4 battery banks, 240V breaker loads, heat-loss envelopes, or solar recharge windows',
    standardNote: 'Incorporates NEC 125% continuous-load safety factors, inverter conversion efficiency, and DOE climate thermal conventions.',
    mistakeHint: 'Calculating battery runtime from raw nameplate Wh without deducting inverter idle draw and depth-of-discharge limits.',
    tipHint: 'Size electrical circuits and backup generators with 20–25% startup surge headroom over steady running watts.',
  },
  {
    test: /subnet|cidr|ipv6|raid|bandwidth|throughput|tcp|cloud|s3|password|entropy|poe|zigbee|router|cpu|display|ppi|monitor/,
    categories: ['home-tech'],
    subcategory: 'Networking, Infrastructure & Computing Hardware',
    audience: 'network engineers, homelab builders, sysadmins, and hardware enthusiasts',
    contextPhrase: 'allocating IPv4/IPv6 CIDR masks, planning RAID fault-tolerant capacity, or checking display HiDPI scaling',
    standardNote: 'Follows IETF RFC 4632 CIDR bitmasking, Shannon entropy bits, and exact decimal-vs-binary capacity ratios.',
    mistakeHint: 'Confusing vendor decimal TB drives (10¹² bytes) with OS binary TiB formatted space (~9.1% smaller).',
    tipHint: 'Account for ZFS/RAID parity and metadata overhead (~10–25%) before committing production storage pools.',
  },
  {
    test: /speaker|subwoofer|spl|turntable|tonearm|audio|cinema|projector|anamorphic|prores|timelapse|astro|macro|camera|lens/,
    categories: ['home-tech'],
    subcategory: 'Audio Acoustics, Cinema & Photography Engineering',
    audience: 'audiophiles, cinematographers, home-theater builders, and photographers',
    contextPhrase: 'tuning subwoofer enclosures, verifying NPF star-trail shutter limits, or planning cinema card storage',
    standardNote: 'Applies acoustic inverse-square SPL physics, optical thin-lens macro magnification, and NPF astrophotography rules.',
    mistakeHint: 'Using gross external cabinet dimensions instead of net internal airspace after subtracting MDF wall and driver displacement.',
    tipHint: 'Test listening-room SPL and projector throw geometry on paper before drilling mounts or cutting enclosure panels.',
  },
  {
    test: /3d-print|stepper|laser|kerf|lathe|spindle|sheet-metal|bend|k-factor|cnc|epoxy|candle|kiln|ceramic|concrete|paint|tile|roof|stair|lumber/,
    categories: ['home-tech'],
    subcategory: 'Maker Fabrication, Workshop & Construction Trades',
    audience: 'machinists, woodworkers, 3D-printer makers, ceramicists, and DIY builders',
    contextPhrase: 'compensating laser kerf/sheet-metal bend allowance, sizing resin pours, or figuring shop RPM speeds',
    standardNote: 'Uses standard workshop K-factor bend allowances, surface-footage cutting formulas, and practical material waste factors.',
    mistakeHint: 'Using bare nominal caliper thickness without subtracting measured laser beam kerf on press-fit joints.',
    tipHint: 'Cut a quick scrap test coupon on the exact stock sheet before batch-running full fabrication jobs.',
  },
  {
    test: /coffee|espresso|sourdough|bakers|sous-vide|beer|homebrew|abv|garden|compost|drip|irrigation|varroa|beekeeping|aquaponics|pool|aquarium/,
    categories: ['home-tech'],
    subcategory: 'Culinary Craft, Homesteading & Gardening Science',
    audience: 'specialty bakers, homebrewers, gardeners, beekeepers, and homesteaders',
    contextPhrase: 'balancing sourdough baker’s percentages, brewing gravity ABV, compost C:N ratios, or drip zone runtimes',
    standardNote: 'Implements precision baker’s percentage mass ratios, ASBC/hydrometer gravity equations, and horticultural water rates.',
    mistakeHint: 'Ignoring the flour and water contributed by 100%-hydration sourdough starter when computing final dough hydration.',
    tipHint: 'Weigh dry ingredients and water in grams rather than volume cups for repeatable fermentation and extraction results.',
  },
];

const CATEGORY_FALLBACK_PROFILE: Record<string, Omit<SubdomainProfile, 'test'>> = {
  finance: {
    subcategory: 'Financial & Investment Modeling',
    audience: 'individual investors, financial planners, and capital analysts',
    contextPhrase: 'evaluating return projections, financing costs, or liquidity trade-offs',
    standardNote: 'Evaluates standardized compounding, cash-flow discounting, and financial ratio conventions.',
    mistakeHint: 'Mixing monthly vs. annual compounding rates or ignoring inflation and fee drag.',
    tipHint: 'Compare pessimistic, base, and optimistic rate assumptions side by side before committing capital.',
  },
  'business-tax': {
    subcategory: 'Business Operations & Tax Analytics',
    audience: 'founders, finance controllers, accountants, and operations managers',
    contextPhrase: 'auditing operating margins, tax liabilities, or commercial breakeven thresholds',
    standardNote: 'Follows standard accrual accounting identities and statutory bracket/rate structures.',
    mistakeHint: 'Conflating gross revenue margin with net operating profit or omitting variable overhead fees.',
    tipHint: 'Update baseline cost and tax-year rate inputs quarterly to keep decision models current.',
  },
  math: {
    subcategory: 'Applied Mathematics & Computation',
    audience: 'students, educators, software engineers, and quantitative researchers',
    contextPhrase: 'verifying closed-form solutions, iterative convergence, or algebraic transformations',
    standardNote: 'Executes deterministic IEEE 754 double-precision math with domain singularity guards.',
    mistakeHint: 'Supplying angles in degrees where radian arguments apply or violating domain constraints.',
    tipHint: 'Check boundary values (0, 1, or negative inputs) to verify analytical behavior across regions.',
  },
  'statistics-probability': {
    subcategory: 'Probability & Statistical Analysis',
    audience: 'data analysts, researchers, quality engineers, and STEM students',
    contextPhrase: 'quantifying uncertainty bounds, empirical dispersion, or event probabilities',
    standardNote: 'Follows NIST/SEMATECH statistical definitions and finite-sample degree-of-freedom adjustments.',
    mistakeHint: 'Confusing sample estimators with population statistics or misinterpreting confidence levels.',
    tipHint: 'Inspect sample size and underlying distribution assumptions alongside point estimates.',
  },
  geometry: {
    subcategory: 'Spatial Geometry & Mensuration',
    audience: 'engineers, architects, drafters, fabricators, and math learners',
    contextPhrase: 'determining exact planar areas, solid capacities, or coordinate distances',
    standardNote: 'Evaluates exact Euclidean and spherical geometric theorems in uniform units.',
    mistakeHint: 'Mixing metric and imperial lengths or entering diameters instead of radii.',
    tipHint: 'Verify dimensional scaling (k for length, k² for area, k³ for volume) as a fast sanity check.',
  },
  'health-fitness': {
    subcategory: 'Health, Clinical & Fitness Metrics',
    audience: 'athletes, wellness trackers, clinicians, and health educators',
    contextPhrase: 'tracking physiological baselines, nutrition targets, or published clinical scoring tools',
    standardNote: 'Implements published medical and exercise-science equations strictly for educational reference.',
    mistakeHint: 'Mixing metric (kg, cm) and imperial (lb, in) units or misapplying clinical lab unit scales.',
    tipHint: 'Use consistent measurement conditions over multi-week intervals when tracking progress.',
  },
  'unit-converters': {
    subcategory: 'Precision Unit & Measurement Metrology',
    audience: 'engineers, scientists, logistics planners, and international buyers',
    contextPhrase: 'converting technical specifications across metric, imperial, and industry-specific scales',
    standardNote: 'Applies exact international NIST/BIPM legal conversion factors without lossy rounding.',
    mistakeHint: 'Confusing US customary gallons/tons with UK Imperial or metric equivalents.',
    tipHint: 'Carry extra decimal precision through multi-step conversions and round only the final engineering value.',
  },
  'date-time': {
    subcategory: 'Date, Time & Calendar Arithmetic',
    audience: 'project coordinators, developers, operations planners, and schedulers',
    contextPhrase: 'calculating date intervals, working-day schedules, or time-zone conversions',
    standardNote: 'Normalizes date computations to UTC proleptic Gregorian boundaries to eliminate DST drift.',
    mistakeHint: 'Treating inclusive day spans inconsistently or forgetting leap-year February 29 dates.',
    tipHint: 'Confirm regional holiday calendars separately when calculating binding business-day SLAs.',
  },
  education: {
    subcategory: 'Academic Planning & Assessment',
    audience: 'students, teachers, academic advisors, and school planners',
    contextPhrase: 'projecting weighted grades, study pacing, or institutional assessment metrics',
    standardNote: 'Uses standard syllabus percentage weighting and credit-hour quality-point averages.',
    mistakeHint: 'Weighting uneven-credit courses equally or omitting lowest-drop syllabus rules.',
    tipHint: 'Keep your course syllabus weighting breakdown handy before modeling final exam targets.',
  },
  science: {
    subcategory: 'Physics, Chemistry & Natural Sciences',
    audience: 'scientists, engineers, lab technicians, and university STEM students',
    contextPhrase: 'solving physical state equations, chemical equilibria, or engineering balances',
    standardNote: 'Uses 2022 CODATA fundamental constants and IUPAC SI unit conventions.',
    mistakeHint: 'Forgetting to convert °C to Kelvin or leaving millimeter/milligram prefixes unscaled.',
    tipHint: 'Check physical unit cancellation across numerator and denominator variables before trusting outputs.',
  },
  'home-tech': {
    subcategory: 'Home Systems, Craft & Technology Engineering',
    audience: 'homeowners, makers, technicians, and practical hobbyists',
    contextPhrase: 'sizing residential systems, workshop fabrication specs, or household project materials',
    standardNote: 'Combines physical/electrical sizing principles with realistic field efficiency and waste margins.',
    mistakeHint: 'Omitting real-world efficiency losses, kerf/waste allowances, or unit conversions between specs.',
    tipHint: 'Add a practical 10–15% safety margin when ordering raw materials or sizing electrical/HVAC hardware.',
  },
};

function hashSlug(slug: string): number {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickProfile(spec: CalculatorSpec): Omit<SubdomainProfile, 'test'> {
  const haystack = `${spec.slug} ${spec.title} ${spec.formulaDisplay || ''}`.toLowerCase();
  for (const p of SUBDOMAIN_PROFILES) {
    if (p.categories && !p.categories.includes(spec.category)) continue;
    if (p.test.test(haystack)) return p;
  }
  for (const p of SUBDOMAIN_PROFILES) {
    if (p.test.test(haystack)) return p;
  }
  return CATEGORY_FALLBACK_PROFILE[spec.category] || CATEGORY_FALLBACK_PROFILE.math;
}

export function synthesizeSeedsForStage(specs: CalculatorSpec[]): RichCalcSeed[] {
  const usedShortDescs = new Set<string>();

  return specs.map((spec) => {
    const profile = pickProfile(spec);
    const cleanTitle = scrubDoubledWords(spec.title);
    const topicCore = cleanTitle
      .replace(/\s+(Calculator|Converter|Estimator|Solver|Analyzer|Planner|Tool)$/i, '')
      .trim();
    const formula = spec.formulaDisplay || 'Analytical Closed-Form Equation';
    const h = hashSlug(spec.slug);

    const defaults: Record<string, unknown> = {};
    for (const inp of spec.inputs) defaults[inp.id] = inp.defaultValue;
    const exec = executeCalculatorSpec(spec, defaults);
    if (exec.error || exec.isError) {
      throw new Error(`Narrative synthesis failed default execution on ${spec.slug}: ${exec.error}`);
    }

    const pVal = String(exec.primaryValue ?? exec.primaryOutput ?? '0');
    const pUnit = exec.primaryUnit ? ` ${exec.primaryUnit}` : '';
    const pLabel = exec.primaryLabel || 'Primary Result';
    const secOutputs = (exec.secondaryOutputs || []).slice(0, 2);
    const secText = secOutputs.length > 0 ? secOutputs.map((s) => s.label).join(' and ') : 'supporting diagnostics';

    const inputNames = spec.inputs.map((i) => i.label.replace(/\s*\([^)]*\)/g, '').trim());
    const topInputs = inputNames.slice(0, 3).join(', ');
    const leadInput = spec.inputs[0]?.label || 'primary input';

    // Rotate varied natural phrasing across calculators so introductions and descriptions never read mechanically identical
    const purposeTemplates = [
      `calculates ${topicCore.toLowerCase()} (${pLabel.toLowerCase()}) alongside ${secText.toLowerCase()} from ${topInputs || 'your entered parameters'}`,
      `evaluates ${topicCore.toLowerCase()} using ${formula} to report ${pLabel.toLowerCase()} and ${secText.toLowerCase()}`,
      `models ${topicCore.toLowerCase()} outcomes across ${spec.inputs.length} validated parameters (${topInputs}) with real-time ${pLabel.toLowerCase()} feedback`,
      `quantifies ${topicCore.toLowerCase()} directly from ${topInputs || 'domain inputs'} and breaks down ${secText.toLowerCase()}`,
      `solves for ${pLabel.toLowerCase()} in ${topicCore.toLowerCase()} scenarios while tracking ${secText.toLowerCase()}`,
    ];
    const purpose = scrubDoubledWords(purposeTemplates[h % purposeTemplates.length]);

    const whenTemplates = [
      `when ${profile.contextPhrase} around ${leadInput.toLowerCase()}`,
      `whenever you need fast sensitivity checks on ${leadInput.toLowerCase()} while ${profile.contextPhrase}`,
      `prior to finalizing specifications or budgets while ${profile.contextPhrase}`,
      `during scenario analysis when comparing alternatives sensitive to ${topInputs.toLowerCase()}`,
    ];
    const whenUseful = scrubDoubledWords(whenTemplates[(h >>> 3) % whenTemplates.length]);

    const methodTemplates = [
      `Evaluates ${formula} across ${spec.inputs.length} domain-checked fields (${inputNames.join('; ')}) in IEEE 754 double precision`,
      `Applies ${formula} directly to ${topInputs} with automated zero-divisor guards and domain clamping before formatting ${pLabel.toLowerCase()}`,
      `Computes ${pLabel.toLowerCase()} via ${formula}, cross-deriving ${secText.toLowerCase()} synchronously from ${spec.inputs.length} validated inputs`,
    ];
    const methodDetail = scrubDoubledWords(methodTemplates[(h >>> 5) % methodTemplates.length]);

    const shortDescTemplates = [
      `Calculate ${topicCore} (${pLabel}) and ${secText} from ${topInputs} using ${formula}.`,
      `Interactive ${cleanTitle}: evaluate ${formula} with validated inputs for ${topInputs} to get ${pLabel} (${pVal}${pUnit}).`,
      `Compute ${topicCore.toLowerCase()} metrics—including ${pLabel.toLowerCase()} and ${secText.toLowerCase()}—using ${formula}.`,
    ];
    let shortDesc = scrubDoubledWords(shortDescTemplates[(h >>> 7) % shortDescTemplates.length]);
    if (usedShortDescs.has(shortDesc)) {
      shortDesc = scrubDoubledWords(`${cleanTitle}: ${purpose.charAt(0).toUpperCase() + purpose.slice(1)}.`);
    }
    usedShortDescs.add(shortDesc);

    const boundedInputs = spec.inputs
      .filter((i) => typeof i.min === 'number' || typeof i.max === 'number')
      .slice(0, 2)
      .map((i) => `${i.label.replace(/\s*\([^)]*\)/g, '').trim()} (${i.min ?? '−∞'} to ${i.max ?? '+∞'})`)
      .join(' and ');

    const assumptions = [
      profile.standardNote,
      boundedInputs
        ? `Validates numerical inputs within operational bounds including ${boundedInputs} with finite-domain and zero-divisor protection.`
        : `Enforces finite-domain bounds and zero-divisor protection across all ${spec.inputs.length} parameters.`,
    ];

    const mistake = scrubDoubledWords(
      `${profile.mistakeHint} Check units on ${leadInput} before interpreting ${pLabel}.`
    );
    const tip = scrubDoubledWords(
      `${profile.tipHint} Adjust ${leadInput.toLowerCase()} incrementally to see how ${pLabel.toLowerCase()} responds.`
    );

    const extraFaqQ = scrubDoubledWords(`How do ${topInputs} affect the ${topicCore} result?`);
    const extraFaqA = scrubDoubledWords(
      `All ${spec.inputs.length} inputs feed directly into ${formula}. Under baseline defaults (${spec.inputs
        .slice(0, 3)
        .map((i) => `${i.label.replace(/\s*\([^)]*\)/g, '').trim()} = ${i.defaultValue}`)
        .join(', ')}), ${pLabel} resolves to ${pVal}${pUnit}. ${profile.tipHint}`
    );

    return {
      slug: spec.slug,
      name: cleanTitle,
      category: spec.category,
      subcategory: profile.subcategory,
      shortDesc,
      formulaDisplay: formula,
      inputs: spec.inputs,
      calculate: spec.calculate,
      purpose,
      audience: profile.audience,
      whenUseful,
      methodDetail,
      assumptions,
      mistake,
      tip,
      extraFaqQ,
      extraFaqA,
    };
  });
}

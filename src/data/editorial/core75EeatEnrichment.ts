import type { EditorialEEAT, EditorialReference, EditorialSection } from '../calculatorEditorial.ts';
import { EXACT_SLUG_REFERENCES, resolveSpecificReferences, sanitizeClaimWording } from './verifiedFormulaReferences.ts';
import relatedSlugsRaw from './relatedSlugsCompleted.json';
import slugCategoryMapRaw from '../catalog/slugCategoryMap.json';

const COMPLETED_CATEGORIES = new Set([
  'finance',
  'math',
  'statistics-probability',
  'health-fitness',
  'unit-converters',
  'business-tax',
  'home-tech',
  'science',
  'geometry',
]);
const relatedSlugsMap = relatedSlugsRaw as Record<string, string[]>;
const slugCategoryMap = slugCategoryMapRaw as Record<string, string>;

interface DomainEeatTemplate {
  references: EditorialReference[];
  eeat: EditorialEEAT;
}

const DOMAIN_EEAT: Record<string, DomainEeatTemplate> = {
  finance: {
    references: [
      {
        name: 'Consumer Financial Protection Bureau (CFPB) Credit & Mortgage Guidance',
        organization: 'U.S. Consumer Financial Protection Bureau',
        url: 'https://www.consumerfinance.gov/',
        effectiveDate: '2026 Active Regulation Z',
        note: 'Standardized APR, amortization, and consumer debt disclosure formulas under TILA.',
      },
      {
        name: 'Investor.gov Financial Planning & Compound Interest Benchmarks',
        organization: 'U.S. Securities and Exchange Commission (SEC)',
        url: 'https://www.investor.gov/',
        effectiveDate: 'Check source for current edition',
        note: 'Compound return modeling, inflation erosion, and retirement withdrawal principles.',
      },
    ],
    eeat: {
      authorRole: 'Numeriq content publisher',
      reviewerRole: 'Not independently reviewed',
      methodology: 'Evaluates standard declining-balance amortization, geometric compounding, and net yield formulas in 64-bit IEEE 754 floating-point precision.',
      lastVerifiedDate: 'Not independently verified',
      taxOrRegulationYear: 'Check the linked source for the applicable jurisdiction, year, and current edition',
      limitations: [
        'Assumes constant periodic interest rates and on-time scheduled payments unless extra prepayments are explicitly modeled.',
        'Lender underwriting fees, credit-score pricing adjustments, and local property tax millage rates vary individually.',
      ],
      nonAdviceDisclaimer: 'Educational financial modeling tool only; confirm binding loan disclosures or investment strategies with a licensed CFP or lender.',
    },
  },
  'business-tax': {
    references: [
      {
        name: 'IRS Revenue Procedure 2025-32 — 2026 Federal Tax Inflation Adjustments',
        organization: 'Internal Revenue Service (IRS)',
        url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf',
        effectiveDate: 'Tax year 2026; recheck for each tax year',
        note: 'Official 2026 inflation-adjusted federal tax amounts, including standard deductions. Payroll-tax wage bases and withholding calculations require their own current IRS or Social Security Administration references.'
      },
      {
        name: 'UK HMRC & International VAT / Payroll Rate Guidance',
        organization: 'HM Revenue & Customs / Gov.uk',
        url: 'https://www.gov.uk/vat-rates',
        effectiveDate: 'Check the official source for the applicable fiscal year',
        note: 'Standard VAT extraction/addition conventions and statutory payroll contribution guidance.',
      },
    ],
    eeat: {
      authorRole: 'Numeriq content publisher',
      reviewerRole: 'Not independently reviewed',
      methodology: 'Implements progressive statutory marginal bracket lookups, payroll wage-base caps, and gross-margin accounting identities cleanly in browser memory.',
      lastVerifiedDate: 'Not independently verified',
      taxOrRegulationYear: 'Check the linked source for the applicable jurisdiction, year, and current edition',
      limitations: [
        'Illustrative estimates exclude itemized deductions, state-specific surtaxes, or custom local municipal sales/VAT exemptions unless entered.',
        'Always reconcile final tax filings against official national tax authority forms or CPA worksheets.',
      ],
      nonAdviceDisclaimer: 'Educational tax and margin illustration only; not formal tax, payroll, or legal accounting advice.',
    },
  },
  math: {
    references: [
      {
        name: 'NIST Digital Library of Mathematical Functions (DLMF)',
        organization: 'National Institute of Standards and Technology',
        url: 'https://dlmf.nist.gov/',
        effectiveDate: 'Check source for current edition',
        note: 'Canonical definitions for algebraic roots, exponents, logarithms, and trigonometric functions.',
      },
      {
        name: 'IEEE 754 Floating-Point Arithmetic Standard',
        organization: 'IEEE Standards Association',
        url: 'https://standards.ieee.org/',
        effectiveDate: 'IEEE 754-2019',
        note: 'Double-precision binary floating-point rounding and overflow behavior.',
      },
    ],
    eeat: {
      authorRole: 'Numeriq content publisher',
      reviewerRole: 'Not independently reviewed',
      methodology: 'Executes closed-form algebraic, logarithmic, proportional, and percentage equations directly in IEEE 754 double precision.',
      lastVerifiedDate: 'Not independently verified',
      taxOrRegulationYear: 'Check the linked source for the applicable jurisdiction, year, and current edition',
      limitations: [
        'Floating-point representation provides ~15–17 significant decimal digits; extreme magnitudes (>10^15) may show standard rounding noise.',
        'Real-valued domains guard against zero divisors and negative-base fractional/logarithmic singularities.',
      ],
      nonAdviceDisclaimer: 'Analytical math computation reference; verify mission-critical engineering tolerances independently.',
    },
  },
  'statistics-probability': {
    references: [
      {
        name: 'NIST/SEMATECH e-Handbook of Statistical Methods',
        organization: 'National Institute of Standards and Technology',
        url: 'https://www.itl.nist.gov/div898/handbook/',
        effectiveDate: 'Check source for current edition',
        note: 'Standardized formulas for sample/population variance, Z-scores, confidence intervals, and combinatorics.',
      },
    ],
    eeat: {
      authorRole: 'Numeriq content publisher',
      reviewerRole: 'Not independently reviewed',
      methodology: 'Applies exact combinatorial identities, Bessel-corrected (n − 1) sample variance, and normal CDF/quantile approximations.',
      lastVerifiedDate: 'Not independently verified',
      taxOrRegulationYear: 'Check the linked source for the applicable jurisdiction, year, and current edition',
      limitations: [
        'Parametric intervals assume random independent sampling and approximate normality where noted.',
        'Large combinatorial factorials evaluate using log-gamma / multiplicative reduction to prevent integer overflow.',
      ],
      nonAdviceDisclaimer: 'Statistical educational reference; consult a biostatistician or data scientist for regulated clinical trials.',
    },
  },
  geometry: {
    references: [
      {
        name: 'Wolfram MathWorld Euclidean Geometry & Mensuration Reference',
        organization: 'Wolfram Research',
        url: 'https://mathworld.wolfram.com/topics/Geometry.html',
        effectiveDate: 'Check source for current edition',
        note: 'Exact Euclidean area, perimeter, surface area, and solid volume equations.',
      },
    ],
    eeat: {
      authorRole: 'Numeriq content publisher',
      reviewerRole: 'Not independently reviewed',
      methodology: 'Evaluates closed-form 2D planar and 3D solid mensuration formulas using Math.PI double precision.',
      lastVerifiedDate: 'Not independently verified',
      taxOrRegulationYear: 'Check the linked source for the applicable jurisdiction, year, and current edition',
      limitations: [
        'Assumes idealized flat Euclidean shapes and uniform thickness/wall geometry.',
        'Inputs must share identical linear units (e.g., all meters or all inches) prior to calculation.',
      ],
      nonAdviceDisclaimer: 'Geometric estimation reference; structural fabrication requires drawings reviewed by a qualified engineer.',
    },
  },
  'health-fitness': {
    references: [
      {
        name: 'CDC Healthy Weight, BMI & Physical Activity Guidelines',
        organization: 'U.S. Centers for Disease Control and Prevention',
        url: 'https://www.cdc.gov/healthyweight/',
        effectiveDate: 'Check source for current guidance',
        note: 'Adult BMI classification thresholds, body composition context, and cardiovascular activity standards.',
      },
      {
        name: 'WHO Obesity, Nutrition & Maternal Health Standards',
        organization: 'World Health Organization (WHO)',
        url: 'https://www.who.int/health-topics/obesity',
        effectiveDate: 'Check source for current guidance',
        note: 'International BMI categories, daily metabolic benchmarks, and clinical screening caveats.',
      },
    ],
    eeat: {
      authorRole: 'Numeriq content publisher',
      reviewerRole: 'Not independently reviewed',
      methodology: 'Implements published clinical equations (Quetelet BMI, Mifflin-St Jeor BMR, US Navy body fat, Tanaka/Karvonen HR, Naegele gestational dating).',
      lastVerifiedDate: 'Not independently verified',
      taxOrRegulationYear: 'Check the linked source for the applicable jurisdiction, year, and current edition',
      limitations: [
        'Population formulas cannot directly separate lean skeletal muscle from visceral adipose tissue or account for individual metabolic conditions.',
        'Gestational and ovulation estimates assume regular cycles unless adjusted clinically by ultrasound.',
      ],
      nonAdviceDisclaimer: 'Health and wellness educational calculator for general information only; outputs do not replace medical advice or care from a licensed physician (MD) or registered dietitian.',
    },
  },
  'unit-converters': {
    references: [
      {
        name: 'NIST Handbook 44 & SI Unit Conversion Factors',
        organization: 'National Institute of Standards and Technology',
        url: 'https://www.nist.gov/pml/owm/metric-si/unit-conversion',
        effectiveDate: 'Check source for current edition',
        note: 'Exact international definitions (1 inch = 25.4 mm, 1 lb = 0.45359237 kg, IEC vs SI binary prefixes).',
      },
    ],
    eeat: {
      authorRole: 'Numeriq content publisher',
      reviewerRole: 'Not independently reviewed',
      methodology: 'Applies exact legal SI and International Yard/Pound conversion constants without intermediate rounding loss.',
      lastVerifiedDate: 'Not independently verified',
      taxOrRegulationYear: 'Check the linked source for the applicable jurisdiction, year, and current edition',
      limitations: [
        'Culinary volume conversions depend on ingredient density when converting volume to weight; US vs UK Imperial pints/gallons differ.',
        'Data storage distinguishes decimal SI (1000^n) from binary IEC (1024^n) units explicitly.',
      ],
      nonAdviceDisclaimer: 'Metrology reference utility; confirm legal trade or aviation unit specifications against local standards.',
    },
  },
  'date-time': {
    references: [
      {
        name: 'ISO 8601 Date and Time Interchange Standard',
        organization: 'International Organization for Standardization (ISO)',
        url: 'https://www.iso.org/iso-8601-date-and-time-format.html',
        effectiveDate: 'ISO 8601-1:2019',
        note: 'Proleptic Gregorian calendar arithmetic, leap-year divisibility rules, and UTC offset handling.',
      },
    ],
    eeat: {
      authorRole: 'Numeriq content publisher',
      reviewerRole: 'Not independently reviewed',
      methodology: 'Evaluates UTC-normalized date timestamps to avoid local Daylight Saving Time 23-hour/25-hour day skew.',
      lastVerifiedDate: 'Not independently verified',
      taxOrRegulationYear: 'Check the linked source for the applicable jurisdiction, year, and current edition',
      limitations: [
        'Business-day counts exclude weekends by default and do not automatically remove regional public bank holidays unless specified.',
        'Cross-timezone scheduling should double-check seasonal DST transition dates in both jurisdictions.',
      ],
      nonAdviceDisclaimer: 'Chronological planning calculator; verify statutory legal filing deadlines with local court or regulatory calendars.',
    },
  },
  education: {
    references: [
      {
        name: 'College Board & Institutional 4.0 GPA Credit-Hour Standards',
        organization: 'College Board / U.S. Higher Education Conventions',
        url: 'https://bigfuture.collegeboard.org/',
        effectiveDate: '2026 Academic Year',
        note: 'Standardized credit-weighted quality point averaging and syllabus exam weighting conventions.',
      },
    ],
    eeat: {
      authorRole: 'Numeriq content publisher',
      reviewerRole: 'Not independently reviewed',
      methodology: 'Computes exact credit-weighted quality-point averages, syllabus target exam scores, and WPM reading/text metrics.',
      lastVerifiedDate: 'Not independently verified',
      taxOrRegulationYear: 'Check the linked source for the applicable jurisdiction, year, and current edition',
      limitations: [
        'Universities and high schools vary on A+ weighting (4.0 vs 4.3), plus/minus increments, and AP/IB honors boosts.',
        'Minimum passing thresholds and final grade rounding rules follow your instructor’s published syllabus.',
      ],
      nonAdviceDisclaimer: 'Academic planning aid only; consult your school registrar or course syllabus for official transcript calculations.',
    },
  },
  science: {
    references: [
      {
        name: 'CODATA Internationally Recommended Values of Fundamental Physical Constants',
        organization: 'NIST / Committee on Data (CODATA)',
        url: 'https://physics.nist.gov/cuu/Constants/',
        effectiveDate: 'Use the latest CODATA adjustment published by NIST',
        note: 'Standard physical constants, SI unit derivations, molarity, pH, and classical mechanics relations.',
      },
    ],
    eeat: {
      authorRole: 'Numeriq content publisher',
      reviewerRole: 'Not independently reviewed',
      methodology: 'Implements classical Newtonian mechanics, Ohm’s law, IUPAC pH = −log₁₀[H⁺], and molar concentration stoichiometry cleanly in SI units.',
      lastVerifiedDate: 'Not independently verified',
      taxOrRegulationYear: 'Check the linked source for the applicable jurisdiction, year, and current edition',
      limitations: [
        'Idealized laboratory conditions assumed (ideal dilute solutions for pH, zero air drag for basic kinematics, linear ohmic resistance).',
        'High ionic strength solutions require activity coefficients rather than raw molar concentration.',
      ],
      nonAdviceDisclaimer: 'Scientific educational tool; verify hazardous chemical dilutions or high-voltage circuit designs under qualified supervision.',
    },
  },
  'home-tech': {
    references: [
      {
        name: 'U.S. Department of Energy (DOE) Solar & Appliance Energy Guidance',
        organization: 'U.S. Department of Energy (Energy.gov)',
        url: 'https://www.energy.gov/energysaver/energy-saver',
        effectiveDate: 'Check source for current edition',
        note: 'Appliance kilowatt-hour consumption, PV array sizing factors, and residential energy cost methodology.',
      },
      {
        name: 'IETF RFC 4632 Classless Inter-Domain Routing (CIDR)',
        organization: 'Internet Engineering Task Force (IETF)',
        url: 'https://datatracker.ietf.org/doc/html/rfc4632',
        effectiveDate: 'Active Standard',
        note: 'IPv4 subnet mask bitmasking, network/broadcast address boundaries, and usable host calculations.',
      },
    ],
    eeat: {
      authorRole: 'Numeriq content publisher',
      reviewerRole: 'Not independently reviewed',
      methodology: 'Evaluates residential volumetric/material estimates, kWh utility cost identities, solar PV output assumptions, and 32-bit IPv4 bitwise CIDR math.',
      lastVerifiedDate: 'Not independently verified',
      taxOrRegulationYear: 'Check the linked source for the applicable jurisdiction, year, and current edition',
      limitations: [
        'Concrete and paint estimates include basic waste factors; uneven slabs, porous surfaces, or irregular openings require extra buffer.',
        'Solar savings depend on local net-metering tariffs, roof shading, and seasonal utility rate tiers.',
      ],
      nonAdviceDisclaimer: 'Preliminary project and network planning calculator; confirm structural, electrical, or solar permits with licensed contractors.',
    },
  },
};

const SLUG_SPECIFIC_REFS: Record<string, EditorialReference[]> = {
  '401k-calculator': [
    {
      name: 'IRS 401(k) and Profit-Sharing Plan Contribution Limits — 2026',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits',
      effectiveDate: '2026 limits; recheck annually and confirm plan-specific terms',
      note: 'IRS-published 2026 elective deferral limit ($24,500), age-50 catch-up limit ($8,000), and age-60–63 higher catch-up limit ($11,250). Individual plan terms may impose lower limits.'
    },
  ],
  'mortgage-calculator': [
    {
      name: 'CFPB Mortgage Loan Estimate & TILA-RESPA Integrated Disclosures',
      organization: 'U.S. Consumer Financial Protection Bureau',
      url: 'https://www.consumerfinance.gov/owning-a-home/',
      effectiveDate: 'Check source for current guidance',
      note: 'Amortization of Principal & Interest (P&I), property tax/insurance escrow, and Homeowners Protection Act PMI rules.',
    },
  ],
  'due-date-calculator': [
    {
      name: 'ACOG Clinical Guidance: Methods for Estimating the Due Date',
      organization: 'American College of Obstetricians and Gynecologists (ACOG)',
      url: 'https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date',
      effectiveDate: 'Active Clinical Committee Opinion',
      note: '280-day (40-week) gestational age calculation from LMP and cycle-length adjustment.',
    },
    {
      name: 'Pregnancy — MedlinePlus (NIH)',
      organization: 'U.S. National Library of Medicine',
      url: 'https://medlineplus.gov/pregnancy.html',
      effectiveDate: 'Active Reference',
      note: 'NIH consumer health overview of prenatal milestones and gestational age tracking.',
    },
  ],
  'ovulation-calculator': [
    {
      name: 'ASRM & NHS Fertility Window & Menstrual Cycle Reference',
      organization: 'UK National Health Service (NHS)',
      url: 'https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/',
      effectiveDate: '2026 Clinical Reference',
      note: 'Luteal-phase timing (~14 days prior to next cycle) and 6-day fertile window physiology.',
    },
    {
      name: 'Pregnancy — MedlinePlus (NIH)',
      organization: 'U.S. National Library of Medicine',
      url: 'https://medlineplus.gov/pregnancy.html',
      effectiveDate: 'Active Reference',
      note: 'NIH reference on conception timing and prenatal planning.',
    },
  ],
  'body-fat-calculator': [
    {
      name: 'Hodgdon & Beckett U.S. Navy Circumference Body Fat Equations',
      organization: 'Naval Health Research Center / DoD',
      url: 'https://apps.dtic.mil/',
      effectiveDate: 'Standardized Anthropometric Formula',
      note: 'Logarithmic waist, neck, hip, and height equations validated against hydrostatic densitometry.',
    },
  ],
  'gross-margin-calculator': [
    {
      name: 'Manage Your Business Finances',
      organization: 'U.S. Small Business Administration (SBA)',
      url: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances',
      effectiveDate: 'Active Guidance',
      note: 'Financial statement fundamentals including revenue, cost of goods sold, and gross profit margin.',
    },
    {
      name: 'Profit Margin — Wikipedia',
      organization: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Profit_margin',
      effectiveDate: 'Active Reference',
      note: 'Standard accounting definitions distinguishing gross margin from markup percentage.',
    },
  ],
  'break-even-calculator': [
    {
      name: 'Calculate Your Startup Costs',
      organization: 'U.S. Small Business Administration (SBA)',
      url: 'https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs',
      effectiveDate: 'Active Guidance',
      note: 'Fixed vs. variable cost classification and break-even planning for small businesses.',
    },
    {
      name: 'Break-even (Economics) — Wikipedia',
      organization: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Break-even_(economics)',
      effectiveDate: 'Active Reference',
      note: 'Algebraic derivation of unit and revenue break-even points using contribution margin.',
    },
  ],
  'target-heart-rate-calculator': [
    {
      name: 'Heart Rate — Wikipedia',
      organization: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Heart_rate',
      effectiveDate: 'Active Reference',
      note: 'Physiological basis of maximal heart rate estimates (220 − age, Tanaka) and Karvonen reserve zones.',
    },
    {
      name: 'Exercise and Physical Fitness — MedlinePlus',
      organization: 'U.S. National Library of Medicine',
      url: 'https://medlineplus.gov/exerciseandphysicalfitness.html',
      effectiveDate: 'Active Reference',
      note: 'Consumer guidance on aerobic intensity zones and cardiovascular exercise safety.',
    },
  ],
  'running-pace-calculator': [
    {
      name: 'Exercise and Physical Fitness — MedlinePlus',
      organization: 'U.S. National Library of Medicine',
      url: 'https://medlineplus.gov/exerciseandphysicalfitness.html',
      effectiveDate: 'Active Reference',
      note: 'Aerobic conditioning context for distance running pace and split planning.',
    },
    {
      name: 'NIST Guide for the Use of the International System of Units (SP 811)',
      organization: 'National Institute of Standards and Technology (NIST)',
      url: 'https://www.nist.gov/pml/special-publication-811',
      effectiveDate: 'Active Standard',
      note: 'Exact mile-to-kilometer conversion factor (1 mile = 1.609344 km) for min/mi vs. min/km splits.',
    },
  ],
  'water-intake-calculator': [
    {
      name: 'Fluid and Electrolyte Balance — MedlinePlus',
      organization: 'U.S. National Library of Medicine',
      url: 'https://medlineplus.gov/fluidandelectrolytebalance.html',
      effectiveDate: 'Active Reference',
      note: 'Clinical overview of daily hydration needs, sweat loss, and electrolyte homeostasis.',
    },
    {
      name: 'DRI Calculator for Healthcare Professionals — USDA NAL',
      organization: 'U.S. Department of Agriculture (USDA)',
      url: 'https://www.nal.usda.gov/human-nutrition-and-food-safety/dri-calculator',
      effectiveDate: 'Active Reference',
      note: 'Dietary Reference Intakes for total daily water intake by body size and activity level.',
    },
  ],
  'concrete-calculator': [
    {
      name: 'NIST Guide for the Use of the International System of Units (SP 811)',
      organization: 'National Institute of Standards and Technology (NIST)',
      url: 'https://www.nist.gov/pml/special-publication-811',
      effectiveDate: 'Active Standard',
      note: 'Exact volume conversion factors (27 ft³ = 1 yd³ = 0.764555 m³) for slab and footing takeoffs.',
    },
    {
      name: 'NIST Approximate Conversions from U.S. Customary Measures to Metric',
      organization: 'National Institute of Standards and Technology (NIST)',
      url: 'https://www.nist.gov/pml/owm/approximate-conversions-us-customary-measures-metric',
      effectiveDate: 'Active Reference',
      note: 'Standard linear, area, and cubic volume conversion factors used in construction estimating.',
    },
  ],
  'paint-calculator': [
    {
      name: 'NIST Guide for the Use of the International System of Units (SP 811)',
      organization: 'National Institute of Standards and Technology (NIST)',
      url: 'https://www.nist.gov/pml/special-publication-811',
      effectiveDate: 'Active Standard',
      note: 'Area and liquid volume conversions (1 US gallon = 3.78541 L) for wall coating coverage.',
    },
    {
      name: 'NIST Approximate Conversions from U.S. Customary Measures to Metric',
      organization: 'National Institute of Standards and Technology (NIST)',
      url: 'https://www.nist.gov/pml/owm/approximate-conversions-us-customary-measures-metric',
      effectiveDate: 'Active Reference',
      note: 'Standard ft²-to-m² surface area conversion conventions for interior/exterior paint estimates.',
    },
  ],
  'solar-panel-calculator': [
    {
      name: 'Homeowner’s Guide to Going Solar',
      organization: 'U.S. Department of Energy (Energy.gov)',
      url: 'https://www.energy.gov/eere/solar/homeowners-guide-going-solar',
      effectiveDate: 'Active Guidance',
      note: 'Residential photovoltaic sizing, roof irradiance factors, and utility net-metering considerations.',
    },
    {
      name: 'Energy Saver — U.S. Department of Energy',
      organization: 'U.S. Department of Energy (Energy.gov)',
      url: 'https://www.energy.gov/energysaver/energy-saver',
      effectiveDate: 'Active Guidance',
      note: 'Residential electricity consumption benchmarks and system derating principles.',
    },
  ],
  'electricity-cost-calculator': [
    {
      name: 'Energy Saver — U.S. Department of Energy',
      organization: 'U.S. Department of Energy (Energy.gov)',
      url: 'https://www.energy.gov/energysaver/energy-saver',
      effectiveDate: 'Active Guidance',
      note: 'Appliance kilowatt-hour (kWh) energy calculation and utility cost estimation guidance.',
    },
    {
      name: 'NIST Guide for the Use of the International System of Units (SP 811)',
      organization: 'National Institute of Standards and Technology (NIST)',
      url: 'https://www.nist.gov/pml/special-publication-811',
      effectiveDate: 'Active Standard',
      note: 'Exact power and energy unit definitions (1 kWh = 1,000 W × 1 h = 3.6 MJ).',
    },
  ],
  'subnet-calculator': [
    {
      name: 'RFC 4632 — Classless Inter-Domain Routing (CIDR): The Internet Address Assignment and Aggregation Plan',
      organization: 'Internet Engineering Task Force (IETF)',
      url: 'https://www.rfc-editor.org/rfc/rfc4632',
      effectiveDate: 'Active Standard',
      note: 'Authoritative specification for IPv4 CIDR prefix notation, subnet masks, and host address ranges.',
    },
    {
      name: 'IETF Datatracker: RFC 4632 (CIDR)',
      organization: 'Internet Engineering Task Force (IETF)',
      url: 'https://datatracker.ietf.org/doc/html/rfc4632',
      effectiveDate: 'Active Standard',
      note: 'IETF companion document covering prefix aggregation and subnet bitmask boundaries.',
    },
  ],
};

export function enrichCoreEditorial(
  slug: string,
  categorySlug: string,
  editorial: EditorialSection
): EditorialSection {
  const domain = DOMAIN_EEAT[categorySlug] || DOMAIN_EEAT.math;
  const specificRefs = SLUG_SPECIFIC_REFS[slug] || [];
  const filteredDomainRefs = domain.references.filter((r) => {
    if (r.url === 'https://www.gov.uk/vat-rates' && !/vat/i.test(slug)) return false;
    if (/rfc4632/i.test(r.url) && !/subnet|cidr|ip/i.test(slug)) return false;
    if (/energysaver/i.test(r.url) && /concrete|paint|subnet/i.test(slug)) return false;
    if (
      (/healthyweight|obesity/i.test(r.url)) &&
      /due-date|ovulation|target-heart-rate|running-pace|water-intake/i.test(slug)
    ) {
      return false;
    }
    return true;
  });
  const baseRefs =
    editorial.references && editorial.references.length > 0
      ? editorial.references
      : specificRefs.length >= 2 || (specificRefs.length > 0 && /due-date|ovulation|subnet/i.test(slug))
        ? specificRefs
        : [...specificRefs, ...filteredDomainRefs];

  let result: EditorialSection = {
    ...editorial,
    references: baseRefs,
    eeat: editorial.eeat || {
      ...domain.eeat,
      authorRole: 'Numeriq content publisher',
      reviewerRole: 'Not independently reviewed',
      lastVerifiedDate: 'Not independently verified',
    },
  };

  if (categorySlug === 'health-fitness' && result.eeat) {
    const currentDisclaimer = result.eeat.nonAdviceDisclaimer || '';
    if (!/(medical\s+advice|licensed\s+physician|healthcare)/i.test(currentDisclaimer)) {
      result = {
        ...result,
        eeat: {
          ...result.eeat,
          nonAdviceDisclaimer: DOMAIN_EEAT['health-fitness'].eeat.nonAdviceDisclaimer,
        },
      };
    }
  }

  if (!COMPLETED_CATEGORIES.has(categorySlug) && !EXACT_SLUG_REFERENCES[slug]) {
    const cleanMistakes = Array.isArray(result.commonMistakes)
      ? result.commonMistakes.map((m) => ({
          title: sanitizeClaimWording(m.title),
          explanation: sanitizeClaimWording(m.explanation),
        }))
      : result.commonMistakes
        ? {
            title: sanitizeClaimWording(result.commonMistakes.title),
            explanation: sanitizeClaimWording(result.commonMistakes.explanation),
          }
        : result.commonMistakes;

    const cleanWorkedExample = result.workedExample
      ? {
          ...result.workedExample,
          scenario: sanitizeClaimWording(result.workedExample.scenario),
          steps: (result.workedExample.steps || []).map(sanitizeClaimWording),
          result: sanitizeClaimWording(result.workedExample.result),
          interpretation: sanitizeClaimWording(result.workedExample.interpretation),
        }
      : result.workedExample;
    if (cleanWorkedExample) {
      const finalSteps = [...(cleanWorkedExample.steps || [])];
      if (finalSteps.length < 3) {
        const inputsSummary = (cleanWorkedExample.inputs || [])
          .map((input) => `${input.name} = ${input.value}`)
          .join(', ');
        if (inputsSummary && finalSteps.length < 3) {
          finalSteps.unshift(sanitizeClaimWording(`Identify the example inputs: ${inputsSummary}.`));
        }
        if (finalSteps.length < 3 && result.formulaDisplay?.formula) {
          finalSteps.splice(
            1,
            0,
            sanitizeClaimWording(`Substitute the example inputs into the stated formula: ${result.formulaDisplay.formula}.`)
          );
        }
        if (finalSteps.length < 3 && cleanWorkedExample.result) {
          finalSteps.push(sanitizeClaimWording(`Evaluate the expression to obtain the documented example result: ${cleanWorkedExample.result}.`));
        }
      }
      cleanWorkedExample.steps = finalSteps;
    }

    return {
      ...result,
      overview: sanitizeClaimWording(result.overview),
      detailedExplanation: sanitizeClaimWording(result.detailedExplanation),
      workedExample: cleanWorkedExample,
      commonMistakes: cleanMistakes,
      proTips: (result.proTips || []).map(sanitizeClaimWording),
      regulatoryAndStandards: result.regulatoryAndStandards
        ? {
            title: sanitizeClaimWording(result.regulatoryAndStandards.title),
            description: sanitizeClaimWording(result.regulatoryAndStandards.description),
            points: (result.regulatoryAndStandards.points || []).map(sanitizeClaimWording),
          }
        : result.regulatoryAndStandards,
      references: (result.references || []).map((r) => ({ ...r, note: sanitizeClaimWording(r.note) })),
      editorialReview: result.editorialReview
        ? {
            ...result.editorialReview,
            reviewedBy: 'Not independently reviewed',
            reviewDate: 'Not reviewed',
            accuracyStandard: sanitizeClaimWording(result.editorialReview.accuracyStandard),
          }
        : result.editorialReview,
      eeat: result.eeat
        ? {
            ...result.eeat,
            authorRole: 'Numeriq content publisher',
            reviewerRole: 'Not independently reviewed',
            lastVerifiedDate: 'Not independently verified',
            methodology: sanitizeClaimWording(result.eeat.methodology),
            limitations: (result.eeat.limitations || []).map(sanitizeClaimWording),
            nonAdviceDisclaimer: sanitizeClaimWording(result.eeat.nonAdviceDisclaimer),
          }
        : result.eeat,
    };
  }

  // 1. Formula-specific HTTP-200 verified references (replaces blocked iso.org & generic index/homepages)
  const verifiedRefs = resolveSpecificReferences(slug, categorySlug, result.references);

  // 2. Ensure 6 tailored same-category internal relatedCalculatorSlugs
  const existingRel = Array.isArray(result.relatedCalculatorSlugs)
    ? result.relatedCalculatorSlugs.filter(
        (s) => s && s !== slug && (!categorySlug || slugCategoryMap[s] === categorySlug)
      )
    : [];
  const semanticRel = (relatedSlugsMap[slug] || []).filter(
    (s) => s !== slug && !existingRel.includes(s) && (!categorySlug || slugCategoryMap[s] === categorySlug)
  );
  const finalRelated = [...existingRel, ...semanticRel].slice(0, 6);

  // 3. Ensure workedExample has at least 3 explicit mathematical steps without fabricating values
  let workedExample = result.workedExample;
  if (workedExample) {
    const rawSteps = Array.isArray(workedExample.steps)
      ? workedExample.steps.map(sanitizeClaimWording)
      : [];
    const finalSteps = [...rawSteps];
    if (finalSteps.length < 3) {
      const inputsSummary = (workedExample.inputs || [])
        .map((inp) => `${inp.name} = ${inp.value}`)
        .join(', ');
      if (inputsSummary && finalSteps.length < 3) {
        finalSteps.unshift(`Identify baseline inputs: ${inputsSummary}.`);
      }
      if (finalSteps.length < 3 && result.formulaDisplay?.formula) {
        finalSteps.splice(
          1,
          0,
          `Substitute the inputs into the governing formula: ${result.formulaDisplay.formula}.`
        );
      }
      if (finalSteps.length < 3 && workedExample.result) {
        finalSteps.push(`Evaluate the expression to obtain ${sanitizeClaimWording(workedExample.result)}.`);
      }
    }
    workedExample = {
      ...workedExample,
      scenario: sanitizeClaimWording(workedExample.scenario),
      steps: finalSteps,
      result: sanitizeClaimWording(workedExample.result),
      interpretation: sanitizeClaimWording(workedExample.interpretation),
    };
  }

  // 4. Sanitize unqualified claim words across editorial fields
  const commonMistakes = Array.isArray(result.commonMistakes)
    ? result.commonMistakes.map((m) => ({
        title: sanitizeClaimWording(m.title),
        explanation: sanitizeClaimWording(m.explanation),
      }))
    : result.commonMistakes
      ? {
          title: sanitizeClaimWording(result.commonMistakes.title),
          explanation: sanitizeClaimWording(result.commonMistakes.explanation),
        }
      : result.commonMistakes;

  return {
    ...result,
    overview: sanitizeClaimWording(result.overview),
    detailedExplanation: sanitizeClaimWording(result.detailedExplanation),
    workedExample,
    commonMistakes,
    proTips: (result.proTips || []).map(sanitizeClaimWording),
    regulatoryAndStandards: result.regulatoryAndStandards
      ? {
          title: sanitizeClaimWording(result.regulatoryAndStandards.title),
          description: sanitizeClaimWording(result.regulatoryAndStandards.description),
          points: (result.regulatoryAndStandards.points || []).map(sanitizeClaimWording),
        }
      : result.regulatoryAndStandards,
    references: verifiedRefs.map((r) => ({ ...r, note: sanitizeClaimWording(r.note) })),
    relatedCalculatorSlugs: finalRelated,
    editorialReview: result.editorialReview
      ? {
          ...result.editorialReview,
          reviewedBy: 'Not independently reviewed',
          reviewDate: 'Not reviewed',
          accuracyStandard: sanitizeClaimWording(result.editorialReview.accuracyStandard),
        }
      : result.editorialReview,
    eeat: result.eeat
      ? {
          ...result.eeat,
          authorRole: 'Numeriq content publisher',
          reviewerRole: 'Not independently reviewed',
          lastVerifiedDate: 'Not independently verified',
          methodology: sanitizeClaimWording(result.eeat.methodology),
          limitations: (result.eeat.limitations || []).map(sanitizeClaimWording),
          nonAdviceDisclaimer: sanitizeClaimWording(result.eeat.nonAdviceDisclaimer),
        }
      : result.eeat,
  };
}

import type { EditorialSection } from '../calculatorEditorial.ts';

const makeEditorial = (args: {
  title: string; overview: string; explanation: string; formula: string;
  variables: { symbol: string; name: string; description: string; unit?: string }[];
  inputs: { name: string; value: string }[]; steps: string[]; result: string;
  interpretation: string; mistakes: string[]; tips: string[]; referenceName: string; referenceOrg: string; referenceUrl: string; referenceNote: string;
}): EditorialSection => ({
  overview: args.overview,
  detailedExplanation: args.explanation,
  formulaDisplay: { formula: args.formula, variableDefinitions: args.variables },
  workedExample: { scenario: `Worked example for ${args.title} using the stated inputs.`, inputs: args.inputs, steps: args.steps, result: args.result, interpretation: args.interpretation },
  regulatoryAndStandards: { title: 'Calculation conventions and limitations', description: 'The tool applies the mathematical definition stated on this page and does not infer missing context.', points: ['Inputs must use consistent units and definitions.', 'Results are rounded for display; intermediate calculations retain JavaScript number precision.', 'No external data, live rates, or jurisdiction-specific assumptions are added.'] },
  references: [{ name: args.referenceName, organization: args.referenceOrg, url: args.referenceUrl, note: args.referenceNote }],
  commonMistakes: args.mistakes.map((explanation) => ({ title: 'Common interpretation error', explanation })),
  proTips: args.tips,
  editorialReview: { reviewedBy: 'Numeriq calculation documentation', reviewDate: '2026-12-18', accuracyStandard: 'Formula, worked example, and boundary behavior are covered by calculator-specific regression tests; no named external reviewer is claimed.' },
  eeat: {
    authorRole: 'Numeriq calculation documentation',
    reviewerRole: 'Automated formula and regression checks; no individual reviewer is represented.',
    methodology: 'The page defines its inputs, states the governing equation, shows a reproducible worked example, and documents domain limits and exclusions.',
    lastVerifiedDate: '2026-12-18',
    taxOrRegulationYear: 'Not applicable; mathematical reference',
    limitations: ['Outputs depend on the values and units entered by the user.', 'Displayed rounding may differ from a downstream system using another rounding convention.', 'This page is educational calculation documentation, not professional advice.'],
    nonAdviceDisclaimer: 'This calculator is an educational mathematical tool and does not provide professional, legal, financial, medical, or engineering advice.',
  },
});

export const launch1000Editorial: Record<string, EditorialSection> = {
  'geometric-mean-calculator': makeEditorial({
    title: 'Geometric Mean Calculator',
    overview: 'The geometric mean summarizes a set of strictly positive values by finding the multiplicative center rather than the additive average. It is useful for chained growth factors, proportional changes, normalized indexes, and ratios measured on a comparable scale. The calculator uses the logarithmic form of the equation to avoid multiplying every observation directly, and it rejects zero, negative, non-finite, or insufficient inputs. It is not a suitable substitute for an arithmetic mean when the underlying quantities combine by addition.',
    explanation: 'The geometric mean is the nth root of the product of n observations. The implementation uses the equivalent log-domain expression exp(Σln(xᵢ)/n), which reduces overflow risk compared with multiplying every observation directly. Every observation must be finite and greater than zero.',
    formula: 'GM = exp((ln x₁ + … + ln xₙ) / n), with all xᵢ > 0',
    variables: [{symbol:'xᵢ',name:'Observation',description:'A positive finite value in the dataset.'},{symbol:'n',name:'Observation count',description:'Number of values entered; at least two.'}],
    inputs: [{name:'Positive values',value:'2, 8, 32'}],
    steps: ['n = 3 observations.','Mean log = (ln 2 + ln 8 + ln 32) / 3 = ln 8.','GM = exp(ln 8) = 8.'],
    result: '8',
    interpretation: 'The multiplicative center of 2, 8, and 32 is 8. It is not the same as their arithmetic mean, which is 14.',
    mistakes: ['Do not include zero or negative observations; the real-valued geometric mean used here requires strictly positive inputs.','Do not use the geometric mean to average quantities whose meaning is additive, such as temperatures in Celsius.'],
    tips: ['For growth over multiple periods, enter each period’s growth factor (for example, 1.05 for +5%), not the percentage label 5.','Keep observations dimensionally comparable.'],
    referenceName:'Geometric Mean — Wolfram MathWorld',referenceOrg:'Wolfram Research',referenceUrl:'https://mathworld.wolfram.com/GeometricMean.html',referenceNote:'Mathematical definition and properties of the geometric mean.'
  }),
  'harmonic-mean-calculator': makeEditorial({
    title:'Harmonic Mean Calculator',
    overview:'The harmonic mean summarizes positive rates by averaging their reciprocals, which gives greater influence to smaller rates. It is appropriate when each rate applies to an equal underlying quantity, such as travelling equal distances at different speeds or completing equal units of work at different rates. Enter at least two positive, comparable observations; zero and negative values are rejected. For unequal distances or unequal work quantities, calculate total quantity divided by total time instead of applying a simple harmonic mean to the rates.',
    explanation:'The harmonic mean is the number of observations divided by the sum of their reciprocals. For two positive values a and b, HM = 2ab/(a+b). The calculator rejects zero and negative entries because reciprocal averaging is undefined at zero and is not the intended positive-rate interpretation.',
    formula:'HM = n / Σ(1/xᵢ), with all xᵢ > 0',
    variables:[{symbol:'xᵢ',name:'Observation',description:'A positive finite rate or value.'},{symbol:'n',name:'Count',description:'Number of entered observations.'}],
    inputs:[{name:'Positive rates',value:'30, 60'}],
    steps:['n = 2.','Reciprocal sum = 1/30 + 1/60 = 0.05.','HM = 2 / 0.05 = 40.'],
    result:'40',
    interpretation:'The harmonic mean of 30 and 60 is 40. For equal-distance travel at 30 and 60 km/h, 40 km/h is the correct average speed.',
    mistakes:['Do not take a simple arithmetic average when the underlying scenario requires averaging equal distances or equal work quantities.','Do not enter zero, negative, or mixed-unit observations.'],
    tips:['For equal-distance speed segments, use each segment speed; for unequal distances, calculate total distance divided by total travel time instead.','State the physical meaning of each rate before interpreting the result.'],
    referenceName:'Harmonic Mean — Wolfram MathWorld',referenceOrg:'Wolfram Research',referenceUrl:'https://mathworld.wolfram.com/HarmonicMean.html',referenceNote:'Definition and identities for the harmonic mean.'
  }),
  'aspect-ratio-calculator': makeEditorial({
    title:'Aspect Ratio Calculator',
    overview:'This calculator reduces the width and height of a rectangle to a scale-independent proportion, reports the width-to-height decimal ratio, identifies landscape, portrait, or square orientation, and calculates the diagonal with the Pythagorean theorem. Use the same unit for both dimensions, such as pixels for an image or centimetres for a physical object. Scaling both dimensions by the same factor preserves the aspect ratio, while the diagonal changes with the actual size. The result describes geometry; it does not determine image quality or display resolution.',
    explanation:'The aspect ratio is the relationship between width and height. Dividing both dimensions by the smaller side expresses the ratio with one side equal to 1. The diagonal follows the Pythagorean theorem. Width and height must use the same unit.',
    formula:'Ratio = width : height; decimal = width/height; diagonal = √(width² + height²)',
    variables:[{symbol:'w',name:'Width',description:'Positive horizontal dimension.'},{symbol:'h',name:'Height',description:'Positive vertical dimension.'}],
    inputs:[{name:'Width',value:'1920 px'},{name:'Height',value:'1080 px'}],
    steps:['Divide by the smaller dimension, 1080.','Width ratio = 1920/1080 = 1.7778.','Height ratio = 1080/1080 = 1.','Diagonal = √(1920² + 1080²) = 2202.9072 px.'],
    result:'1.7778 : 1 (approximately 16:9)',
    interpretation:'The frame is landscape and has the familiar 16:9 proportion. The diagonal remains in pixels because the inputs were pixels.',
    mistakes:['Do not compare a width in pixels with a height in inches.','A decimal ratio such as 1.7778 is not a physical size; many different resolutions share the same aspect ratio.'],
    tips:['To resize without distortion, multiply width and height by the same scale factor.','Use the original source dimensions when calculating an image or video ratio.'],
    referenceName:'Pythagorean Theorem — Wolfram MathWorld',referenceOrg:'Wolfram Research',referenceUrl:'https://mathworld.wolfram.com/PythagoreanTheorem.html',referenceNote:'Reference for the diagonal calculation; aspect ratio is the width-to-height quotient.'
  }),
  'fuel-cost-calculator': makeEditorial({
    title:'Fuel Cost Calculator',
    overview:'Estimate the fuel volume and trip cost from a distance in kilometres, vehicle consumption in litres per 100 kilometres, and a price entered per litre. The calculator first derives the litres required, then multiplies that volume by the entered price and reports an estimated cost per 100 kilometres. It uses metric consumption units only: convert km/L or mpg before entering a value. Fuel prices are not fetched live, and the estimate excludes tolls, maintenance, route changes, and real-world variations in driving conditions.',
    explanation:'The calculator uses metric consumption notation. Multiply trip distance by litres per 100 km and divide by 100 to estimate litres required. Multiplying that volume by the entered price per litre gives the estimated fuel cost. It does not fetch current fuel prices or predict actual vehicle efficiency.',
    formula:'Litres = distance(km) × consumption(L/100 km) / 100; cost = litres × price per litre',
    variables:[{symbol:'d',name:'Trip distance',description:'Distance travelled in kilometres.',unit:'km'},{symbol:'c',name:'Fuel consumption',description:'Vehicle consumption rate.',unit:'L/100 km'},{symbol:'p',name:'Fuel price',description:'User-entered price per litre.',unit:'currency/L'}],
    inputs:[{name:'Trip distance',value:'350 km'},{name:'Consumption',value:'7.5 L/100 km'},{name:'Price',value:'2.15 SAR/L'}],
    steps:['Fuel required = 350 × 7.5 / 100 = 26.25 L.','Estimated cost = 26.25 × 2.15 = 56.4375 SAR.','Displayed estimate = 56.44 SAR.'],
    result:'26.25 L; estimated fuel cost 56.44 SAR',
    interpretation:'The trip estimate is 26.25 litres. The currency label is supplied by the user and does not convert or validate the price.',
    mistakes:['Do not enter km/L or miles per gallon in the L/100 km field.','Do not treat the estimate as a fuel-price quote; the price is the value you enter.'],
    tips:['Use the vehicle’s measured average consumption over several refuels for a more representative estimate.','For a return journey, double the distance only if the return route and conditions are comparable.'],
    referenceName:'Fuel Economy — U.S. Department of Energy',referenceOrg:'U.S. Department of Energy',referenceUrl:'https://www.fueleconomy.gov/',referenceNote:'Background resource on vehicle fuel economy; the calculator uses the consumption rate supplied by the user.'
  }),
  'relative-error-calculator': makeEditorial({
    title:'Relative Error Calculator',
    overview:'Compare an observed measurement with a non-zero reference value using signed difference, absolute error, relative error, and absolute percent error. The signed difference preserves direction by subtracting the reference from the measured value; the percentage result expresses the magnitude of that difference relative to the reference magnitude. The reference must not be zero because relative error would require division by zero. This is a simple reference-relative comparison, not percent difference between peer observations or a complete measurement-uncertainty analysis.',
    explanation:'The signed difference is measured minus reference. Absolute error removes the sign. Relative error divides absolute error by the absolute reference magnitude, and percent error multiplies that ratio by 100. A zero reference value is rejected because the denominator would be zero.',
    formula:'Absolute error = |m − r|; relative error = |m − r|/|r|; percent error = relative error × 100%',
    variables:[{symbol:'m',name:'Measured value',description:'Observed or experimental result.'},{symbol:'r',name:'Reference value',description:'Accepted comparison value; must not be zero.'}],
    inputs:[{name:'Measured value',value:'9.8'},{name:'Reference value',value:'10'}],
    steps:['Signed difference = 9.8 − 10 = −0.2.','Absolute error = |−0.2| = 0.2.','Relative error = 0.2/10 = 0.02.','Percent error = 0.02 × 100 = 2%.'],
    result:'2% absolute percent error; measured value is lower',
    interpretation:'The observed value is 0.2 below the reference, an absolute percent error of 2%.',
    mistakes:['Do not confuse percent error against a reference with percent difference between two peer measurements.','Do not divide by zero or use a reference value expressed in different units.'],
    tips:['Document the source and uncertainty of the reference value in scientific reports.','Keep the signed difference when direction matters; the primary result intentionally reports absolute percent error.'],
    referenceName:'NIST Technical Note 1297 — Guidelines for Evaluating and Expressing the Uncertainty of NIST Measurement Results',referenceOrg:'National Institute of Standards and Technology',referenceUrl:'https://www.nist.gov/pml/nist-technical-note-1297',referenceNote:'Metrology background for measurement results and uncertainty; this calculator reports a simple reference-relative error, not a full uncertainty budget.'
  }),
};

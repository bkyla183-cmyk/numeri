import type { EditorialSection } from '../calculatorEditorial.ts';

export const convertersDateEduHomeEditorial: Record<string, EditorialSection> = {
  'unit-converter': {
    overview:
      'A Unit Converter translates measurements accurately between International System (Metric SI) and US/UK Imperial standards across length, weight/mass, temperature, liquid volume, speed, and area.',
    detailedExplanation:
      'Precision unit conversions rely on exact statutory definitions (such as 1 inch ≡ 2.54 cm and 1 pound ≡ 0.45359237 kg) rather than loose rounded ratios. Temperature scales also require an additive offset (+32 °F or +273.15 K) rather than simple multiplication, and physical Kelvin temperatures stop at absolute zero (-273.15 °C).',
    formulaDisplay: {
      formula: '1 in = 2.54 cm   |   1 lb = 0.45359237 kg   |   °F = (°C × 9/5) + 32',
      latex: '\\text{ft} = \\frac{\\text{m}}{0.3048}, \\quad ^\\circ\\text{F} = \\frac{9}{5}^\\circ\\text{C} + 32',
      variableDefinitions: [
        { symbol: 'Value', name: 'Source Quantity', description: 'Measured numeric value in source unit', unit: 'Numeric' },
        { symbol: 'Factor', name: 'Exact Conversion Ratio', description: 'International yard/pound or thermal scale mapping', unit: 'SI / Imperial' },
      ],
    },
    workedExample: {
      scenario: 'Converting a 10-meter length into feet.',
      inputs: [
        { name: 'Value', value: '10' },
        { name: 'Source / Target', value: 'Meters (m) -> Feet (ft)' },
      ],
      steps: [
        'Use exact international foot definition: 1 foot = 0.3048 meters.',
        'Divide meters by 0.3048: 10 / 0.3048 = 32.808399 -> 32.8084 ft.',
      ],
      result: '32.8084 Feet (ft)',
      interpretation: 'Using the exact 1959 international foot factor preserves precision across architectural and engineering drawings.',
    },
    regulatoryAndStandards: {
      title: 'International Yard and Pound Agreement (1959) & SI Standards',
      description: 'Authoritative measurement agreements governing cross-system conversion:',
      points: [
        'Exact Length & Mass Definitions: Since 1959, US, UK, Canada, and Australia define 1 inch = 2.54 cm and 1 avoirdupois pound = 0.45359237 kg exactly.',
        'Absolute Zero Floor: Thermodynamic temperatures cannot drop below 0 K (-273.15 °C / -459.67 °F).',
        'US vs. UK Volume Differences: 1 US gallon = 3.78541 L, whereas 1 Imperial (UK) gallon = 4.54609 L (~20% larger).',
      ],
    },
    commonMistakes: {
      title: 'Confusing US Customary Fluid Volumes With UK Imperial Volumes',
      explanation: 'A UK pint (568 mL) is 20% larger than a US pint (473 mL); verify regional volume specs on automotive and culinary imports.',
    },
    proTips: [
      'Use the Swap button in the converter to invert source and target units in one click.',
      'For binary data sizes (GB/GiB) or recipe cups, try our specialized Data Storage or Cooking Volume converters.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Metrology & Standards Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Follows exact NIST SP 811 and 1959 International Yard & Pound conversion factors.',
    },
  },

  'energy-converter': {
    overview:
      'An Energy Converter translates quantities cleanly across Joules (J), kilojoules (kJ), kilowatt-hours (kWh), British Thermal Units (BTU), thermochemical calories, and dietary kilocalories (kcal).',
    detailedExplanation:
      'Electric utility bills quote kilowatt-hours, HVAC engineers size equipment in BTUs, physics textbooks measure Joules, and nutrition labels display food Calories (kilocalories). Converting seamlessly across these units lets engineers and homeowners compare heating, solar, and metabolic energy on one shared scale.',
    formulaDisplay: {
      formula: '1 kWh = 3,600,000 J = 3,412.14 BTU = 860.42 kcal',
      latex: '1\\text{ kWh} = 3.6 \\times 10^6\\text{ J}, \\quad 1\\text{ kcal} = 4,184\\text{ J}',
      variableDefinitions: [
        { symbol: 'J / kWh', name: 'Mechanical & Utility Units', description: 'SI Joule vs. 3.6-megajoule utility kilowatt-hour', unit: 'J, kWh' },
        { symbol: 'BTU / kcal', name: 'Thermal & Food Energy', description: 'Heating BTU (1,055.06 J) and dietary Calorie (4,184 J)', unit: 'BTU, kcal' },
      ],
    },
    workedExample: {
      scenario: 'Expressing 1 kilowatt-hour (kWh) of electricity across thermal and SI energy units.',
      inputs: [
        { name: 'Input Energy', value: '1 kWh' },
      ],
      steps: [
        '1 kW (1,000 J/s) sustained for 3,600 seconds = 3,600,000 Joules (3.6 MJ).',
        'Divide by 1,055.056 J/BTU = 3,412.14 BTU.',
        'Divide by 4,184 J/kcal = 860.42 dietary kcal.',
      ],
      result: '1 kWh = 3,600,000 J = 3,412.14 BTU = 860.42 kcal',
      interpretation: 'One typical US kWh of household electricity (~$0.16) carries roughly the same thermal energy as running a 3,412 BTU space heater for one hour.',
    },
    regulatoryAndStandards: {
      title: 'SI Energy Units & Nutrition vs. Physics Calories',
      description: 'Critical naming and standard distinctions in energy conversion:',
      points: [
        'Small "calorie" (cal) vs. Food "Calorie" (kcal): 1 dietary Calorie equals 1,000 chemistry calories (4,184 J).',
        'Exact kWh-to-Joule Link: 1 Watt = 1 J/s, making 1 kWh = 3.6 × 10⁶ J exact.',
        'HVAC & Solar Sizing: Use BTU-to-kWh ratios when comparing electric heat pumps against natural-gas furnaces.',
      ],
    },
    commonMistakes: {
      title: 'Mixing Up Kilowatts (Power Rate) With Kilowatt-Hours (Total Energy)',
      explanation: 'kW measures instantaneous draw rate, whereas kWh measures cumulative energy consumed over time.',
    },
    proTips: [
      'Use 3,412 BTU per kWh to compare electric space heaters against gas BTU ratings.',
      'Estimate dollar cost of kWh usage with our Electricity Cost Calculator.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Physics & Energy Engineering Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Follows SI/NIST energy unit definitions (4,184 J thermochemical kcal, ISO BTU).',
    },
  },

  'fuel-economy-converter': {
    overview:
      'A Fuel Economy Converter translates vehicle efficiency smoothly among US Miles Per Gallon (US MPG), UK Imperial MPG, and metric Liters per 100 Kilometers (L/100km).',
    detailedExplanation:
      'Metric fuel consumption (L/100km) is an inverse scale compared with MPG: lower L/100km is better, whereas higher MPG is better. Furthermore, because the UK Imperial gallon (4.546 L) is ~20% larger than the US liquid gallon (3.785 L), UK MPG specifications always look ~20% higher than identical US EPA window-sticker numbers.',
    formulaDisplay: {
      formula: 'L/100km = 235.214583 / US MPG   |   UK MPG = US MPG × 1.20095',
      latex: '\\text{L/100km} = \\frac{235.214583}{\\text{US MPG}}',
      variableDefinitions: [
        { symbol: 'US MPG', name: 'US Miles/Gallon', description: 'Distance in miles per 3.78541 L gallon', unit: 'mi/gal (US)' },
        { symbol: 'L/100km', name: 'Metric Consumption', description: 'Liters burned per 100 km driven (lower is better)', unit: 'L/100km' },
      ],
    },
    workedExample: {
      scenario: 'Converting a rated 30 US MPG sedan into metric L/100km and UK Imperial MPG.',
      inputs: [
        { name: 'Fuel Economy', value: '30 US MPG' },
      ],
      steps: [
        'Compute metric consumption: 235.214583 / 30 = 7.8405 -> 7.84 L/100km.',
        'Scale to UK Imperial gallon: 30 × 1.20095 = 36.03 UK MPG.',
      ],
      result: '7.84 L / 100km (36.03 UK MPG)',
      interpretation: 'Understanding the non-linear inverse L/100km scale reveals why upgrading a 15 MPG truck to 20 MPG saves far more fuel per mile than upgrading a 40 MPG hybrid to 50 MPG.',
    },
    regulatoryAndStandards: {
      title: 'US City/Highway, UK WLTP & Metric Consumption Standards',
      description: 'Automotive efficiency measurement conventions:',
      points: [
        'Gallon Size Discrepancy: 1 US gallon = 3.785411784 L; 1 UK Imperial gallon = 4.54609 L.',
        'Linear Fuel Cost Scaling: Fuel money spent over fixed mileage scales linearly with L/100km, not directly with MPG.',
        'Zero Prevention: Fuel economy must stay strictly > 0.',
      ],
    },
    commonMistakes: {
      title: 'Comparing UK Car Reviews Against US EPA Ratings Directly',
      explanation: 'A car rated at 50 UK MPG equals roughly 41.6 US MPG simply because of gallon size differences before test-cycle adjustments.',
    },
    proTips: [
      'Use L/100km when calculating which vehicle upgrade saves more actual gallons per year.',
      'Check fuel price per liter vs. per gallon alongside consumption rates.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Automotive & Metrology Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Verified against exact US/UK gallon volumes and international mile length (1.609344 km).',
    },
  },

  'data-storage-converter': {
    overview:
      'A Data Storage Converter converts digital capacity across Bits, Bytes, Kilobytes, Megabytes, Gigabytes, Terabytes, and Petabytes under binary IEC (1,024-based) memory sizing conventions.',
    detailedExplanation:
      'Operating systems (Windows, macOS memory utilities) generally calculate file and RAM sizes in powers of 2 (1,024 = 2¹⁰ per step, formally IEC KiB/MiB/GiB/TiB), whereas hard drive manufacturers label drives using powers of 10 (1,000 per SI step)—which is why a "1 TB" drive displays around 931 GiB when formatted.',
    formulaDisplay: {
      formula: '1 Byte = 8 Bits   |   1 GiB = 1,024 MiB = 1,048,576 KiB = 1,073,741,824 Bytes (IEC Binary)',
      latex: '1\\text{ GiB} = 2^{30}\\text{ Bytes}, \\quad 1\\text{ GB (SI)} = 10^9\\text{ Bytes}',
      variableDefinitions: [
        { symbol: 'Value', name: 'Storage Amount', description: 'Non-negative digital capacity', unit: 'Bit / B / KB–PB' },
        { symbol: '1,024 Basis', name: 'Binary Power Ratio', description: '2^10 step separating B -> KB -> MB -> GB -> TB', unit: 'Factor' },
      ],
    },
    workedExample: {
      scenario: 'Converting 100 GB (binary 1,024 GiB basis) into MB, TB, and Bytes.',
      inputs: [
        { name: 'Storage Value', value: '100' },
        { name: 'Unit', value: 'GB (Binary 1,024 Basis)' },
      ],
      steps: [
        'Multiply by 1,024 to obtain MB: 100 × 1,024 = 102,400 MB.',
        'Divide by 1,024 to obtain TB: 100 / 1,024 = 0.0977 TB.',
      ],
      result: '102,400 MB (0.0977 TB)',
      interpretation: 'Keep the ~7.3% gap between decimal SI (10⁹) drive stickers and binary OS GiB (2³⁰) in mind when sizing RAID arrays or cloud buckets.',
    },
    regulatoryAndStandards: {
      title: 'IEEE 80000-13 & IEC Binary vs. SI Decimal Prefixes',
      description: 'International computing capacity notation standards:',
      points: [
        'Bits vs. Bytes (b vs. B): Network internet speeds use bits per second (Mbps); file sizes use Bytes (MB), where 1 Byte = 8 bits.',
        'IEC Binary Standards: KiB, MiB, GiB, TiB strictly denote powers of 1,024; decimal KB, MB, GB denote powers of 1,000.',
        'Transmission Conversion: A 100 Mbps internet link downloads files at a theoretical peak of 12.5 MB/s (100 ÷ 8).',
      ],
    },
    commonMistakes: {
      title: 'Dividing File Download Time by Megabits Without Converting to Bytes',
      explanation: 'Downloading a 1,000 MB file on a 100 Mbps connection takes ~80 seconds (8 bits per byte), not 10 seconds.',
    },
    proTips: [
      'Expect a formatted 1 TB decimal drive to show ~931 GiB free in Windows File Explorer due to 1000 vs. 1024 bases.',
      'Multiply Mbps speed by 0.125 to estimate maximum MB/s download speed quickly.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Computer Science & IT Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Follows IEEE/IEC 80000-13 binary and SI byte-bit hierarchy conventions.',
    },
  },

  'cooking-volume-converter': {
    overview:
      'A Cooking Volume Converter translates kitchen measurements cleanly across US cups, tablespoons, teaspoons, fluid ounces, and metric milliliters (mL) for scaling recipes accurately.',
    detailedExplanation:
      'Baking and sauce scaling frequently require jumping between fractional US cup spoons and metric grams/milliliters printed on European recipes. Using exact culinary volume equivalents (1 US cup = 16 tablespoons = 48 teaspoons = 236.588 mL) prevents ruined doughs or overly salty reductions.',
    formulaDisplay: {
      formula: '1 US Cup = 16 Tbsp = 48 Tsp = 8 US fl oz = 236.588 mL',
      latex: 'V_{\\text{mL}} = V_{\\text{cups}} \\times 236.588',
      variableDefinitions: [
        { symbol: 'Cups', name: 'US Customary Cups', description: 'Volume measured in standard US measuring cups', unit: 'cups' },
      ],
    },
    workedExample: {
      scenario: 'Scaling 1.5 US cups into tablespoons, teaspoons, fluid ounces, and milliliters.',
      inputs: [
        { name: 'Volume', value: '1.5 US cups' },
      ],
      steps: [
        'Tablespoons: 1.5 × 16 = 24 tablespoons.',
        'Teaspoons: 1.5 × 48 = 72 teaspoons.',
        'Fluid ounces & milliliters: 1.5 × 8 = 12 fl oz; 1.5 × 236.588 = 354.9 mL.',
      ],
      result: '24 Tablespoons (72 tsp / 12 fl oz / 354.9 mL)',
      interpretation: 'Notice how metric legal nutrition cups (240 mL) run slightly above exact US customary cups (236.59 mL), negligible in soups yet noticeable in large bakery batches.',
    },
    regulatoryAndStandards: {
      title: 'US Customary vs. Metric & Australian Culinary Cups',
      description: 'Regional kitchen measurement conventions:',
      points: [
        'US Customary Cup: 236.588 mL (8 US fl oz), distinct from the nutrition-label rounding cup (240 mL).',
        'Metric / Australian Cup: 250 mL (with an Australian tablespoon equal to 20 mL rather than 15 mL).',
        'Volume vs. Weight: Flour and brown sugar pack differently by scoop; weigh dry baking staples in grams whenever precision matters.',
      ],
    },
    commonMistakes: {
      title: 'Confusing Fluid Ounces (Volume) With Dry Ounces (Weight)',
      explanation: '8 fluid ounces of water weighs 8 ounces, whereas 8 fl oz (1 cup) of sifted flour weighs only ~4.25 dry ounces.',
    },
    proTips: [
      'Remember the "3-16-48" kitchen shortcut: 3 teaspoons = 1 tbsp; 16 tbsp = 1 cup; 48 tsp = 1 cup.',
      'Use liquid clear spouted jugs for liquids and flat-top dry cups for powders.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Everyday Culinary Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Follows NIST Handbook 44 US customary liquid kitchen volume standards.',
    },
  },

  'age-calculator': {
    overview:
      'Use the Age Calculator to compute chronological age in Gregorian calendar years, months, and days—alongside cumulative days lived, weeks lived, birth weekday, and countdown to the next birthday. Enter a Date of Birth and a Reference Date (YYYY-MM-DD) for legal eligibility, school enrollment, or retirement planning. Avoid dividing total days by 365, which ignores leap days and drifts by a week over 30 years.',
    detailedExplanation:
      'Subtracting birth dates mentally often trips over 28-, 29-, 30-, and 31-day months and leap-year Februarys. Borrowing actual prior-month day counts produces calendar-aligned age milestones for legal eligibility, school enrollment, and retirement planning while computing elapsed day totals on UTC midnight dates.',
    formulaDisplay: {
      formula: 'Age = Calendar Difference (Y, M, D) with prior-month borrowing; Total Days = (RefDate − BirthDate) / 86,400 s',
      latex: '\\Delta = \\text{RefDate} - \\text{BirthDate}',
      variableDefinitions: [
        { symbol: 'birthDate', name: 'Date of Birth', description: 'Calendar date on or before the reference date (YYYY-MM-DD)', unit: 'Date' },
        { symbol: 'asOfDate', name: 'As-Of Reference Date', description: 'Fixed calendar date used to evaluate age; defaults to 2026-11-20', unit: 'Date' },
      ],
    },
    workedExample: {
      scenario: 'Computing chronological age for a birth date of 1995-06-15 on the fixed reference date 2026-11-20.',
      inputs: [
        { name: 'Birth Date', value: '1995-06-15' },
        { name: 'Reference Date', value: '2026-11-20' },
      ],
      steps: [
        'Count completed calendar years from 1995-06-15 to 2026-06-15: 2026 − 1995 = 31 full years.',
        'Count completed calendar months from 2026-06-15 to 2026-11-15: 11 − 6 = 5 full months.',
        'Count remaining days from 2026-11-15 to 2026-11-20 (5 days), yielding 31 Years, 5 Months, 5 Days and 11,481 total elapsed days (including 8 leap days: 1996, 2000, 2004, 2008, 2012, 2016, 2020, 2024).',
      ],
      result: '31 Years, 5 Months, 5 Days (11,481 days lived; 1,640 weeks; 207 days until next birthday; born Thursday)',
      interpretation: 'Both calendar components and total elapsed days account automatically for February 29 in every leap year inside the span.',
    },
    regulatoryAndStandards: {
      title: 'Gregorian Calendar & Local-Date Parsing Conventions',
      description: 'Calendar standards applied in chronological age calculation:',
      points: [
        'Gregorian Leap Year Rule: Years divisible by 4 are leap years except century years not divisible by 400 (2000 was a leap year; 1900 was not).',
        'Local Calendar Integrity: Parsing YYYY-MM-DD as a pure calendar date prevents timezone offsets from shifting birth dates by one day.',
        'Future Birth-Date Guard: Dates entered after the reference date return a clear prompt instead of negative age values.',
      ],
    },
    commonMistakes: {
      title: 'Dividing Total Days by 365 Without Counting Leap Years',
      explanation: 'Over 30+ years, omitting 7–8 leap days shifts raw day-division estimates by more than a full week.',
    },
    proTips: [
      'Use a fixed reference date (such as an enrollment cutoff or retirement date) to check age eligibility in advance.',
      'To measure elapsed days between any two project dates, use the Days Between Dates Calculator.',
    ],
    references: [
      {
        name: 'Gregorian calendar — Leap year and month-length rules',
        organization: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Gregorian_calendar',
        note: 'Defines the 400-year leap cycle and standard 28–31 day month lengths used in chronological age calculation.',
      },
      {
        name: 'Leap year — Intercalation rule and February 29 conventions',
        organization: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Leap_year',
        note: 'Covers the Gregorian rule (divisible by 4, excluding non-400 centuries) and legal age conventions for February 29 births.',
      },
    ],
    relatedCalculatorSlugs: [
      'days-between-dates-calculator',
      'add-subtract-days-weeks-date-calculator',
      'business-days-calculator',
      'iso-week-number-day-of-year-calculator',
      'hours-calculator',
      'unix-epoch-timestamp-converter',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq',
      reviewDate: 'November 2026',
      accuracyStandard: 'Uses Gregorian calendar arithmetic with month-length borrowing on UTC date boundaries.',
    },
  },

  'days-between-dates-calculator': {
    overview:
      'The Days Between Dates Calculator counts total calendar days, full weeks, weekdays, and weekend days between any two Gregorian dates. Provide Start Date, End Date, and whether to include the end date (+1 day) for notice windows, hotel nights, interest accruals, or visa stays. A common mistake is confusing exclusive nights (start-to-end difference) with inclusive calendar days covering both endpoints.',
    detailedExplanation:
      'Legal notice windows, hotel bookings, contract interest accruals, and visa stay limits count calendar days across uneven month boundaries. Evaluating pure calendar dates at UTC midnight avoids 23-hour spring-forward and 25-hour fall-back daylight-saving shifts that can cause off-by-one rounding errors.',
    formulaDisplay: {
      formula: 'Δt (Days) = |Date 2 − Date 1| in UTC calendar days (+1 if end date included)',
      latex: '\\Delta t = \\left|\\text{Day}(D_2) - \\text{Day}(D_1)\\right| + \\mathbf{1}_{\\text{inclusive}}',
      variableDefinitions: [
        { symbol: 'date1', name: 'Start Date', description: 'First calendar date in YYYY-MM-DD format', unit: 'Date' },
        { symbol: 'date2', name: 'End Date', description: 'Second calendar date in YYYY-MM-DD format', unit: 'Date' },
        { symbol: 'includeEndDate', name: 'Include End Date', description: 'Adds +1 day when counting both start and end dates inclusively', unit: 'yes / no' },
      ],
    },
    workedExample: {
      scenario: 'Counting total calendar days between 2024-01-01 and 2026-11-01 (exclusive of end date).',
      inputs: [
        { name: 'Start Date', value: '2024-01-01' },
        { name: 'End Date', value: '2026-11-01' },
        { name: 'Include End Date', value: 'no' },
      ],
      steps: [
        '2024 is a leap year (divisible by 4), contributing 366 days from 2024-01-01 to 2025-01-01.',
        '2025 is a common year, adding 365 days from 2025-01-01 to 2026-01-01 (running total: 731 days).',
        'Add Jan 1 through Nov 1 in 2026 (+304 days): 731 + 304 = 1,035 days (2y 10m 0d, 147.9 weeks, 740 weekdays / 295 weekend days).',
      ],
      result: '1,035 days (2y 10m 0d; 147.9 weeks; 740 weekdays / 295 weekend days)',
      interpretation: '2024 contributes 366 days because of February 29, 2024. Switching Include End Date to "yes" yields 1,036 inclusive days.',
    },
    regulatoryAndStandards: {
      title: 'ISO 8601 Date & Daylight-Saving Safeguards',
      description: 'Calendar computation standards for day-counting:',
      points: [
        'ISO 8601 Formatting (YYYY-MM-DD): Unambiguous international date ordering avoiding US MM/DD vs. UK DD/MM confusion.',
        'DST Neutrality: Computing day deltas in UTC calendar days avoids 23-hour spring-forward DST rounding errors.',
        'Exclusive vs. Inclusive Convention: Day difference counts nights/intervals between dates; enable Include End Date to add +1 day when both endpoints count.',
      ],
    },
    commonMistakes: {
      title: 'Mixing Up Exclusive Nights vs. Inclusive Calendar Days',
      explanation: 'Monday to Friday is 4 nights (difference = 4 days), yet spans 5 inclusive calendar days.',
    },
    proTips: [
      'When scheduling Mon–Fri work sprints excluding weekends and holidays, use the Business Days Calculator.',
      'Reversing start and end dates returns the same positive day span automatically.',
    ],
    references: [
      {
        name: 'ISO 8601 — International date and time representation',
        organization: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/ISO_8601',
        note: 'Covers YYYY-MM-DD calendar date syntax and proleptic Gregorian interval conventions.',
      },
      {
        name: 'Julian day — Continuous count of calendar days',
        organization: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Julian_day',
        note: 'Explains serial day-number subtraction across month lengths and leap years.',
      },
    ],
    relatedCalculatorSlugs: [
      'age-calculator',
      'business-days-calculator',
      'add-subtract-days-weeks-date-calculator',
      'iso-week-number-day-of-year-calculator',
      'unix-epoch-timestamp-converter',
      'time-zone-calculator',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq',
      reviewDate: 'November 2026',
      accuracyStandard: 'Follows ISO 8601 Gregorian day-count arithmetic at UTC midnight.',
    },
  },

  'hours-calculator': {
    overview:
      'Use the Hours Calculator to compute net billable shift hours and H:MM duration from a clock-in time, clock-out time, unpaid meal break in minutes, and optional hourly rate. It handles both same-day shifts and overnight shifts crossing midnight for payroll and contractor timesheets. A frequent error is entering 7h 45m into payroll as 7.45 instead of 7.75 decimal hours, which undercounts 18 minutes per shift.',
    detailedExplanation:
      'Payroll software requires decimal hours (such as 7.75 hours rather than 7h 45m) to multiply cleanly against hourly pay rates. Converting elapsed minutes by dividing by 60 and wrapping midnight-crossing night shifts by +1,440 minutes removes manual timesheet errors.',
    formulaDisplay: {
      formula: 'Net Hours = ((Clock Out − Clock In) − Unpaid Break) / 60',
      latex: 'H_{\\text{net}} = \\frac{t_{\\text{out}} - t_{\\text{in}} - t_{\\text{break}}}{60}',
      variableDefinitions: [
        { symbol: 'start / end', name: 'Clock-In / Clock-Out', description: '24-hour shift start and finish times; wraps +24h for overnight shifts', unit: 'HH:MM' },
        { symbol: 'lunchMin', name: 'Unpaid Break', description: 'Unpaid meal or rest break deducted in minutes', unit: 'Minutes' },
        { symbol: 'hourlyRate', name: 'Hourly Rate (optional)', description: 'Optional pay or billing rate multiplied by net decimal hours', unit: '$/hr' },
      ],
    },
    workedExample: {
      scenario: 'A standard daytime shift starting at 08:30 and ending at 17:00 with a 45-minute unpaid lunch break.',
      inputs: [
        { name: 'Clock-In', value: '08:30' },
        { name: 'Clock-Out', value: '17:00' },
        { name: 'Unpaid Break', value: '45 min' },
      ],
      steps: [
        'Convert shift endpoints to minutes from midnight: 08:30 = 510 min and 17:00 = 1,020 min (span = 510 minutes = 8 hrs 30 mins).',
        'Subtract the 45-minute unpaid meal break: 510 − 45 = 465 net minutes (7 hrs 45 mins).',
        'Divide net minutes by 60 to obtain decimal hours: 465 / 60 = 7.75 hours.',
      ],
      result: '7.75 hours (7 hrs 45 mins; Same Day shift)',
      interpretation: 'Multiply 7.75 (not 7.45) by an hourly wage rate for base-10 payroll totals.',
    },
    regulatoryAndStandards: {
      title: 'Payroll Decimal-Hour & Shift Conventions',
      description: 'Timekeeping rules for employee and contractor billing:',
      points: [
        'Base-60 to Base-10 Conversion: 45 minutes = 0.75 hours, 30 min = 0.50 hrs, and 15 min = 0.25 hrs.',
        'Overnight Wrapping: When clock-out is earlier than clock-in (e.g., 22:00 to 06:30), adding 1,440 minutes measures the overnight shift cleanly.',
        'Break Deduction Rules: Check applicable labor statutes regarding paid short rest breaks versus unpaid meal periods.',
      ],
    },
    commonMistakes: {
      title: 'Typing 7 Hours 45 Minutes Into Payroll as 7.45 Instead of 7.75',
      explanation: 'Treating 7:45 as decimal 7.45 undercounts 18 minutes (0.30 hours) on every shift.',
    },
    proTips: [
      'For multi-shift totals already summed in hours and minutes, use the Decimal Hours Timesheet Converter.',
      'Check whether client billing agreements round to 6-minute (0.10 hr) or 15-minute (0.25 hr) increments.',
    ],
    references: [
      {
        name: '24-hour clock — Time notation and midnight wrapping',
        organization: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/24-hour_clock',
        note: 'Defines the ISO-standard 00:00–23:59 notation used for unambiguous shift start and end times.',
      },
      {
        name: 'Working time — Standard shift durations and meal breaks',
        organization: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Working_time',
        note: 'Overview of standard work-hour accounting and international rest-break conventions.',
      },
    ],
    relatedCalculatorSlugs: [
      'decimal-hours-timesheet-converter',
      'time-duration-hms-calculator',
      'business-days-calculator',
      'days-between-dates-calculator',
      'time-zone-calculator',
      'add-subtract-days-weeks-date-calculator',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq',
      reviewDate: 'November 2026',
      accuracyStandard: 'Follows standard base-60 to base-10 payroll timecard conversion.',
    },
  },

  'business-days-calculator': {
    overview:
      'The Business Days Calculator counts net working days between two dates—or projects a due date by adding working days—excluding weekends and optional custom holiday lists under Mon–Fri or Sun–Thu workweeks. Use it for shipping SLAs, bank clearing windows (ACH/wire), and contract notice periods. A common mistake is deducting a public holiday that already falls on a weekend, double-counting the excluded day.',
    detailedExplanation:
      'Shipping deadlines, bank clearing times, and legal response timelines count working business days rather than raw calendar days. Entering comma-separated YYYY-MM-DD holiday dates automatically deducts weekday bank closures while ignoring holidays that fall on non-working weekend days.',
    formulaDisplay: {
      formula: 'Business Days = Count of dates d ∈ [Start, End] where d is a workday and d ∉ Holidays',
      latex: 'N_{\\text{biz}} = \\sum_{d=D_1}^{D_2} \\mathbf{1}_{\\text{workday}(d) \\land d \\notin H}',
      variableDefinitions: [
        { symbol: 'startDate / endDate', name: 'Date Window', description: 'Inclusive start and end dates in YYYY-MM-DD format', unit: 'Date' },
        { symbol: 'workweek', name: 'Workweek Pattern', description: 'Mon–Fri (standard international) or Sun–Thu (MENA regional)', unit: 'Option' },
        { symbol: 'holidays', name: 'Custom Holidays', description: 'Optional comma-separated YYYY-MM-DD dates deducted when falling on workdays', unit: 'Date list' },
      ],
    },
    workedExample: {
      scenario: 'Counting inclusive Monday–Friday business days across October 2026 (2026-10-01 through 2026-10-31) with no holidays entered.',
      inputs: [
        { name: 'Mode', value: 'count' },
        { name: 'Start Date', value: '2026-10-01 (Thursday)' },
        { name: 'End Date', value: '2026-10-31 (Saturday)' },
        { name: 'Workweek', value: 'Mon–Fri' },
      ],
      steps: [
        'Count total inclusive calendar days from 2026-10-01 through 2026-10-31: 31 days.',
        'Identify weekend days in October 2026: 5 Saturdays (Oct 3, 10, 17, 24, 31) and 4 Sundays (Oct 4, 11, 18, 25) = 9 weekend days.',
        'Subtract weekend days (and 0 custom weekday holidays): 31 − 9 = 22 Business Days (176 hours at 8 hrs/day).',
      ],
      result: '22 Business Days (31 inclusive calendar days; 176 working hours at 8 hr/day; 0 holidays deducted)',
      interpretation: 'If your jurisdiction observes a weekday holiday such as 2026-10-12, adding it in the Holidays field reduces the total to 21 business days.',
    },
    regulatoryAndStandards: {
      title: 'Commercial Banking & Contract SLA Conventions',
      description: 'Practical business-calendar rules:',
      points: [
        'Custom Holiday Filtering: Weekday bank holidays listed in YYYY-MM-DD format reduce net working days; holidays falling on weekends are not double-subtracted.',
        'Regional Workweeks: Supports both Monday–Friday and Sunday–Thursday workweek schedules.',
        'Forward/Backward Projection: Add-days mode projects contract SLA due dates by stepping across workdays only.',
      ],
    },
    commonMistakes: {
      title: 'Forgetting Regional Public Holidays During Month-Long Sprints',
      explanation: 'Months like November or December often carry 1–3 weekday public holidays that reduce effective working capacity below raw weekday counts.',
    },
    proTips: [
      'Multiply business days by daily team hours to estimate project sprint capacity.',
      'Switch to the Days Between Dates Calculator when a contract specifies calendar days instead of business days.',
    ],
    references: [
      {
        name: 'Business day — Banking and commercial settlement conventions',
        organization: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Business_day',
        note: 'Explains standard Monday–Friday business-day counting and holiday exclusions.',
      },
      {
        name: 'Federal Holidays — U.S. Observed Holiday Schedules',
        organization: 'U.S. Office of Personnel Management (OPM)',
        url: 'https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/',
        note: 'Official reference schedule for U.S. federal public holidays and observed-date rules.',
      },
    ],
    relatedCalculatorSlugs: [
      'days-between-dates-calculator',
      'add-subtract-days-weeks-date-calculator',
      'hours-calculator',
      'decimal-hours-timesheet-converter',
      'iso-week-number-day-of-year-calculator',
      'age-calculator',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq',
      reviewDate: 'November 2026',
      accuracyStandard: 'Follows ISO 8601 weekday enumeration with inclusive endpoint handling.',
    },
  },

  'time-zone-calculator': {
    overview:
      'The Time Zone Calculator converts a local date and wall-clock time between IANA time zones (such as America/New_York and Europe/London) using official DST rules, detecting nonexistent spring-forward gaps and ambiguous fall-back repeated hours. It also supports fixed UTC-offset meeting conversion. A common mistake is assuming a constant hour offset year-round, which fails during the weeks when North America and Europe change DST on different dates.',
    detailedExplanation:
      'IANA time zone rules encode historical and scheduled Daylight Saving Time transitions. When converting a wall-clock time, the engine resolves the matching UTC instant(s) in the source zone—reporting whether the local time is unique, falls inside a nonexistent spring-forward gap (e.g., 2025-03-09 02:30 in America/New_York), or occurs twice during a fall-back transition (e.g., 2025-11-02 01:30 in America/New_York).',
    formulaDisplay: {
      formula: 'T_UTC = T_source − Offset_source(t);  T_target = T_UTC + Offset_target(T_UTC)',
      latex: 'T_{\\text{target}} = \\bigl(T_{\\text{source}} - \\Delta_{\\text{source}}(t)\\bigr) + \\Delta_{\\text{target}}(T_{\\text{UTC}})',
      variableDefinitions: [
        { symbol: 'localDateTime', name: 'Source Local Date & Time', description: 'Wall-clock timestamp in YYYY-MM-DD HH:MM format', unit: 'DateTime' },
        { symbol: 'fromZone', name: 'Source IANA Zone', description: 'Origin IANA identifier (e.g., America/New_York, Asia/Tokyo, UTC)', unit: 'IANA TZ' },
        { symbol: 'toZone', name: 'Target IANA Zone', description: 'Destination IANA identifier (e.g., Europe/London, Asia/Dubai)', unit: 'IANA TZ' },
      ],
    },
    workedExample: {
      scenario: 'Converting 2025-06-15 09:00 in America/New_York to Europe/London during summer Daylight Saving Time.',
      inputs: [
        { name: 'Mode', value: 'iana (IANA Time Zone w/ DST)' },
        { name: 'Source Local Time', value: '2025-06-15 09:00' },
        { name: 'Source Zone', value: 'America/New_York' },
        { name: 'Target Zone', value: 'Europe/London' },
      ],
      steps: [
        'On 2025-06-15, America/New_York observes Eastern Daylight Time (EDT, UTC−04:00), and 09:00 is a unique valid local time.',
        'Convert to the underlying UTC instant: 09:00 − (−04:00) = 2025-06-15 13:00 UTC.',
        'Apply the Europe/London offset on that date (British Summer Time, UTC+01:00): 13:00 + 01:00 = 2025-06-15 14:00 Europe/London.',
      ],
      result: '2025-06-15 14:00 Europe/London (UTC Instant: 2025-06-15 13:00 UTC; Unique valid local time)',
      interpretation: 'Both cities are on summer time in June, keeping the separation at 5 hours. During the gap weeks in March and late October, the separation temporarily narrows to 4 hours.',
    },
    regulatoryAndStandards: {
      title: 'IANA Time Zone Database & DST Transition Rules',
      description: 'Global civil timekeeping rules handled by the converter:',
      points: [
        'Spring-Forward Gaps: When clocks skip ahead (e.g., 02:00 → 03:00 on 2025-03-09 in America/New_York), 02:30 never occurs and is flagged as a nonexistent local time.',
        'Fall-Back Ambiguity: When clocks repeat an hour (e.g., 02:00 → 01:00 on 2025-11-02 in America/New_York), 01:30 occurs twice (first in EDT UTC−04:00, then in EST UTC−05:00); both UTC instants are shown.',
        'Fractional Offsets: Fixed-offset mode supports half-hour and 45-minute zones such as UTC+5:30 (India) and UTC+5:45 (Nepal).',
      ],
    },
    commonMistakes: {
      title: 'Using Fixed UTC Offsets Instead of IANA Zones for Recurring Meetings',
      explanation: 'Hard-coding EST (UTC−5) instead of America/New_York shifts meetings by one hour once Daylight Saving Time begins.',
    },
    proTips: [
      'Always cite the IANA zone or UTC instant in international calendar invites around March and October/November DST changes.',
      'Use the Unix Epoch Timestamp Converter when comparing server logs across time zones.',
    ],
    references: [
      {
        name: 'Time Zone Database (tzdata)',
        organization: 'Internet Assigned Numbers Authority (IANA)',
        url: 'https://www.iana.org/time-zones',
        note: 'Authoritative database of global civil time zones and Daylight Saving Time transition rules.',
      },
      {
        name: 'Daylight saving time — Spring-forward and fall-back transitions',
        organization: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Daylight_saving_time',
        note: 'Documents seasonal clock changes, regional transition dates, and ambiguous/nonexistent local times.',
      },
    ],
    relatedCalculatorSlugs: [
      'unix-epoch-timestamp-converter',
      'hours-calculator',
      'time-duration-hms-calculator',
      'days-between-dates-calculator',
      'business-days-calculator',
      'iso-week-number-day-of-year-calculator',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq',
      reviewDate: 'November 2026',
      accuracyStandard: 'Resolves wall-clock times against runtime ICU/IANA time zone data via Intl.DateTimeFormat.',
    },
  },

  'gpa-calculator': {
    overview:
      'A College GPA Calculator computes both semester GPA and cumulative Grade Point Average on the standard US 4.0 credit-weighted scale, factoring prior accumulated credits and cumulative GPA.',
    detailedExplanation:
      'Not all courses weigh equally toward GPA: a 4-credit science lab carries double the impact of a 2-credit seminar. Multiplying each letter-grade point value by course credits yields quality points, which combine cleanly with prior semester totals.',
    formulaDisplay: {
      formula: 'GPA = [Σ(Grade Points_i × Credits_i) + (Prior GPA × Prior Credits)] / (ΣCredits_i + Prior Credits)',
      latex: '\\text{GPA}_{\\text{cum}} = \\frac{\\sum (g_i c_i) + \\text{GPA}_0 C_0}{\\sum c_i + C_0}',
      variableDefinitions: [
        { symbol: 'Credits', name: 'Credit Hours', description: 'Semester weight of each course (typically 1–5 credits)', unit: 'Credit hrs' },
        { symbol: 'Grade Pts', name: '4.0 Scale Points', description: 'A/A+ = 4.0, A- = 3.7, B+ = 3.3, B = 3.0, C = 2.0, F = 0.0', unit: 'Points' },
        { symbol: 'Prior GPA/Cr', name: 'Historical Transcript', description: 'Optional cumulative standing before this semester', unit: 'Points, hrs' },
      ],
    },
    workedExample: {
      scenario: 'Evaluating a 10-credit semester (3cr A [4.0], 4cr B+ [3.3], 3cr A- [3.7]) on top of 30 prior credits at a 3.40 cumulative GPA.',
      inputs: [
        { name: 'Semester Courses', value: '3cr @ 4.0, 4cr @ 3.3, 3cr @ 3.7' },
        { name: 'Prior Standing', value: '3.40 GPA across 30 credits' },
      ],
      steps: [
        'Semester quality points: (3 × 4.0) + (4 × 3.3) + (3 × 3.7) = 12.0 + 13.2 + 11.1 = 36.3 across 10 credits (Semester GPA = 3.63).',
        'Prior quality points: 3.40 × 30 = 102.0 points.',
        'Cumulative GPA: (36.3 + 102.0) / (10 + 30) = 138.3 / 40 = 3.4575 -> 3.46.',
      ],
      result: '3.46 Cumulative GPA (3.63 Semester GPA across 40 Total Credits)',
      interpretation: 'Even a strong 3.63 semester raises cumulative GPA modestly (+0.06) once 30 prior credits anchor the average.',
    },
    regulatoryAndStandards: {
      title: 'US Higher-Education 4.0 Scale Conventions',
      description: 'Academic transcript calculation practices:',
      points: [
        'Credit Weighting: Total quality points divided by graded credit hours; Pass/Fail and Audit credits generally carry 0 weight in the denominator.',
        'High School Weighted Scales: Honors (+0.5) and AP/IB (+1.0) courses may push weighted HS GPA above 4.0; colleges frequently recalculate unweighted 4.0 GPAs.',
        'Repeat/Forgiveness Policies: Some universities replace failed grades upon retaking; check your registrar handbook.',
      ],
    },
    commonMistakes: {
      title: 'Taking a Simple Average of Course Grades Instead of Weighting by Credits',
      explanation: 'Averaging grades directly treats a 1-credit lab the same as a 5-credit core lecture.',
    },
    proTips: [
      'Focus extra tutoring early on 4- and 5-credit quantitative courses, which move cumulative GPA most rapidly.',
      'Plan the exact final exam score needed to protect your semester GPA using our Final Exam Grade Calculator.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Academic & Education Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Follows standard US higher-education credit-weighted 4.0 GPA arithmetic.',
    },
  },

  'final-grade-calculator': {
    overview:
      'A Final Exam Grade Calculator solves for the exact percentage score required on a weighted final exam to finish a course at your desired overall grade.',
    detailedExplanation:
      'Course syllabi split total grades between weighted term work (1 − w) and the final exam (w). Knowing whether you need a realistic 78% or an impossible 108% helps you allocate study hours strategically across multiple finals.',
    formulaDisplay: {
      formula: 'Needed Score = [Target Grade - Current Grade × (1 - w)] / w   (where w = Final Weight / 100)',
      latex: 'F_{\\text{needed}} = \\frac{T - C(1 - w)}{w}',
      variableDefinitions: [
        { symbol: 'C', name: 'Current Standing', description: 'Current course average prior to final exam', unit: '%' },
        { symbol: 'T', name: 'Target Course Grade', description: 'Desired final overall percentage', unit: '%' },
        { symbol: 'w', name: 'Final Exam Weight', description: 'Portion of total course grade assigned to final', unit: '%' },
      ],
    },
    workedExample: {
      scenario: 'Determining the score needed on a 25%-weighted final exam to lift an 84% average up to 90%.',
      inputs: [
        { name: 'Current Grade', value: '84%' },
        { name: 'Target Grade', value: '90%' },
        { name: 'Final Exam Weight', value: '25% (w = 0.25)' },
      ],
      steps: [
        'Points earned so far: 84 × (1 - 0.25) = 84 × 0.75 = 63.0 course points.',
        'Remaining points required for 90: 90 - 63 = 27.0 points.',
        'Divide by exam weight: 27.0 / 0.25 = 108.0% required on the final.',
      ],
      result: '108% Score Needed (Exceeds 100% without extra credit)',
      interpretation: 'Because 108% exceeds normal maximum points without bonus credit, an 88%–89% target (requiring 100%–104%) is useful to check alongside extra-credit options.',
    },
    regulatoryAndStandards: {
      title: 'Weighted Syllabus & Exam Planning Principles',
      description: 'Academic syllabus weight mechanics:',
      points: [
        'Weight Conservation: Non-final coursework weight (1 − w) plus final weight (w) sums to 100%.',
        'Scores Above 100%: Indicate the desired threshold is unreachable without extra credit—test lower grade cutoffs (e.g. 87% B+).',
        'Pass/Fail Floor: Check both overall grade and minimum final-exam pass policies in syllabus rules.',
      ],
    },
    commonMistakes: {
      title: 'Averaging Current Grade and Final Exam 50/50 When Weight Is 25%',
      explanation: 'At 25% weight, your existing term work carries triple the leverage of the final exam.',
    },
    proTips: [
      'Check scores needed for both your stretch goal (90%) and realistic safety goal (85%) before finals week.',
      'Convert final numerical averages into 4.0 letter equivalents using our Grade Percentage Calculator.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Academic & Education Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Verified against standard linear weighted-average syllabus math.',
    },
  },

  'grade-calculator': {
    overview:
      'A Grade Percentage to Letter Calculator converts numerical test or final course percentages into standard US letter grades (A+ through F), 4.0 grade-point equivalents, and academic standing tiers.',
    detailedExplanation:
      'Translating raw exam scores (for example 88.5%) onto standardized letter-grade scales clarifies how close an assignment sits to the next GPA tier before final transcripts lock.',
    formulaDisplay: {
      formula: 'Letter & GPA Mapping along standard 90/80/70/60% academic intervals',
      latex: '\\text{Score\\%} \\rightarrow \\{\\text{A+, A, A-, B+, ..., F}\\}, \\; \\text{GPA}_{4.0}',
      variableDefinitions: [
        { symbol: 'percentage', name: 'Score Percentage', description: 'Earned class or test percentage (0–100%+)', unit: '%' },
      ],
    },
    workedExample: {
      scenario: 'Converting an 88.5% overall class score to a letter grade and 4.0 GPA value.',
      inputs: [
        { name: 'Class Percentage', value: '88.5%' },
      ],
      steps: [
        'Locate 88.5% inside the standard 87.0%–89.9% B+ bracket.',
        'Map B+ onto the US 4.0 scale: 3.3 grade points (Above Average tier).',
      ],
      result: '3.3 GPA Equivalent — Letter Grade B+ (88.5%)',
      interpretation: 'Sitting only 1.5 percentage points below an A- (90.0% / 3.7 GPA) highlights a clear target on upcoming assignments.',
    },
    regulatoryAndStandards: {
      title: 'Standard US Plus/Minus Academic Grading Scale',
      description: 'Institutional grading variations to keep in mind:',
      points: [
        'Typical US Collegiate Cutoffs: A (93–100, 4.0), A- (90–92.9, 3.7), B+ (87–89.9, 3.3), B (83–86.9, 3.0), C (73–76.9, 2.0), F (<60, 0.0).',
        'Syllabus Precedence: Individual professors or universities may omit plus/minus steps or shift A cutoffs to 94%—verify your course syllabus.',
        'UK Honours Degree Note: UK undergraduate honors classifications (First 70%+, 2:1 60–69%) follow distinct national marking scales.',
      ],
    },
    commonMistakes: {
      title: 'Assuming All Institutions Cap or Grade Plus/Minus Identically',
      explanation: 'Some schools omit A- or B+ altogether (flat 90/80/70/60 A/B/C/D) while others award 4.33 for A+.',
    },
    proTips: [
      'Feed individual course GPA points into our College GPA Calculator to project semester cumulative GPA.',
      'Use our Final Exam Grade Calculator whenever hovering near a letter-grade boundary.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Academic & Education Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Aligned with standard US collegiate 4.0 plus/minus grading conventions.',
    },
  },

  'reading-speed-calculator': {
    overview:
      'A Reading Speed (WPM) Calculator measures Words Per Minute reading pace from timed reading sessions and projects hours needed to complete textbooks, novels, or exam study packets.',
    detailedExplanation:
      'Benchmarking your true silent reading speed replaces vague time estimates with concrete study schedules—showing whether a 70,000-word book requires 4.7 hours or 7 hours to read carefully.',
    formulaDisplay: {
      formula: 'WPM = Total Words / (Minutes + Seconds / 60)',
      latex: '\\text{WPM} = \\frac{W}{m + s/60}',
      variableDefinitions: [
        { symbol: 'words', name: 'Words Read', description: 'Word count of timed passage', unit: 'words' },
        { symbol: 'minutes, s', name: 'Reading Time', description: 'Elapsed reading time (total > 0)', unit: 'min, s' },
      ],
    },
    workedExample: {
      scenario: 'Reading a 750-word article in exactly 3 minutes and 0 seconds.',
      inputs: [
        { name: 'Total Words Read', value: '750 words' },
        { name: 'Time Elapsed', value: '3 min 0 sec' },
      ],
      steps: [
        'Total reading minutes = 3 + (0 / 60) = 3.0 minutes.',
        'Compute WPM: 750 / 3.0 = 250 Words Per Minute.',
        'Standard 70,000-word book duration: 70,000 / (250 × 60) = 4.67 -> 4.7 hours (~60 pages/hr).',
      ],
      result: '250 Words Per Minute (4.7 hours per 70,000-word book)',
      interpretation: '250 WPM sits right at the upper end of the typical educated adult silent-reading band (200–250 WPM) with strong comprehension.',
    },
    regulatoryAndStandards: {
      title: 'Reading Research & Comprehension Trade-Offs',
      description: 'Cognitive psychology benchmarks for silent vs. technical reading:',
      points: [
        'Typical Adult Silent English Pace: 200–250 WPM for non-technical prose; dense technical textbooks or legal contracts often drop naturally to 100–150 WPM.',
        'Speech vs. Silent Reading: Conversational speech and audiobooks typically pace around 150 WPM.',
        'Comprehension Ceiling: Cognitive eye-tracking studies show claims of 1,000+ WPM represent skimming rather than full retention.',
      ],
    },
    commonMistakes: {
      title: 'Timing Easy Fiction to Budget Dense Textbook Chapters',
      explanation: 'Budget 1.5×–2× extra reading time when studying technical STEM, medical, or legal material.',
    },
    proTips: [
      'Count exact passage words cleanly first using our Word & Character Counter.',
      'Track comprehension with quick summary notes after timed passages so speed gains preserve recall.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Literacy & Study Tools Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Verified against standard adult silent-reading rate metrics.',
    },
  },

  'word-counter': {
    overview:
      'A Word & Character Counter tokenizes pasted or typed text to measure exact word count, characters (both with and without spaces), sentences, paragraphs, unique words, average word length, and reading/speaking duration.',
    detailedExplanation:
      'Journalists, students, and content editors routinely work against strict word-count caps, abstract limits, and speech-duration targets. Real-time Unicode whitespace tokenization and punctuation boundary parsing provide exact counts directly from your draft rather than rough averages.',
    formulaDisplay: {
      formula: 'Words = |Whitespace Tokens|   |   Reading Time = Words ÷ 225 WPM   |   Speaking Time = Words ÷ 135 WPM',
      latex: 't_{\\text{read}} = \\frac{W}{225}, \\quad t_{\\text{speak}} = \\frac{W}{135}',
      variableDefinitions: [
        { symbol: 'text', name: 'Input Passage', description: 'Plain text paragraph, essay, or speech script pasted into the editor', unit: 'Text' },
      ],
    },
    workedExample: {
      scenario: 'Analyzing the default two-sentence analytical sample paragraph (309 characters including spaces).',
      inputs: [
        { name: 'Sample Passage', value: '"Clear financial and scientific calculations rely on transparent formulas..." (2 sentences)' },
      ],
      steps: [
        'Split whitespace-delimited tokens cleanly: 36 words (35 unique normalized words, avg length 7.5 characters).',
        'Measure character length: 309 characters with spaces and 274 non-whitespace characters across 2 sentences and 1 paragraph.',
        'Calculate pacing: 36 ÷ 225 WPM = 0.16 min (10 sec silent read) | 36 ÷ 135 WPM = 0.27 min (16 sec spoken).',
      ],
      result: '36 Words (309 chars with spaces / 274 no spaces / 2 sentences / 10 sec read)',
      interpretation: 'Paste full essays or articles of any length to inspect exact character limits, sentence density, vocabulary variety, and presentation pacing.',
    },
    regulatoryAndStandards: {
      title: 'Publishing, Academic & Speech Timing Conventions',
      description: 'Editorial length benchmarks across writing formats:',
      points: [
        'Silent vs. Spoken Pace: Silent web reading averages ~220–250 WPM, whereas spoken presentations pace cleanly at 130–150 WPM.',
        'Double-Spaced Academic Pages: Standard 12-pt Times New Roman formatting yields ~250–275 words per page.',
        'Character Estimation: Actual character count varies depending on technical vocabulary length and spacing.',
      ],
    },
    commonMistakes: {
      title: 'Using Silent Reading Speed to Time a Spoken Speech',
      explanation: 'A 1,250-word keynote reads silently in 5.4 minutes yet takes ~8.5–9.5 minutes when spoken aloud at natural cadence.',
    },
    proTips: [
      'Measure your personal reading pace first using our Reading Speed (WPM) Calculator.',
      'Aim for shorter 12–18 word average sentences to keep technical guides scannable.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Editorial & Writing Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Calibrated to standard English prose tokenization averages.',
    },
  },

  'concrete-calculator': {
    overview:
      'A Concrete Slab Volume Calculator computes total cubic yards, cubic feet, and 60 lb or 80 lb premix concrete bags needed for slabs, patios, sidewalks, and footings from length, width, and thickness in inches.',
    detailedExplanation:
      'Concrete ready-mix trucks sell by the cubic yard (27 cubic feet), while hardware stores stock 60 lb (0.45 cu ft) and 80 lb (0.60 cu ft) premix bags. Converting slab thickness from inches to feet accurately prevents costly mid-pour shortages.',
    formulaDisplay: {
      formula: 'Cubic Yards = [Length (ft) × Width (ft) × (Depth (in) / 12)] / 27',
      latex: 'V_{\\text{yd}^3} = \\frac{L_{\\text{ft}} \\cdot W_{\\text{ft}} \\cdot (D_{\\text{in}} / 12)}{27}',
      variableDefinitions: [
        { symbol: 'L, W', name: 'Slab Dimensions', description: 'Pour length and width in feet', unit: 'ft' },
        { symbol: 'Depth', name: 'Slab Thickness', description: 'Depth in inches (standard walkways/patios = 4 in)', unit: 'in' },
      ],
    },
    workedExample: {
      scenario: 'Pouring a 20 ft × 10 ft residential patio slab at 4 inches thick.',
      inputs: [
        { name: 'Length × Width', value: '20 ft × 10 ft' },
        { name: 'Thickness (Depth)', value: '4 inches (0.3333 ft)' },
      ],
      steps: [
        'Compute cubic feet: 20 × 10 × (4 / 12) = 66.67 cu ft.',
        'Divide by 27 cu ft/yd³: 66.67 / 27 = 2.47 Cubic Yards.',
        'Premix bag equivalents: 112 bags (60 lb @ 0.60/0.45) or 84 bags (80 lb @ ~0.60 cu ft/bag, rounded up).',
      ],
      result: '2.47 Cubic Yards (66.7 cu ft / 84 × 80 lb bags)',
      interpretation: 'Ordering ~2.75 cubic yards (including a 10% overage allowance) protects against uneven sub-base grading and chute waste.',
    },
    regulatoryAndStandards: {
      title: 'ACI / Ready-Mix Ordering & Bag Yield Conventions',
      description: 'Practical concrete estimation norms used on residential jobsites:',
      points: [
        '1 Cubic Yard Standard: Equals 27 cubic feet (3 ft × 3 ft × 3 ft), weighing roughly 4,000 lbs mixed.',
        'Premix Bag Yields: Typical 80 lb dry concrete mixes ~0.60 cu ft; 60 lb mixes ~0.45 cu ft.',
        'Jobsite Waste Factor: Ready-mix suppliers commonly advise ordering 5%–10% extra volume to accommodate subgrade variations.',
      ],
    },
    commonMistakes: {
      title: 'Forgetting to Divide Inches of Thickness by 12 Before Multiplying',
      explanation: 'Multiplying 20 × 10 × 4 directly produces 12× too much concrete!',
    },
    proTips: [
      'Beyond ~1.5 cubic yards (~68 heavy 80 lb bags), ready-mix truck delivery is typically cheaper and far faster than hand-mixing.',
      'For round column footings or Sonotubes, compute cubic feet first in our Cylinder Calculator and divide by 27.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Construction Estimating Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Verified against standard US 27 cu ft/yd³ and 60 lb / 80 lb premix bag yields.',
    },
  },

  'paint-calculator': {
    overview:
      'A Paint Gallons Calculator computes interior or exterior paint gallons required from room length, width, ceiling height, coat count, and door/window cutouts based on standard 350 sq ft per gallon coverage.',
    detailedExplanation:
      'Ordering too little paint risks slight dye-lot color shifts between cans, while over-buying leaves pricey half-empty buckets sitting in storage. Subtracting window and door cutouts from perimeter wall area before multiplying by coat count keeps orders tight.',
    formulaDisplay: {
      formula: 'Gallons = ceil[ ((2(L + W) × H + Ceiling - Cutouts) × Coats) / CoveragePerGal ]',
      latex: 'G = \\left\\lceil \\frac{\\big(2(L + W)H - A_{\\text{open}}\\big) \\cdot N_{\\text{coats}}}{350} \\right\\rceil',
      variableDefinitions: [
        { symbol: 'L, W, H', name: 'Room Dimensions', description: 'Length, width, and ceiling height in feet', unit: 'ft' },
        { symbol: 'Coats', name: 'Coats Applied', description: 'Typically 2 coats for uniform coverage', unit: 'coats' },
        { symbol: 'Cutouts', name: 'Doors & Windows', description: 'Combined unpainted openings subtracted (~21 sq ft/door, ~15 sq ft/window)', unit: 'sq ft' },
      ],
    },
    workedExample: {
      scenario: 'Painting two coats inside a 14 ft × 12 ft bedroom with 9 ft ceilings and 42 sq ft of door/window openings.',
      inputs: [
        { name: 'Room L × W × H', value: '14 ft × 12 ft × 9 ft' },
        { name: 'Coats / Cutouts', value: '2 coats / 42 sq ft cutouts' },
      ],
      steps: [
        'Gross wall perimeter × height: 2 × (14 + 12) × 9 = 52 × 9 = 468 sq ft.',
        'Subtract openings: 468 - 42 = 426 sq ft net wall area.',
        'Multiply by 2 coats: 852 sq ft total coverage ÷ 350 sq ft/gal = 2.434 -> 3 whole Gallons.',
      ],
      result: '3 Gallons (852 sq ft across 2 coats)',
      interpretation: 'Two gallons cover 700 sq ft (falling short on coat 2); buying 3 gallons provides complete 2-coat coverage plus touch-up spare.',
    },
    regulatoryAndStandards: {
      title: 'Manufacturer Coverage Labels & Surface Porosity Notes',
      description: 'Practical architectural coating estimation guidelines:',
      points: [
        'Standard Smooth-Drywall Rate: Most architectural latex paints cover 350–400 sq ft per US gallon per coat on primed smooth walls.',
        'Textured & Porous Surfaces: Stucco, bare drywall, masonry, or brick absorb up to 30%–50% more paint (250–300 sq ft/gal) on first coat.',
        'Color Transitions: Covering deep red/navy with white generally requires a separate tinted primer coat plus two finish coats.',
      ],
    },
    commonMistakes: {
      title: 'Confusing Floor Square Footage With Wall Surface Area',
      explanation: 'A 14 × 12 floor is 168 sq ft, yet its 9-ft walls span 468 gross sq ft—nearly triple the floor size.',
    },
    proTips: [
      'Ceiling painting is separate: multiply room L × W directly (168 sq ft) for ceiling flat white.',
      'Ask the paint desk to "box" (mix) multiple cans of the same custom tint together in a 5-gallon bucket for seamless wall uniformity.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Home Improvement Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Follows standard 350 sq ft/gal architectural latex coverage benchmarks.',
    },
  },

  'solar-panel-calculator': {
    overview:
      'A Solar Panel Savings Calculator sizes a residential rooftop photovoltaic system in kW DC and estimates 400W panel count, roof footprint, and annual electric bill savings from monthly kWh consumption, peak sun hours, and local utility rates.',
    detailedExplanation:
      'Solar arrays rarely hit laboratory DC nameplate ratings 100% of the time because of inverter conversion, wiring resistance, temperature derating, and roof shading (~0.80 real-world derate factor). Accounting for actual Peak Sun Hours and derating gives realistic array sizing rather than optimistic hardware claims.',
    formulaDisplay: {
      formula: 'System Size (kW) = (Monthly kWh × 12 × Offset%) / (Peak Sun Hours × 365 × Efficiency)',
      latex: 'P_{\\text{DC}} = \\frac{12 \\cdot E_{\\text{mo}}}{H_{\\text{sun}} \\cdot 365 \\cdot 0.80}',
      variableDefinitions: [
        { symbol: 'monthlyKwh', name: 'Monthly Usage', description: 'Average utility bill electricity consumption', unit: 'kWh/mo' },
        { symbol: 'sunHours', name: 'Daily Peak Sun Hours', description: 'Regional solar insolation (1,000 W/m² equivalent hrs/day)', unit: 'hrs/day' },
        { symbol: 'costPerKwh', name: 'Utility Rate', description: 'Retail price paid per kilowatt-hour', unit: '$/kWh' },
      ],
    },
    workedExample: {
      scenario: 'Sizing a 100%-offset solar array for a home using 950 kWh/month with 4.5 peak sun hours/day and an $0.18/kWh utility tariff.',
      inputs: [
        { name: 'Monthly Electricity', value: '950 kWh/mo (11,400 kWh/yr)' },
        { name: 'Daily Peak Sun Hours', value: '4.5 hrs/day' },
        { name: 'Utility Electricity Rate', value: '$0.18/kWh' },
      ],
      steps: [
        'Annual yield per 1 kW DC (0.80 derate): 4.5 × 365 × 0.80 = 1,314 kWh/yr per kW.',
        'Required DC array size: 11,400 / 1,314 = 8.6758 -> 8.68 kW DC.',
        '400W panels needed: ceil(8,680 / 400) = 22 panels (~462 sq ft roof area); est. gross annual bill offset = 11,400 × $0.18 = $2,052/yr.',
      ],
      result: '8.68 kW DC Array (22 × 400W Panels; ~$2,052/yr Gross Savings)',
      interpretation: 'Checking roof south/west unshaded area (~462 sq ft) early confirms whether 22 panels fit cleanly without shading losses.',
    },
    regulatoryAndStandards: {
      title: 'NREL PVWatts Derating & Net Metering Considerations',
      description: 'Engineering and utility billing factors impacting real solar ROI:',
      points: [
        '0.80 System Derate Factor: Mirrors standard NREL/PVWatts losses across inverter efficiency, DC/AC wiring, soiling, and thermal heat.',
        'Peak Sun Hours ≠ Daylight Hours: Winter overcast regions average ~3–3.5 peak sun hours/day, while sunny desert Southwest sites exceed 5.5–6.0.',
        'Net Metering Policies: Check whether your local utility credits exported daytime kWh 1-to-1 retail or at lower avoided-cost rates (e.g., California NEM 3.0).',
      ],
    },
    commonMistakes: {
      title: 'Dividing Annual Usage by Total Daylight Hours Instead of Peak Sun Hours',
      explanation: '12 hours of dim angled sunlight delivers far less irradiance than 12 peak 1,000 W/m² hours; always use regional Peak Sun Hours.',
    },
    proTips: [
      'Run appliance load audits alongside solar sizing with our Electricity Cost Calculator.',
      'Include expected ~0.5%/year panel degradation when projecting 25-year cumulative savings.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Clean Energy & Engineering Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Aligned with NREL PVWatts derating methodology and 400W residential module sizing.',
    },
  },

  'electricity-cost-calculator': {
    overview:
      'An Electricity Bill & kWh Cost Calculator computes kilowatt-hours consumed plus daily, billing-cycle, average calendar-month, and annual electricity costs for any household appliance or workstation from wattage and daily usage hours.',
    detailedExplanation:
      'Converting appliance nameplate wattage (divided by 1,000 into kilowatts) and multiplying by run hours exposes hidden electricity drains—from space heaters and gaming PCs to pool pumps running continuously on higher utility tiers.',
    formulaDisplay: {
      formula: 'Cost = (Watts × Hours/Day / 1,000) × Qty × Utility Rate × Billing Days',
      latex: '\\text{Cost} = \\frac{W \\cdot h}{1000} \\cdot r_{\\text{kWh}} \\cdot D',
      variableDefinitions: [
        { symbol: 'Watts', name: 'Power Draw', description: 'Active load rating in Watts', unit: 'W' },
        { symbol: 'Hours', name: 'Daily Run Time', description: 'Hours operating per day', unit: 'hrs/day' },
        { symbol: 'Rate', name: 'Electricity Tariff', description: 'Utility price per kilowatt-hour', unit: '$/kWh' },
        { symbol: 'Days', name: 'Billing Cycle', description: 'Days in billing period (default 30 days)', unit: 'days' },
      ],
    },
    workedExample: {
      scenario: 'Running a 1,000 W appliance 5 hours per day for 30 days at an electricity rate of $0.15/kWh.',
      inputs: [
        { name: 'Appliance Power', value: '1,000 W (1.0 kW)' },
        { name: 'Daily Usage / Cycle', value: '5 hrs/day × 30 days' },
        { name: 'Utility Rate', value: '$0.15 / kWh' },
      ],
      steps: [
        'Daily energy: (1,000 × 5) / 1,000 = 5.0 kWh/day.',
        '30-day cycle consumption: 5.0 × 30 = 150.0 kWh.',
        'Billing cycle cost: 150.0 × $0.15 = $22.50 (Average 30.42-day month = $22.81; 365-day annual = $273.75).',
      ],
      result: '$22.50 / 30-day cycle ($273.75 / year)',
      interpretation: 'Notice a single 1,000 W load running 5 hours daily costs $273.75/year—upgrading inefficient electric resistance loads quickly pays for itself.',
    },
    regulatoryAndStandards: {
      title: 'Utility kWh Metering & Appliance Duty-Cycle Notes',
      description: 'Practical electrical metering conventions:',
      points: [
        'SI Kilowatt-Hour Basis: 1 kWh equals sustaining 1,000 Watts for 1 hour.',
        'Duty-Cycle Devices: Refrigerators and AC compressors cycle on/off thermodynamically, so nameplate max Amps overstate continuous average draw unless metered.',
        'Time-of-Use Tiers: Peak evening utility rates can double or triple overnight off-peak kWh pricing.',
      ],
    },
    commonMistakes: {
      title: 'Multiplying Watts Directly Without Dividing by 1,000',
      explanation: 'Utilities bill per thousand Watts per hour (kWh), not per single Watt-hour.',
    },
    proTips: [
      'Use a plug-in Kill A Watt meter on variable PCs or refrigerators to measure true average kWh before plugging into budget calculators.',
      'Check solar offset potential for high-draw appliances with our Solar Panel Savings Calculator.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Energy & Home Tech Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Verified against standard utility kWh metering and 365/30.42 calendar-month billing math.',
    },
  },

  'subnet-calculator': {
    overview:
      'An IPv4 Subnet Calculator computes network address, broadcast address, first and last usable host IPs, subnet mask, wildcard mask, and total usable host count from any IPv4 address and CIDR prefix (/0 to /32), including RFC 3021 /31 and /32 routes.',
    detailedExplanation:
      'Classless Inter-Domain Routing (CIDR) partitions 32-bit IPv4 space into network bits (prefix /N) and host bits (32 − N). Reserving the all-zeros network ID and all-ones broadcast address leaves 2^(32 − CIDR) − 2 usable hosts on /0–/30 networks, while /31 provides 2 point-to-point addresses (RFC 3021) and /32 designates a single host route.',
    formulaDisplay: {
      formula: 'Usable Hosts = 2^(32 - CIDR) - 2 (/0–/30)   |   /31 = 2 P2P Hosts (RFC 3021)   |   /32 = 1 Host',
      latex: 'H_{\\text{usable}} = 2^{32 - p} - 2',
      variableDefinitions: [
        { symbol: 'ip', name: 'IPv4 Address', description: 'Dotted-quad IPv4 host or interface address (e.g. 192.168.1.50)', unit: 'IPv4' },
        { symbol: 'cidr', name: 'CIDR Prefix', description: 'Network prefix bits (/0 through /32)', unit: 'Bits' },
      ],
    },
    workedExample: {
      scenario: 'Calculating subnet boundaries and host capacity for IP 192.168.1.50 with prefix /24.',
      inputs: [
        { name: 'IPv4 Address', value: '192.168.1.50' },
        { name: 'CIDR Prefix', value: '/24 (255.255.255.0)' },
      ],
      steps: [
        'Host bits = 32 - 24 = 8 bits ⇒ 2^8 = 256 total IP addresses.',
        'Subtract network (.0) and broadcast (.255): 256 - 2 = 254 usable host IPs.',
        'Network ID = 192.168.1.0/24; Broadcast = 192.168.1.255; Usable range = 192.168.1.1 – 192.168.1.254.',
      ],
      result: '254 Usable Host IPs (192.168.1.1 – 192.168.1.254)',
      interpretation: 'Bitwise ANDing IP with subnet mask 255.255.255.0 isolates the exact .0 network boundary even when starting from mid-subnet host IPs like .50.',
    },
    regulatoryAndStandards: {
      title: 'IETF RFC 4632 (CIDR) & RFC 1918 Private IPv4 Addressing',
      description: 'Core internet engineering standards for IPv4 subnetting:',
      points: [
        'RFC 4632 CIDR Bitwise Logic: Replaces legacy Class A/B/C boundaries with variable-length prefix masking.',
        'RFC 1918 Private Ranges: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16 are reserved for internal LAN/VPC routing.',
        'Cloud VPC Note: Cloud providers (AWS/GCP/Azure) typically reserve 3 additional internal IPs per subnet (gateway, DNS, future use) beyond RFC network/broadcast.',
      ],
    },
    commonMistakes: {
      title: 'Forgetting to Subtract Network and Broadcast Addresses on Small Subnets',
      explanation: 'A /29 block contains 8 total addresses, leaving only 6 usable host IPs (not 8).',
    },
    proTips: [
      'Remember every +1 increase in CIDR cuts available host capacity in half (e.g., /24 = 254, /25 = 126, /26 = 62).',
      'Use unsigned 32-bit bitwise masking to verify non-octet-aligned prefixes like /22 or /27 cleanly.',
    ],
    editorialReview: {
      reviewedBy: 'Numeriq Network & Systems Engineering Desk',
      reviewDate: 'October 2026',
      accuracyStandard: 'Implements RFC 4632 CIDR unsigned 32-bit bitwise subnetting.',
    },
  },
};

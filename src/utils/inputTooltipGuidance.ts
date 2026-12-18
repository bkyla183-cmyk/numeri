import { InputDef } from '../data/calculatorRegistry/types';

export interface InputTooltipData {
  title: string;
  content: string;
  example?: string;
  bounds?: string;
}

const DOMAIN_TERM_GUIDANCE: Array<{ pattern: RegExp; content: string; example?: string }> = [
  {
    pattern: /\b(apr|apy|effective annual|interest rate|coupon|yield|return rate|discount rate|wacc|irr)\b/i,
    content:
      'Enter the annualized percentage rate (e.g., enter 6.5 for 6.5%, not 0.065). The engine scales rates according to compounding or payment frequency.',
    example: 'Example: 6.5 = 6.50% per year',
  },
  {
    pattern: /\b(money factor)\b/i,
    content:
      'Auto-lease financing factor expressed as a small decimal. Multiply Money Factor × 2,400 to estimate the equivalent annual interest rate (APR).',
    example: 'Example: 0.0025 × 2,400 = 6.0% APR',
  },
  {
    pattern: /\b(discount point|origination point|points)\b/i,
    content:
      'Prepaid mortgage interest paid upfront at closing to lower the interest rate. Each 1.0 point equals 1% of the borrowed loan principal.',
  },
  {
    pattern: /\b(pmi|private mortgage insurance)\b/i,
    content:
      'Annual mortgage insurance percentage charged on loans with less than 20% equity or down payment until loan-to-value drops below 80%.',
  },
  {
    pattern: /\b(tax rate|marginal tax|effective tax|capital gains|vat|gst|sales tax|withholding)\b/i,
    content:
      'Enter the applicable tax percentage applied to taxable income, realized gains, or gross transaction amounts.',
    example: 'Example: 22 for 22%',
  },
  {
    pattern: /\b(inflation|cpi|appreciation|growth rate|escalation|cola)\b/i,
    content:
      'Expected annual compounding rate of price change. Used to distinguish nominal projections from inflation-adjusted (real) purchasing power.',
  },
  {
    pattern: /\b(amortization|balloon|maturity|tenure|term)\b/i,
    content:
      'Duration over which scheduled payments or compounding periods are calculated. Verify whether the unit expects years or months.',
  },
  {
    pattern: /\b(residual|salvage|depreciation|scrap value)\b/i,
    content:
      'Estimated remaining market or book value of the asset at the end of its lease, holding period, or useful service life.',
  },
  {
    pattern: /\b(ltv|dti|debt-to-income|loan-to-value|cap rate|gross rent multiplier|noi|dscr)\b/i,
    content:
      'Standard underwriting or real-estate valuation ratio comparing debt, net operating income, or property value.',
  },
  {
    pattern: /\b(beta|sharpe|volatility|standard deviation|std|variance|alpha|drawdown)\b/i,
    content:
      'Statistical dispersion or risk-adjusted return parameter. Keep time horizon and units consistent across portfolio inputs.',
  },
  {
    pattern: /\b(confidence level|significance|z-score|p-value|margin of error|degrees of freedom|sample size)\b/i,
    content:
      'Statistical inference parameter controlling interval width or hypothesis threshold. Standard confidence levels are 90%, 95%, or 99%.',
    example: 'Typical: 95% confidence (α = 0.05)',
  },
  {
    pattern: /\b(probabilit|odds|outcome|weight|allocation|share)\b/i,
    content:
      'Specify numeric weights or probabilities consistently. Disjoint distribution probabilities must sum to 1 (or 100% if percentage-based).',
  },
  {
    pattern: /\b(body fat|lean mass|bmr|tdee|vo2|egfr|creatinine|hba1c|dosage|macronutrient)\b/i,
    content:
      'Physiological or clinical parameter. Measure under consistent resting conditions and verify metric vs. imperial units before computing.',
  },
  {
    pattern: /\b(reynolds|viscosity|molarity|normality|ph|pka|wavelength|frequency|impedance|capacitance|inductance|enthalpy|entropy|modulus|torque|shear|refraction|ohm|resistor)\b/i,
    content:
      'Physical or engineering quantity. Ensure values match the displayed SI or unit badge so dimensional constants evaluate accurately.',
  },
];

function formatBoundsLabel(input: InputDef): string | undefined {
  const parts: string[] = [];
  if (input.min !== undefined) {
    parts.push(`Min: ${input.min}${input.unit ? ` ${input.unit}` : ''}`);
  }
  if (input.max !== undefined) {
    parts.push(`Max: ${input.max}${input.unit ? ` ${input.unit}` : ''}`);
  }
  if (input.step !== undefined && input.step !== 'any') {
    parts.push(`Step: ${input.step}`);
  }
  return parts.length > 0 ? parts.join(' · ') : undefined;
}

function cleanLabelTitle(label: string): string {
  return label.replace(/\s*\([^)]*\)\s*$/, '').trim() || label;
}

export function resolveInputTooltip(
  input: InputDef,
  _categorySlug?: string
): InputTooltipData | null {
  const bounds = formatBoundsLabel(input);
  const title = cleanLabelTitle(input.label);

  // 1. Explicit tooltip property always takes top priority
  if (input.tooltip) {
    return {
      title,
      content: input.tooltip,
      example: input.placeholder || undefined,
      bounds,
    };
  }

  // 2. Explicit helpText on complex/annotated specs
  if (input.helpText) {
    return {
      title,
      content: input.helpText,
      example: input.placeholder || undefined,
      bounds,
    };
  }

  // 3. Structured text / multi-value textarea formats
  if (input.type === 'textarea' || input.type === 'text') {
    const labelLower = input.label.toLowerCase();
    const idLower = input.id.toLowerCase();
    const combined = `${labelLower} ${idLower}`;

    if (/\b(ipv4|ip address|cidr|subnet)\b/i.test(combined)) {
      return {
        title,
        content: 'Enter four dot-separated octets between 0 and 255 in standard IPv4 notation.',
        example: `Example: ${input.placeholder || input.defaultValue || '192.168.1.50'}`,
      };
    }

    if (/\b(roman)\b/i.test(combined)) {
      return {
        title,
        content: 'Enter valid uppercase Roman numeral symbols (I, V, X, L, C, D, M) in standard subtractive notation (1 to 3,999).',
        example: `Example: ${input.defaultValue || 'MMXXVI'}`,
      };
    }

    if (/\b(currency|symbol|iso)\b/i.test(combined)) {
      return {
        title,
        content: 'Enter a standard 3-letter ISO 4217 currency code in uppercase letters.',
        example: `Example: ${input.defaultValue || 'EUR'}, GBP, JPY`,
      };
    }

    if (/\b(probabilit|probs)\b/i.test(combined)) {
      return {
        title,
        content: 'Enter decimal probabilities separated by commas matching each outcome in exact order. Total probabilities must sum to 1.0.',
        example: `Example: ${input.defaultValue || '0.70, 0.20, 0.08, 0.02'}`,
      };
    }

    if (/\b(xval|yval|x value|y value|dependent|independent|outcome)\b/i.test(combined)) {
      return {
        title,
        content: 'Enter paired numeric values separated by commas. Both lists must contain the same number of entries in matching order.',
        example: `Example: ${input.defaultValue || '10, 20, 30, 40'}`,
      };
    }

    if (/\b(base|hex|binary|octal|number string|valuestr)\b/i.test(combined)) {
      return {
        title,
        content: 'Enter digits valid for your selected source number base (0–1 for Binary, 0–7 for Octal, 0–9 for Decimal, 0–9 and A–F for Hex).',
        example: input.placeholder || `Example: ${input.defaultValue || '255'}`,
      };
    }

    if (/\b(comma|space|dataset|list|resistor|number|integer|values)\b/i.test(combined)) {
      return {
        title,
        content: 'Enter numeric values separated by commas, spaces, or line breaks. Avoid currency symbols or units inside list entries.',
        example: `Example: ${input.placeholder || input.defaultValue || '12, 15, 18, 22'}`,
      };
    }

    if (input.type === 'textarea') {
      return {
        title,
        content: 'Paste or type plain text or structured entries cleanly; line breaks and punctuation are preserved during evaluation.',
        example: input.placeholder || undefined,
      };
    }

    return {
      title,
      content: 'Follow the exact notation shown in the example so the parser interprets every character accurately.',
      example: input.placeholder || (input.defaultValue ? `Example: ${input.defaultValue}` : undefined),
    };
  }

  // 4. Date and Time inputs
  if (input.type === 'date') {
    return {
      title,
      content:
        'Select or type a valid calendar date (YYYY-MM-DD). Ensure start/birth dates precede target or end dates when measuring intervals.',
      example: input.defaultValue ? `Default: ${input.defaultValue}` : undefined,
    };
  }

  if (input.type === 'time') {
    return {
      title,
      content:
        'Specify time in 24-hour HH:MM format (or use your browser time picker). Overnight spans automatically roll past midnight when supported.',
      example: input.defaultValue ? `Default: ${input.defaultValue}` : undefined,
    };
  }

  // 5. Select mode / formula / schedule selectors with >= 3 options or domain choices
  if (input.type === 'select' && input.options && input.options.length >= 2) {
    const labelLower = input.label.toLowerCase();
    const isComplexSelect =
      input.advanced ||
      input.options.length >= 3 ||
      /\b(method|formula|mode|frequency|timing|compounding|filing|status|basis|type|distribution|model|regime|curve|schedule|scale)\b/i.test(
        labelLower
      );

    if (isComplexSelect) {
      const sampleOpts = input.options
        .slice(0, 3)
        .map((o) => o.label)
        .join(' · ');
      return {
        title,
        content:
          'Choose the calculation methodology, schedule, or category that matches your scenario. Changing this option updates dependent formulas immediately.',
        example: sampleOpts ? `Options: ${sampleOpts}${input.options.length > 3 ? '…' : ''}` : undefined,
      };
    }
  }

  // 6. Domain-matched numeric inputs
  const combinedText = `${input.label} ${input.id}`;
  for (const rule of DOMAIN_TERM_GUIDANCE) {
    if (rule.pattern.test(combinedText)) {
      return {
        title,
        content: rule.content,
        example: rule.example || input.placeholder || undefined,
        bounds,
      };
    }
  }

  // 7. Advanced optional parameters
  if (input.advanced) {
    return {
      title,
      content:
        'Optional refinement parameter. Adjust from the baseline default to model taxes, fees, buffers, or domain-specific boundary assumptions.',
      example: input.placeholder || undefined,
      bounds,
    };
  }

  // 8. Non-trivial bounded numeric fields (e.g. tight percentages, fractional steps, or negative domain ranges)
  const stepNum = typeof input.step === 'number' ? input.step : Number(input.step);
  const hasFineStep = Number.isFinite(stepNum) && stepNum > 0 && stepNum < 0.1;
  const hasBoundedPercentOrRatio =
    input.min !== undefined &&
    input.max !== undefined &&
    ((input.max <= 100 && input.unit === '%') || input.min < 0);

  if (hasFineStep || hasBoundedPercentOrRatio) {
    return {
      title,
      content:
        input.min !== undefined && input.min < 0
          ? 'Supports negative and positive values within the allowed boundary range.'
          : 'Enter a precise value within the valid domain limits shown below.',
      example: input.placeholder || undefined,
      bounds,
    };
  }

  return null;
}

import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';
import { convertUnitFamily, type UnitFactorEntry } from '../../../engine/kernels/stemKernels';

function unitSpec(
  slug: string,
  title: string,
  inputLabel: string,
  formulaDisplay: string,
  table: Record<string, UnitFactorEntry>,
  defaultFrom: string,
  defaultTo: string,
  defaultVal = 10,
  precision = 6
): CalculatorSpec {
  const options = Object.entries(table).map(([value, entry]) => ({ value, label: entry.label }));
  return makeFormulaSpec({
    slug,
    title,
    category: 'unit-converters',
    formulaDisplay,
    inputs: [
      { id: 'amount', label: inputLabel, type: 'number', defaultValue: defaultVal, min: -1e12, max: 1e12, step: 1 },
      { id: 'from', label: 'Source Unit', type: 'select', defaultValue: defaultFrom, options },
      { id: 'to', label: 'Target Unit', type: 'select', defaultValue: defaultTo, options },
    ],
    compute: (n, raw) => {
      const fromKey = String(raw.from ?? defaultFrom);
      const toKey = String(raw.to ?? defaultTo);
      const res = convertUnitFamily(n.amount, fromKey, toKey, table, precision);
      if (res.isError) return { primary: 0, unit: '', label: '', error: res.errorMessage };
      return {
        primary: res.primaryValue!,
        unit: res.primaryUnit!,
        label: res.primaryLabel!,
        secondary: res.secondaryOutputs,
        steps: res.steps,
      };
    },
  });
}

export const stage2ConverterPart2Specs: CalculatorSpec[] = [
  unitSpec(
    'standard-gas-flow-scfm-nm3-hr-slpm-converter',
    'Standard Gas Flow Rate (SCFM, Nm³/h, SLPM, MMSCFD) Converter',
    'Standard Gas Flow Rate',
    '1 Nm³/h = 16.6667 SLPM ≈ 0.58858 SCFM (at 0°C/1 atm reference normalization)',
    {
      nm3h: { label: 'Normal Cubic Meter per Hour (Nm³/h)', toSi: 1 },
      slpm: { label: 'Standard Liter per Minute (SLPM)', toSi: 0.06 },
      scfm: { label: 'Standard Cubic Feet per Min (SCFM)', toSi: 1.6990108 },
      scfh: { label: 'Standard Cubic Feet per Hour (SCFH)', toSi: 0.02831685 },
      mmscfd: { label: 'Million SCF per Day (MMSCFD)', toSi: 1179.8686 },
    },
    'scfm',
    'nm3h',
    100,
    4
  ),

  unitSpec(
    'specific-strength-kn-m-kg-breaking-length-converter',
    'Specific Strength (kN·m/kg, kJ/kg, Breaking Length km) Converter',
    'Strength-to-Weight Ratio',
    '1 kN·m/kg = 1 MPa/(g/cm³) = 1 kJ/kg; 1 km breaking length ≈ 9.80665 kN·m/kg',
    {
      knmkg: { label: 'kN·m/kg (or MPa/(g/cm³))', toSi: 1 },
      nmkg: { label: 'N·m/kg (J/kg)', toSi: 1e-3 },
      kmbreak: { label: 'Breaking Length (km, free-hanging)', toSi: 9.80665 },
      ksilbin3: { label: 'ksi / (lb/in³) [×10³ in]', toSi: 0.2490889 },
    },
    'knmkg',
    'kmbreak',
    1200,
    4
  ),

  unitSpec(
    'wear-rate-mm3-nm-cm3-kwh-converter',
    'Tribology Specific Wear Rate (mm³/(N·m), cm³/(kW·h)) Converter',
    'Archard Specific Wear Rate k',
    '1 mm³/(N·m) = 10⁻⁹ m³/J = 3,600 cm³/(kW·h)',
    {
      mm3nm: { label: 'mm³ / (N·m)', toSi: 1 },
      m3j: { label: 'm³ / (N·m) [m²/N]', toSi: 1e9 },
      cm3kwh: { label: 'cm³ / (kW·h)', toSi: 1 / 3600 },
      in3lbfft: { label: 'in³ / (lbf·ft)', toSi: 12086.478 },
    },
    'mm3nm',
    'cm3kwh',
    0.05,
    5
  ),

  unitSpec(
    'coating-thickness-micron-mil-angstrom-gauge-converter',
    'Film & Coating Thickness (Micron, Mil/Thou, Gauge, Ångström) Converter',
    'Film / Coating Thickness',
    '1 mil (thou) = 25.4 µm = 100 poly gauge = 254,000 Å',
    {
      um: { label: 'Micrometer / Micron (µm)', toSi: 1 },
      mm: { label: 'Millimeter (mm)', toSi: 1000 },
      mil: { label: 'Mil / Thou (0.001 in)', toSi: 25.4 },
      gauge: { label: 'Plastic Film Gauge (100 = 1 mil)', toSi: 0.254 },
      nm: { label: 'Nanometer (nm)', toSi: 1e-3 },
      angstrom: { label: 'Ångström (Å)', toSi: 1e-4 },
    },
    'mil',
    'um',
    5,
    4
  ),

  makeFormulaSpec({
    slug: 'wire-gauge-awg-diameter-mm-area-mm2-converter',
    title: 'AWG Wire Gauge to Diameter (mm, in) & Cross-Sectional Area (mm²) Converter',
    category: 'unit-converters',
    formulaDisplay: 'd(mm) = 0.127 × 92^((36 − n) / 39); Area = (π/4)d²; 0000 = −3, 000 = −2, 00 = −1',
    inputs: [
      { id: 'awg', label: 'AWG Size (−3=4/0, −2=3/0, −1=2/0, 0=1/0, 1..40)', type: 'number', defaultValue: 12, min: -3, max: 40, step: 1 },
    ],
    compute: (n) => {
      if (n.awg < -3 || n.awg > 40) return { primary: 0, unit: '', label: '', error: 'Standard AWG range is −3 (4/0) through 40.' };
      const dMm = 0.127 * Math.pow(92, (36 - n.awg) / 39);
      const dIn = dMm / 25.4;
      const areaMm2 = (Math.PI / 4) * dMm * dMm;
      const kcmil = (dIn * 1000) ** 2 / 1000;
      const ohmPerKm = (0.017241 / areaMm2) * 1000; // copper 20°C
      const labelAwg = n.awg <= 0 ? `${Math.abs(Math.round(n.awg)) + 1}/0 AWG` : `${Math.round(n.awg)} AWG`;
      return {
        primary: fmtNum(areaMm2, 3),
        unit: 'mm²',
        label: `Conductor Cross-Section (${labelAwg})`,
        secondary: [
          { label: 'Diameter (mm / inches)', value: `${fmtNum(dMm, 3)} mm (${fmtNum(dIn, 4)} in)` },
          { label: 'Circular Area (kcmil / MCM)', value: `${fmtNum(kcmil, 2)} kcmil` },
          { label: 'Solid Copper Resistance @ 20°C', value: `${fmtNum(ohmPerKm, 2)} Ω/km` },
        ],
      };
    },
  }),

  unitSpec(
    'surface-roughness-ra-microinch-micrometer-converter',
    'Surface Roughness Ra (µm, µin, nm, mil) Converter',
    'Average Roughness Ra',
    '1 µm = 39.37008 µin (microinches) = 1,000 nm',
    {
      um: { label: 'Micrometer (µm Ra)', toSi: 1 },
      uin: { label: 'Microinch (µin Ra)', toSi: 0.0254 },
      nm: { label: 'Nanometer (nm Ra)', toSi: 1e-3 },
      mm: { label: 'Millimeter (mm Ra)', toSi: 1000 },
    },
    'uin',
    'um',
    63,
    4
  ),

  unitSpec(
    'irrigation-application-acre-inch-mm-m3-ha-converter',
    'Irrigation Depth & Volume per Area (mm, m³/ha, Acre-Inch, gal/ft²) Converter',
    'Irrigation Application',
    '1 mm depth = 10 m³/ha = 1 L/m²; 1 acre-inch/acre = 25.4 mm = 27,154.29 US gal/acre',
    {
      mm: { label: 'Millimeter Depth (mm)', toSi: 1 },
      m3ha: { label: 'Cubic Meter per Hectare (m³/ha)', toSi: 0.1 },
      acrein: { label: 'Acre-Inch per Acre', toSi: 25.4 },
      galft2: { label: 'US Gallon per Square Foot (gal/ft²)', toSi: 40.7458 },
      in: { label: 'Inch Depth (in)', toSi: 25.4 },
    },
    'acrein',
    'm3ha',
    1.5,
    3
  ),

  unitSpec(
    'yarn-linear-density-tex-denier-dtex-grist-converter',
    'Textile Yarn Count Direct Systems (Tex, dtex, Denier, Jute Grist) Converter',
    'Yarn Linear Density',
    '1 tex = 10 dtex = 9 denier = 1 g/1,000 m',
    {
      tex: { label: 'Tex (g per 1,000 m)', toSi: 1 },
      dtex: { label: 'Decitex (dtex, g per 10 km)', toSi: 0.1 },
      den: { label: 'Denier (g per 9,000 m)', toSi: 1 / 9 },
      mtex: { label: 'Millitex (mtex)', toSi: 1e-3 },
      grist: { label: 'Scottish Jute Grist (lb/14,400 yd)', toSi: 34.4482 },
    },
    'den',
    'dtex',
    75,
    4
  ),

  unitSpec(
    'fabric-weight-gsm-oz-yd2-momme-converter',
    'Fabric & Silk Weight (GSM, oz/yd², oz/ft², Momme) Converter',
    'Fabric Areal Weight',
    '1 oz/yd² ≈ 33.90575 g/m²; 1 Silk Momme (mm) ≈ 4.340 g/m²',
    {
      gsm: { label: 'Grams per Square Meter (GSM)', toSi: 1 },
      ozyd2: { label: 'Ounces per Square Yard (oz/yd²)', toSi: 33.905747 },
      ozft2: { label: 'Ounces per Square Foot (oz/ft²)', toSi: 305.1517 },
      momme: { label: 'Silk Momme Weight (mm)', toSi: 4.340 },
    },
    'ozyd2',
    'gsm',
    12,
    3
  ),

  unitSpec(
    'leather-thickness-oz-mm-iron-gauge-converter',
    'Leather Thickness (Ounces, Millimeters, Irons, Mils) Converter',
    'Leather Hide Thickness',
    '1 Leather Ounce (oz) = 1/64 inch ≈ 0.396875 mm; 1 Iron = 1/48 inch ≈ 0.52917 mm',
    {
      mm: { label: 'Millimeter (mm)', toSi: 1 },
      oz: { label: 'Leather Ounce (1/64 in)', toSi: 0.396875 },
      iron: { label: 'Shoe Sole Iron (1/48 in)', toSi: 25.4 / 48 },
      mil: { label: 'Mil / Thou (0.001 in)', toSi: 0.0254 },
      in: { label: 'Inch (in)', toSi: 25.4 },
    },
    'oz',
    'mm',
    8.5,
    4
  ),

  unitSpec(
    'salinity-ppt-psu-specific-gravity-tds-converter',
    'Aquarium & Ocean Salinity (ppt, PSU, %, mg/L TDS) Converter',
    'Water Salinity',
    '1% = 10 ppt (‰) ≈ 10 PSU = 10,000 mg/L; Typical seawater ≈ 35 PSU (SG ≈ 1.026)',
    {
      ppt: { label: 'Parts per Thousand (ppt / ‰)', toSi: 1 },
      psu: { label: 'Practical Salinity Units (PSU)', toSi: 1 },
      pct: { label: 'Percent Salinity (% w/w)', toSi: 10 },
      mgl: { label: 'Milligrams per Liter (mg/L / ppm)', toSi: 0.001 },
    },
    'psu',
    'pct',
    35,
    4
  )
];

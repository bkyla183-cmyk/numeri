import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';
import { convertUnitFamily, type UnitFactorEntry } from '../../../engine/kernels/stemKernels';

function unitSpec(
  slug: string,
  title: string,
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
      { id: 'amount', label: 'Magnitude to Convert', type: 'number', defaultValue: defaultVal, min: -1e9, max: 1e9, step: 1 },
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

export const stage1ConverterSpecs: CalculatorSpec[] = [
  unitSpec(
    'astronomical-distance-au-lightyear-parsec-converter',
    'Astronomical Distance (AU, Light-Year, Parsec, km) Converter',
    '1 AU = 1.495978707×10¹¹ m; 1 ly = 9.46073×10¹⁵ m; 1 pc = 3.0856776×10¹⁶ m',
    {
      km: { label: 'Kilometer (km)', toSi: 1e3 },
      au: { label: 'Astronomical Unit (AU)', toSi: 149597870700 },
      ly: { label: 'Light-Year (ly)', toSi: 9460730472580800 },
      pc: { label: 'Parsec (pc)', toSi: 30856775814913673 },
      kpc: { label: 'Kiloparsec (kpc)', toSi: 3.0856775814913673e19 },
    },
    'pc',
    'ly',
    4.24,
    5
  ),
  unitSpec(
    'surveying-chain-furlong-rod-link-converter',
    'Land Surveying (Chain, Rod, Link, Furlong, Meter) Converter',
    '1 Gunter Chain = 20.1168 m = 4 rods = 100 links; 1 furlong = 10 chains',
    {
      m: { label: 'Meter (m)', toSi: 1 },
      ft: { label: 'US Survey Foot', toSi: 1200 / 3937 },
      link: { label: "Gunter's Link", toSi: 0.201168 },
      rod: { label: 'Rod / Perch / Pole', toSi: 5.0292 },
      chain: { label: "Gunter's Chain (66 ft)", toSi: 20.1168 },
      furlong: { label: 'Furlong (660 ft)', toSi: 201.168 },
    },
    'chain',
    'm',
    10,
    4
  ),
  unitSpec(
    'nautical-cable-fathom-league-mile-converter',
    'Maritime Nautical (Nautical Mile, Cable, Fathom, League) Converter',
    '1 nmi = 1,852 m; 1 fathom = 6 ft = 1.8288 m; 1 nautical league = 3 nmi',
    {
      m: { label: 'Meter (m)', toSi: 1 },
      fathom: { label: 'Fathom (6 ft)', toSi: 1.8288 },
      cable_int: { label: 'International Cable (0.1 nmi)', toSi: 185.2 },
      nmi: { label: 'Nautical Mile (nmi)', toSi: 1852 },
      league: { label: 'Marine League (3 nmi)', toSi: 5556 },
    },
    'nmi',
    'cable_int',
    12,
    4
  ),
  unitSpec(
    'microscopic-angstrom-nanometer-micron-converter',
    'Microscopic & Atomic Length (pm, Å, nm, µm, mil) Converter',
    '1 Å = 10⁻¹⁰ m; 1 µm = 10⁻⁶ m; 1 mil = 25.4 µm',
    {
      pm: { label: 'Picometer (pm)', toSi: 1e-12 },
      angstrom: { label: 'Angstrom (Å)', toSi: 1e-10 },
      nm: { label: 'Nanometer (nm)', toSi: 1e-9 },
      um: { label: 'Micrometer / Micron (µm)', toSi: 1e-6 },
      mil: { label: 'Thou / Mil (0.001 in)', toSi: 2.54e-5 },
      mm: { label: 'Millimeter (mm)', toSi: 1e-3 },
    },
    'angstrom',
    'nm',
    5500,
    4
  ),
  unitSpec(
    'dry-grain-bushel-peck-quart-converter',
    'Agricultural Dry Volume (Bushel, Peck, Dry Quart, Liter) Converter',
    '1 US Bushel = 35.23907 L = 4 Pecks = 32 Dry Quarts',
    {
      l: { label: 'Liter (L)', toSi: 0.001 },
      dry_pt: { label: 'US Dry Pint', toSi: 0.00055061047 },
      dry_qt: { label: 'US Dry Quart', toSi: 0.0011012209 },
      peck: { label: 'US Peck', toSi: 0.0088097675 },
      bushel_us: { label: 'US Struck Bushel', toSi: 0.0352390702 },
      bushel_imp: { label: 'Imperial Bushel', toSi: 0.03636872 },
    },
    'bushel_us',
    'l',
    25,
    4
  ),
  unitSpec(
    'petroleum-barrel-gallon-liter-cubic-meter-converter',
    'Oil & Fuel Volume (Oil Barrel bbl, US/UK Gallon, Liter, m³) Converter',
    '1 Oil Barrel (bbl) = 42 US Gallons = 158.9873 L = 0.158987 m³',
    {
      l: { label: 'Liter (L)', toSi: 0.001 },
      gal_us: { label: 'US Liquid Gallon', toSi: 0.003785411784 },
      gal_imp: { label: 'Imperial UK Gallon', toSi: 0.00454609 },
      bbl_oil: { label: 'Crude Oil Barrel (42 gal)', toSi: 0.158987294928 },
      m3: { label: 'Cubic Meter (m³)', toSi: 1 },
    },
    'bbl_oil',
    'gal_us',
    100,
    3
  ),
  unitSpec(
    'lumber-board-foot-cord-cubic-meter-converter',
    'Timber & Lumber Volume (Board Foot, Firewood Cord, Cubic Foot, m³) Converter',
    '1 Board Foot = 144 in³ = 0.00235974 m³; 1 Cord = 128 ft³ = 3.62456 m³',
    {
      m3: { label: 'Cubic Meter (m³)', toSi: 1 },
      bdft: { label: 'Board Foot (fbm)', toSi: 0.0023597372 },
      ft3: { label: 'Cubic Foot (ft³)', toSi: 0.0283168466 },
      stere: { label: 'Stacked Firewood Stere (m³)', toSi: 1 },
      cord: { label: 'Full Cord (128 ft³)', toSi: 3.62455636 },
    },
    'cord',
    'bdft',
    2,
    2
  ),
  unitSpec(
    'precious-gem-carat-grain-gram-tola-converter',
    'Gemstone & Bullion Mass (Metric Carat, Grain, Gram, Tola, Momme) Converter',
    '1 Metric Carat = 200 mg = 0.2 g; 1 Grain = 64.79891 mg; 1 Tola = 11.6638 g',
    {
      mg: { label: 'Milligram (mg)', toSi: 1e-6 },
      grain: { label: 'Troy/Avoirdupois Grain (grains)', toSi: 0.00006479891 },
      ct: { label: 'Metric Carat (ct)', toSi: 0.0002 },
      g: { label: 'Gram (g)', toSi: 0.001 },
      momme: { label: 'Pearl Momme', toSi: 0.00375 },
      tola: { label: 'South Asian Tola', toSi: 0.0116638038 },
      ozt: { label: 'Troy Ounce (ozt)', toSi: 0.0311034768 },
    },
    'ozt',
    'ct',
    1,
    3
  ),
  unitSpec(
    'pharmaceutical-apothecaries-dram-scruple-grain-converter',
    'Apothecaries Mass (Grain, Scruple, Dram, Apothecaries Ounce, Gram) Converter',
    '1 Scruple = 20 grains; 1 Dram = 3 scruples; 1 Apoth Oz = 8 drams = 31.1035 g',
    {
      mg: { label: 'Milligram (mg)', toSi: 1e-6 },
      grain: { label: 'Grain (gr)', toSi: 0.00006479891 },
      scruple: { label: 'Scruple (20 gr)', toSi: 0.0012959782 },
      dram_ap: { label: 'Apothecaries Dram (60 gr)', toSi: 0.0038879346 },
      g: { label: 'Gram (g)', toSi: 0.001 },
      oz_ap: { label: 'Apothecaries Ounce', toSi: 0.0311034768 },
    },
    'dram_ap',
    'g',
    4,
    4
  ),
  unitSpec(
    'shipping-metric-short-long-ton-slug-converter',
    'Heavy Mass & Inertia (Metric Tonne, Short Ton, Long Ton, Slug) Converter',
    '1 Metric Tonne = 1,000 kg; Short Ton = 907.1847 kg; Long Ton = 1,016.047 kg',
    {
      kg: { label: 'Kilogram (kg)', toSi: 1 },
      slug: { label: 'Imperial Slug (lbf·s²/ft)', toSi: 14.5939029 },
      short_ton: { label: 'US Short Ton (2,000 lb)', toSi: 907.18474 },
      tonne: { label: 'Metric Tonne (1,000 kg)', toSi: 1000 },
      long_ton: { label: 'UK Long Ton (2,240 lb)', toSi: 1016.0469088 },
    },
    'tonne',
    'short_ton',
    15,
    4
  ),
  unitSpec(
    'hvac-refrigeration-ton-btu-kw-kcal-converter',
    'HVAC Cooling & Heating Power (Ton of Refrigeration, BTU/h, kW, kcal/h) Converter',
    '1 Ton Refrigeration = 12,000 BTU/hr = 3.51685 kW',
    {
      w: { label: 'Watt (W)', toSi: 1 },
      btuh: { label: 'BTU per Hour (BTU/h)', toSi: 0.29307107 },
      kcalh: { label: 'Kilocalorie per Hour (kcal/h)', toSi: 1.163 },
      kw: { label: 'Kilowatt (kW)', toSi: 1000 },
      ton_ref: { label: 'Ton of Refrigeration (12k BTU/h)', toSi: 3516.85284 },
    },
    'ton_ref',
    'kw',
    3.5,
    4
  ),
  unitSpec(
    'solar-irradiance-heat-flux-w-m2-btu-ft2-converter',
    'Heat Flux & Solar Irradiance (W/m², kW/m², BTU/h·ft², Langley/min) Converter',
    '1 W/m² = 0.316998 BTU/(h·ft²); 1 Langley/min = 697.33 W/m²',
    {
      wm2: { label: 'Watt per m² (W/m²)', toSi: 1 },
      kwm2: { label: 'Kilowatt per m² (kW/m²)', toSi: 1000 },
      btuhft2: { label: 'BTU / (hr·ft²)', toSi: 3.15459075 },
      langley_min: { label: 'Langley per Minute', toSi: 697.3333 },
    },
    'kwm2',
    'btuhft2',
    1.0,
    3
  ),
  unitSpec(
    'vacuum-pressure-torr-micron-mbar-inhg-converter',
    'Vacuum & Barometric Pressure (Torr, mTorr/Micron, mbar, inHg, Pa) Converter',
    '1 atm = 760 Torr = 1013.25 mbar = 29.9213 inHg = 101,325 Pa',
    {
      pa: { label: 'Pascal (Pa)', toSi: 1 },
      mtorr: { label: 'Millitorr / Micron Hg (µmHg)', toSi: 0.13332237 },
      mbar: { label: 'Millibar / hPa', toSi: 100 },
      torr: { label: 'Torr / mmHg', toSi: 133.322368 },
      inhg: { label: 'Inch of Mercury (inHg)', toSi: 3386.389 },
      atm: { label: 'Standard Atmosphere (atm)', toSi: 101325 },
    },
    'inhg',
    'mbar',
    29.92,
    2
  ),
  unitSpec(
    'stress-elastic-modulus-mpa-gpa-ksi-psi-converter',
    'Structural Stress & Modulus (MPa, GPa, psi, ksi, kgf/cm²) Converter',
    '1 GPa = 1,000 MPa = 145.0377 ksi',
    {
      pa: { label: 'Pascal (Pa)', toSi: 1 },
      psi: { label: 'Pound per sq in (psi)', toSi: 6894.75729 },
      kgf_cm2: { label: 'kgf / cm² (at)', toSi: 98066.5 },
      mpa: { label: 'Megapascal (MPa / N·mm⁻²)', toSi: 1e6 },
      ksi: { label: 'Kilopound per sq in (ksi)', toSi: 6.89475729e6 },
      gpa: { label: 'Gigapascal (GPa)', toSi: 1e9 },
    },
    'mpa',
    'ksi',
    400,
    4
  ),
  unitSpec(
    'specific-energy-calorific-mj-kg-btu-lb-kwh-kg-converter',
    'Fuel Specific Energy (MJ/kg, BTU/lb, kWh/kg, kcal/kg) Converter',
    '1 MJ/kg = 429.923 BTU/lb = 0.27778 kWh/kg',
    {
      jkg: { label: 'Joule per kg (J/kg)', toSi: 1 },
      btulb: { label: 'BTU per Pound (BTU/lb)', toSi: 2326 },
      kcalkg: { label: 'Kilocalorie per kg (kcal/kg)', toSi: 4184 },
      mjkg: { label: 'Megajoule per kg (MJ/kg)', toSi: 1e6 },
      kwhkg: { label: 'Kilowatt-hour per kg (kWh/kg)', toSi: 3.6e6 },
    },
    'mjkg',
    'btulb',
    44,
    2
  ),
  unitSpec(
    'electrical-capacitance-farad-uf-nf-pf-converter',
    'Electrical Capacitance (Farad, mF, µF, nF, pF) Converter',
    '1 µF = 1,000 nF = 1,000,000 pF = 10⁻⁶ F',
    {
      pf: { label: 'Picofarad (pF)', toSi: 1e-12 },
      nf: { label: 'Nanofarad (nF)', toSi: 1e-9 },
      uf: { label: 'Microfarad (µF)', toSi: 1e-6 },
      mf: { label: 'Millifarad (mF)', toSi: 1e-3 },
      f: { label: 'Farad (F)', toSi: 1 },
    },
    'uf',
    'nf',
    0.47,
    3
  ),
  unitSpec(
    'electrical-inductance-henry-mh-uh-nh-converter',
    'Electrical Inductance (Henry, mH, µH, nH) Converter',
    '1 H = 1,000 mH = 10⁶ µH = 10⁹ nH',
    {
      nh: { label: 'Nanohenry (nH)', toSi: 1e-9 },
      uh: { label: 'Microhenry (µH)', toSi: 1e-6 },
      mh: { label: 'Millihenry (mH)', toSi: 1e-3 },
      h: { label: 'Henry (H)', toSi: 1 },
    },
    'mh',
    'uh',
    4.7,
    3
  ),
  unitSpec(
    'electrical-conductance-siemens-mho-microsiemens-converter',
    'Water & Electrical Conductance (S, mS, µS, Mho) Converter',
    '1 Siemens (S) = 1 Mho = 1,000 mS = 1,000,000 µS',
    {
      us: { label: 'Microsiemens (µS)', toSi: 1e-6 },
      ms: { label: 'Millisiemens (mS)', toSi: 1e-3 },
      s: { label: 'Siemens (S / ℧ Mho)', toSi: 1 },
      ks: { label: 'Kilosiemens (kS)', toSi: 1e3 },
    },
    'ms',
    'us',
    1.45,
    2
  ),
  unitSpec(
    'radioactive-absorbed-dose-gray-rad-joule-kg-converter',
    'Radiation Absorbed Dose (Gray Gy, mGy, rad, erg/g) Converter',
    '1 Gray (Gy) = 1 J/kg = 100 rad = 10,000 erg/g',
    {
      ugy: { label: 'Microgray (µGy)', toSi: 1e-6 },
      mgy: { label: 'Milligray (mGy)', toSi: 1e-3 },
      rad: { label: 'Rad (0.01 Gy)', toSi: 0.01 },
      gy: { label: 'Gray (Gy = J/kg)', toSi: 1 },
    },
    'gy',
    'rad',
    2.5,
    3
  ),
  unitSpec(
    'paper-weight-gsm-bond-cover-index-converter',
    'Paper Stock Weight (GSM, US 20 lb Bond, Cover, Offset Text) Converter',
    'GSM = lb × Basis Factor (Bond 3.759, Text 1.480, Cover 2.705)',
    {
      gsm: { label: 'Grams per sq Meter (g/m² GSM)', toSi: 1 },
      bond: { label: 'US Bond / Writing (17×22 lb)', toSi: 3.7597 },
      text: { label: 'US Book / Offset Text (25×38 lb)', toSi: 1.4802 },
      cover: { label: 'US Cover Stock (20×26 lb)', toSi: 2.7048 },
      index: { label: 'US Index Card (25.5×30.5 lb)', toSi: 1.8087 },
    },
    'bond',
    'gsm',
    24,
    2
  ),
  unitSpec(
    'sound-pressure-pascal-bar-microbar-db-spl-converter',
    'Acoustic Sound Pressure (Pa, µPa, µbar/dyne·cm⁻², psi) Converter',
    '1 Pa = 10 µbar = 1,000,000 µPa (Ref threshold P₀ = 20 µPa)',
    {
      upa: { label: 'Micropascal (µPa)', toSi: 1e-6 },
      ubar: { label: 'Microbar / dyne·cm⁻² (µbar)', toSi: 0.1 },
      pa: { label: 'Pascal (Pa)', toSi: 1 },
      kpa: { label: 'Kilopascal (kPa)', toSi: 1000 },
    },
    'pa',
    'ubar',
    2,
    4
  ),
  unitSpec(
    'angular-velocity-rad-s-rpm-deg-s-rps-converter',
    'Angular Velocity & Shaft Speed (rad/s, RPM, RPS/Hz, °/s) Converter',
    'ω (rad/s) = 2π × RPM / 60 = (π/180) × (°/s)',
    {
      rads: { label: 'Radians per Second (rad/s)', toSi: 1 },
      degs: { label: 'Degrees per Second (°/s)', toSi: Math.PI / 180 },
      rpm: { label: 'Revolutions per Minute (RPM)', toSi: (2 * Math.PI) / 60 },
      rps: { label: 'Revolutions per Second (RPS / Hz)', toSi: 2 * Math.PI },
    },
    'rpm',
    'rads',
    1800,
    4
  )
];

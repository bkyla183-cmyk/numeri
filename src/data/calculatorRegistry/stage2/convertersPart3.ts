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

export const stage2ConverterPart3Specs: CalculatorSpec[] = [
  unitSpec(
    'aviation-vertical-speed-fpm-m-s-converter',
    'Aviation Climb & Descent Vertical Speed (ft/min, m/s, m/min) Converter',
    'Vertical Speed Rate',
    '1 m/s = 196.8504 ft/min (fpm); 1,000 ft/min ≈ 5.08 m/s',
    {
      fpm: { label: 'Feet per Minute (ft/min)', toSi: 0.00508 },
      ms: { label: 'Meter per Second (m/s)', toSi: 1 },
      mmin: { label: 'Meter per Minute (m/min)', toSi: 1 / 60 },
      kmh: { label: 'Kilometer per Hour (km/h)', toSi: 1 / 3.6 },
      kt: { label: 'Knot (kt)', toSi: 0.5144444 },
    },
    'fpm',
    'ms',
    1800,
    4
  ),

  unitSpec(
    'barometric-altimeter-hpa-mbar-inhg-mmhg-converter',
    'Aviation Altimeter & Barometric Pressure (hPa, mbar, inHg, mmHg) Converter',
    'Altimeter / Barometric Pressure',
    'Standard ISA Sea Level = 1,013.25 hPa (mbar) = 29.92126 inHg = 760 mmHg',
    {
      hpa: { label: 'Hectopascal / Millibar (hPa / mbar)', toSi: 100 },
      inhg: { label: 'Inches of Mercury (inHg @ 0°C)', toSi: 3386.389 },
      mmhg: { label: 'Millimeters of Mercury (mmHg / Torr)', toSi: 133.3223874 },
      kpa: { label: 'Kilopascal (kPa)', toSi: 1000 },
      psi: { label: 'Pound per Square Inch (psi)', toSi: 6894.7573 },
      atm: { label: 'Standard Atmosphere (atm)', toSi: 101325 },
    },
    'inhg',
    'hpa',
    29.92,
    4
  ),

  unitSpec(
    'wind-speed-beaufort-knots-mph-kmh-m-s-converter',
    'Marine & Aviation Wind Speed (Knots, m/s, km/h, mph, ft/s) Converter',
    'Wind Speed',
    '1 knot = 1 nmi/hr = 1.852 km/h ≈ 1.15078 mph ≈ 0.514444 m/s',
    {
      kt: { label: 'Knot (kt)', toSi: 0.51444444 },
      ms: { label: 'Meter per Second (m/s)', toSi: 1 },
      kmh: { label: 'Kilometer per Hour (km/h)', toSi: 1 / 3.6 },
      mph: { label: 'Miles per Hour (mph)', toSi: 0.44704 },
      fts: { label: 'Feet per Second (ft/s)', toSi: 0.3048 },
    },
    'kt',
    'mph',
    25,
    4
  ),

  unitSpec(
    'ship-displacement-register-ton-long-short-metric-converter',
    'Marine Displacement & Register Tonnage (Metric, Long, Short, Register Ton) Converter',
    'Vessel Weight / Tonnage',
    '1 Long Ton = 1,016.047 kg; 1 Short Ton = 907.185 kg; 1 Register Ton = 100 ft³ (2.83168 m³ water eq)',
    {
      mt: { label: 'Metric Tonne (1,000 kg)', toSi: 1000 },
      lt: { label: 'Imperial Long Ton (2,240 lb)', toSi: 1016.0469 },
      st: { label: 'US Short Ton (2,000 lb)', toSi: 907.18474 },
      regwater: { label: 'Register Ton Freshwater Eq (100 ft³)', toSi: 2831.68466 },
      kg: { label: 'Kilogram (kg)', toSi: 1 },
    },
    'lt',
    'mt',
    10000,
    3
  ),

  makeFormulaSpec({
    slug: 'freight-chargeable-weight-cbm-dim-factor-converter',
    title: 'Air & Ocean Freight Volumetric DIM Weight (kg, lb, CBM) Converter',
    category: 'unit-converters',
    formulaDisplay: 'Chargeable = max(Actual kg, CBM × Mode Factor); Air = 166.67 kg/CBM (L×W×H/6000); Courier = 200 kg/CBM',
    inputs: [
      { id: 'cbm', label: 'Shipment Volume (Cubic Meters m³ / CBM)', type: 'number', defaultValue: 2.4, min: 0, max: 1e5, step: 0.1 },
      { id: 'actualKg', label: 'Actual Gross Scale Weight (kg)', type: 'number', defaultValue: 320, min: 0, max: 1e7, step: 10 },
      {
        id: 'mode',
        label: 'Carrier Volumetric Divisor',
        type: 'select',
        defaultValue: '166.6667',
        options: [
          { value: '166.6667', label: 'IATA Air Freight (1 CBM = 166.67 kg / div 6000)' },
          { value: '200', label: 'Express Courier DHL/FedEx (1 CBM = 200 kg / div 5000)' },
          { value: '333.3333', label: 'Road LTL Freight (1 CBM = 333.33 kg / div 3000)' },
          { value: '1000', label: 'Ocean LCL W/M (1 CBM = 1,000 kg)' },
        ],
      },
    ],
    compute: (n, raw) => {
      if (n.cbm < 0 || n.actualKg < 0 || (n.cbm === 0 && n.actualKg === 0)) {
        return { primary: 0, unit: '', label: '', error: 'Volume and weight cannot be negative and one must be > 0.' };
      }
      const factor = parseFloat(String(raw.mode || '166.6667')) || 166.6667;
      const volKg = n.cbm * factor;
      const chargeableKg = Math.max(n.actualKg, volKg);
      return {
        primary: fmtNum(chargeableKg, 1),
        unit: 'kg',
        label: 'Billable Chargeable Weight',
        secondary: [
          { label: 'Volumetric Weight (CBM × Factor)', value: `${fmtNum(volKg, 1)} kg (${fmtNum(volKg * 2.20462, 1)} lb)` },
          { label: 'Billed Basis', value: volKg > n.actualKg ? 'Volumetric / Dimensional Weight Applies' : 'Actual Scale Weight Applies' },
          { label: 'Volume in Cubic Feet', value: `${fmtNum(n.cbm * 35.3147, 2)} ft³` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'color-temperature-kelvin-mired-reciprocal-converter',
    title: 'Lighting Color Temperature (Kelvin ↔ Mired MK⁻¹) Converter',
    category: 'unit-converters',
    formulaDisplay: 'Mired (MK⁻¹) = 1,000,000 / T(Kelvin); Filter Shift ΔMired = Mired_target − Mired_source',
    inputs: [
      { id: 'val', label: 'Temperature Value', type: 'number', defaultValue: 5600, min: 10, max: 1e6, step: 100 },
      {
        id: 'mode',
        label: 'Conversion Direction',
        type: 'select',
        defaultValue: 'k_to_mired',
        options: [
          { value: 'k_to_mired', label: 'Kelvin (K) → Mired (MK⁻¹)' },
          { value: 'mired_to_k', label: 'Mired (MK⁻¹) → Kelvin (K)' },
        ],
      },
    ],
    compute: (n, raw) => {
      if (n.val <= 0) return { primary: 0, unit: '', label: '', error: 'Kelvin and Mired values must be strictly positive.' };
      const isK = raw.mode !== 'mired_to_k';
      const out = 1e6 / n.val;
      const kelvin = isK ? n.val : out;
      const tone = kelvin < 3300 ? 'Warm Tungsten / Candlelight' : kelvin <= 5000 ? 'Neutral White / Halogen' : 'Daylight / Cool Blue';
      return {
        primary: fmtNum(out, 1),
        unit: isK ? 'mired (MK⁻¹)' : 'K',
        label: isK ? 'Micro Reciprocal Degrees (Mired)' : 'Correlated Color Temperature (Kelvin)',
        secondary: [{ label: 'Visual White-Balance Regime', value: tone }],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'camera-focal-length-full-frame-crop-factor-converter',
    title: 'Camera Lens Focal Length to 35mm Full-Frame Equivalent Converter',
    category: 'unit-converters',
    formulaDisplay: '35mm Equivalent Focal = Lens Focal × Sensor Crop Factor; Aperture Depth Eq = f/N × Crop',
    inputs: [
      { id: 'focalMm', label: 'Physical Lens Focal Length (mm)', type: 'number', defaultValue: 35, min: 1, max: 2000, step: 1 },
      { id: 'fStop', label: 'Lens Aperture (f-number)', type: 'number', defaultValue: 1.8, min: 0.7, max: 64, step: 0.2 },
      {
        id: 'sensor',
        label: 'Camera Sensor Crop Factor',
        type: 'select',
        defaultValue: '1.5',
        options: [
          { value: '1.5', label: 'APS-C Nikon / Sony / Fuji (1.5×)' },
          { value: '1.6', label: 'APS-C Canon (1.6×)' },
          { value: '2.0', label: 'Micro Four Thirds (2.0×)' },
          { value: '0.79', label: 'Medium Format 44×33mm (0.79×)' },
          { value: '1.0', label: 'Full Frame 35mm (1.0×)' },
        ],
      },
    ],
    compute: (n, raw) => {
      if (n.focalMm <= 0 || n.fStop <= 0) return { primary: 0, unit: '', label: '', error: 'Focal length and f-stop must be positive.' };
      const crop = parseFloat(String(raw.sensor || '1.5')) || 1.5;
      const eqFocal = n.focalMm * crop;
      const eqFStop = n.fStop * crop;
      const hFovDeg = (2 * Math.atan(36 / (2 * eqFocal)) * 180) / Math.PI;
      return {
        primary: fmtNum(eqFocal, 1),
        unit: 'mm eq',
        label: '35mm Full-Frame Equivalent Focal Length',
        secondary: [
          { label: 'Equivalent Depth-of-Field Aperture', value: `f/${fmtNum(eqFStop, 2)}` },
          { label: 'Horizontal Field of View (3:2)', value: `${fmtNum(hFovDeg, 1)}°` },
        ],
      };
    },
  }),

  unitSpec(
    'angle-arcminute-arcsecond-nato-mil-gradian-converter',
    'Precision Angle (Degree, Arcminute, Arcsecond, NATO Mil, Gradian) Converter',
    'Angular Measure',
    '1° = 60′ = 3,600″; 360° = 6,400 NATO mils = 400 gradians = 2π rad',
    {
      deg: { label: 'Degree (°)', toSi: 1 },
      arcmin: { label: 'Arcminute (′)', toSi: 1 / 60 },
      arcsec: { label: 'Arcsecond (″)', toSi: 1 / 3600 },
      mil: { label: 'NATO Artillery Mil (6400/rev)', toSi: 360 / 6400 },
      gon: { label: 'Gradian / Gon (400/rev)', toSi: 0.9 },
      rad: { label: 'Radian (rad)', toSi: 180 / Math.PI },
    },
    'arcmin',
    'mil',
    3.4377,
    5
  ),

  unitSpec(
    'solid-angle-steradian-square-degree-spat-converter',
    'Solid Angle (Steradian, Square Degree, Millisteradian, Spat) Converter',
    'Solid Angle Ω',
    '1 sphere = 4π sr ≈ 41,252.96 deg²; 1 sr ≈ 3,282.806 deg²',
    {
      sr: { label: 'Steradian (sr)', toSi: 1 },
      msr: { label: 'Millisteradian (msr)', toSi: 1e-3 },
      deg2: { label: 'Square Degree (deg²)', toSi: (Math.PI / 180) ** 2 },
      spat: { label: 'Spat / Full Sphere (4π sr)', toSi: 4 * Math.PI },
      hemi: { label: 'Hemisphere (2π sr)', toSi: 2 * Math.PI },
    },
    'sr',
    'deg2',
    1,
    4
  ),

  unitSpec(
    'specific-volume-m3-kg-ft3-lb-l-kg-converter',
    'Thermodynamic Specific Volume (m³/kg, L/kg, ft³/lb, gal/lb) Converter',
    'Specific Volume v = 1/ρ',
    '1 m³/kg = 1,000 L/kg ≈ 16.01846 ft³/lb',
    {
      m3kg: { label: 'Cubic Meter per kg (m³/kg)', toSi: 1 },
      lkg: { label: 'Liter per Kilogram (L/kg or cm³/g)', toSi: 1e-3 },
      ft3lb: { label: 'Cubic Foot per Pound (ft³/lb)', toSi: 0.06242796 },
      in3lb: { label: 'Cubic Inch per Pound (in³/lb)', toSi: 0.06242796 / 1728 },
    },
    'ft3lb',
    'm3kg',
    13.34,
    5
  ),

  unitSpec(
    'enzyme-activity-katal-iu-unit-mol-s-converter',
    'Biochemistry Enzyme Catalytic Activity (Katal, µkat, International Unit U) Converter',
    'Catalytic Activity',
    '1 katal (kat) = 1 mol/s = 6×10⁷ U (International Units, µmol/min); 1 U ≈ 16.6667 nkat',
    {
      kat: { label: 'Katal (kat = mol/s)', toSi: 1 },
      ukat: { label: 'Microkatal (µkat)', toSi: 1e-6 },
      nkat: { label: 'Nanokatal (nkat)', toSi: 1e-9 },
      iu: { label: 'Enzyme Unit (U = µmol/min)', toSi: 1 / 6e7 },
      miu: { label: 'Milliunit (mU)', toSi: 1 / 6e10 },
    },
    'iu',
    'nkat',
    120,
    4
  ),

  unitSpec(
    'baking-yeast-instant-active-dry-fresh-cake-converter',
    'Bakery Yeast Equivalents (Fresh Cake, Active Dry, Instant Dry) Converter',
    'Yeast Weight',
    'Standard ratio: 1 g Instant Yeast ≈ 1.33 g Active Dry Yeast ≈ 3.0 g Fresh Compressed Cake Yeast',
    {
      instant: { label: 'Instant / Rapid-Rise Dry Yeast (g)', toSi: 1 },
      active: { label: 'Active Dry Yeast (g)', toSi: 0.75 },
      fresh: { label: 'Fresh Compressed Cake Yeast (g)', toSi: 1 / 3 },
    },
    'fresh',
    'instant',
    21,
    2
  ),

  makeFormulaSpec({
    slug: 'oven-temperature-celsius-fahrenheit-gas-mark-converter',
    title: 'Oven Temperature (°C, °F, Convection Fan °C & UK Gas Mark) Converter',
    category: 'unit-converters',
    formulaDisplay: 'Gas Mark 1 = 135°C (275°F) + 14°C per Mark; Convection Fan ≈ Static °C − 20°C',
    inputs: [
      { id: 'val', label: 'Oven Setting Value', type: 'number', defaultValue: 180, min: 0.25, max: 600, step: 5 },
      {
        id: 'unit',
        label: 'Input Scale',
        type: 'select',
        defaultValue: 'c',
        options: [
          { value: 'c', label: 'Conventional Oven (°C)' },
          { value: 'f', label: 'Conventional Oven (°F)' },
          { value: 'fan_c', label: 'Convection Fan Oven (°C)' },
          { value: 'gas', label: 'UK Gas Mark (1–10)' },
        ],
      },
    ],
    compute: (n, raw) => {
      const u = String(raw.unit || 'c');
      let cStatic = n.val;
      if (u === 'f') cStatic = ((n.val - 32) * 5) / 9;
      else if (u === 'fan_c') cStatic = n.val + 20;
      else if (u === 'gas') {
        if (n.val <= 0) return { primary: 0, unit: '', label: '', error: 'Gas Mark must be > 0 (e.g., 0.25 to 10).' };
        cStatic = n.val < 1 ? 110 + 25 * n.val : 135 + 14 * (n.val - 1);
      }
      const fStatic = (cStatic * 9) / 5 + 32;
      const fanC = cStatic - 20;
      const gasMark = Math.max(0.25, 1 + (cStatic - 135) / 14);
      return {
        primary: u === 'f' ? fmtNum(cStatic, 0) : fmtNum(fStatic, 0),
        unit: u === 'f' ? '°C' : '°F',
        label: u === 'f' ? 'Conventional Static (°C)' : 'Conventional Static (°F)',
        secondary: [
          { label: 'Static °C / Convection Fan °C', value: `${fmtNum(cStatic, 0)}°C static / ${fmtNum(fanC, 0)}°C fan` },
          { label: 'Approx. UK Gas Mark', value: `Gas Mark ${fmtNum(gasMark, 1)}` },
        ],
      };
    },
  }),

  unitSpec(
    'indian-land-area-bigha-acre-cent-guntha-converter',
    'South Asian Land Area (Acre, Hectare, Cent, Guntha, Standard Bigha) Converter',
    'Land Parcel Area',
    '1 Acre = 100 Cents = 40 Gunthas = 4,046.856 m²; 1 Standard Pucca Bigha ≈ 2,529.29 m² (5/8 acre)',
    {
      acre: { label: 'Acre', toSi: 4046.8564224 },
      ha: { label: 'Hectare (ha)', toSi: 10000 },
      cent: { label: 'Cent (1/100 acre)', toSi: 40.468564 },
      guntha: { label: 'Guntha / Gunta (1/40 acre)', toSi: 101.17141 },
      bigha: { label: 'Standard Pucca Bigha (2,529.29 m²)', toSi: 2529.285264 },
      sqft: { label: 'Square Foot (sq ft)', toSi: 0.09290304 },
      sqm: { label: 'Square Meter (m²)', toSi: 1 },
    },
    'bigha',
    'acre',
    4,
    4
  ),

  unitSpec(
    'east-asian-area-pyeong-tsubo-mu-hectare-converter',
    'East Asian Real Estate Area (Pyeong, Tsubo, Mu, Tatami Jo, sq ft, m²) Converter',
    'Property Floor / Land Area',
    '1 Pyeong (KR) = 1 Tsubo (JP) = 400/121 m² ≈ 3.305785 m²; 1 Chinese Mu = 666.667 m²',
    {
      pyeong: { label: 'Korean Pyeong / Japanese Tsubo (3.3058 m²)', toSi: 400 / 121 },
      mu: { label: 'Chinese Mu (666.67 m²)', toSi: 2000 / 3 },
      jo: { label: 'Japanese Tatami Jo (1.6529 m²)', toSi: 200 / 121 },
      sqm: { label: 'Square Meter (m²)', toSi: 1 },
      sqft: { label: 'Square Foot (sq ft)', toSi: 0.09290304 },
      ha: { label: 'Hectare (ha)', toSi: 10000 },
    },
    'pyeong',
    'sqft',
    32,
    3
  ),

  unitSpec(
    'bullion-weight-troy-ounce-tola-baht-tael-gram-converter',
    'Global Gold Bullion Weight (Troy Oz, Tola, Thai Baht, HK Tael, Gram) Converter',
    'Precious Metal Weight',
    '1 ozt = 31.1034768 g; 1 Tola = 11.6638038 g; 1 Thai Baht = 15.244 g; 1 HK Tael = 37.429 g',
    {
      ozt: { label: 'Troy Ounce (ozt)', toSi: 31.1034768 },
      g: { label: 'Gram (g)', toSi: 1 },
      tola: { label: 'South Asian Tola (11.6638 g)', toSi: 11.6638038 },
      baht: { label: 'Thai Bullion Baht (15.244 g)', toSi: 15.244 },
      tael: { label: 'Hong Kong Tael (37.429 g)', toSi: 37.429 },
      kg: { label: 'Kilogram (kg)', toSi: 1000 },
    },
    'tola',
    'g',
    5,
    4
  ),

  unitSpec(
    'historical-cubit-stadium-roman-foot-length-converter',
    'Ancient & Historical Length (Egyptian Cubit, Roman Pes, Stadium, Meter) Converter',
    'Historical Length',
    'Royal Egyptian Cubit ≈ 0.5236 m; Roman Pes ≈ 0.296 m; Attic Stadium ≈ 185 m',
    {
      m: { label: 'Meter (m)', toSi: 1 },
      royalcubit: { label: 'Royal Egyptian Cubit (0.5236 m)', toSi: 0.5236 },
      commoncubit: { label: 'Common Biblical Cubit (0.4572 m)', toSi: 0.4572 },
      romanpes: { label: 'Roman Foot / Pes (0.296 m)', toSi: 0.296 },
      stadium: { label: 'Attic Stadium (185 m)', toSi: 185 },
      handbreadth: { label: 'Handbreadth / Palm (0.0762 m)', toSi: 0.0762 },
    },
    'royalcubit',
    'm',
    100,
    4
  )
];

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

export const stage2ConverterPart1Specs: CalculatorSpec[] = [
  unitSpec(
    'electric-field-strength-v-m-kv-cm-converter',
    'Electric Field Strength (V/m, kV/cm, V/mm, statV/cm) Converter',
    'Electric Field Strength',
    '1 kV/cm = 10⁵ V/m; 1 V/mil ≈ 39,370.08 V/m; 1 statV/cm ≈ 29,979.25 V/m',
    {
      vm: { label: 'Volt per Meter (V/m)', toSi: 1 },
      kvm: { label: 'Kilovolt per Meter (kV/m)', toSi: 1e3 },
      kvcm: { label: 'Kilovolt per Centimeter (kV/cm)', toSi: 1e5 },
      vmm: { label: 'Volt per Millimeter (V/mm)', toSi: 1e3 },
      vmil: { label: 'Volt per Mil (V/mil)', toSi: 39370.07874 },
      statvcm: { label: 'Statvolt per Centimeter (statV/cm)', toSi: 29979.2458 },
    },
    'kvcm',
    'vm',
    30,
    4
  ),

  unitSpec(
    'electric-current-ma-ka-abampere-converter',
    'Electric Current (A, mA, µA, kA, Abampere) Converter',
    'Electric Current',
    '1 A = 1,000 mA = 0.1 abA (biot); 1 statA ≈ 3.33564×10⁻¹⁰ A',
    {
      a: { label: 'Ampere (A)', toSi: 1 },
      ma: { label: 'Milliampere (mA)', toSi: 1e-3 },
      ua: { label: 'Microampere (µA)', toSi: 1e-6 },
      ka: { label: 'Kiloampere (kA)', toSi: 1e3 },
      aba: { label: 'Abampere / Biot (abA)', toSi: 10 },
      stata: { label: 'Statampere (statA)', toSi: 3.33564095e-10 },
    },
    'a',
    'ma',
    2.5,
    5
  ),

  unitSpec(
    'electrical-resistance-ohm-mohm-gohm-converter',
    'Electrical Resistance (Ω, mΩ, kΩ, MΩ, GΩ) Converter',
    'Electrical Resistance',
    '1 GΩ = 10³ MΩ = 10⁶ kΩ = 10⁹ Ω = 10¹² mΩ',
    {
      uohm: { label: 'Microohm (µΩ)', toSi: 1e-6 },
      mohm: { label: 'Milliohm (mΩ)', toSi: 1e-3 },
      ohm: { label: 'Ohm (Ω)', toSi: 1 },
      kohm: { label: 'Kilohm (kΩ)', toSi: 1e3 },
      megohm: { label: 'Megohm (MΩ)', toSi: 1e6 },
      gohm: { label: 'Gigaohm (GΩ)', toSi: 1e9 },
    },
    'kohm',
    'ohm',
    4.7,
    5
  ),

  unitSpec(
    'electrical-resistivity-ohm-m-cm-circular-mil-converter',
    'Electrical Resistivity (Ω·m, µΩ·cm, Ω·cmil/ft) Converter',
    'Material Resistivity',
    '1 Ω·m = 100 Ω·cm = 10⁸ µΩ·cm; 1 Ω·circ-mil/ft ≈ 1.66243×10⁻⁹ Ω·m',
    {
      ohmm: { label: 'Ohm-Meter (Ω·m)', toSi: 1 },
      ohmcm: { label: 'Ohm-Centimeter (Ω·cm)', toSi: 0.01 },
      uohmcm: { label: 'Microohm-Centimeter (µΩ·cm)', toSi: 1e-8 },
      ohmmm2m: { label: 'Ohm·mm²/m (Ω·mm²/m)', toSi: 1e-6 },
      cmilft: { label: 'Ohm-Circular Mil per Foot (Ω·cmil/ft)', toSi: 1.6624261e-9 },
    },
    'uohmcm',
    'cmilft',
    1.724,
    4
  ),

  unitSpec(
    'electric-potential-voltage-mv-kv-statvolt-converter',
    'Electric Potential Voltage (V, mV, kV, MV, statV) Converter',
    'Electric Potential / Voltage',
    '1 kV = 1,000 V; 1 statV ≈ 299.792458 V; 1 abV = 10⁻⁸ V',
    {
      uv: { label: 'Microvolt (µV)', toSi: 1e-6 },
      mv: { label: 'Millivolt (mV)', toSi: 1e-3 },
      v: { label: 'Volt (V)', toSi: 1 },
      kv: { label: 'Kilovolt (kV)', toSi: 1e3 },
      megav: { label: 'Megavolt (MV)', toSi: 1e6 },
      statv: { label: 'Statvolt (statV)', toSi: 299.792458 },
    },
    'kv',
    'v',
    13.8,
    4
  ),

  unitSpec(
    'magnetic-field-strength-a-m-oersted-converter',
    'Magnetic Field Strength H (A/m, Oersted, A/cm) Converter',
    'Magnetic Field Intensity H',
    '1 Oe = 1000 / (4π) A/m ≈ 79.57747 A/m; 1 A/cm = 100 A/m',
    {
      am: { label: 'Ampere per Meter (A/m)', toSi: 1 },
      kam: { label: 'Kiloampere per Meter (kA/m)', toSi: 1e3 },
      acm: { label: 'Ampere per Centimeter (A/cm)', toSi: 100 },
      oe: { label: 'Oersted (Oe)', toSi: 79.5774715459 },
      koe: { label: 'Kilo-Oersted (kOe)', toSi: 79577.4715459 },
    },
    'oe',
    'am',
    50,
    4
  ),

  unitSpec(
    'magnetic-flux-weber-maxwell-volt-second-converter',
    'Magnetic Flux (Weber, mWb, Maxwell, Volt-Second) Converter',
    'Magnetic Flux Φ',
    '1 Wb = 1 V·s = 10⁸ Maxwell (Mx)',
    {
      wb: { label: 'Weber (Wb)', toSi: 1 },
      mwb: { label: 'Milliweber (mWb)', toSi: 1e-3 },
      uwb: { label: 'Microweber (µWb)', toSi: 1e-6 },
      vs: { label: 'Volt-Second (V·s)', toSi: 1 },
      mx: { label: 'Maxwell (Mx)', toSi: 1e-8 },
    },
    'mwb',
    'mx',
    2.5,
    4
  ),

  unitSpec(
    'luminance-nit-cd-m2-footlambert-stilb-converter',
    'Display Luminance (Nit, cd/m², Foot-Lambert, Stilb) Converter',
    'Surface Luminance',
    '1 nit = 1 cd/m²; 1 foot-lambert ≈ 3.426259 cd/m²; 1 stilb = 10,000 cd/m²',
    {
      nit: { label: 'Nit / Candela per m² (cd/m²)', toSi: 1 },
      kcdm2: { label: 'Kilocandela per m² (kcd/m²)', toSi: 1e3 },
      fl: { label: 'Foot-Lambert (fL)', toSi: 3.4262591 },
      lambert: { label: 'Lambert (L)', toSi: 3183.09886 },
      sb: { label: 'Stilb (sb)', toSi: 1e4 },
      asb: { label: 'Apostilb (asb)', toSi: 0.318309886 },
    },
    'nit',
    'fl',
    350,
    4
  ),

  unitSpec(
    'luminous-intensity-candela-candlepower-hefner-converter',
    'Luminous Intensity (Candela, mcd, kcd, Hefnerkerze) Converter',
    'Luminous Intensity',
    '1 international candle ≈ 1.019 cd; 1 Hefnerkerze ≈ 0.903 cd',
    {
      cd: { label: 'Candela (cd)', toSi: 1 },
      mcd: { label: 'Millicandela (mcd)', toSi: 1e-3 },
      kcd: { label: 'Kilocandela (kcd)', toSi: 1e3 },
      intl: { label: 'International Candle (cp)', toSi: 1.019 },
      hk: { label: 'Hefnerkerze (HK)', toSi: 0.903 },
    },
    'cd',
    'mcd',
    25,
    4
  ),

  unitSpec(
    'luminous-energy-talbot-lumen-hour-converter',
    'Luminous Energy (Talbot, Lumen-Second, Lumen-Hour) Converter',
    'Luminous Energy',
    '1 Talbot = 1 lm·s; 1 lm·h = 3,600 Talbots',
    {
      lms: { label: 'Lumen-Second / Talbot (lm·s)', toSi: 1 },
      lmmin: { label: 'Lumen-Minute (lm·min)', toSi: 60 },
      lmh: { label: 'Lumen-Hour (lm·h)', toSi: 3600 },
      klmh: { label: 'Kilolumen-Hour (klm·h)', toSi: 3.6e6 },
    },
    'lmh',
    'lms',
    12,
    4
  ),

  unitSpec(
    'radiance-watt-sr-m2-spectral-converter',
    'Radiance (W/(sr·m²), mW/(sr·cm²)) Converter',
    'Optical Radiance',
    '1 W/(sr·cm²) = 10,000 W/(sr·m²)',
    {
      wsrm2: { label: 'Watt per Steradian·m² (W/(sr·m²))', toSi: 1 },
      mwsrm2: { label: 'Milliwatt per Steradian·m² (mW/(sr·m²))', toSi: 1e-3 },
      wsrcm2: { label: 'Watt per Steradian·cm² (W/(sr·cm²))', toSi: 1e4 },
      mwsrcm2: { label: 'Milliwatt per Steradian·cm² (mW/(sr·cm²))', toSi: 10 },
      kwsrm2: { label: 'Kilowatt per Steradian·m² (kW/(sr·m²))', toSi: 1e3 },
    },
    'wsrcm2',
    'wsrm2',
    0.5,
    4
  ),

  makeFormulaSpec({
    slug: 'optical-power-diopter-focal-length-mm-converter',
    title: 'Optical Lens Power (Diopters) to Focal Length (mm, cm, in) Converter',
    category: 'unit-converters',
    formulaDisplay: 'P (D) = 1 / f(m); f(mm) = 1,000 / P (D)',
    inputs: [
      { id: 'val', label: 'Lens Power or Focal Length Value', type: 'number', defaultValue: 2.5, min: -1e5, max: 1e5, step: 0.25 },
      {
        id: 'mode',
        label: 'Conversion Direction',
        type: 'select',
        defaultValue: 'd_to_mm',
        options: [
          { value: 'd_to_mm', label: 'Diopters (D) → Focal Length (mm / cm / in)' },
          { value: 'mm_to_d', label: 'Focal Length (mm) → Optical Power (Diopters)' },
          { value: 'cm_to_d', label: 'Focal Length (cm) → Optical Power (Diopters)' },
        ],
      },
    ],
    compute: (n, raw) => {
      if (Math.abs(n.val) < 1e-9) return { primary: 0, unit: '', label: '', error: 'Value cannot be zero (infinite focal length / power).' };
      const m = String(raw.mode || 'd_to_mm');
      if (m === 'd_to_mm') {
        const fMm = 1000 / n.val;
        return {
          primary: fmtNum(fMm, 2),
          unit: 'mm',
          label: 'Focal Length',
          secondary: [
            { label: 'Focal Length (cm)', value: `${fmtNum(fMm / 10, 3)} cm` },
            { label: 'Focal Length (inches)', value: `${fmtNum(fMm / 25.4, 3)} in` },
          ],
        };
      }
      const fM = m === 'cm_to_d' ? n.val / 100 : n.val / 1000;
      const diopters = 1 / fM;
      return {
        primary: fmtNum(diopters, 3),
        unit: 'D (m⁻¹)',
        label: 'Optical Refractive Power',
        secondary: [
          { label: 'Focal Length in Meters', value: `${fmtNum(fM, 4)} m` },
          { label: 'Lens Type', value: diopters > 0 ? 'Converging (Convex +)' : 'Diverging (Concave −)' },
        ],
      };
    },
  }),

  unitSpec(
    'exposure-radiation-roentgen-coulomb-kg-converter',
    'Ionizing Radiation Exposure (Roentgen, C/kg, mR) Converter',
    'Radiation Exposure',
    '1 Roentgen (R) = 2.58×10⁻⁴ C/kg (exact air kerma exposure definition)',
    {
      ckg: { label: 'Coulomb per Kilogram (C/kg)', toSi: 1 },
      mckg: { label: 'Millicoulomb per Kilogram (mC/kg)', toSi: 1e-3 },
      r: { label: 'Roentgen (R)', toSi: 2.58e-4 },
      mr: { label: 'Milliroentgen (mR)', toSi: 2.58e-7 },
      ur: { label: 'Microroentgen (µR)', toSi: 2.58e-10 },
    },
    'r',
    'mckg',
    10,
    5
  ),

  unitSpec(
    'radioactivity-curie-rutherford-becquerel-dpm-converter',
    'Radioactivity Activity (Becquerel, Curie, dpm, Rutherford) Converter',
    'Radioactive Decay Rate',
    '1 Ci = 3.7×10¹⁰ Bq; 1 Rd = 10⁶ Bq; 1 dpm = 1/60 Bq',
    {
      bq: { label: 'Becquerel (Bq = dps)', toSi: 1 },
      kbq: { label: 'Kilobecquerel (kBq)', toSi: 1e3 },
      mbq: { label: 'Megabecquerel (MBq)', toSi: 1e6 },
      gbq: { label: 'Gigabecquerel (GBq)', toSi: 1e9 },
      ci: { label: 'Curie (Ci)', toSi: 3.7e10 },
      mci: { label: 'Millicurie (mCi)', toSi: 3.7e7 },
      uci: { label: 'Microcurie (µCi)', toSi: 3.7e4 },
      dpm: { label: 'Disintegrations per Min (dpm)', toSi: 1 / 60 },
      rd: { label: 'Rutherford (Rd)', toSi: 1e6 },
    },
    'mci',
    'mbq',
    10,
    4
  ),

  unitSpec(
    'acoustic-impedance-rayl-pa-s-m-converter',
    'Specific Acoustic Impedance (MKS Rayl, MRayl, CGS Rayl) Converter',
    'Acoustic Impedance Z',
    '1 MKS Rayl = 1 Pa·s/m = 1 kg/(m²·s); 1 CGS Rayl = 10 MKS Rayls',
    {
      rayl: { label: 'MKS Rayl (Pa·s/m)', toSi: 1 },
      krayl: { label: 'Kilorayl (kRayl)', toSi: 1e3 },
      mrayl: { label: 'Megarayl (MRayl)', toSi: 1e6 },
      cgs: { label: 'CGS Rayl (dyn·s/cm³)', toSi: 10 },
    },
    'mrayl',
    'rayl',
    1.48,
    3
  ),

  unitSpec(
    'electronvolt-joule-hartree-rydberg-atomic-energy-converter',
    'Quantum & Atomic Energy (eV, MeV, Joule, Hartree, Rydberg) Converter',
    'Particle / Quantum Energy',
    '1 eV = 1.602176634×10⁻¹⁹ J; 1 Hartree = 27.211386 eV; 1 Ry = 13.605693 eV',
    {
      ev: { label: 'Electronvolt (eV)', toSi: 1.602176634e-19 },
      kev: { label: 'Kiloelectronvolt (keV)', toSi: 1.602176634e-16 },
      mev: { label: 'Megaelectronvolt (MeV)', toSi: 1.602176634e-13 },
      j: { label: 'Joule (J)', toSi: 1 },
      hartree: { label: 'Hartree (Eₕ)', toSi: 4.3597447222071e-18 },
      ry: { label: 'Rydberg (Ry)', toSi: 2.1798723611035e-18 },
      erg: { label: 'Erg (erg)', toSi: 1e-7 },
    },
    'hartree',
    'ev',
    1,
    5
  ),

  unitSpec(
    'entropy-joule-kelvin-clausius-ev-k-converter',
    'Thermodynamic Entropy (J/K, kJ/K, Clausius, BTU/°R) Converter',
    'Entropy / Heat Capacity',
    '1 Clausius = 1 cal_th/K = 4.184 J/K; 1 BTU/°R ≈ 1,899.10 J/K',
    {
      jk: { label: 'Joule per Kelvin (J/K)', toSi: 1 },
      kjk: { label: 'Kilojoule per Kelvin (kJ/K)', toSi: 1e3 },
      cl: { label: 'Clausius / cal per K (cal/K)', toSi: 4.184 },
      kcalk: { label: 'Kilocalorie per Kelvin (kcal/K)', toSi: 4184 },
      btur: { label: 'BTU per Degree Rankine (BTU/°R)', toSi: 1899.1005 },
    },
    'kcalk',
    'kjk',
    2.5,
    5
  ),

  unitSpec(
    'thermal-resistance-kelvin-watt-r-value-converter',
    'Junction & Component Thermal Resistance (K/W, °C/W, °F·h/BTU) Converter',
    'Thermal Resistance R_θ',
    '1 °C/W = 1 K/W ≈ 1.895634 °F·hr/BTU',
    {
      kw: { label: 'Kelvin per Watt (K/W)', toSi: 1 },
      cw: { label: 'Celsius per Watt (°C/W)', toSi: 1 },
      mkw: { label: 'Millikelvin per Watt (mK/W)', toSi: 1e-3 },
      fhrbtu: { label: '°F·Hour per BTU (°F·h/BTU)', toSi: 0.5275279 },
    },
    'cw',
    'fhrbtu',
    1.8,
    5
  ),

  unitSpec(
    'permeability-darcy-millidarcy-m2-hydraulic-converter',
    'Porous Media Permeability (Darcy, Millidarcy, m²) Converter',
    'Intrinsic Permeability k',
    '1 Darcy (D) ≈ 9.869233×10⁻¹³ m²; 1 mD = 10⁻³ D',
    {
      m2: { label: 'Square Meter (m²)', toSi: 1 },
      cm2: { label: 'Square Centimeter (cm²)', toSi: 1e-4 },
      darcy: { label: 'Darcy (D)', toSi: 9.86923267e-13 },
      mdarcy: { label: 'Millidarcy (mD)', toSi: 9.86923267e-16 },
      udarcy: { label: 'Microdarcy (µD)', toSi: 9.86923267e-19 },
    },
    'mdarcy',
    'm2',
    250,
    5
  ),

  unitSpec(
    'dipole-moment-debye-coulomb-meter-converter',
    'Electric Dipole Moment (Debye, C·m, e·Å, Atomic Unit) Converter',
    'Electric Dipole Moment',
    '1 Debye (D) ≈ 3.33564×10⁻³⁰ C·m; 1 e·a₀ (a.u.) ≈ 2.54175 D',
    {
      d: { label: 'Debye (D)', toSi: 3.33564095e-30 },
      cm: { label: 'Coulomb-Meter (C·m)', toSi: 1 },
      ea: { label: 'Elementary Charge·Angstrom (e·Å)', toSi: 1.602176634e-29 },
      au: { label: 'Atomic Unit (e·a₀)', toSi: 8.4783536255e-30 },
    },
    'd',
    'au',
    1.8546,
    5
  )
];

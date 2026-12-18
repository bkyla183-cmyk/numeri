import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2SciencePart2Specs: CalculatorSpec[] = [

  makeFormulaSpec({
    slug: 'bohr-radius-hydrogenic-energy-orbital-speed-calculator',
    title: 'Bohr Hydrogenic Atom Orbital Radius, Binding Energy & Speed Calculator',
    category: 'science',
    formulaDisplay: 'r_n = n² a₀ / Z; E_n = −13.6057 · Z² / n² eV; v_n = α c Z / n',
    inputs: [
      { id: 'zAtomic', label: 'Nuclear Charge Z (1=H, 2=He⁺, 3=Li²⁺)', type: 'number', defaultValue: 1, min: 1, max: 118, step: 1 },
      { id: 'nShell', label: 'Principal Quantum Number n (1–20)', type: 'number', defaultValue: 1, min: 1, max: 20, step: 1 },
    ],
    compute: (n) => {
      const Z = Math.floor(n.zAtomic);
      const qn = Math.floor(n.nShell);
      if (Z < 1 || qn < 1) return { primary: 0, unit: '', label: '', error: 'Z and n must be integers ≥ 1.' };
      const a0Pm = 52.91772;
      const rPm = (qn * qn * a0Pm) / Z;
      const ev = (-13.605693 * Z * Z) / (qn * qn);
      const beta = (Z / (137.035999 * qn));
      return {
        primary: fmtNum(ev, 4),
        unit: 'eV',
        label: `Bohr State Energy E_${qn} (Z = ${Z})`,
        secondary: [
          { label: 'Orbital Radius (r_n)', value: `${fmtNum(rPm, 2)} pm (${fmtNum(rPm / 100, 4)} Å)` },
          { label: 'Electron Orbital Speed (v / c)', value: `${fmtNum(beta * 100, 3)}% c (${fmtNum(beta * 299792.458, 0)} km/s)` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'particle-in-1d-quantum-well-energy-levels-calculator',
    title: 'Quantum Particle in a 1D Infinite Potential Well Energy Calculator',
    category: 'science',
    formulaDisplay: 'E_n = n² h² / (8 m L²); Ground-to-Excited Transition ΔE = E_n − E₁',
    inputs: [
      { id: 'widthNm', label: 'Quantum Well / Nanowire Width L (nm)', type: 'number', defaultValue: 1.0, min: 0.05, max: 1000, step: 0.1 },
      { id: 'nLevel', label: 'Quantum State Number n (1 = ground)', type: 'number', defaultValue: 2, min: 1, max: 50, step: 1 },
      { id: 'effMassRatio', label: 'Effective Mass Ratio m*/m_e (Electron=1.0, GaAs=0.067)', type: 'number', defaultValue: 1.0, min: 0.01, max: 5000, step: 0.05 },
    ],
    compute: (n) => {
      const qn = Math.floor(n.nLevel);
      if (n.widthNm <= 0 || qn < 1 || n.effMassRatio <= 0) return { primary: 0, unit: '', label: '', error: 'Positive well width/mass and n ≥ 1 required.' };
      const h = 6.62607015e-34;
      const m = 9.1093837e-31 * n.effMassRatio;
      const L = n.widthNm * 1e-9;
      const eJ = (qn * qn * h * h) / (8 * m * L * L);
      const eEv = eJ / 1.602176634e-19;
      const e1Ev = eEv / (qn * qn);
      const transitionEv = eEv - e1Ev;
      return {
        primary: fmtNum(eEv, 4),
        unit: 'eV',
        label: `Quantized State Energy E_${qn}`,
        secondary: [
          { label: 'Zero-Point Ground Energy (E₁)', value: `${fmtNum(e1Ev, 4)} eV` },
          { label: `E_${qn} → E₁ Optical Transition`, value: qn > 1 ? `${fmtNum(transitionEv, 4)} eV (${fmtNum(1239.84 / transitionEv, 1)} nm)` : 'Ground state (ΔE = 0)' },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'heisenberg-uncertainty-momentum-energy-time-calculator',
    title: 'Heisenberg Uncertainty Principle (Δx·Δp & ΔE·Δt) Quantum Limit Calculator',
    category: 'science',
    formulaDisplay: 'σ_x · σ_p ≥ ħ / 2 (ħ = 1.05457×10⁻³⁴ J·s); Δν ≈ 1 / (4π Δt)',
    inputs: [
      { id: 'deltaXNm', label: 'Position Uncertainty Δx (nm)', type: 'number', defaultValue: 0.1, min: 1e-6, max: 1e9, step: 0.05 },
      { id: 'massMe', label: 'Particle Mass (in electron masses m_e, Proton=1836)', type: 'number', defaultValue: 1, min: 0.01, max: 1e12, step: 1 },
    ],
    compute: (n) => {
      if (n.deltaXNm <= 0 || n.massMe <= 0) return { primary: 0, unit: '', label: '', error: 'Position uncertainty and particle mass must be positive.' };
      const hbar = 1.054571817e-34;
      const dx = n.deltaXNm * 1e-9;
      const dpMin = hbar / (2 * dx);
      const mKg = n.massMe * 9.1093837e-31;
      const dvMin = dpMin / mKg;
      const minEkEv = (dpMin * dpMin) / (2 * mKg) / 1.602176634e-19;
      return {
        primary: dpMin.toExponential(3),
        unit: 'kg·m/s',
        label: 'Minimum Momentum Uncertainty (Δp_min)',
        secondary: [
          { label: 'Minimum Velocity Spread (Δv_min)', value: dvMin > 1e6 ? `${(dvMin / 299792458).toExponential(2)} c` : `${fmtNum(dvMin, 2)} m/s` },
          { label: 'Confinement Kinetic Energy Floor (Δp² / 2m)', value: `${fmtNum(minEkEv, 4)} eV` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'nuclear-binding-energy-mass-defect-fe56-calculator',
    title: 'Nuclear Mass Defect & Binding Energy per Nucleon (MeV) Calculator',
    category: 'science',
    formulaDisplay: 'Δm = Z·m_H + (A−Z)·m_n − M_atom; BE = Δm × 931.4941 MeV/u',
    inputs: [
      { id: 'protonsZ', label: 'Atomic Number Z (Protons, Fe = 26, U = 92)', type: 'number', defaultValue: 26, min: 1, max: 118, step: 1 },
      { id: 'massNumA', label: 'Mass Number A (Protons + Neutrons, Fe-56 = 56)', type: 'number', defaultValue: 56, min: 2, max: 300, step: 1 },
      { id: 'atomicMassU', label: 'Measured Neutral Atomic Mass (u, ⁵⁶Fe = 55.93494)', type: 'number', defaultValue: 55.93494, min: 1, max: 310, step: 0.01 },
    ],
    compute: (n) => {
      const Z = Math.floor(n.protonsZ);
      const A = Math.floor(n.massNumA);
      if (Z < 1 || A < Z || n.atomicMassU <= 0) return { primary: 0, unit: '', label: '', error: 'Require A ≥ Z ≥ 1 and positive atomic mass.' };
      const mH = 1.007825032;
      const mn = 1.008664916;
      const defectU = Z * mH + (A - Z) * mn - n.atomicMassU;
      const totalBeMev = defectU * 931.494102;
      const bePerNucleon = totalBeMev / A;
      return {
        primary: fmtNum(bePerNucleon, 3),
        unit: 'MeV / nucleon',
        label: 'Nuclear Binding Energy per Nucleon (BE / A)',
        secondary: [
          { label: 'Total Nuclear Binding Energy', value: `${fmtNum(totalBeMev, 2)} MeV` },
          { label: 'Mass Defect (Δm)', value: `${fmtNum(defectU, 5)} u` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'relativistic-doppler-redshift-z-recession-velocity-calculator',
    title: 'Relativistic Cosmological Redshift (z) & Recession Speed Calculator',
    category: 'science',
    formulaDisplay: '1 + z = √[(1 + β) / (1 − β)] ⇒ β = v/c = [(1+z)² − 1] / [(1+z)² + 1]',
    inputs: [{ id: 'zRedshift', label: 'Measured Spectral Redshift z (Δλ / λ₀)', type: 'number', defaultValue: 1.5, min: -0.9, max: 1000, step: 0.1 }],
    compute: (n) => {
      if (n.zRedshift <= -1) return { primary: 0, unit: '', label: '', error: 'Redshift z must exceed −1.' };
      const opz2 = Math.pow(1 + n.zRedshift, 2);
      const beta = (opz2 - 1) / (opz2 + 1);
      const gamma = 1 / Math.sqrt(Math.max(1e-12, 1 - beta * beta));
      return {
        primary: fmtNum(beta * 100, 3),
        unit: '% speed of light',
        label: 'Relativistic Velocity Fraction (v / c)',
        secondary: [
          { label: 'Velocity in km/s', value: `${fmtNum(beta * 299792.458, 1)} km/s` },
          { label: 'Lorentz Factor (γ) & Time Dilation (1+z)', value: `γ = ${fmtNum(gamma, 3)} | Scale Factor a = ${fmtNum(1 / (1 + n.zRedshift), 4)}` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'hubble-law-recession-velocity-lookback-distance-calculator',
    title: "Hubble's Law Cosmic Recession Velocity & Hubble Time Calculator",
    category: 'science',
    formulaDisplay: 'v = H₀ · d (Mpc); Hubble Radius R_H = c / H₀; Hubble Time t_H = 1 / H₀',
    inputs: [
      { id: 'distMpc', label: 'Galaxy Proper Distance d (Megaparsecs, 1 Mpc = 3.262 Mly)', type: 'number', defaultValue: 120, min: 0.01, max: 10000, step: 10 },
      { id: 'h0', label: 'Hubble Constant H₀ (km/s/Mpc, Planck≈67.4, SH0ES≈73.0)', type: 'number', defaultValue: 70, min: 40, max: 120, step: 0.5 },
    ],
    compute: (n) => {
      if (n.distMpc <= 0 || n.h0 <= 0) return { primary: 0, unit: '', label: '', error: 'Distance and H₀ must be positive.' };
      const vKms = n.h0 * n.distMpc;
      const distMly = n.distMpc * 3.26156;
      const hubbleTimeGyr = 977.792 / n.h0; // 1/(km/s/Mpc) in Gyr
      return {
        primary: fmtNum(vKms, 0),
        unit: 'km/s',
        label: 'Linear Hubble Recession Speed (v = H₀·d)',
        secondary: [
          { label: 'Light-Travel Distance Equivalent', value: `${fmtNum(distMly, 1)} Million Light-Years` },
          { label: 'Hubble Age Scale (t_H = 1 / H₀)', value: `${fmtNum(hubbleTimeGyr, 2)} Billion Years` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'casimir-effect-quantum-vacuum-plate-force-calculator',
    title: 'Quantum Vacuum Casimir Effect Force Between Parallel Plates Calculator',
    category: 'science',
    formulaDisplay: 'F / A = −π² ħ c / (240 · d⁴) (Attractive QED zero-point fluctuation pressure)',
    inputs: [
      { id: 'gapNm', label: 'Plate Separation Distance d (nm)', type: 'number', defaultValue: 100, min: 1, max: 1e6, step: 10 },
      { id: 'areaMm2', label: 'Plate Overlapping Area A (mm²)', type: 'number', defaultValue: 1.0, min: 1e-6, max: 1e6, step: 0.25 },
    ],
    compute: (n) => {
      if (n.gapNm <= 0 || n.areaMm2 <= 0) return { primary: 0, unit: '', label: '', error: 'Plate gap and area must be positive.' };
      const hbar = 1.054571817e-34;
      const c = 2.99792458e8;
      const d = n.gapNm * 1e-9;
      const pressPa = (Math.PI * Math.PI * hbar * c) / (240 * Math.pow(d, 4));
      const forceN = pressPa * (n.areaMm2 * 1e-6);
      return {
        primary: pressPa >= 0.01 ? fmtNum(pressPa, 4) : pressPa.toExponential(3),
        unit: 'Pa',
        label: 'Attractive Casimir Quantum Vacuum Pressure',
        secondary: [
          { label: 'Total Attractive Force on Plate Area', value: forceN >= 1e-6 ? `${fmtNum(forceN * 1e6, 3)} µN` : `${forceN.toExponential(3)} N` },
          { label: 'Equiv. Atmospheric Pressure Fraction', value: `${(pressPa / 101325).toExponential(2)} atm` },
        ],
      };
    },
  })
];

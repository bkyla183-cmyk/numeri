import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2SciencePart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'rotational-kinetic-energy-moment-of-inertia-calculator',
    title: 'Rotational Kinetic Energy & Moment of Inertia Calculator',
    category: 'science',
    formulaDisplay: 'I = k · m · r² (k = 2/5 solid sphere, 2/3 hollow, 1/2 cylinder, 1 hoop); K_rot = ½ I ω²',
    inputs: [
      {
        id: 'shape',
        label: 'Rigid Body Geometry',
        type: 'select',
        defaultValue: '0.5',
        options: [
          { value: '0.4', label: 'Solid Sphere (I = 2/5 m·r²)' },
          { value: '0.666667', label: 'Thin Hollow Sphere (I = 2/3 m·r²)' },
          { value: '0.5', label: 'Solid Cylinder / Disk (I = 1/2 m·r²)' },
          { value: '1.0', label: 'Thin Hoop / Ring (I = m·r²)' },
        ],
      },
      { id: 'massKg', label: 'Object Mass (kg)', type: 'number', defaultValue: 12, min: 0.001, max: 1e9, step: 1 },
      { id: 'radiusM', label: 'Radius (m)', type: 'number', defaultValue: 0.4, min: 0.001, max: 1e6, step: 0.05 },
      { id: 'rpm', label: 'Spin Speed (RPM)', type: 'number', defaultValue: 600, min: 0, max: 1e7, step: 50 },
    ],
    compute: (n, raw) => {
      if (n.massKg <= 0 || n.radiusM <= 0 || n.rpm < 0) return { primary: 0, unit: '', label: '', error: 'Positive mass/radius and RPM ≥ 0 required.' };
      const k = parseFloat(String(raw.shape ?? '0.5')) || 0.5;
      const I = k * n.massKg * n.radiusM * n.radiusM;
      const omega = (2 * Math.PI * n.rpm) / 60;
      const kRot = 0.5 * I * omega * omega;
      const angMom = I * omega;
      return {
        primary: fmtNum(kRot, 2),
        unit: 'Joules (J)',
        label: 'Rotational Kinetic Energy (K_rot)',
        secondary: [
          { label: 'Moment of Inertia (I)', value: `${fmtNum(I, 4)} kg·m²` },
          { label: 'Angular Velocity / Momentum', value: `${fmtNum(omega, 2)} rad/s | L = ${fmtNum(angMom, 3)} kg·m²/s` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'cavitation-npsh-available-margin-pump-calculator',
    title: 'Centrifugal Pump Cavitation NPSHa & Safety Margin Calculator',
    category: 'science',
    formulaDisplay: 'NPSHa = (P_atm − P_vapor)/(ρg) + Z_suction − h_f_suction',
    inputs: [
      { id: 'pAtmKpa', label: 'Surface Atmospheric / Tank Pressure (kPa abs)', type: 'number', defaultValue: 101.3, min: 5, max: 2000, step: 1 },
      { id: 'pVapKpa', label: 'Fluid Vapor Pressure at Temp (kPa, water 20°C=2.34, 80°C=47.4)', type: 'number', defaultValue: 2.34, min: 0.1, max: 1000, step: 1 },
      { id: 'staticHeadM', label: 'Static Suction Head Z (m, + flooded, − lift)', type: 'number', defaultValue: -2.0, min: -12, max: 50, step: 0.5 },
      { id: 'frictionM', label: 'Suction Piping Friction Loss h_f (m)', type: 'number', defaultValue: 1.2, min: 0, max: 30, step: 0.2 },
      { id: 'npshrM', label: 'Pump Manufacturer Required NPSHr (m)', type: 'number', defaultValue: 3.5, min: 0.1, max: 30, step: 0.5 },
    ],
    compute: (n) => {
      if (n.pAtmKpa <= 0 || n.pVapKpa < 0 || n.frictionM < 0 || n.npshrM <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive surface pressure/NPSHr and non-negative vapor/friction.' };
      }
      const gamma = 9.80665; // kN/m^3 for water
      const npsha = (n.pAtmKpa - n.pVapKpa) / gamma + n.staticHeadM - n.frictionM;
      const margin = npsha - n.npshrM;
      return {
        primary: fmtNum(npsha, 2),
        unit: 'm head',
        label: 'Net Positive Suction Head Available (NPSHa)',
        secondary: [
          { label: 'Cavitation Safety Margin (NPSHa − NPSHr)', value: `${margin >= 0 ? '+' : ''}${fmtNum(margin, 2)} m` },
          { label: 'Pump Cavitation Risk Status', value: margin >= 1.0 ? 'Safe Margin (≥1.0m)' : margin >= 0 ? 'Marginal (Keep margin ≥ 0.6–1.0m)' : 'CAVITATION DANGER (NPSHa < NPSHr)' },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'log-mean-temperature-difference-lmtd-heat-exchanger-calculator',
    title: 'Heat Exchanger Log-Mean Temperature Difference (LMTD) & UA Sizing Calculator',
    category: 'science',
    formulaDisplay: 'ΔT_lm = (ΔT₁ − ΔT₂) / ln(ΔT₁ / ΔT₂); Heat Duty Q = U · A · ΔT_lm',
    inputs: [
      { id: 'dt1', label: 'Terminal Temp Difference End 1 (ΔT₁ °C)', type: 'number', defaultValue: 48, min: 0.1, max: 2000, step: 2 },
      { id: 'dt2', label: 'Terminal Temp Difference End 2 (ΔT₂ °C)', type: 'number', defaultValue: 18, min: 0.1, max: 2000, step: 2 },
      { id: 'dutyKw', label: 'Required Heat Duty Q (kW)', type: 'number', defaultValue: 120, min: 0.1, max: 1e6, step: 10 },
      { id: 'uWm2K', label: 'Overall Heat Transfer Coeff U (W/m²·K)', type: 'number', defaultValue: 650, min: 5, max: 10000, step: 25 },
    ],
    compute: (n) => {
      if (n.dt1 <= 0 || n.dt2 <= 0 || n.dutyKw <= 0 || n.uWm2K <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Terminal ΔT₁, ΔT₂, duty, and U must all be positive.' };
      }
      const lmtd = Math.abs(n.dt1 - n.dt2) < 1e-6 ? n.dt1 : (n.dt1 - n.dt2) / Math.log(n.dt1 / n.dt2);
      const areaM2 = (n.dutyKw * 1000) / (n.uWm2K * lmtd);
      return {
        primary: fmtNum(lmtd, 2),
        unit: '°C / K',
        label: 'Log-Mean Temperature Difference (LMTD)',
        secondary: [
          { label: 'Required Heat Transfer Surface Area (A)', value: `${fmtNum(areaM2, 2)} m² (${fmtNum(areaM2 * 10.7639, 1)} ft²)` },
          { label: 'Required Conductance (UA)', value: `${fmtNum((n.dutyKw * 1000) / lmtd, 1)} W/K` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'biot-number-lumped-capacitance-cooling-time-calculator',
    title: 'Biot Number & Lumped-Capacitance Transient Cooling Time Calculator',
    category: 'science',
    formulaDisplay: 'Bi = h · L_c / k (valid < 0.1); T(t) = T_∞ + (T_i − T_∞)·exp(−t / τ), τ = ρ V c_p / (h A)',
    inputs: [
      { id: 'hConv', label: 'Surface Convection Coeff h (W/m²·K)', type: 'number', defaultValue: 35, min: 0.5, max: 20000, step: 5 },
      { id: 'lcMm', label: 'Characteristic Length L_c = V / A (mm, R/3 sphere)', type: 'number', defaultValue: 8, min: 0.1, max: 2000, step: 1 },
      { id: 'kSolid', label: 'Solid Thermal Conductivity k (W/m·K, Cu=400, Steel=50)', type: 'number', defaultValue: 205, min: 0.05, max: 1000, step: 5 },
      { id: 'rhoCp', label: 'Volumetric Heat Capacity ρ·c_p (kJ/m³·K, Al≈2420)', type: 'number', defaultValue: 2420, min: 10, max: 20000, step: 50 },
      { id: 'tiC', label: 'Initial Object Temperature (°C)', type: 'number', defaultValue: 220, min: -200, max: 3000, step: 10 },
      { id: 'tInfC', label: 'Ambient Fluid Temperature (°C)', type: 'number', defaultValue: 25, min: -200, max: 2000, step: 5 },
      { id: 'tTargetC', label: 'Target Cooled Temperature (°C)', type: 'number', defaultValue: 60, min: -200, max: 2999, step: 5 },
    ],
    compute: (n) => {
      if (n.hConv <= 0 || n.lcMm <= 0 || n.kSolid <= 0 || n.rhoCp <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Physical coefficients must be positive.' };
      }
      const Lc = n.lcMm / 1000;
      const Bi = (n.hConv * Lc) / n.kSolid;
      const tauSec = (n.rhoCp * 1000 * Lc) / n.hConv;
      const num = n.tTargetC - n.tInfC;
      const den = n.tiC - n.tInfC;
      if (den === 0 || num / den <= 0 || num / den > 1) {
        return { primary: 0, unit: '', label: '', error: 'Target temperature must lie strictly between ambient T_∞ and initial T_i.' };
      }
      const timeSec = -tauSec * Math.log(num / den);
      return {
        primary: fmtNum(timeSec, 1),
        unit: 'seconds',
        label: `Transient Time to Reach ${n.tTargetC}°C (${fmtNum(timeSec / 60, 2)} min)`,
        secondary: [
          { label: 'Biot Number (Bi = h·L_c / k)', value: `${fmtNum(Bi, 4)} (${Bi <= 0.1 ? 'Lumped Capacitance Valid < 0.1' : 'Bi > 0.1 — Internal gradients exist'})` },
          { label: 'Thermal Time Constant (τ)', value: `${fmtNum(tauSec, 1)} s` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'maxwell-boltzmann-rms-gas-molecular-speed-calculator',
    title: 'Maxwell-Boltzmann Gas Molecular Speed (v_rms, v_avg & v_mp) Calculator',
    category: 'science',
    formulaDisplay: 'v_rms = √(3RT / M); v_avg = √(8RT / πM); v_mp = √(2RT / M)',
    inputs: [
      { id: 'tempK', label: 'Gas Temperature T (K)', type: 'number', defaultValue: 298.15, min: 1, max: 1e6, step: 10 },
      { id: 'molarMassG', label: 'Gas Molar Mass M (g/mol, N₂=28.01, H₂=2.016, O₂=32)', type: 'number', defaultValue: 28.014, min: 1, max: 500, step: 1 },
    ],
    compute: (n) => {
      if (n.tempK <= 0 || n.molarMassG <= 0) return { primary: 0, unit: '', label: '', error: 'Temperature and molar mass must be positive.' };
      const M = n.molarMassG / 1000;
      const R = 8.3144626;
      const vRms = Math.sqrt((3 * R * n.tempK) / M);
      const vAvg = Math.sqrt((8 * R * n.tempK) / (Math.PI * M));
      const vMp = Math.sqrt((2 * R * n.tempK) / M);
      return {
        primary: fmtNum(vRms, 1),
        unit: 'm/s',
        label: 'Root-Mean-Square Molecular Speed (v_rms)',
        secondary: [
          { label: 'Mean Speed (v_avg) / Most Probable Speed (v_mp)', value: `v_avg = ${fmtNum(vAvg, 1)} m/s | v_mp = ${fmtNum(vMp, 1)} m/s` },
          { label: 'Mean Translational KE per Mole (3/2 RT)', value: `${fmtNum(1.5 * R * n.tempK / 1000, 3)} kJ/mol` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'isentropic-compressible-nozzle-mach-temperature-calculator',
    title: 'Isentropic Compressible Flow Nozzle Ratios (T/T₀, P/P₀ & A/A*) Calculator',
    category: 'science',
    formulaDisplay: 'T₀/T = 1 + [(γ−1)/2]·M²; P₀/P = (T₀/T)^(γ/(γ−1))',
    inputs: [
      { id: 'mach', label: 'Local Flow Mach Number (M ≥ 0.01)', type: 'number', defaultValue: 2.0, min: 0.01, max: 20, step: 0.1 },
      { id: 'gamma', label: 'Specific Heat Ratio γ (air = 1.40)', type: 'number', defaultValue: 1.4, min: 1.05, max: 1.67, step: 0.05 },
    ],
    compute: (n) => {
      if (n.mach <= 0 || n.gamma <= 1) return { primary: 0, unit: '', label: '', error: 'Require M > 0 and γ > 1.' };
      const g = n.gamma;
      const t0OverT = 1 + ((g - 1) / 2) * n.mach * n.mach;
      const p0OverP = Math.pow(t0OverT, g / (g - 1));
      const rho0OverRho = Math.pow(t0OverT, 1 / (g - 1));
      const areaRatio = (1 / n.mach) * Math.pow((2 / (g + 1)) * t0OverT, (g + 1) / (2 * (g - 1)));
      return {
        primary: fmtNum(1 / p0OverP, 5),
        unit: 'P / P₀',
        label: 'Isentropic Static-to-Stagnation Pressure Ratio',
        secondary: [
          { label: 'Temperature Ratio (T / T₀) & Density (ρ / ρ₀)', value: `T/T₀ = ${fmtNum(1 / t0OverT, 4)} | ρ/ρ₀ = ${fmtNum(1 / rho0OverRho, 4)}` },
          { label: 'Supersonic/Subsonic Area Expansion Ratio (A / A*)', value: fmtNum(areaRatio, 3) },
        ],
      };
    },
  })
];

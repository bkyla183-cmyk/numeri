import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1ScienceSpecs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'escape-velocity-planetary-gravity-calculator',
    title: 'Planetary Escape Velocity & Surface Gravity Calculator',
    category: 'science',
    formulaDisplay: 'v_esc = √(2GM / R);  g = GM / R²  (G = 6.6743×10⁻¹¹ N·m²/kg²)',
    inputs: [
      { id: 'massKg', label: 'Body Mass (Earth = 5.972×10²⁴)', type: 'number', unit: 'kg', defaultValue: 5.972e24, min: 1, max: 1e35, step: 1e22 },
      { id: 'radiusKm', label: 'Body Radius (R)', type: 'number', unit: 'km', defaultValue: 6371, min: 0.01, max: 1e9, step: 10 },
    ],
    compute: (n) => {
      if (n.massKg <= 0 || n.radiusKm <= 0) return { primary: 0, unit: '', label: '', error: 'Mass and radius must be > 0.' };
      const G = 6.6743e-11;
      const rM = n.radiusKm * 1000;
      const vEsc = Math.sqrt((2 * G * n.massKg) / rM) / 1000;
      const gSurf = (G * n.massKg) / (rM * rM);
      return {
        primary: fmtNum(vEsc, 3),
        unit: 'km/s',
        label: 'Escape Velocity',
        secondary: [
          { label: 'Surface Gravity (g)', value: `${fmtNum(gSurf, 3)} m/s²` },
          { label: 'Low Circular Orbit Speed', value: `${fmtNum(vEsc / Math.SQRT2, 3)} km/s` },
        ],
        steps: [`v_esc = √(2GM/R) = ${fmtNum(vEsc, 3)} km/s; surface g = ${fmtNum(gSurf, 3)} m/s².`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'kepler-third-law-orbital-period-calculator',
    title: "Kepler's Third Law Orbital Period & Semi-Major Axis Calculator",
    category: 'science',
    formulaDisplay: 'T = 2π √(a³ / (G·M_central))',
    inputs: [
      { id: 'centralMassKg', label: 'Central Body Mass (Sun = 1.989×10³⁰)', type: 'number', unit: 'kg', defaultValue: 1.9885e30, min: 1e10, max: 1e36, step: 1e24 },
      { id: 'semiMajorKm', label: 'Orbital Semi-Major Axis (a)', type: 'number', unit: 'km', defaultValue: 1.496e8, min: 1, max: 1e13, step: 1000 },
    ],
    compute: (n) => {
      if (n.centralMassKg <= 0 || n.semiMajorKm <= 0) return { primary: 0, unit: '', label: '', error: 'Mass and semi-major axis must be > 0.' };
      const G = 6.6743e-11;
      const aM = n.semiMajorKm * 1000;
      const periodSec = 2 * Math.PI * Math.sqrt(Math.pow(aM, 3) / (G * n.centralMassKg));
      const days = periodSec / 86400;
      const vAvgKmS = (2 * Math.PI * n.semiMajorKm) / periodSec;
      return {
        primary: fmtNum(days, 3),
        unit: 'days',
        label: 'Orbital Period (T)',
        secondary: [
          { label: 'Orbital Period in Hours', value: `${fmtNum(periodSec / 3600, 2)} hr` },
          { label: 'Mean Circular Speed', value: `${fmtNum(vAvgKmS, 3)} km/s` },
        ],
        steps: [`T = 2π√(a³/GM) = ${fmtNum(days, 3)} Earth days.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'capacitor-energy-charge-reactance-calculator',
    title: 'Capacitor Stored Energy, Charge & AC Reactance Calculator',
    category: 'science',
    formulaDisplay: 'E = ½ C V²;  Q = C·V;  X_C = 1 / (2π f C)',
    inputs: [
      { id: 'capUf', label: 'Capacitance (C)', type: 'number', unit: 'µF', defaultValue: 470, min: 1e-6, max: 1e9, step: 10 },
      { id: 'volts', label: 'Voltage Across Plates (V)', type: 'number', unit: 'V', defaultValue: 24, min: 0, max: 1e6, step: 1 },
      { id: 'freqHz', label: 'AC Frequency (f)', type: 'number', unit: 'Hz', defaultValue: 60, min: 0.01, max: 1e9, step: 10 },
    ],
    compute: (n) => {
      if (n.capUf <= 0 || n.volts < 0 || n.freqHz <= 0) return { primary: 0, unit: '', label: '', error: 'Capacitance and frequency must be > 0; voltage ≥ 0.' };
      const C = n.capUf * 1e-6;
      const energyJ = 0.5 * C * n.volts * n.volts;
      const chargeMc = C * n.volts * 1000;
      const xc = 1 / (2 * Math.PI * n.freqHz * C);
      return {
        primary: fmtNum(energyJ, 5),
        unit: 'Joules (J)',
        label: 'Stored Electrostatic Energy',
        secondary: [
          { label: 'Stored Charge (Q)', value: `${fmtNum(chargeMc, 4)} mC` },
          { label: `Capacitive Reactance @ ${n.freqHz} Hz`, value: `${fmtNum(xc, 3)} Ω` },
        ],
        steps: [`E = 0.5×(${C} F)×${n.volts}² = ${fmtNum(energyJ, 5)} J; X_C = ${fmtNum(xc, 3)} Ω.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'inductor-energy-reactance-magnetic-calculator',
    title: 'Inductor Magnetic Energy & AC Inductive Reactance Calculator',
    category: 'science',
    formulaDisplay: 'E = ½ L I²;  X_L = 2π f L',
    inputs: [
      { id: 'indMh', label: 'Inductance (L)', type: 'number', unit: 'mH', defaultValue: 25, min: 1e-6, max: 1e7, step: 1 },
      { id: 'amps', label: 'RMS / DC Current (I)', type: 'number', unit: 'A', defaultValue: 4, min: 0, max: 1e5, step: 0.5 },
      { id: 'freqHz', label: 'AC Frequency (f)', type: 'number', unit: 'Hz', defaultValue: 60, min: 0.01, max: 1e9, step: 10 },
    ],
    compute: (n) => {
      if (n.indMh <= 0 || n.amps < 0 || n.freqHz <= 0) return { primary: 0, unit: '', label: '', error: 'Inductance and frequency must be > 0.' };
      const L = n.indMh * 1e-3;
      const energyJ = 0.5 * L * n.amps * n.amps;
      const xl = 2 * Math.PI * n.freqHz * L;
      return {
        primary: fmtNum(xl, 3),
        unit: 'Ω reactance',
        label: 'Inductive Reactance (X_L)',
        secondary: [
          { label: 'Stored Magnetic Energy (½LI²)', value: `${fmtNum(energyJ, 5)} J` },
          { label: 'AC Voltage Drop (I·X_L)', value: `${fmtNum(n.amps * xl, 3)} V` },
        ],
        steps: [`X_L = 2π×${n.freqHz}×${L} = ${fmtNum(xl, 3)} Ω.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'rlc-series-resonance-q-factor-calculator',
    title: 'Series RLC Resonant Frequency, Q-Factor & Bandwidth Calculator',
    category: 'science',
    formulaDisplay: 'f₀ = 1 / (2π√(LC));  Q = (1/R)√(L/C);  BW = f₀ / Q',
    inputs: [
      { id: 'rOhm', label: 'Series Resistance (R)', type: 'number', unit: 'Ω', defaultValue: 10, min: 0.001, max: 1e7, step: 1 },
      { id: 'lMh', label: 'Inductance (L)', type: 'number', unit: 'mH', defaultValue: 15, min: 1e-6, max: 1e7, step: 1 },
      { id: 'cUf', label: 'Capacitance (C)', type: 'number', unit: 'µF', defaultValue: 2.2, min: 1e-7, max: 1e7, step: 0.1 },
    ],
    compute: (n) => {
      if (n.rOhm <= 0 || n.lMh <= 0 || n.cUf <= 0) return { primary: 0, unit: '', label: '', error: 'R, L, and C must all be > 0.' };
      const L = n.lMh * 1e-3;
      const C = n.cUf * 1e-6;
      const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
      const Q = (1 / n.rOhm) * Math.sqrt(L / C);
      const bw = f0 / Q;
      return {
        primary: fmtNum(f0, 2),
        unit: 'Hz',
        label: 'Resonant Frequency (f₀)',
        secondary: [
          { label: 'Quality Factor (Q)', value: fmtNum(Q, 3) },
          { label: '-3 dB Passband Bandwidth', value: `${fmtNum(bw, 2)} Hz` },
        ],
        steps: [`f₀ = 1/(2π√(LC)) = ${fmtNum(f0, 2)} Hz; Q = ${fmtNum(Q, 3)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'photoelectric-effect-kinetic-energy-calculator',
    title: 'Photoelectric Effect Electron Energy & Stopping Potential Calculator',
    category: 'science',
    formulaDisplay: 'K_max = h·c / λ − Φ  (eV)',
    inputs: [
      { id: 'wavelengthNm', label: 'Incident Photon Wavelength (λ)', type: 'number', unit: 'nm', defaultValue: 254, min: 1, max: 1e6, step: 10 },
      { id: 'workFuncEv', label: 'Metal Work Function (Φ, Na≈2.3, Cu≈4.7)', type: 'number', unit: 'eV', defaultValue: 2.28, min: 0.1, max: 20, step: 0.1 },
    ],
    compute: (n) => {
      if (n.wavelengthNm <= 0 || n.workFuncEv <= 0) return { primary: 0, unit: '', label: '', error: 'Wavelength and work function must be > 0.' };
      const hcEvNm = 1239.84198;
      const photonEv = hcEvNm / n.wavelengthNm;
      const kMax = Math.max(0, photonEv - n.workFuncEv);
      const thresholdNm = hcEvNm / n.workFuncEv;
      return {
        primary: fmtNum(kMax, 4),
        unit: 'eV (also Stopping Volts V₀)',
        label: 'Max Photoelectron Kinetic Energy',
        secondary: [
          { label: 'Incident Photon Energy', value: `${fmtNum(photonEv, 4)} eV` },
          { label: 'Cutoff Threshold Wavelength (λ₀)', value: `${fmtNum(thresholdNm, 1)} nm` },
          { label: 'Emission Occurs?', value: photonEv > n.workFuncEv ? 'Yes (Above Threshold)' : 'No (Below Work Function)' },
        ],
        steps: [`E_photon = 1239.84 / ${n.wavelengthNm} = ${fmtNum(photonEv, 3)} eV; K_max = ${fmtNum(kMax, 4)} eV.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'bragg-law-xrd-crystal-diffraction-calculator',
    title: "Bragg's Law X-Ray Crystal Diffraction Angle & d-Spacing Calculator",
    category: 'science',
    formulaDisplay: 'n·λ = 2·d·sin(θ)',
    inputs: [
      { id: 'orderN', label: 'Diffraction Order (n)', type: 'number', defaultValue: 1, min: 1, max: 10, step: 1 },
      { id: 'lambdaA', label: 'X-Ray Wavelength (Cu Kα = 1.5406 Å)', type: 'number', unit: 'Å', defaultValue: 1.5406, min: 0.01, max: 100, step: 0.05 },
      { id: 'dSpacingA', label: 'Interplanar d-Spacing (d)', type: 'number', unit: 'Å', defaultValue: 2.82, min: 0.01, max: 1000, step: 0.1 },
    ],
    compute: (n) => {
      if (n.orderN < 1 || n.lambdaA <= 0 || n.dSpacingA <= 0) return { primary: 0, unit: '', label: '', error: 'Order n ≥ 1, λ > 0, d > 0 required.' };
      const sinTheta = (Math.trunc(n.orderN) * n.lambdaA) / (2 * n.dSpacingA);
      if (sinTheta > 1) return { primary: 0, unit: '', label: '', error: 'No diffraction peak: nλ exceeds 2d (sin θ > 1).' };
      const thetaDeg = (Math.asin(sinTheta) * 180) / Math.PI;
      return {
        primary: fmtNum(2 * thetaDeg, 3),
        unit: '° (2θ peak angle)',
        label: 'Diffractometer 2θ Angle',
        secondary: [{ label: 'Bragg Grazing Angle (θ)', value: `${fmtNum(thetaDeg, 3)}°` }],
        steps: [`sin θ = (${Math.trunc(n.orderN)}×${n.lambdaA})/(2×${n.dSpacingA}) = ${fmtNum(sinTheta, 4)} → 2θ = ${fmtNum(2 * thetaDeg, 3)}°.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'youngs-double-slit-interference-fringe-calculator',
    title: "Young's Double-Slit Optical Fringe Spacing Calculator",
    category: 'science',
    formulaDisplay: 'Δy = λ · L / d',
    inputs: [
      { id: 'lambdaNm', label: 'Laser Wavelength (λ)', type: 'number', unit: 'nm', defaultValue: 632.8, min: 10, max: 1e5, step: 10 },
      { id: 'slitMm', label: 'Slit Separation (d)', type: 'number', unit: 'mm', defaultValue: 0.25, min: 0.001, max: 1000, step: 0.05 },
      { id: 'screenM', label: 'Distance to Screen (L)', type: 'number', unit: 'm', defaultValue: 2.0, min: 0.01, max: 1000, step: 0.5 },
    ],
    compute: (n) => {
      if (n.lambdaNm <= 0 || n.slitMm <= 0 || n.screenM <= 0) return { primary: 0, unit: '', label: '', error: 'All optical dimensions must be > 0.' };
      const dyMm = ((n.lambdaNm * 1e-9 * n.screenM) / (n.slitMm * 1e-3)) * 1000;
      const angleDeg = (Math.asin(Math.min(1, (n.lambdaNm * 1e-9) / (n.slitMm * 1e-3))) * 180) / Math.PI;
      return {
        primary: fmtNum(dyMm, 3),
        unit: 'mm fringe spacing',
        label: 'Bright Fringe Separation (Δy)',
        secondary: [{ label: 'First-Order Angular Separation', value: `${fmtNum(angleDeg, 4)}°` }],
        steps: [`Δy = (${n.lambdaNm} nm × ${n.screenM} m) ÷ ${n.slitMm} mm = ${fmtNum(dyMm, 3)} mm.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'poiseuille-laminar-pipe-flow-pressure-drop-calculator',
    title: 'Hagen-Poiseuille Laminar Pipe Flow & Pressure Drop Calculator',
    category: 'science',
    formulaDisplay: 'ΔP = (8 · μ · L · Q) / (π · r⁴)',
    inputs: [
      { id: 'viscosityMpas', label: 'Dynamic Viscosity (Water=1.002 mPa·s)', type: 'number', unit: 'mPa·s', defaultValue: 1.002, min: 0.001, max: 1e6, step: 0.1 },
      { id: 'diameterMm', label: 'Pipe Inner Diameter (D)', type: 'number', unit: 'mm', defaultValue: 12, min: 0.05, max: 5000, step: 1 },
      { id: 'lengthM', label: 'Pipe Length (L)', type: 'number', unit: 'm', defaultValue: 10, min: 0.01, max: 1e6, step: 1 },
      { id: 'flowLpm', label: 'Volumetric Flow Rate (Q)', type: 'number', unit: 'L/min', defaultValue: 1.2, min: 0.0001, max: 1e5, step: 0.2 },
    ],
    compute: (n) => {
      if (n.viscosityMpas <= 0 || n.diameterMm <= 0 || n.lengthM <= 0 || n.flowLpm <= 0) {
        return { primary: 0, unit: '', label: '', error: 'All physical parameters must be > 0.' };
      }
      const mu = n.viscosityMpas * 1e-3;
      const r = (n.diameterMm * 1e-3) / 2;
      const Q = n.flowLpm / 60000;
      const dP = (8 * mu * n.lengthM * Q) / (Math.PI * Math.pow(r, 4));
      const vAvg = Q / (Math.PI * r * r);
      return {
        primary: fmtNum(dP, 2),
        unit: 'Pascals (Pa)',
        label: 'Laminar Pressure Drop (ΔP)',
        secondary: [
          { label: 'Pressure Drop in kPa', value: `${fmtNum(dP / 1000, 4)} kPa` },
          { label: 'Mean Fluid Velocity', value: `${fmtNum(vAvg, 4)} m/s` },
        ],
        steps: [`ΔP = 8μLQ/(πr⁴) = ${fmtNum(dP, 2)} Pa (${fmtNum(dP / 1000, 4)} kPa).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'drag-force-aerodynamic-terminal-calculator',
    title: 'Aerodynamic Drag Force & Power Dissipation Calculator',
    category: 'science',
    formulaDisplay: 'F_d = ½ ρ · v² · C_d · A;  P_drag = F_d · v',
    inputs: [
      { id: 'rho', label: 'Fluid Density (Air=1.225 kg/m³)', type: 'number', unit: 'kg/m³', defaultValue: 1.225, min: 0.001, max: 2000, step: 0.05 },
      { id: 'cd', label: 'Drag Coefficient (C_d)', type: 'number', defaultValue: 0.29, min: 0.01, max: 3, step: 0.02 },
      { id: 'areaM2', label: 'Frontal Reference Area (A)', type: 'number', unit: 'm²', defaultValue: 2.3, min: 0.001, max: 1e4, step: 0.1 },
      { id: 'speedMs', label: 'Relative Speed (v)', type: 'number', unit: 'm/s', defaultValue: 30, min: 0, max: 5000, step: 2 },
    ],
    compute: (n) => {
      if (n.rho <= 0 || n.cd <= 0 || n.areaM2 <= 0 || n.speedMs < 0) return { primary: 0, unit: '', label: '', error: 'Density, Cd, Area > 0 and speed ≥ 0 required.' };
      const fd = 0.5 * n.rho * n.speedMs * n.speedMs * n.cd * n.areaM2;
      const kw = (fd * n.speedMs) / 1000;
      return {
        primary: fmtNum(fd, 2),
        unit: 'Newtons (N)',
        label: 'Aerodynamic Drag Force',
        secondary: [
          { label: 'Drag Power Required', value: `${fmtNum(kw, 3)} kW (${fmtNum(kw * 1.34102, 2)} hp)` },
          { label: 'Drag Area (Cd·A)', value: `${fmtNum(n.cd * n.areaM2, 3)} m²` },
        ],
        steps: [`F_d = 0.5×${n.rho}×${n.speedMs}²×${n.cd}×${n.areaM2} = ${fmtNum(fd, 2)} N.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'stokes-law-settling-terminal-velocity-calculator',
    title: "Stokes' Law Particle Settling Velocity & Drag Calculator",
    category: 'science',
    formulaDisplay: 'v_s = 2 r² g (ρ_p − ρ_f) / (9 μ)',
    inputs: [
      { id: 'diamUm', label: 'Spherical Particle Diameter', type: 'number', unit: 'µm', defaultValue: 50, min: 0.1, max: 5000, step: 5 },
      { id: 'rhoP', label: 'Particle Density (Quartz≈2650)', type: 'number', unit: 'kg/m³', defaultValue: 2650, min: 1, max: 25000, step: 50 },
      { id: 'rhoF', label: 'Fluid Density (Water=998)', type: 'number', unit: 'kg/m³', defaultValue: 998, min: 0.01, max: 20000, step: 10 },
      { id: 'viscMpas', label: 'Fluid Viscosity (μ)', type: 'number', unit: 'mPa·s', defaultValue: 1.002, min: 0.001, max: 1e6, step: 0.1 },
    ],
    compute: (n) => {
      if (n.diamUm <= 0 || n.rhoP <= 0 || n.rhoF <= 0 || n.viscMpas <= 0) return { primary: 0, unit: '', label: '', error: 'All parameters must be > 0.' };
      const r = (n.diamUm * 1e-6) / 2;
      const mu = n.viscMpas * 1e-3;
      const vs = (2 * r * r * 9.80665 * (n.rhoP - n.rhoF)) / (9 * mu);
      return {
        primary: fmtNum(vs * 1000, 4),
        unit: 'mm/s',
        label: 'Stokes Terminal Settling Speed',
        secondary: [{ label: 'Time to Settle 1 Meter', value: vs > 0 ? `${fmtNum(1 / vs, 1)} s` : 'Buoyant (Rises)' }],
        steps: [`v_s = ${fmtNum(vs * 1000, 4)} mm/s.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'acoustic-mach-speed-altitude-temperature-calculator',
    title: 'Speed of Sound in Air & Mach Number Temperature Calculator',
    category: 'science',
    formulaDisplay: 'c_air = 331.3 √(1 + T_C / 273.15) m/s;  Ma = v / c_air',
    inputs: [
      { id: 'tempC', label: 'Ambient Air Temperature', type: 'number', unit: '°C', defaultValue: 20, min: -250, max: 3000, step: 5 },
      { id: 'speedKmh', label: 'Object True Airspeed', type: 'number', unit: 'km/h', defaultValue: 900, min: 0, max: 1e6, step: 20 },
    ],
    compute: (n) => {
      if (n.tempC <= -273.15 || n.speedKmh < 0) return { primary: 0, unit: '', label: '', error: 'Temperature must be > −273.15 °C and speed ≥ 0.' };
      const cMs = 331.3 * Math.sqrt((n.tempC + 273.15) / 273.15);
      const vMs = n.speedKmh / 3.6;
      const mach = vMs / cMs;
      return {
        primary: fmtNum(cMs, 2),
        unit: 'm/s',
        label: 'Local Speed of Sound (c)',
        secondary: [
          { label: 'Speed of Sound (km/h / knots)', value: `${fmtNum(cMs * 3.6, 1)} km/h / ${fmtNum(cMs * 1.94384, 1)} kt` },
          { label: 'Flight Mach Number (Ma)', value: fmtNum(mach, 4) },
        ],
        steps: [`c(${n.tempC}°C) = ${fmtNum(cMs, 2)} m/s → Mach ${fmtNum(mach, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'magnetic-lorentz-force-cyclotron-radius-calculator',
    title: 'Magnetic Lorentz Force & Cyclotron Gyroradius Calculator',
    category: 'science',
    formulaDisplay: 'F = |q| v B sin(θ);  r_c = (m · v) / (|q| · B)',
    inputs: [
      { id: 'chargeC', label: 'Charge Magnitude (|q|, e⁻=1.602×10⁻¹⁹)', type: 'number', unit: 'C', defaultValue: 1.6021766e-19, min: 1e-25, max: 1e5, step: 1e-19 },
      { id: 'massKg', label: 'Particle Mass (p⁺=1.673×10⁻²⁷)', type: 'number', unit: 'kg', defaultValue: 1.67262e-27, min: 1e-35, max: 1e5, step: 1e-27 },
      { id: 'speedMs', label: 'Perpendicular Speed (v)', type: 'number', unit: 'm/s', defaultValue: 2.5e6, min: 0.01, max: 2.99e8, step: 1e5 },
      { id: 'bTesla', label: 'Magnetic Field Flux Density (B)', type: 'number', unit: 'T', defaultValue: 1.5, min: 1e-9, max: 1000, step: 0.1 },
    ],
    compute: (n) => {
      if (n.chargeC <= 0 || n.massKg <= 0 || n.speedMs <= 0 || n.bTesla <= 0) return { primary: 0, unit: '', label: '', error: 'All inputs must be > 0.' };
      const force = n.chargeC * n.speedMs * n.bTesla;
      const radiusCm = ((n.massKg * n.speedMs) / (n.chargeC * n.bTesla)) * 100;
      const fMhz = (n.chargeC * n.bTesla) / (2 * Math.PI * n.massKg * 1e6);
      return {
        primary: fmtNum(radiusCm, 4),
        unit: 'cm gyroradius',
        label: 'Cyclotron Orbit Radius (r_c)',
        secondary: [
          { label: 'Lorentz Force (F)', value: force.toExponential(4) + ' N' },
          { label: 'Cyclotron Frequency', value: `${fmtNum(fMhz, 4)} MHz` },
        ],
        steps: [`r_c = mv/(qB) = ${fmtNum(radiusCm, 4)} cm; f_c = ${fmtNum(fMhz, 4)} MHz.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'radioactive-activity-becquerel-curie-mass-calculator',
    title: 'Radioactive Activity (A = λN), Decay Constant & Half-Life Calculator',
    category: 'science',
    formulaDisplay: 'λ = ln(2)/t½;  A = λ·(m/M)·N_A;  1 Ci = 3.7×10¹⁰ Bq',
    inputs: [
      { id: 'halfLifeDays', label: 'Isotope Half-Life (I-131 ≈ 8.02d)', type: 'number', unit: 'days', defaultValue: 8.02, min: 1e-6, max: 1e14, step: 1 },
      { id: 'molarMass', label: 'Isotope Atomic Mass (M)', type: 'number', unit: 'g/mol', defaultValue: 131, min: 1, max: 300, step: 1 },
      { id: 'sampleMg', label: 'Pure Isotope Sample Mass', type: 'number', unit: 'mg', defaultValue: 1.0, min: 1e-9, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      if (n.halfLifeDays <= 0 || n.molarMass <= 0 || n.sampleMg <= 0) return { primary: 0, unit: '', label: '', error: 'Half-life, atomic mass, and sample mass must be > 0.' };
      const tSec = n.halfLifeDays * 86400;
      const lambda = Math.LN2 / tSec;
      const atoms = ((n.sampleMg * 1e-3) / n.molarMass) * 6.02214076e23;
      const bq = lambda * atoms;
      const curies = bq / 3.7e10;
      return {
        primary: fmtNum(curies, 3),
        unit: 'Curies (Ci)',
        label: 'Specific Sample Activity',
        secondary: [
          { label: 'SI Activity (Becquerels)', value: bq.toExponential(4) + ' Bq' },
          { label: 'Decay Constant (λ)', value: lambda.toExponential(4) + ' s⁻¹' },
        ],
        steps: [`λ = ln(2)/(${tSec}s); A = ${fmtNum(curies, 3)} Ci.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'gibbs-free-energy-spontaneity-equilibrium-calculator',
    title: 'Gibbs Free Energy (ΔG = ΔH − TΔS) & Equilibrium K Calculator',
    category: 'science',
    formulaDisplay: 'ΔG° = ΔH° − T·ΔS°;  K_eq = exp(−ΔG° / RT)',
    inputs: [
      { id: 'dhKj', label: 'Enthalpy Change (ΔH°)', type: 'number', unit: 'kJ/mol', defaultValue: -92.2, min: -1e5, max: 1e5, step: 5 },
      { id: 'dsJmolK', label: 'Entropy Change (ΔS°)', type: 'number', unit: 'J/(mol·K)', defaultValue: -198.7, min: -1e5, max: 1e5, step: 5 },
      { id: 'tempK', label: 'Absolute Temperature (T)', type: 'number', unit: 'K', defaultValue: 298.15, min: 1, max: 1e5, step: 10 },
    ],
    compute: (n) => {
      if (n.tempK <= 0) return { primary: 0, unit: '', label: '', error: 'Kelvin temperature must be > 0.' };
      const dgKj = n.dhKj - (n.tempK * n.dsJmolK) / 1000;
      const arg = (-dgKj * 1000) / (8.314462618 * n.tempK);
      const kStr = Math.abs(arg) > 500 ? (arg > 0 ? '> 10^217 (Strongly Product-Favored)' : '< 10^-217') : Math.exp(arg).toExponential(3);
      return {
        primary: fmtNum(dgKj, 3),
        unit: 'kJ/mol',
        label: 'Standard Gibbs Free Energy (ΔG°)',
        secondary: [
          { label: 'Thermodynamic Favorability', value: dgKj < 0 ? 'Spontaneous (Exergonic, ΔG < 0)' : dgKj > 0 ? 'Non-Spontaneous (Endergonic)' : 'At Equilibrium (ΔG = 0)' },
          { label: 'Equilibrium Constant (K_eq)', value: kStr },
        ],
        steps: [`ΔG° = ${n.dhKj} − ${n.tempK}×(${n.dsJmolK}/1000) = ${fmtNum(dgKj, 3)} kJ/mol.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'raoults-law-vapor-pressure-lowering-calculator',
    title: "Raoult's Law Binary Solution Vapor Pressure Calculator",
    category: 'science',
    formulaDisplay: 'P_total = x_A·P°_A + (1 − x_A)·P°_B',
    inputs: [
      { id: 'molesA', label: 'Moles of Component A (n_A)', type: 'number', unit: 'mol', defaultValue: 3.0, min: 0, max: 1e6, step: 0.5 },
      { id: 'pPureA', label: 'Pure Vapor Pressure P°_A', type: 'number', unit: 'kPa', defaultValue: 12.6, min: 0, max: 1e5, step: 0.5 },
      { id: 'molesB', label: 'Moles of Component B (n_B)', type: 'number', unit: 'mol', defaultValue: 2.0, min: 0, max: 1e6, step: 0.5 },
      { id: 'pPureB', label: 'Pure Vapor Pressure P°_B (0 if nonvolatile)', type: 'number', unit: 'kPa', defaultValue: 3.17, min: 0, max: 1e5, step: 0.5 },
    ],
    compute: (n) => {
      const totMoles = n.molesA + n.molesB;
      if (totMoles <= 0 || n.molesA < 0 || n.molesB < 0 || n.pPureA < 0 || n.pPureB < 0) {
        return { primary: 0, unit: '', label: '', error: 'Total moles must be > 0 and pressures ≥ 0.' };
      }
      const xA = n.molesA / totMoles;
      const xB = 1 - xA;
      const pA = xA * n.pPureA;
      const pB = xB * n.pPureB;
      const pTot = pA + pB;
      return {
        primary: fmtNum(pTot, 4),
        unit: 'kPa',
        label: 'Total Ideal Solution Vapor Pressure',
        secondary: [
          { label: 'Mole Fraction x_A / x_B', value: `${fmtNum(xA, 4)} / ${fmtNum(xB, 4)}` },
          { label: 'Vapor Mole Fraction y_A', value: pTot > 0 ? fmtNum(pA / pTot, 4) : '0' },
        ],
        steps: [`P_total = ${fmtNum(xA, 3)}×${n.pPureA} + ${fmtNum(xB, 3)}×${n.pPureB} = ${fmtNum(pTot, 4)} kPa.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'faradays-law-electrolysis-mass-deposition-calculator',
    title: "Faraday's Law of Electrolysis Metal Deposition Mass Calculator",
    category: 'science',
    formulaDisplay: 'm = (I · t · M) / (n · F)  where F = 96,485.33 C/mol',
    inputs: [
      { id: 'currentA', label: 'Electrolysis Current (I)', type: 'number', unit: 'A', defaultValue: 5.0, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'minutes', label: 'Duration (t)', type: 'number', unit: 'min', defaultValue: 30, min: 0.01, max: 1e6, step: 5 },
      { id: 'molarMass', label: 'Metal Molar Mass (Cu=63.546, Ag=107.87)', type: 'number', unit: 'g/mol', defaultValue: 63.546, min: 1, max: 300, step: 1 },
      { id: 'valenceN', label: 'Electrons Transferred per Ion (z)', type: 'number', defaultValue: 2, min: 1, max: 8, step: 1 },
    ],
    compute: (n) => {
      if (n.currentA <= 0 || n.minutes <= 0 || n.molarMass <= 0 || n.valenceN < 1) {
        return { primary: 0, unit: '', label: '', error: 'All inputs must be positive and valence z ≥ 1.' };
      }
      const F = 96485.33212;
      const charge = n.currentA * n.minutes * 60;
      const molesE = charge / F;
      const massG = (molesE / Math.trunc(n.valenceN)) * n.molarMass;
      return {
        primary: fmtNum(massG, 4),
        unit: 'grams deposited',
        label: 'Electroplated Mass (m)',
        secondary: [
          { label: 'Total Electric Charge (Q)', value: `${fmtNum(charge, 1)} Coulombs` },
          { label: 'Moles of Substance Deposited', value: `${fmtNum(massG / n.molarMass, 5)} mol` },
        ],
        steps: [`Q = ${charge} C → m = (${charge}×${n.molarMass})/(${Math.trunc(n.valenceN)}×96485) = ${fmtNum(massG, 4)} g.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'titration-strong-acid-base-equivalence-calculator',
    title: 'Acid-Base Titration Molarity & Equivalence Volume Calculator',
    category: 'science',
    formulaDisplay: 'M_a · V_a · n_H = M_b · V_b · n_OH',
    inputs: [
      { id: 'mTitrant', label: 'Known Titrant Molarity (M₁)', type: 'number', unit: 'mol/L', defaultValue: 0.1, min: 1e-6, max: 50, step: 0.05 },
      { id: 'vTitrantMl', label: 'Titrant Equivalence Volume (V₁)', type: 'number', unit: 'mL', defaultValue: 24.5, min: 0.01, max: 1e5, step: 0.5 },
      { id: 'eqRatio', label: 'Stoichiometric Factor (n₁ / n₂)', type: 'number', defaultValue: 1, min: 0.1, max: 10, step: 0.5 },
      { id: 'vAnalyteMl', label: 'Analyte Sample Volume (V₂)', type: 'number', unit: 'mL', defaultValue: 25, min: 0.01, max: 1e5, step: 1 },
    ],
    compute: (n) => {
      if (n.mTitrant <= 0 || n.vTitrantMl <= 0 || n.eqRatio <= 0 || n.vAnalyteMl <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Concentrations, volumes, and ratio must be > 0.' };
      }
      const mAnalyte = (n.mTitrant * n.vTitrantMl * n.eqRatio) / n.vAnalyteMl;
      return {
        primary: fmtNum(mAnalyte, 5),
        unit: 'mol/L (M)',
        label: 'Unknown Analyte Concentration',
        secondary: [{ label: 'Titrated Millimoles', value: `${fmtNum(n.mTitrant * n.vTitrantMl, 3)} mmol` }],
        steps: [`M₂ = (${n.mTitrant} × ${n.vTitrantMl} × ${n.eqRatio}) ÷ ${n.vAnalyteMl} = ${fmtNum(mAnalyte, 5)} M.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'serial-dilution-cfu-colony-count-calculator',
    title: 'Microbiology Serial Dilution & CFU/mL Concentration Calculator',
    category: 'science',
    formulaDisplay: 'CFU/mL = Colonies / (Dilution Factor × Plated Volume mL)',
    inputs: [
      { id: 'colonies', label: 'Counted Colonies on Plate (30–300 ideal)', type: 'number', defaultValue: 145, min: 1, max: 1e5, step: 5 },
      { id: 'expNeg', label: 'Negative Dilution Exponent (10⁻ˣ, enter x)', type: 'number', defaultValue: 5, min: 0, max: 15, step: 1 },
      { id: 'platedMl', label: 'Volume Plated onto Agar', type: 'number', unit: 'mL', defaultValue: 0.1, min: 0.001, max: 10, step: 0.05 },
    ],
    compute: (n) => {
      if (n.colonies <= 0 || n.expNeg < 0 || n.expNeg > 15 || n.platedMl <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Colonies > 0, exponent ∈ [0,15], and volume > 0 required.' };
      }
      const dil = Math.pow(10, -Math.trunc(n.expNeg));
      const cfuMl = n.colonies / (dil * n.platedMl);
      return {
        primary: cfuMl.toExponential(3),
        unit: 'CFU/mL',
        label: 'Original Sample Viable Titer',
        secondary: [{ label: 'Log₁₀ (CFU/mL)', value: fmtNum(Math.log10(cfuMl), 3) }],
        steps: [`${n.colonies} ÷ (10⁻${Math.trunc(n.expNeg)} × ${n.platedMl} mL) = ${cfuMl.toExponential(3)} CFU/mL.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'psychrometric-dew-point-magnus-humidity-calculator',
    title: 'Dew Point Temperature & Vapor Pressure (Magnus Formula) Calculator',
    category: 'science',
    formulaDisplay: 'γ = ln(RH/100) + bT/(c+T);  T_d = c·γ / (b − γ)  (b=17.625, c=243.04)',
    inputs: [
      { id: 'tempC', label: 'Dry-Bulb Air Temperature', type: 'number', unit: '°C', defaultValue: 25, min: -40, max: 60, step: 1 },
      { id: 'rhPct', label: 'Relative Humidity (RH)', type: 'number', unit: '%', defaultValue: 60, min: 0.5, max: 100, step: 2 },
    ],
    compute: (n) => {
      if (n.rhPct <= 0 || n.rhPct > 100 || n.tempC < -50 || n.tempC > 70) {
        return { primary: 0, unit: '', label: '', error: 'Require Temp ∈ [−50, 70]°C and RH ∈ (0, 100]%.' };
      }
      const b = 17.625, c = 243.04;
      const gamma = Math.log(n.rhPct / 100) + (b * n.tempC) / (c + n.tempC);
      const tdC = (c * gamma) / (b - gamma);
      const satVpHpa = 6.1094 * Math.exp((b * n.tempC) / (c + n.tempC));
      const actualVpHpa = satVpHpa * (n.rhPct / 100);
      return {
        primary: fmtNum(tdC, 2),
        unit: '°C dew point',
        label: 'Dew Point Temperature',
        secondary: [
          { label: 'Dew Point (°F)', value: `${fmtNum(tdC * 1.8 + 32, 1)} °F` },
          { label: 'Actual / Saturation Vapor Pressure', value: `${fmtNum(actualVpHpa, 2)} / ${fmtNum(satVpHpa, 2)} hPa` },
        ],
        steps: [`Magnus γ = ${fmtNum(gamma, 4)} → Dew Point = ${fmtNum(tdC, 2)} °C.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'barometric-altitude-pressure-hypsometric-calculator',
    title: 'Barometric Pressure to Altitude (ISA Atmosphere) Calculator',
    category: 'science',
    formulaDisplay: 'h = 44,330.77 × [1 − (P / P₀)^0.190263] m',
    inputs: [
      { id: 'pressureHpa', label: 'Measured Station Pressure (P)', type: 'number', unit: 'hPa', defaultValue: 845, min: 100, max: 1200, step: 5 },
      { id: 'seaLevelHpa', label: 'Sea-Level QNH Pressure (P₀)', type: 'number', unit: 'hPa', defaultValue: 1013.25, min: 850, max: 1080, step: 1 },
    ],
    compute: (n) => {
      if (n.pressureHpa <= 0 || n.seaLevelHpa <= 0) return { primary: 0, unit: '', label: '', error: 'Pressures must be > 0 hPa.' };
      const altM = 44330.77 * (1 - Math.pow(n.pressureHpa / n.seaLevelHpa, 0.190263));
      return {
        primary: fmtNum(altM, 1),
        unit: 'meters ASL',
        label: 'Pressure Altitude',
        secondary: [{ label: 'Altitude in Feet', value: `${fmtNum(altM * 3.28084, 0)} ft` }],
        steps: [`h = 44330.77×[1−(${n.pressureHpa}/${n.seaLevelHpa})^0.19026] = ${fmtNum(altM, 1)} m.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'soil-bulk-density-porosity-moisture-calculator',
    title: 'Soil Bulk Density, Total Porosity & Water-Filled Pore Space Calculator',
    category: 'science',
    formulaDisplay: 'ρ_b = m_dry / V_total;  Porosity φ = 1 − (ρ_b / ρ_s), ρ_s ≈ 2.65 g/cm³',
    inputs: [
      { id: 'coreVolCm3', label: 'Soil Core Sample Volume', type: 'number', unit: 'cm³', defaultValue: 100, min: 1, max: 1e6, step: 5 },
      { id: 'wetMassG', label: 'Field Moist Soil Mass', type: 'number', unit: 'g', defaultValue: 158, min: 0.1, max: 1e7, step: 2 },
      { id: 'dryMassG', label: 'Oven-Dry Soil Mass (105°C)', type: 'number', unit: 'g', defaultValue: 132, min: 0.1, max: 1e7, step: 2 },
      { id: 'particleDensity', label: 'Mineral Particle Density (ρ_s)', type: 'number', unit: 'g/cm³', defaultValue: 2.65, min: 1.0, max: 4.5, step: 0.05 },
    ],
    compute: (n) => {
      if (n.coreVolCm3 <= 0 || n.dryMassG <= 0 || n.wetMassG < n.dryMassG || n.particleDensity <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require moist mass ≥ dry mass > 0 and volume > 0.' };
      }
      const bulk = n.dryMassG / n.coreVolCm3;
      const porosity = Math.max(0, 1 - bulk / n.particleDensity);
      const gravWater = (n.wetMassG - n.dryMassG) / n.dryMassG;
      const volWater = (n.wetMassG - n.dryMassG) / n.coreVolCm3;
      const wfps = porosity > 0 ? Math.min(100, (volWater / porosity) * 100) : 0;
      return {
        primary: fmtNum(bulk, 3),
        unit: 'g/cm³',
        label: 'Dry Soil Bulk Density (ρ_b)',
        secondary: [
          { label: 'Total Soil Porosity (φ)', value: `${fmtNum(porosity * 100, 1)}%` },
          { label: 'Gravimetric Moisture Content', value: `${fmtNum(gravWater * 100, 1)}%` },
          { label: 'Water-Filled Pore Space (WFPS)', value: `${fmtNum(wfps, 1)}%` },
        ],
        steps: [`ρ_b = ${n.dryMassG}/${n.coreVolCm3} = ${fmtNum(bulk, 3)} g/cm³; φ = ${fmtNum(porosity * 100, 1)}%.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'seismic-richter-moment-magnitude-energy-calculator',
    title: 'Earthquake Magnitude Energy & Amplitude Ratio Calculator',
    category: 'science',
    formulaDisplay: 'log₁₀(E_J) = 4.8 + 1.5 M_w;  Ratio = 10^(1.5 ΔM)',
    inputs: [
      { id: 'm1', label: 'Primary Earthquake Magnitude (M₁)', type: 'number', defaultValue: 7.2, min: 0, max: 10.5, step: 0.1 },
      { id: 'm2', label: 'Comparison Earthquake Magnitude (M₂)', type: 'number', defaultValue: 5.8, min: 0, max: 10.5, step: 0.1 },
    ],
    compute: (n) => {
      if (n.m1 < 0 || n.m2 < 0 || n.m1 > 12 || n.m2 > 12) return { primary: 0, unit: '', label: '', error: 'Magnitudes must be between 0 and 12.' };
      const e1 = Math.pow(10, 4.8 + 1.5 * n.m1);
      const eRatio = Math.pow(10, 1.5 * (n.m1 - n.m2));
      const ampRatio = Math.pow(10, n.m1 - n.m2);
      const tntTons = e1 / 4.184e9;
      return {
        primary: fmtNum(eRatio, 1),
        unit: '× energy released (M₁ vs M₂)',
        label: 'Seismic Energy Multiplier',
        secondary: [
          { label: 'M₁ Radiated Seismic Energy', value: e1.toExponential(3) + ' J' },
          { label: 'TNT Equivalent Yield (M₁)', value: `${fmtNum(tntTons, 0)} metric tons` },
          { label: 'Ground Wave Amplitude Ratio', value: `${fmtNum(ampRatio, 2)}×` },
        ],
        steps: [`ΔM = ${fmtNum(n.m1 - n.m2, 2)} → Energy Ratio = 10^(1.5×ΔM) = ${fmtNum(eRatio, 1)}×.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'ohms-law-wheatstone-bridge-balance-calculator',
    title: 'Wheatstone Bridge Output Voltage & Unknown Resistor Calculator',
    category: 'science',
    formulaDisplay: 'V_out = V_in [R₃/(R₃+R₄) − R₂/(R₁+R₂)];  Balance: R_x = R₃(R₂/R₁)',
    inputs: [
      { id: 'vIn', label: 'Excitation Supply (V_in)', type: 'number', unit: 'V', defaultValue: 5.0, min: 0.01, max: 1000, step: 0.5 },
      { id: 'r1', label: 'Arm Resistor R₁', type: 'number', unit: 'Ω', defaultValue: 1000, min: 0.01, max: 1e9, step: 10 },
      { id: 'r2', label: 'Arm Resistor R₂', type: 'number', unit: 'Ω', defaultValue: 1000, min: 0.01, max: 1e9, step: 10 },
      { id: 'r3', label: 'Reference Resistor R₃', type: 'number', unit: 'Ω', defaultValue: 120, min: 0.01, max: 1e9, step: 5 },
      { id: 'r4', label: 'Sensor / Strain Gauge R₄', type: 'number', unit: 'Ω', defaultValue: 120.5, min: 0.01, max: 1e9, step: 0.5 },
    ],
    compute: (n) => {
      if (n.vIn <= 0 || n.r1 <= 0 || n.r2 <= 0 || n.r3 <= 0 || n.r4 <= 0) return { primary: 0, unit: '', label: '', error: 'Supply voltage and all 4 resistors must be > 0.' };
      const vOutMv = n.vIn * (n.r3 / (n.r3 + n.r4) - n.r2 / (n.r1 + n.r2)) * 1000;
      const rxBalance = n.r3 * (n.r2 / n.r1);
      return {
        primary: fmtNum(vOutMv, 3),
        unit: 'mV bridge differential',
        label: 'Wheatstone Bridge Output (V_out)',
        secondary: [{ label: 'Null-Balance Resistance for R₄', value: `${fmtNum(rxBalance, 3)} Ω` }],
        steps: [`V_out = ${fmtNum(vOutMv, 3)} mV; balanced when R₄ = ${fmtNum(rxBalance, 3)} Ω.`],
      };
    },
  })
];

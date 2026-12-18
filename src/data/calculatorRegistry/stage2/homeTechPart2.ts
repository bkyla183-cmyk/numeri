import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2HomeTechPart2Specs: CalculatorSpec[] = [

  makeFormulaSpec({
    slug: 'free-space-path-loss-fspl-link-margin-rf-calculator',
    title: 'RF Free-Space Path Loss (FSPL) & Wireless Link Budget Margin Calculator',
    category: 'home-tech',
    formulaDisplay: 'FSPL (dB) = 20·log₁₀(d_km) + 20·log₁₀(f_MHz) + 32.44; Rx = Tx + G_tx + G_rx − FSPL − Loss',
    inputs: [
      { id: 'distKm', label: 'Link Distance d (km)', type: 'number', defaultValue: 5.0, min: 0.001, max: 100000, step: 0.5 },
      { id: 'freqMhz', label: 'Carrier Frequency f (MHz, 2.4GHz=2437, 5GHz=5800)', type: 'number', defaultValue: 5800, min: 1, max: 1e6, step: 100 },
      { id: 'txDbm', label: 'Transmitter Output Power (dBm, e.g. 20 dBm = 100mW)', type: 'number', defaultValue: 20, min: -20, max: 60, step: 2 },
      { id: 'antGainDbi', label: 'Combined Tx + Rx Antenna Gain (dBi)', type: 'number', defaultValue: 32, min: 0, max: 100, step: 2 },
      { id: 'rxSensDbm', label: 'Receiver Target Sensitivity Threshold (dBm)', type: 'number', defaultValue: -75, min: -145, max: -20, step: 3 },
    ],
    compute: (n) => {
      if (n.distKm <= 0 || n.freqMhz <= 0) return { primary: 0, unit: '', label: '', error: 'Distance and carrier frequency must be positive.' };
      const fsplDb = 20 * Math.log10(n.distKm) + 20 * Math.log10(n.freqMhz) + 32.44778;
      const rxSignal = n.txDbm + n.antGainDbi - fsplDb;
      const fadeMargin = rxSignal - n.rxSensDbm;
      return {
        primary: fmtNum(fsplDb, 2),
        unit: 'dB loss',
        label: 'Free-Space Path Loss (FSPL)',
        secondary: [
          { label: 'Predicted Received Signal Level (RSSI)', value: `${fmtNum(rxSignal, 1)} dBm` },
          { label: 'Available Link Fade Margin', value: `${fadeMargin >= 0 ? '+' : ''}${fmtNum(fadeMargin, 1)} dB (${fadeMargin >= 15 ? 'Solid ≥15dB margin' : fadeMargin >= 0 ? 'Low margin — rain/fading risk' : 'LINK FAILS'})` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'lipo-drone-flight-time-hover-amp-draw-c-rating-calculator',
    title: 'FPV / Quadcopter LiPo Battery Flight Time & C-Rating Calculator',
    category: 'home-tech',
    formulaDisplay: 'Safe Flight Time (min) = (Capacity_mAh ÷ 1,000 × Usable_DoD% ÷ Hover_Amps) × 60',
    inputs: [
      { id: 'packMah', label: 'LiPo Battery Capacity (mAh)', type: 'number', defaultValue: 4500, min: 200, max: 50000, step: 500 },
      { id: 'cRating', label: 'Continuous Battery Discharge Rating (C)', type: 'number', defaultValue: 45, min: 5, max: 150, step: 5 },
      { id: 'hoverAmps', label: 'Average Hover Current Draw (Amps)', type: 'number', defaultValue: 18, min: 1, max: 300, step: 2 },
      { id: 'usablePct', label: 'Safe Usable Discharge Limit (80% LiPo Rule)', type: 'number', defaultValue: 80, min: 50, max: 95, step: 5 },
    ],
    compute: (n) => {
      if (n.packMah <= 0 || n.cRating <= 0 || n.hoverAmps <= 0 || n.usablePct <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Positive capacity, C-rating, hover amps, and DoD limit required.' };
      }
      const ah = n.packMah / 1000;
      const flightMin = ((ah * (n.usablePct / 100)) / n.hoverAmps) * 60;
      const maxContAmps = ah * n.cRating;
      return {
        primary: fmtNum(flightMin, 1),
        unit: 'minutes',
        label: `Estimated Safe Flight Endurance (${n.usablePct}% DoD)`,
        secondary: [
          { label: 'Max Continuous Safe Battery Amp Rating', value: `${fmtNum(maxContAmps, 0)} Amps (${fmtNum(n.hoverAmps / ah, 1)}C avg hover)` },
          { label: '1C Standard Charge Current', value: `${fmtNum(ah, 2)} A` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'brushless-bldc-motor-kv-propeller-rpm-pitch-speed-calculator',
    title: 'Brushless RC Motor KV RPM, Propeller Pitch Speed & Tip Mach Calculator',
    category: 'home-tech',
    formulaDisplay: 'Loaded RPM ≈ KV × V_pack × 0.85; Pitch Speed (mph) = RPM × Pitch_in / 1056',
    inputs: [
      { id: 'kv', label: 'Motor KV Rating (RPM per Volt)', type: 'number', defaultValue: 1950, min: 100, max: 10000, step: 50 },
      { id: 'cellsS', label: 'LiPo Cell Count (S × 3.7V nominal, e.g. 6S)', type: 'number', defaultValue: 6, min: 1, max: 14, step: 1 },
      { id: 'propDiaIn', label: 'Propeller Diameter (inches)', type: 'number', defaultValue: 5.1, min: 2, max: 32, step: 0.5 },
      { id: 'propPitchIn', label: 'Propeller Pitch (inches/rev)', type: 'number', defaultValue: 4.3, min: 1, max: 20, step: 0.5 },
    ],
    compute: (n) => {
      if (n.kv <= 0 || n.cellsS < 1 || n.propDiaIn <= 0 || n.propPitchIn <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Positive KV, cells, diameter, and pitch required.' };
      }
      const vNom = n.cellsS * 3.7;
      const rpmUnload = n.kv * vNom;
      const rpmLoaded = rpmUnload * 0.85;
      const pitchSpeedMph = (rpmLoaded * n.propPitchIn) / 1056;
      const tipSpeedMs = (Math.PI * (n.propDiaIn * 0.0254) * rpmLoaded) / 60;
      const tipMach = tipSpeedMs / 343;
      return {
        primary: fmtNum(rpmLoaded, 0),
        unit: 'RPM (loaded)',
        label: `Estimated Full-Throttle Spin (${fmtNum(vNom, 1)}V nominal)`,
        secondary: [
          { label: 'Theoretical Static Pitch Airspeed', value: `${fmtNum(pitchSpeedMph, 1)} mph (${fmtNum(pitchSpeedMph * 1.60934, 1)} km/h)` },
          { label: 'Propeller Tip Speed (Compressibility Check <0.85M)', value: `Mach ${fmtNum(tipMach, 2)} (${fmtNum(tipSpeedMs, 0)} m/s)` },
        ],
      };
    },
  })
];

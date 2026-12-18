/**
 * Shared decimal-safe round-half-up (round half away from zero on symmetric sign) helper.
 *
 * Avoids binary64 representation traps (e.g. 10.825 -> 10.824999999999999 -> 10.82,
 * 1.005 -> 100.49999999999999 -> 1.00, 2.675 -> 2.67, and asymmetric Math.round on negatives)
 * by shifting in decimal string space with a 1e-12 sub-ULP noise guard.
 */

function computeRoundedParts(
  value: number,
  decimals = 2
): { sign: -1 | 1; roundedInt: number; d: number; passthrough?: number } {
  const d = Math.max(0, Math.min(12, Math.floor(decimals)));
  if (!Number.isFinite(value)) {
    return { sign: 1, roundedInt: 0, d, passthrough: value };
  }
  if (value === 0) {
    return { sign: 1, roundedInt: 0, d, passthrough: 0 };
  }

  const sign: -1 | 1 = value < 0 ? -1 : 1;
  const abs = Math.abs(value);
  const s = abs.toString();

  let scaled: number;
  if (!/[eE]/.test(s)) {
    scaled = Number(`${s}e${d}`);
  } else {
    const [mantissa, expStr] = s.split(/[eE]/);
    scaled = Number(`${mantissa}e${Number(expStr) + d}`);
  }

  if (!Number.isFinite(scaled) || scaled >= 4.5e15) {
    return { sign, roundedInt: 0, d, passthrough: Object.is(value, -0) ? 0 : value };
  }

  const roundedInt = Math.floor(scaled + 0.5 + 1e-12);
  return { sign, roundedInt, d };
}

/**
 * Rounds a number to `decimals` decimal places using symmetric round-half-up
 * (halfway values round away from zero: 10.825 -> 10.83, -10.825 -> -10.83).
 */
export function roundHalfUp(value: number, decimals = 2): number {
  const { sign, roundedInt, d, passthrough } = computeRoundedParts(value, decimals);
  if (passthrough !== undefined) return passthrough;
  if (roundedInt === 0) return 0;
  const out = sign * Number(`${roundedInt}e-${d}`);
  return Object.is(out, -0) || out === 0 ? 0 : out;
}

/**
 * Formats a number to exact fixed `decimals` using symmetric round-half-up.
 */
export function formatFixedHalfUp(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return String(value);
  const { sign, roundedInt, d, passthrough } = computeRoundedParts(value, decimals);
  if (passthrough !== undefined) {
    return d === 0 ? String(passthrough) : passthrough.toFixed(d);
  }
  if (roundedInt === 0) {
    return d === 0 ? '0' : `0.${'0'.repeat(d)}`;
  }
  const digits = String(roundedInt);
  if (d === 0) {
    return `${sign < 0 ? '-' : ''}${digits}`;
  }
  const padded = digits.padStart(d + 1, '0');
  const intPart = padded.slice(0, padded.length - d);
  const fracPart = padded.slice(padded.length - d);
  return `${sign < 0 ? '-' : ''}${intPart}.${fracPart}`;
}

/**
 * Rounds with roundHalfUp first, then formats with en-US grouping and fixed or bounded decimals.
 */
export function formatNumberHalfUp(
  value: number,
  decimals = 2,
  options?: { minDecimals?: number; useGrouping?: boolean }
): string {
  if (!Number.isFinite(value)) return String(value);
  const d = Math.max(0, Math.min(12, Math.floor(decimals)));
  const minD = options?.minDecimals ?? d;
  const useGrouping = options?.useGrouping ?? true;
  const rounded = roundHalfUp(value, d);
  return rounded.toLocaleString('en-US', {
    minimumFractionDigits: Math.min(minD, d),
    maximumFractionDigits: d,
    useGrouping,
  });
}

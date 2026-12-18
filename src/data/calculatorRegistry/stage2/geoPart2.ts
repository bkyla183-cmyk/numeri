import type { CalculatorSpec } from '../types';
import { fmtNum, gammaLn } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2GeoPart2Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'elliptical-torus-ring-volume-area-calculator',
    title: 'Elliptical-Cross-Section Torus Ring Volume & Surface Area Calculator',
    category: 'geometry',
    formulaDisplay: 'V = 2π² R·a·b; Surface A ≈ π(a+b)[3 − (a−b)²/((a+b)² + √(4(a+b)²−3(a−b)²))] · 2πR',
    inputs: [
      { id: 'R', label: 'Major Centerline Radius (R)', type: 'number', defaultValue: 12, min: 0.01, max: 1e6, step: 0.5 },
      { id: 'a', label: 'Tube Horizontal Semi-Axis (a < R)', type: 'number', defaultValue: 3, min: 0.001, max: 1e5, step: 0.25 },
      { id: 'b', label: 'Tube Vertical Semi-Axis (b)', type: 'number', defaultValue: 1.5, min: 0.001, max: 1e5, step: 0.25 },
    ],
    compute: (n) => {
      if (n.R <= 0 || n.a <= 0 || n.b <= 0 || n.a >= n.R) {
        return { primary: 0, unit: '', label: '', error: 'Require R > a > 0 and b > 0 to avoid self-intersection.' };
      }
      const vol = 2 * Math.PI * Math.PI * n.R * n.a * n.b;
      const h = Math.pow((n.a - n.b) / (n.a + n.b), 2);
      const ellipsePerim = Math.PI * (n.a + n.b) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)));
      const surfArea = 2 * Math.PI * n.R * ellipsePerim;
      return {
        primary: fmtNum(vol, 3),
        unit: 'cubic units',
        label: 'Elliptical Torus Volume (Pappus)',
        secondary: [
          { label: 'Surface Area', value: fmtNum(surfArea, 3) },
          { label: 'Cross-Section Perimeter', value: fmtNum(ellipsePerim, 4) },
          { label: 'Outer / Inner Bore Diameter', value: `${fmtNum(2 * (n.R + n.a), 2)} / ${fmtNum(2 * (n.R - n.a), 2)}` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'parabolic-segment-archimedes-area-arc-calculator',
    title: 'Parabolic Arch Segment Area, Centroid & Arc Length Calculator',
    category: 'geometry',
    formulaDisplay: 'Area = (2/3) b·h; Centroid ȳ = (2/5)h; Arc s = √((b/2)² + 4h²) + (b²/(8h)) ln[(4h + √(b²+16h²))/b]',
    inputs: [
      { id: 'span', label: 'Base Chord Span (b)', type: 'number', defaultValue: 16, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'height', label: 'Arch Rise Height (h)', type: 'number', defaultValue: 6, min: 0.001, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      if (n.span <= 0 || n.height <= 0) return { primary: 0, unit: '', label: '', error: 'Span and height must be positive.' };
      const area = (2 / 3) * n.span * n.height;
      const a = n.span / 2;
      const k = Math.sqrt(a * a + 4 * n.height * n.height);
      const arc = k + ((a * a) / (2 * n.height)) * Math.log((2 * n.height + k) / a);
      const yBarFromBase = (2 / 5) * n.height;
      return {
        primary: fmtNum(area, 4),
        unit: 'sq units',
        label: 'Archimedes Parabolic Segment Area',
        secondary: [
          { label: 'Curved Parabolic Arc Length', value: fmtNum(arc, 4) },
          { label: 'Centroid Height Above Chord', value: fmtNum(yBarFromBase, 4) },
          { label: 'Perimeter (Arc + Base Chord)', value: fmtNum(arc + n.span, 4) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'superellipse-lame-curve-area-perimeter-calculator',
    title: 'Superellipse (Lamé Curve / Squircle) Area & Shape Calculator',
    category: 'geometry',
    formulaDisplay: '|x/a|ⁿ + |y/b|ⁿ = 1; Area = 4ab · [Γ(1 + 1/n)]² / Γ(1 + 2/n)',
    inputs: [
      { id: 'a', label: 'Horizontal Semi-Axis (a)', type: 'number', defaultValue: 10, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'b', label: 'Vertical Semi-Axis (b)', type: 'number', defaultValue: 10, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'expN', label: 'Lamé Exponent (n: 2=ellipse, 4=squircle)', type: 'number', defaultValue: 4, min: 0.2, max: 50, step: 0.5 },
    ],
    compute: (n) => {
      if (n.a <= 0 || n.b <= 0 || n.expN <= 0.1) {
        return { primary: 0, unit: '', label: '', error: 'Require positive semi-axes and exponent n > 0.1.' };
      }
      const nSafe = Math.min(50, n.expN);
      const area =
        4 * n.a * n.b * Math.exp(2 * gammaLn(1 + 1 / nSafe) - gammaLn(1 + 2 / nSafe));
      const boxFillPct = (area / (4 * n.a * n.b)) * 100;
      // Numerical midpoint quadrature for perimeter (first quadrant * 4, 200 steps)
      const steps = 200;
      let qLen = 0;
      let px = n.a;
      let py = 0;
      for (let i = 1; i <= steps; i++) {
        const t = ((Math.PI / 2) * i) / steps;
        const x = n.a * Math.pow(Math.cos(t), 2 / nSafe);
        const y = n.b * Math.pow(Math.sin(t), 2 / nSafe);
        qLen += Math.hypot(x - px, y - py);
        px = x;
        py = y;
      }
      return {
        primary: fmtNum(area, 4),
        unit: 'sq units',
        label: 'Exact Superellipse Area',
        secondary: [
          { label: 'Bounding-Box Fill Fraction', value: `${fmtNum(boxFillPct, 2)}%` },
          { label: 'Approx. Perimeter', value: fmtNum(4 * qLen, 4) },
          { label: 'Shape Regime', value: nSafe < 1 ? 'Astroid/Concave Star' : nSafe < 2 ? 'Sub-Ellipse' : nSafe === 2 ? 'Standard Ellipse' : 'Superellipse / Squircle' },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'archimedean-spiral-coil-length-area-calculator',
    title: 'Archimedean Spiral Roll Length, Area & Winding Turns Calculator',
    category: 'geometry',
    formulaDisplay: 'r(θ) = r₀ + (t / 2π)θ; Outer Coil Length ≈ πN(R_out + R_in)',
    inputs: [
      { id: 'rInner', label: 'Inner Core Radius (R_in)', type: 'number', defaultValue: 50, min: 0, max: 1e6, step: 1 },
      { id: 'rOuter', label: 'Outer Roll Radius (R_out)', type: 'number', defaultValue: 220, min: 0.01, max: 1e6, step: 5 },
      { id: 'pitch', label: 'Material Thickness / Radial Pitch (t)', type: 'number', defaultValue: 2, min: 0.0001, max: 1e5, step: 0.1 },
    ],
    compute: (n) => {
      if (n.rInner < 0 || n.rOuter <= n.rInner || n.pitch <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require 0 ≤ R_in < R_out and thickness/pitch t > 0.' };
      }
      const turns = (n.rOuter - n.rInner) / n.pitch;
      const annArea = Math.PI * (n.rOuter * n.rOuter - n.rInner * n.rInner);
      const stripLen = annArea / n.pitch;
      const polarArea = (Math.PI * turns * (n.rOuter * n.rOuter + n.rInner * n.rInner + n.rOuter * n.rInner)) / 3;
      return {
        primary: fmtNum(stripLen, 3),
        unit: 'units',
        label: 'Total Wound Spiral Strip Length',
        secondary: [
          { label: 'Number of Winding Turns (N)', value: fmtNum(turns, 2) },
          { label: 'Cross-Section Annular Area', value: fmtNum(annArea, 3) },
          { label: 'Polar Integral Swept Area', value: fmtNum(polarArea, 3) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'brahmagupta-cyclic-quadrilateral-area-circumradius-calculator',
    title: 'Cyclic Quadrilateral Area, Diagonals (Ptolemy) & Circumradius Calculator',
    category: 'geometry',
    formulaDisplay: 'K = √((s−a)(s−b)(s−c)(s−d)); p·q = ac + bd; R = √((ab+cd)(ac+bd)(ad+bc))/(4K)',
    inputs: [
      { id: 'a', label: 'Side a', type: 'number', defaultValue: 7, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'b', label: 'Side b', type: 'number', defaultValue: 10, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'c', label: 'Side c', type: 'number', defaultValue: 8, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'd', label: 'Side d', type: 'number', defaultValue: 5, min: 0.001, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      const sides = [n.a, n.b, n.c, n.d];
      if (sides.some((x) => x <= 0)) return { primary: 0, unit: '', label: '', error: 'All four sides must be positive.' };
      const s = 0.5 * (n.a + n.b + n.c + n.d);
      const rad = (s - n.a) * (s - n.b) * (s - n.c) * (s - n.d);
      if (rad <= 0) return { primary: 0, unit: '', label: '', error: 'Longest side cannot equal or exceed sum of other three sides.' };
      const area = Math.sqrt(rad);
      const p = Math.sqrt(((n.a * n.c + n.b * n.d) * (n.a * n.d + n.b * n.c)) / (n.a * n.b + n.c * n.d));
      const q = Math.sqrt(((n.a * n.c + n.b * n.d) * (n.a * n.b + n.c * n.d)) / (n.a * n.d + n.b * n.c));
      const R = Math.sqrt((n.a * n.b + n.c * n.d) * (n.a * n.c + n.b * n.d) * (n.a * n.d + n.b * n.c)) / (4 * area);
      return {
        primary: fmtNum(area, 4),
        unit: 'sq units',
        label: 'Brahmagupta Cyclic Area',
        secondary: [
          { label: 'Circumcircle Radius (R)', value: fmtNum(R, 4) },
          { label: 'Diagonals p and q', value: `${fmtNum(p, 4)} & ${fmtNum(q, 4)}` },
          { label: 'Ptolemy Product (ac + bd)', value: fmtNum(n.a * n.c + n.b * n.d, 3) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'bretschneider-general-quadrilateral-area-calculator',
    title: "Bretschneider's General Convex Quadrilateral Area Calculator",
    category: 'geometry',
    formulaDisplay: 'K = √((s−a)(s−b)(s−c)(s−d) − abcd·cos²((B + D)/2))',
    inputs: [
      { id: 'a', label: 'Side a', type: 'number', defaultValue: 10, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'b', label: 'Side b', type: 'number', defaultValue: 8, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'c', label: 'Side c', type: 'number', defaultValue: 9, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'd', label: 'Side d', type: 'number', defaultValue: 6, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'oppAngleSumDeg', label: 'Sum of Two Opposite Angles (B + D, °)', type: 'number', defaultValue: 165, min: 1, max: 359, step: 5 },
    ],
    compute: (n) => {
      if ([n.a, n.b, n.c, n.d].some((x) => x <= 0) || n.oppAngleSumDeg <= 0 || n.oppAngleSumDeg >= 360) {
        return { primary: 0, unit: '', label: '', error: 'Require positive sides and 0° < B+D < 360°.' };
      }
      const s = 0.5 * (n.a + n.b + n.c + n.d);
      const halfSumRad = ((n.oppAngleSumDeg / 2) * Math.PI) / 180;
      const cosHalf = Math.cos(halfSumRad);
      const rad = (s - n.a) * (s - n.b) * (s - n.c) * (s - n.d) - n.a * n.b * n.c * n.d * cosHalf * cosHalf;
      if (rad <= 0) return { primary: 0, unit: '', label: '', error: 'Sides and angle sum do not form a closed quadrilateral.' };
      const area = Math.sqrt(rad);
      const cyclicMaxArea = Math.sqrt(Math.max(0, (s - n.a) * (s - n.b) * (s - n.c) * (s - n.d)));
      return {
        primary: fmtNum(area, 4),
        unit: 'sq units',
        label: 'General Quadrilateral Area',
        secondary: [
          { label: 'Max Cyclic Area (if B+D=180°)', value: fmtNum(cyclicMaxArea, 4) },
          { label: 'Perimeter', value: fmtNum(2 * s, 3) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'star-polygon-pentagram-hexagram-area-calculator',
    title: 'Regular Star Polygon {n/2} Area, Vertex Angle & Inner Radius Calculator',
    category: 'geometry',
    formulaDisplay: 'n-Pointed Star {n/2} bounded by outer circumradius R and inner apothem circle r',
    inputs: [
      { id: 'nPoints', label: 'Number of Star Points (n ≥ 5)', type: 'number', defaultValue: 5, min: 5, max: 24, step: 1 },
      { id: 'R', label: 'Outer Tip Circumradius (R)', type: 'number', defaultValue: 10, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'rInner', label: 'Inner Valley Radius (r < R)', type: 'number', defaultValue: 3.8197, min: 0.001, max: 1e6, step: 0.2 },
    ],
    compute: (n) => {
      const k = Math.min(24, Math.max(5, Math.floor(n.nPoints)));
      if (n.R <= 0 || n.rInner <= 0 || n.rInner >= n.R) {
        return { primary: 0, unit: '', label: '', error: 'Require 0 < r_inner < R.' };
      }
      const alpha = Math.PI / k;
      const area = k * n.R * n.rInner * Math.sin(alpha);
      const edgeLen = Math.hypot(n.R * Math.sin(alpha), n.R * Math.cos(alpha) - n.rInner);
      const perimeter = 2 * k * edgeLen;
      const tipAngleDeg = 2 * ((Math.atan2(n.rInner * Math.sin(alpha), n.R - n.rInner * Math.cos(alpha)) * 180) / Math.PI);
      const goldenPentagramRatio = Math.sin(Math.PI / 10) / Math.sin((3 * Math.PI) / 10);
      return {
        primary: fmtNum(area, 4),
        unit: 'sq units',
        label: `${k}-Pointed Star Area`,
        secondary: [
          { label: 'Total Star Perimeter (2n edges)', value: fmtNum(perimeter, 4) },
          { label: 'Single Edge Length', value: fmtNum(edgeLen, 4) },
          { label: 'Point Tip Interior Angle', value: `${fmtNum(tipAngleDeg, 2)}°` },
          { label: 'Ideal Regular {5/2} Ratio r/R', value: fmtNum(goldenPentagramRatio, 5) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'pappus-guldinus-surface-volume-revolution-calculator',
    title: "Pappus's Centroid Theorems (Surface & Volume of Revolution) Calculator",
    category: 'geometry',
    formulaDisplay: 'Surface A = θ · r_c · L; Volume V = θ · r_c · Area_profile',
    inputs: [
      { id: 'profileArea', label: '2D Profile Cross-Section Area', type: 'number', defaultValue: 24, min: 0.001, max: 1e8, step: 1 },
      { id: 'profileArc', label: '2D Profile Perimeter / Generating Arc Length', type: 'number', defaultValue: 20, min: 0.001, max: 1e8, step: 1 },
      { id: 'rc', label: 'Centroid Distance to Axis (r_c)', type: 'number', defaultValue: 15, min: 0.001, max: 1e7, step: 0.5 },
      { id: 'revDeg', label: 'Revolution Sweep Angle (degrees)', type: 'number', defaultValue: 360, min: 1, max: 360, step: 15 },
    ],
    compute: (n) => {
      if (n.profileArea <= 0 || n.profileArc <= 0 || n.rc <= 0 || n.revDeg <= 0 || n.revDeg > 360) {
        return { primary: 0, unit: '', label: '', error: 'Require positive area, arc, r_c, and 0° < sweep ≤ 360°.' };
      }
      const theta = (n.revDeg * Math.PI) / 180;
      const vol = theta * n.rc * n.profileArea;
      const surf = theta * n.rc * n.profileArc + (n.revDeg < 360 ? 2 * n.profileArea : 0);
      return {
        primary: fmtNum(vol, 3),
        unit: 'cubic units',
        label: 'Swept Volume of Revolution',
        secondary: [
          { label: 'Total Surface Area', value: fmtNum(surf, 3) },
          { label: 'Centroid Path Travel Length (θ·r_c)', value: fmtNum(theta * n.rc, 4) },
        ],
      };
    },
  })
];

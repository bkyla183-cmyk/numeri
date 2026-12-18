import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1GeoSpecs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'regular-tetrahedron-volume-area-calculator',
    title: 'Regular Tetrahedron Volume, Height & Surface Area Calculator',
    category: 'geometry',
    formulaDisplay: 'V = a³/(6√2),  A = √3·a²,  h = √(2/3)·a',
    inputs: [{ id: 'a', label: 'Edge Length (a)', type: 'number', unit: 'cm', defaultValue: 10, min: 0.01, max: 1e6, step: 0.5 }],
    compute: (n) => {
      if (n.a <= 0) return { primary: 0, unit: '', label: '', error: 'Edge length a must be > 0.' };
      const v = (Math.pow(n.a, 3)) / (6 * Math.SQRT2);
      const area = Math.sqrt(3) * n.a * n.a;
      const h = n.a * Math.sqrt(2 / 3);
      return {
        primary: fmtNum(v, 4),
        unit: 'cm³',
        label: 'Regular Tetrahedron Volume',
        secondary: [
          { label: 'Total Surface Area', value: `${fmtNum(area, 4)} cm²` },
          { label: 'Vertical Altitude (h)', value: `${fmtNum(h, 4)} cm` },
        ],
        steps: [`V = ${n.a}³ / (6√2) = ${fmtNum(v, 4)} cm³.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'regular-octahedron-volume-area-calculator',
    title: 'Regular Octahedron Volume, Diagonals & Surface Area Calculator',
    category: 'geometry',
    formulaDisplay: 'V = (√2/3)·a³,  A = 2√3·a²,  d = √2·a',
    inputs: [{ id: 'a', label: 'Edge Length (a)', type: 'number', unit: 'cm', defaultValue: 8, min: 0.01, max: 1e6, step: 0.5 }],
    compute: (n) => {
      if (n.a <= 0) return { primary: 0, unit: '', label: '', error: 'Edge length a must be > 0.' };
      const v = (Math.SQRT2 / 3) * Math.pow(n.a, 3);
      const area = 2 * Math.sqrt(3) * n.a * n.a;
      const diag = Math.SQRT2 * n.a;
      return {
        primary: fmtNum(v, 4),
        unit: 'cm³',
        label: 'Regular Octahedron Volume',
        secondary: [
          { label: 'Total Surface Area (8 equilateral faces)', value: `${fmtNum(area, 4)} cm²` },
          { label: 'Space Diagonal (d)', value: `${fmtNum(diag, 4)} cm` },
        ],
        steps: [`V = (√2/3)×${n.a}³ = ${fmtNum(v, 4)} cm³.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'elliptical-cylinder-tank-volume-calculator',
    title: 'Elliptical Cross-Section Tank & Pipe Volume Calculator',
    category: 'geometry',
    formulaDisplay: 'V = π · a · b · L  (Semi-axes a=W/2, b=H/2)',
    inputs: [
      { id: 'width', label: 'Full Major Axis Width', type: 'number', unit: 'm', defaultValue: 2.4, min: 0.01, max: 1e5, step: 0.1 },
      { id: 'height', label: 'Full Minor Axis Height', type: 'number', unit: 'm', defaultValue: 1.4, min: 0.01, max: 1e5, step: 0.1 },
      { id: 'length', label: 'Tank Length', type: 'number', unit: 'm', defaultValue: 6.0, min: 0.01, max: 1e6, step: 0.2 },
    ],
    compute: (n) => {
      if (n.width <= 0 || n.height <= 0 || n.length <= 0) return { primary: 0, unit: '', label: '', error: 'Dimensions must be > 0.' };
      const a = n.width / 2, b = n.height / 2;
      const v = Math.PI * a * b * n.length;
      const liters = v * 1000;
      return {
        primary: fmtNum(v, 4),
        unit: 'm³',
        label: 'Elliptical Tank Volume',
        secondary: [
          { label: 'Capacity in Liters', value: `${fmtNum(liters, 1)} L` },
          { label: 'Cross-Section Area', value: `${fmtNum(Math.PI * a * b, 4)} m²` },
        ],
        steps: [`V = π(${a})(${b})(${n.length}) = ${fmtNum(v, 4)} m³ (${fmtNum(liters, 0)} L).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'paraboloid-dish-antenna-focus-volume-calculator',
    title: 'Paraboloid Dish Focal Length & Enclosed Volume Calculator',
    category: 'geometry',
    formulaDisplay: 'f = D² / (16d);  V = (π/2) r² d',
    inputs: [
      { id: 'diam', label: 'Dish Rim Diameter (D)', type: 'number', unit: 'cm', defaultValue: 120, min: 0.1, max: 1e6, step: 5 },
      { id: 'depth', label: 'Vertex Depth (d)', type: 'number', unit: 'cm', defaultValue: 18, min: 0.01, max: 1e5, step: 1 },
    ],
    compute: (n) => {
      if (n.diam <= 0 || n.depth <= 0) return { primary: 0, unit: '', label: '', error: 'Diameter and depth must be > 0.' };
      const f = (n.diam * n.diam) / (16 * n.depth);
      const r = n.diam / 2;
      const v = 0.5 * Math.PI * r * r * n.depth;
      return {
        primary: fmtNum(f, 3),
        unit: 'cm focal length',
        label: 'Parabolic Dish Focal Point Distance (f)',
        secondary: [
          { label: 'f / D Ratio', value: fmtNum(f / n.diam, 3) },
          { label: 'Enclosed Cup Volume', value: `${fmtNum(v, 2)} cm³` },
        ],
        steps: [`f = ${n.diam}² / (16 × ${n.depth}) = ${fmtNum(f, 3)} cm.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'pyramid-frustum-obelisk-volume-calculator',
    title: 'Square Pyramid Frustum Concrete Footing & Hopper Volume Calculator',
    category: 'geometry',
    formulaDisplay: 'V = (h/3)(A₁ + A₂ + √(A₁·A₂))',
    inputs: [
      { id: 'b1', label: 'Bottom Square Side (a)', type: 'number', unit: 'm', defaultValue: 3.0, min: 0.01, max: 1e5, step: 0.2 },
      { id: 'b2', label: 'Top Square Side (b)', type: 'number', unit: 'm', defaultValue: 1.2, min: 0.01, max: 1e5, step: 0.2 },
      { id: 'h', label: 'Vertical Height (h)', type: 'number', unit: 'm', defaultValue: 1.5, min: 0.01, max: 1e5, step: 0.1 },
    ],
    compute: (n) => {
      if (n.b1 <= 0 || n.b2 <= 0 || n.h <= 0) return { primary: 0, unit: '', label: '', error: 'Sides and height must be > 0.' };
      const a1 = n.b1 * n.b1, a2 = n.b2 * n.b2;
      const v = (n.h / 3) * (a1 + a2 + Math.sqrt(a1 * a2));
      return {
        primary: fmtNum(v, 4),
        unit: 'm³',
        label: 'Pyramid Frustum Volume',
        secondary: [{ label: 'Equivalent Cubic Yards', value: `${fmtNum(v * 1.30795, 3)} yd³` }],
        steps: [`V = (${n.h}/3)(${a1} + ${a2} + √(${a1 * a2})) = ${fmtNum(v, 4)} m³.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'pentagonal-prism-volume-surface-calculator',
    title: 'Regular Pentagonal Prism Volume & Total Surface Area Calculator',
    category: 'geometry',
    formulaDisplay: 'A_base = ¼√(5(5+2√5))·a²;  V = A_base · h',
    inputs: [
      { id: 'a', label: 'Pentagon Base Edge (a)', type: 'number', unit: 'cm', defaultValue: 6, min: 0.01, max: 1e5, step: 0.5 },
      { id: 'h', label: 'Prism Height (h)', type: 'number', unit: 'cm', defaultValue: 15, min: 0.01, max: 1e5, step: 1 },
    ],
    compute: (n) => {
      if (n.a <= 0 || n.h <= 0) return { primary: 0, unit: '', label: '', error: 'Edge and height must be > 0.' };
      const baseA = 0.25 * Math.sqrt(5 * (5 + 2 * Math.SQRT2 * Math.sqrt(2.5) * 0 + 2 * Math.sqrt(5))) * n.a * n.a;
      const cleanBase = 0.25 * Math.sqrt(5 * (5 + 2 * Math.sqrt(5))) * n.a * n.a;
      const v = cleanBase * n.h;
      const surf = 2 * cleanBase + 5 * n.a * n.h;
      void baseA;
      return {
        primary: fmtNum(v, 3),
        unit: 'cm³',
        label: 'Pentagonal Prism Volume',
        secondary: [
          { label: 'Total Surface Area', value: `${fmtNum(surf, 3)} cm²` },
          { label: 'Single Pentagon Base Area', value: `${fmtNum(cleanBase, 3)} cm²` },
        ],
        steps: [`Base = ${fmtNum(cleanBase, 3)} cm² × ${n.h} = ${fmtNum(v, 3)} cm³.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'hexagonal-prism-bolt-bar-volume-calculator',
    title: 'Regular Hexagonal Prism Bar Stock Volume & Surface Area Calculator',
    category: 'geometry',
    formulaDisplay: 'V = (3√3 / 2) · a² · h',
    inputs: [
      { id: 'a', label: 'Hexagon Side Length (a)', type: 'number', unit: 'mm', defaultValue: 12, min: 0.01, max: 1e6, step: 1 },
      { id: 'h', label: 'Prism Bar Length (h)', type: 'number', unit: 'mm', defaultValue: 100, min: 0.01, max: 1e6, step: 5 },
    ],
    compute: (n) => {
      if (n.a <= 0 || n.h <= 0) return { primary: 0, unit: '', label: '', error: 'Edge and length must be > 0.' };
      const base = ((3 * Math.sqrt(3)) / 2) * n.a * n.a;
      const v = base * n.h;
      const acrossFlats = Math.sqrt(3) * n.a;
      return {
        primary: fmtNum(v, 2),
        unit: 'mm³',
        label: 'Hexagonal Prism Volume',
        secondary: [
          { label: 'Wrench Size (Across Flats)', value: `${fmtNum(acrossFlats, 3)} mm` },
          { label: 'Total Surface Area', value: `${fmtNum(2 * base + 6 * n.a * n.h, 2)} mm²` },
        ],
        steps: [`V = (3√3/2)×${n.a}²×${n.h} = ${fmtNum(v, 2)} mm³.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'octagonal-prism-column-gazebo-volume-calculator',
    title: 'Regular Octagonal Prism Volume, Area & Span Width Calculator',
    category: 'geometry',
    formulaDisplay: 'A_base = 2(1 + √2)a²;  V = A_base · h',
    inputs: [
      { id: 'a', label: 'Octagon Side Length (a)', type: 'number', unit: 'm', defaultValue: 2.0, min: 0.01, max: 1e5, step: 0.2 },
      { id: 'h', label: 'Column / Prism Height (h)', type: 'number', unit: 'm', defaultValue: 3.5, min: 0.01, max: 1e5, step: 0.25 },
    ],
    compute: (n) => {
      if (n.a <= 0 || n.h <= 0) return { primary: 0, unit: '', label: '', error: 'Side and height must be > 0.' };
      const base = 2 * (1 + Math.SQRT2) * n.a * n.a;
      const v = base * n.h;
      const span = (1 + Math.SQRT2) * n.a;
      return {
        primary: fmtNum(v, 3),
        unit: 'm³',
        label: 'Octagonal Prism Volume',
        secondary: [
          { label: 'Across-Flats Span Width', value: `${fmtNum(span, 3)} m` },
          { label: 'Total Surface Area', value: `${fmtNum(2 * base + 8 * n.a * n.h, 3)} m²` },
        ],
        steps: [`Base = 2(1+√2)×${n.a}² = ${fmtNum(base, 3)} m² → Volume = ${fmtNum(v, 3)} m³.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'hollow-cylinder-pipe-shell-volume-calculator',
    title: 'Hollow Pipe Annular Cylinder Volume & Wall Area Calculator',
    category: 'geometry',
    formulaDisplay: 'V = π (R² − r²) h',
    inputs: [
      { id: 'outerR', label: 'Outer Radius (R)', type: 'number', unit: 'cm', defaultValue: 10, min: 0.02, max: 1e5, step: 0.5 },
      { id: 'innerR', label: 'Inner Bore Radius (r < R)', type: 'number', unit: 'cm', defaultValue: 7.5, min: 0, max: 1e5, step: 0.5 },
      { id: 'h', label: 'Cylinder Length (h)', type: 'number', unit: 'cm', defaultValue: 50, min: 0.01, max: 1e6, step: 1 },
    ],
    compute: (n) => {
      if (n.outerR <= 0 || n.innerR < 0 || n.innerR >= n.outerR || n.h <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require 0 ≤ inner r < outer R and length h > 0.' };
      }
      const v = Math.PI * (n.outerR * n.outerR - n.innerR * n.innerR) * n.h;
      const wall = n.outerR - n.innerR;
      return {
        primary: fmtNum(v, 3),
        unit: 'cm³ material',
        label: 'Hollow Cylindrical Wall Volume',
        secondary: [
          { label: 'Wall Thickness (R − r)', value: `${fmtNum(wall, 3)} cm` },
          { label: 'Internal Bore Capacity', value: `${fmtNum(Math.PI * n.innerR * n.innerR * n.h, 3)} cm³` },
        ],
        steps: [`V = π(${n.outerR}² − ${n.innerR}²)×${n.h} = ${fmtNum(v, 3)} cm³.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'oblique-cylinder-slant-volume-calculator',
    title: 'Oblique Tilted Cylinder Volume & Lateral Area Calculator',
    category: 'geometry',
    formulaDisplay: 'h = L sin(θ) (or direct height),  V = πr²h,  L_lat = 2πr · L_slant',
    inputs: [
      { id: 'r', label: 'Circular Base Radius (r)', type: 'number', unit: 'cm', defaultValue: 5, min: 0.01, max: 1e5, step: 0.5 },
      { id: 'slant', label: 'Slant Axis Length (L)', type: 'number', unit: 'cm', defaultValue: 16, min: 0.01, max: 1e5, step: 1 },
      { id: 'angleDeg', label: 'Tilt Angle From Horizontal (θ°)', type: 'number', unit: '°', defaultValue: 60, min: 1, max: 90, step: 5 },
    ],
    compute: (n) => {
      if (n.r <= 0 || n.slant <= 0 || n.angleDeg <= 0 || n.angleDeg > 90) {
        return { primary: 0, unit: '', label: '', error: 'Require r > 0, L > 0, and 0° < θ ≤ 90°.' };
      }
      const h = n.slant * Math.sin((n.angleDeg * Math.PI) / 180);
      const v = Math.PI * n.r * n.r * h;
      const lat = 2 * Math.PI * n.r * n.slant;
      return {
        primary: fmtNum(v, 3),
        unit: 'cm³',
        label: 'Oblique Cylinder Volume',
        secondary: [
          { label: 'Perpendicular Height (h)', value: `${fmtNum(h, 3)} cm` },
          { label: 'Lateral Surface Area', value: `${fmtNum(lat, 3)} cm²` },
        ],
        steps: [`h = ${n.slant}×sin(${n.angleDeg}°) = ${fmtNum(h, 3)} cm → V = πr²h = ${fmtNum(v, 3)} cm³.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'stadium-discorectangle-track-area-calculator',
    title: 'Stadium / Running Track Oval Area & Perimeter Calculator',
    category: 'geometry',
    formulaDisplay: 'A = πr² + 2ra;  P = 2πr + 2a',
    inputs: [
      { id: 'r', label: 'Semicircle End Radius (r)', type: 'number', unit: 'm', defaultValue: 36.5, min: 0.01, max: 1e5, step: 0.5 },
      { id: 'a', label: 'Straightaway Length (a)', type: 'number', unit: 'm', defaultValue: 84.39, min: 0, max: 1e6, step: 1 },
    ],
    compute: (n) => {
      if (n.r <= 0 || n.a < 0) return { primary: 0, unit: '', label: '', error: 'Radius > 0 and straightaway ≥ 0 required.' };
      const area = Math.PI * n.r * n.r + 2 * n.r * n.a;
      const perim = 2 * Math.PI * n.r + 2 * n.a;
      return {
        primary: fmtNum(perim, 2),
        unit: 'm perimeter',
        label: 'Stadium Oval Perimeter (Track Distance)',
        secondary: [
          { label: 'Enclosed Infield Area', value: `${fmtNum(area, 2)} m²` },
          { label: 'Overall Length (a + 2r)', value: `${fmtNum(n.a + 2 * n.r, 2)} m` },
        ],
        steps: [`P = 2π(${n.r}) + 2(${n.a}) = ${fmtNum(perim, 2)} m.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'annular-ring-washer-area-centroid-calculator',
    title: 'Circular Annulus (Washer / Gasket Ring) Area & Outer Ratio Calculator',
    category: 'geometry',
    formulaDisplay: 'A = π(R² − r²)',
    inputs: [
      { id: 'R', label: 'Outer Radius (R)', type: 'number', unit: 'cm', defaultValue: 14, min: 0.02, max: 1e5, step: 0.5 },
      { id: 'r', label: 'Inner Cutout Radius (r < R)', type: 'number', unit: 'cm', defaultValue: 9, min: 0, max: 1e5, step: 0.5 },
    ],
    compute: (n) => {
      if (n.R <= 0 || n.r < 0 || n.r >= n.R) return { primary: 0, unit: '', label: '', error: 'Require 0 ≤ inner r < outer R.' };
      const area = Math.PI * (n.R * n.R - n.r * n.r);
      return {
        primary: fmtNum(area, 4),
        unit: 'cm²',
        label: 'Annulus Ring Area',
        secondary: [
          { label: 'Ring Radial Width (R − r)', value: `${fmtNum(n.R - n.r, 3)} cm` },
          { label: 'Combined Inner + Outer Perimeters', value: `${fmtNum(2 * Math.PI * (n.R + n.r), 3)} cm` },
        ],
        steps: [`A = π(${n.R}² − ${n.r}²) = ${fmtNum(area, 4)} cm².`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'cycloid-arc-length-area-brachistochrone-calculator',
    title: 'Cycloid Arch Length, Enclosed Area & Generating Circle Calculator',
    category: 'geometry',
    formulaDisplay: 'One Arch Arc Length = 8r;  Enclosed Area = 3πr²;  Base Span = 2πr',
    inputs: [{ id: 'r', label: 'Rolling Circle Radius (r)', type: 'number', unit: 'm', defaultValue: 2.5, min: 0.01, max: 1e5, step: 0.25 }],
    compute: (n) => {
      if (n.r <= 0) return { primary: 0, unit: '', label: '', error: 'Rolling radius r must be > 0.' };
      const arc = 8 * n.r;
      const area = 3 * Math.PI * n.r * n.r;
      return {
        primary: fmtNum(arc, 4),
        unit: 'm arc length',
        label: 'Single Cycloid Arch Length (8r)',
        secondary: [
          { label: 'Area Under One Arch (3πr²)', value: `${fmtNum(area, 4)} m²` },
          { label: 'Horizontal Span (2πr)', value: `${fmtNum(2 * Math.PI * n.r, 4)} m` },
        ],
        steps: [`Arc = 8×${n.r} = ${fmtNum(arc, 4)} m; Area = 3π(${n.r}²) = ${fmtNum(area, 4)} m².`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'cardioid-heart-curve-area-arc-calculator',
    title: 'Cardioid Polar Curve (r = a(1 + cos θ)) Area & Arc Length Calculator',
    category: 'geometry',
    formulaDisplay: 'Area = (3/2)πa²;  Perimeter = 8a',
    inputs: [{ id: 'a', label: 'Generating Radius (a)', type: 'number', unit: 'cm', defaultValue: 5, min: 0.01, max: 1e5, step: 0.5 }],
    compute: (n) => {
      if (n.a <= 0) return { primary: 0, unit: '', label: '', error: 'Radius a must be > 0.' };
      const area = 1.5 * Math.PI * n.a * n.a;
      return {
        primary: fmtNum(area, 4),
        unit: 'cm²',
        label: 'Cardioid Enclosed Area',
        secondary: [{ label: 'Total Cardioid Perimeter (8a)', value: `${fmtNum(8 * n.a, 4)} cm` }],
        steps: [`Area = 1.5π(${n.a}²) = ${fmtNum(area, 4)} cm²; Perimeter = ${8 * n.a} cm.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'shoelace-polygon-area-coordinates-calculator',
    title: 'Quadrilateral / 4-Vertex Polygon Shoelace Area Calculator',
    category: 'geometry',
    formulaDisplay: 'A = ½ |Σ (x_i y_{i+1} − x_{i+1} y_i)| (Gauss Survey Formula)',
    inputs: [
      { id: 'x1', label: 'Vertex 1 x₁', type: 'number', defaultValue: 0, min: -1e5, max: 1e5, step: 1 },
      { id: 'y1', label: 'Vertex 1 y₁', type: 'number', defaultValue: 0, min: -1e5, max: 1e5, step: 1 },
      { id: 'x2', label: 'Vertex 2 x₂', type: 'number', defaultValue: 6, min: -1e5, max: 1e5, step: 1 },
      { id: 'y2', label: 'Vertex 2 y₂', type: 'number', defaultValue: 1, min: -1e5, max: 1e5, step: 1 },
      { id: 'x3', label: 'Vertex 3 x₃', type: 'number', defaultValue: 5, min: -1e5, max: 1e5, step: 1 },
      { id: 'y3', label: 'Vertex 3 y₃', type: 'number', defaultValue: 5, min: -1e5, max: 1e5, step: 1 },
      { id: 'x4', label: 'Vertex 4 x₄', type: 'number', defaultValue: 1, min: -1e5, max: 1e5, step: 1 },
      { id: 'y4', label: 'Vertex 4 y₄', type: 'number', defaultValue: 4, min: -1e5, max: 1e5, step: 1 },
    ],
    compute: (n) => {
      const pts: Array<[number, number]> = [[n.x1, n.y1], [n.x2, n.y2], [n.x3, n.y3], [n.x4, n.y4]];
      let sum = 0, perim = 0;
      for (let i = 0; i < 4; i++) {
        const [xA, yA] = pts[i];
        const [xB, yB] = pts[(i + 1) % 4];
        sum += xA * yB - xB * yA;
        perim += Math.hypot(xB - xA, yB - yA);
      }
      const area = Math.abs(sum) / 2;
      return {
        primary: fmtNum(area, 4),
        unit: 'sq units',
        label: 'Shoelace Survey Polygon Area',
        secondary: [{ label: 'Closed Perimeter', value: fmtNum(perim, 4) }],
        steps: [`Shoelace cross-product sum = ${Math.abs(sum)} → Area = ${fmtNum(area, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'law-of-sines-asa-aas-triangle-solver',
    title: 'Law of Sines (ASA / AAS) Triangle Side & Angle Solver',
    category: 'geometry',
    formulaDisplay: 'a / sin A = b / sin B = c / sin C = 2R_circum',
    inputs: [
      { id: 'angleA', label: 'Angle A (Degrees)', type: 'number', unit: '°', defaultValue: 40, min: 0.1, max: 179, step: 1 },
      { id: 'angleB', label: 'Angle B (Degrees)', type: 'number', unit: '°', defaultValue: 65, min: 0.1, max: 179, step: 1 },
      { id: 'sideA', label: 'Known Side a (Opposite A)', type: 'number', unit: 'cm', defaultValue: 12, min: 0.01, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      if (n.angleA <= 0 || n.angleB <= 0 || n.angleA + n.angleB >= 180 || n.sideA <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive side a and A + B < 180°.' };
      }
      const angleC = 180 - n.angleA - n.angleB;
      const rad = (d: number) => (d * Math.PI) / 180;
      const k = n.sideA / Math.sin(rad(n.angleA));
      const b = k * Math.sin(rad(n.angleB));
      const c = k * Math.sin(rad(angleC));
      const area = 0.5 * n.sideA * b * Math.sin(rad(angleC));
      return {
        primary: fmtNum(b, 4),
        unit: 'cm side b',
        label: 'Solved Side b (Opposite Angle B)',
        secondary: [
          { label: 'Solved Side c (Opposite C)', value: `${fmtNum(c, 4)} cm` },
          { label: 'Third Angle C', value: `${fmtNum(angleC, 2)}°` },
          { label: 'Triangle Area', value: `${fmtNum(area, 4)} cm²` },
        ],
        steps: [`C = ${angleC}°; b = ${fmtNum(b, 4)}, c = ${fmtNum(c, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'herons-scalene-triangle-incircle-circumcircle-calculator',
    title: "Heron's Formula Scalene Area, Inradius (r) & Circumradius (R) Calculator",
    category: 'geometry',
    formulaDisplay: 's = (a+b+c)/2;  A = √(s(s−a)(s−b)(s−c));  r = A/s;  R = abc/(4A)',
    inputs: [
      { id: 'a', label: 'Side a', type: 'number', unit: 'cm', defaultValue: 13, min: 0.01, max: 1e6, step: 0.5 },
      { id: 'b', label: 'Side b', type: 'number', unit: 'cm', defaultValue: 14, min: 0.01, max: 1e6, step: 0.5 },
      { id: 'c', label: 'Side c', type: 'number', unit: 'cm', defaultValue: 15, min: 0.01, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      if (n.a <= 0 || n.b <= 0 || n.c <= 0 || n.a + n.b <= n.c || n.a + n.c <= n.b || n.b + n.c <= n.a) {
        return { primary: 0, unit: '', label: '', error: 'Sides violate strict triangle inequality (a + b > c).' };
      }
      const s = 0.5 * (n.a + n.b + n.c);
      const area = Math.sqrt(s * (s - n.a) * (s - n.b) * (s - n.c));
      const inr = area / s;
      const circumr = (n.a * n.b * n.c) / (4 * area);
      return {
        primary: fmtNum(area, 4),
        unit: 'cm²',
        label: "Heron's Triangle Area",
        secondary: [
          { label: 'Incircle Radius (r)', value: `${fmtNum(inr, 4)} cm` },
          { label: 'Circumcircle Radius (R)', value: `${fmtNum(circumr, 4)} cm` },
          { label: 'Semiperimeter (s)', value: `${fmtNum(s, 3)} cm` },
        ],
        steps: [`s=${s} → Area = √(${s}·${s - n.a}·${s - n.b}·${s - n.c}) = ${fmtNum(area, 4)} cm².`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'equilateral-triangle-incircle-circumcircle-calculator',
    title: 'Equilateral Triangle Altitude, Area, Inradius & Circumradius Calculator',
    category: 'geometry',
    formulaDisplay: 'h = (√3/2)a;  A = (√3/4)a²;  r = a/(2√3);  R = a/√3',
    inputs: [{ id: 'a', label: 'Side Length (a)', type: 'number', unit: 'cm', defaultValue: 12, min: 0.01, max: 1e6, step: 0.5 }],
    compute: (n) => {
      if (n.a <= 0) return { primary: 0, unit: '', label: '', error: 'Side length a must be > 0.' };
      const s3 = Math.sqrt(3);
      const area = (s3 / 4) * n.a * n.a;
      const h = (s3 / 2) * n.a;
      return {
        primary: fmtNum(area, 4),
        unit: 'cm²',
        label: 'Equilateral Triangle Area',
        secondary: [
          { label: 'Altitude Height (h)', value: `${fmtNum(h, 4)} cm` },
          { label: 'Inradius (r) / Circumradius (R)', value: `${fmtNum(n.a / (2 * s3), 3)} / ${fmtNum(n.a / s3, 3)} cm` },
        ],
        steps: [`A = (√3/4)×${n.a}² = ${fmtNum(area, 4)} cm²; h = ${fmtNum(h, 4)} cm.`],
      };
    },
  })
];

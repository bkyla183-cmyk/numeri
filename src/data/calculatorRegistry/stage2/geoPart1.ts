import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2GeoPart1Specs: CalculatorSpec[] = [

  makeFormulaSpec({
    slug: 'circle-through-three-points-circumcircle-calculator',
    title: 'Circle Through Three Points (Circumcircle Equation) Calculator',
    category: 'geometry',
    formulaDisplay: '(x − h)² + (y − k)² = R² passing through (x₁,y₁), (x₂,y₂), (x₃,y₃)',
    inputs: [
      { id: 'x1', label: 'Point 1 x₁', type: 'number', defaultValue: 0, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'y1', label: 'Point 1 y₁', type: 'number', defaultValue: 0, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'x2', label: 'Point 2 x₂', type: 'number', defaultValue: 6, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'y2', label: 'Point 2 y₂', type: 'number', defaultValue: 0, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'x3', label: 'Point 3 x₃', type: 'number', defaultValue: 2, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'y3', label: 'Point 3 y₃', type: 'number', defaultValue: 4, min: -1e6, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      const D = 2 * (n.x1 * (n.y2 - n.y3) + n.x2 * (n.y3 - n.y1) + n.x3 * (n.y1 - n.y2));
      if (Math.abs(D) < 1e-12) {
        return { primary: 0, unit: '', label: '', error: 'Points are collinear; no unique finite circle exists.' };
      }
      const s1 = n.x1 * n.x1 + n.y1 * n.y1;
      const s2 = n.x2 * n.x2 + n.y2 * n.y2;
      const s3 = n.x3 * n.x3 + n.y3 * n.y3;
      const h = (s1 * (n.y2 - n.y3) + s2 * (n.y3 - n.y1) + s3 * (n.y1 - n.y2)) / D;
      const k = (s1 * (n.x3 - n.x2) + s2 * (n.x1 - n.x3) + s3 * (n.x2 - n.x1)) / D;
      const R = Math.hypot(n.x1 - h, n.y1 - k);
      return {
        primary: fmtNum(R, 4),
        unit: 'units',
        label: 'Circumcircle Radius (R)',
        secondary: [
          { label: 'Circle Center (h, k)', value: `(${fmtNum(h, 4)}, ${fmtNum(k, 4)})` },
          { label: 'Circle Circumference', value: fmtNum(2 * Math.PI * R, 4) },
          { label: 'Circle Area', value: fmtNum(Math.PI * R * R, 4) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'circle-line-intersection-chord-secant-calculator',
    title: 'Circle & Line Intersection Points and Chord Length Calculator',
    category: 'geometry',
    formulaDisplay: '(x − h)² + (y − k)² = r² intersected with Ax + By + C = 0',
    inputs: [
      { id: 'h', label: 'Circle Center h', type: 'number', defaultValue: 2, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'k', label: 'Circle Center k', type: 'number', defaultValue: 1, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'r', label: 'Circle Radius r', type: 'number', defaultValue: 5, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'A', label: 'Line A (Ax + By + C = 0)', type: 'number', defaultValue: 3, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'B', label: 'Line B', type: 'number', defaultValue: 4, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'C', label: 'Line C', type: 'number', defaultValue: -25, min: -1e7, max: 1e7, step: 0.5 },
    ],
    compute: (n) => {
      const norm2 = n.A * n.A + n.B * n.B;
      if (n.r <= 0 || norm2 <= 0) return { primary: 0, unit: '', label: '', error: 'Require r > 0 and non-zero line vector.' };
      const val = n.A * n.h + n.B * n.k + n.C;
      const dist = Math.abs(val) / Math.sqrt(norm2);
      const px = n.h - (n.A * val) / norm2;
      const py = n.k - (n.B * val) / norm2;
      if (dist > n.r + 1e-10) {
        return {
          primary: 'No Intersection',
          unit: '',
          label: 'Line-Circle Status',
          secondary: [{ label: 'Minimum Gap to Circle', value: fmtNum(dist - n.r, 4) }],
        };
      }
      const halfChord = Math.sqrt(Math.max(0, n.r * n.r - dist * dist));
      const chord = 2 * halfChord;
      const ux = -n.B / Math.sqrt(norm2);
      const uy = n.A / Math.sqrt(norm2);
      const p1 = `(${fmtNum(px + halfChord * ux, 3)}, ${fmtNum(py + halfChord * uy, 3)})`;
      const p2 = `(${fmtNum(px - halfChord * ux, 3)}, ${fmtNum(py - halfChord * uy, 3)})`;
      return {
        primary: fmtNum(chord, 4),
        unit: 'units',
        label: chord < 1e-8 ? 'Tangent Point (Chord = 0)' : 'Secant Chord Length',
        secondary: [
          { label: 'Intersection Point 1', value: p1 },
          { label: 'Intersection Point 2', value: chord < 1e-8 ? 'Same (Tangent)' : p2 },
          { label: 'Center-to-Line Distance', value: fmtNum(dist, 4) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'two-circles-intersection-lens-area-calculator',
    title: 'Two Overlapping Circles Lens Area & Radical Axis Calculator',
    category: 'geometry',
    formulaDisplay: 'A_overlap = r₁²cos⁻¹((d²+r₁²−r₂²)/(2dr₁)) + r₂²cos⁻¹((d²+r₂²−r₁²)/(2dr₂)) − ½√((−d+r₁+r₂)(d+r₁−r₂)(d−r₁+r₂)(d+r₁+r₂))',
    inputs: [
      { id: 'r1', label: 'Circle 1 Radius (r₁)', type: 'number', defaultValue: 6, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'r2', label: 'Circle 2 Radius (r₂)', type: 'number', defaultValue: 4, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'd', label: 'Center-to-Center Distance (d)', type: 'number', defaultValue: 7, min: 0, max: 1e7, step: 0.5 },
    ],
    compute: (n) => {
      if (n.r1 <= 0 || n.r2 <= 0 || n.d < 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive radii and distance d ≥ 0.' };
      }
      if (n.d >= n.r1 + n.r2) {
        return {
          primary: '0',
          unit: 'sq units',
          label: 'Overlap Lens Area (Disjoint)',
          secondary: [{ label: 'Edge Gap', value: fmtNum(n.d - n.r1 - n.r2, 4) }],
        };
      }
      if (n.d <= Math.abs(n.r1 - n.r2)) {
        const minR = Math.min(n.r1, n.r2);
        const area = Math.PI * minR * minR;
        return {
          primary: fmtNum(area, 4),
          unit: 'sq units',
          label: 'Contained Overlap Area',
          secondary: [{ label: 'Configuration', value: 'Smaller circle completely inside larger' }],
        };
      }
      const c1 = Math.max(-1, Math.min(1, (n.d * n.d + n.r1 * n.r1 - n.r2 * n.r2) / (2 * n.d * n.r1)));
      const c2 = Math.max(-1, Math.min(1, (n.d * n.d + n.r2 * n.r2 - n.r1 * n.r1) / (2 * n.d * n.r2)));
      const lens =
        n.r1 * n.r1 * Math.acos(c1) +
        n.r2 * n.r2 * Math.acos(c2) -
        0.5 * Math.sqrt(Math.max(0, (-n.d + n.r1 + n.r2) * (n.d + n.r1 - n.r2) * (n.d - n.r1 + n.r2) * (n.d + n.r1 + n.r2)));
      const radicalX = (n.d * n.d - n.r2 * n.r2 + n.r1 * n.r1) / (2 * n.d);
      const chordLen = 2 * Math.sqrt(Math.max(0, n.r1 * n.r1 - radicalX * radicalX));
      const unionArea = Math.PI * (n.r1 * n.r1 + n.r2 * n.r2) - lens;
      return {
        primary: fmtNum(lens, 4),
        unit: 'sq units',
        label: 'Asymmetric Lens Intersection Area',
        secondary: [
          { label: 'Common Chord Length', value: fmtNum(chordLen, 4) },
          { label: 'Radical Axis Offset from C₁', value: fmtNum(radicalX, 4) },
          { label: 'Union Area (C₁ ∪ C₂)', value: fmtNum(unionArea, 4) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'barycentric-coordinates-triangle-interior-calculator',
    title: 'Triangle Barycentric Coordinates & Point-in-Triangle Test Calculator',
    category: 'geometry',
    formulaDisplay: 'P = λ₁A + λ₂B + λ₃C with λ₁ + λ₂ + λ₃ = 1; inside iff all λᵢ ≥ 0',
    inputs: [
      { id: 'ax', label: 'Vertex A.x', type: 'number', defaultValue: 0, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'ay', label: 'Vertex A.y', type: 'number', defaultValue: 0, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'bx', label: 'Vertex B.x', type: 'number', defaultValue: 10, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'by', label: 'Vertex B.y', type: 'number', defaultValue: 0, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'cx', label: 'Vertex C.x', type: 'number', defaultValue: 4, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'cy', label: 'Vertex C.y', type: 'number', defaultValue: 8, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'px', label: 'Query Point P.x', type: 'number', defaultValue: 4.5, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'py', label: 'Query Point P.y', type: 'number', defaultValue: 2.5, min: -1e6, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      const denom = (n.by - n.cy) * (n.ax - n.cx) + (n.cx - n.bx) * (n.ay - n.cy);
      if (Math.abs(denom) < 1e-12) return { primary: 0, unit: '', label: '', error: 'Triangle vertices are degenerate (collinear).' };
      const l1 = ((n.by - n.cy) * (n.px - n.cx) + (n.cx - n.bx) * (n.py - n.cy)) / denom;
      const l2 = ((n.cy - n.ay) * (n.px - n.cx) + (n.ax - n.cx) * (n.py - n.cy)) / denom;
      const l3 = 1 - l1 - l2;
      const inside = l1 >= -1e-9 && l2 >= -1e-9 && l3 >= -1e-9;
      return {
        primary: `(${fmtNum(l1, 4)}, ${fmtNum(l2, 4)}, ${fmtNum(l3, 4)})`,
        unit: '',
        label: 'Barycentric Weights (λ₁, λ₂, λ₃)',
        secondary: [
          { label: 'Containment Status', value: inside ? 'Inside / On Boundary' : 'Outside Triangle' },
          { label: 'Triangle Signed Area', value: fmtNum(Math.abs(denom) * 0.5, 4) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'triangle-euler-line-orthocenter-circumcenter-calculator',
    title: 'Triangle Euler Line: Orthocenter, Circumcenter & Nine-Point Center Calculator',
    category: 'geometry',
    formulaDisplay: 'O, G, N, H are collinear on Euler line with HG = 2·GO and N = ½(O + H)',
    inputs: [
      { id: 'ax', label: 'Vertex A.x', type: 'number', defaultValue: 0, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'ay', label: 'Vertex A.y', type: 'number', defaultValue: 0, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'bx', label: 'Vertex B.x', type: 'number', defaultValue: 8, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'by', label: 'Vertex B.y', type: 'number', defaultValue: 0, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'cx', label: 'Vertex C.x', type: 'number', defaultValue: 2, min: -1e6, max: 1e6, step: 0.5 },
      { id: 'cy', label: 'Vertex C.y', type: 'number', defaultValue: 6, min: -1e6, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      const D = 2 * (n.ax * (n.by - n.cy) + n.bx * (n.cy - n.ay) + n.cx * (n.ay - n.by));
      if (Math.abs(D) < 1e-12) return { primary: 0, unit: '', label: '', error: 'Vertices are collinear.' };
      const s1 = n.ax * n.ax + n.ay * n.ay;
      const s2 = n.bx * n.bx + n.by * n.by;
      const s3 = n.cx * n.cx + n.cy * n.cy;
      const ox = (s1 * (n.by - n.cy) + s2 * (n.cy - n.ay) + s3 * (n.ay - n.by)) / D;
      const oy = (s1 * (n.cx - n.bx) + s2 * (n.ax - n.cx) + s3 * (n.bx - n.ax)) / D;
      const gx = (n.ax + n.bx + n.cx) / 3;
      const gy = (n.ay + n.by + n.cy) / 3;
      const hx = 3 * gx - 2 * ox;
      const hy = 3 * gy - 2 * oy;
      const nx = 0.5 * (ox + hx);
      const ny = 0.5 * (oy + hy);
      const ohDist = Math.hypot(hx - ox, hy - oy);
      return {
        primary: `(${fmtNum(hx, 3)}, ${fmtNum(hy, 3)})`,
        unit: '',
        label: 'Orthocenter H Coordinates',
        secondary: [
          { label: 'Circumcenter (O)', value: `(${fmtNum(ox, 3)}, ${fmtNum(oy, 3)})` },
          { label: 'Centroid (G)', value: `(${fmtNum(gx, 3)}, ${fmtNum(gy, 3)})` },
          { label: 'Nine-Point Circle Center (N)', value: `(${fmtNum(nx, 3)}, ${fmtNum(ny, 3)})` },
          { label: 'Euler Segment Length |OH|', value: fmtNum(ohDist, 4) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'spherical-wedge-lune-volume-area-calculator',
    title: 'Spherical Wedge & Lune Volume and Surface Area Calculator',
    category: 'geometry',
    formulaDisplay: 'Wedge V = (2/3)R³θ; Lune Area = 2R²θ; Total Surface = 2R²θ + πR²',
    inputs: [
      { id: 'r', label: 'Sphere Radius (R)', type: 'number', defaultValue: 10, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'angleDeg', label: 'Dihedral Wedge Angle (degrees)', type: 'number', defaultValue: 45, min: 0.01, max: 360, step: 5 },
    ],
    compute: (n) => {
      if (n.r <= 0 || n.angleDeg <= 0 || n.angleDeg > 360) {
        return { primary: 0, unit: '', label: '', error: 'Require R > 0 and 0° < θ ≤ 360°.' };
      }
      const theta = (n.angleDeg * Math.PI) / 180;
      const vol = (2 / 3) * Math.pow(n.r, 3) * theta;
      const luneArea = 2 * n.r * n.r * theta;
      const totalSurface = luneArea + (n.angleDeg < 360 ? Math.PI * n.r * n.r : 0);
      return {
        primary: fmtNum(vol, 3),
        unit: 'cubic units',
        label: 'Spherical Wedge Volume',
        secondary: [
          { label: 'Curved Lune Area', value: fmtNum(luneArea, 3) },
          { label: 'Total Closed Wedge Surface Area', value: fmtNum(totalSurface, 3) },
          { label: 'Fraction of Full Sphere', value: `${fmtNum((n.angleDeg / 360) * 100, 2)}%` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'irregular-tetrahedron-cayley-menger-volume-calculator',
    title: 'Irregular Tetrahedron Volume (Cayley-Menger 6 Edges) Calculator',
    category: 'geometry',
    formulaDisplay: '288 V² = det(Cayley-Menger 5×5 matrix of squared edge lengths)',
    inputs: [
      { id: 'u', label: 'Base Edge AB (u)', type: 'number', defaultValue: 5, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'v', label: 'Base Edge BC (v)', type: 'number', defaultValue: 6, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'w', label: 'Base Edge CA (w)', type: 'number', defaultValue: 7, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'U', label: 'Opposite Edge CD (U, opp u)', type: 'number', defaultValue: 5.5, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'V', label: 'Opposite Edge AD (V, opp v)', type: 'number', defaultValue: 6.2, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'W', label: 'Opposite Edge BD (W, opp w)', type: 'number', defaultValue: 5.8, min: 0.001, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      const edges = [n.u, n.v, n.w, n.U, n.V, n.W];
      if (edges.some((e) => e <= 0)) return { primary: 0, unit: '', label: '', error: 'All six edge lengths must be positive.' };
      // Pierro della Francesca / Tartaglia formula using pairs (u,U), (v,V), (w,W)
      const X = (n.w - n.U + n.v) * (n.U + n.v + n.w);
      const x = (n.U - n.v + n.w) * (n.v - n.w + n.U);
      const Y = (n.u - n.V + n.w) * (n.V + n.w + n.u);
      const y = (n.V - n.w + n.u) * (n.w - n.u + n.V);
      const Z = (n.v - n.W + n.u) * (n.W + n.u + n.v);
      const z = (n.W - n.u + n.v) * (n.u - n.v + n.W);
      const a = Math.sqrt(Math.max(0, x * Y * Z));
      const b = Math.sqrt(Math.max(0, y * Z * X));
      const c = Math.sqrt(Math.max(0, z * X * Y));
      const d = Math.sqrt(Math.max(0, x * y * z));
      const radicand = (-a + b + c + d) * (a - b + c + d) * (a + b - c + d) * (a + b + c - d);
      if (radicand <= 0 || X <= 0 || x <= 0 || Y <= 0 || y <= 0 || Z <= 0 || z <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Edges violate triangle/tetrahedron realizability inequalities.' };
      }
      const vol = Math.sqrt(radicand) / (192 * n.u * n.v * n.w);
      const heron = (s1: number, s2: number, s3: number) => {
        const s = 0.5 * (s1 + s2 + s3);
        return Math.sqrt(Math.max(0, s * (s - s1) * (s - s2) * (s - s3)));
      };
      const surf = heron(n.u, n.v, n.w) + heron(n.u, n.V, n.W) + heron(n.v, n.U, n.W) + heron(n.w, n.U, n.V);
      const inradius = (3 * vol) / surf;
      return {
        primary: fmtNum(vol, 4),
        unit: 'cubic units',
        label: 'Irregular Tetrahedron Volume',
        secondary: [
          { label: 'Total Surface Area (4 Faces)', value: fmtNum(surf, 4) },
          { label: 'Insphere Radius (3V / A)', value: fmtNum(inradius, 4) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'hexagonal-pyramid-volume-slant-surface-calculator',
    title: 'Regular Hexagonal Pyramid Volume, Slant Height & Area Calculator',
    category: 'geometry',
    formulaDisplay: 'Base A = (3√3/2)a²; V = (√3/2)a²h; Lateral Area = 3a·s',
    inputs: [
      { id: 'a', label: 'Base Hexagon Edge (a)', type: 'number', defaultValue: 6, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'h', label: 'Apex Vertical Height (h)', type: 'number', defaultValue: 10, min: 0.001, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      if (n.a <= 0 || n.h <= 0) return { primary: 0, unit: '', label: '', error: 'Base edge and height must be positive.' };
      const baseArea = ((3 * Math.sqrt(3)) / 2) * n.a * n.a;
      const vol = (baseArea * n.h) / 3;
      const apothem = (Math.sqrt(3) / 2) * n.a;
      const slantH = Math.hypot(n.h, apothem);
      const lateralArea = 3 * n.a * slantH;
      const latEdge = Math.hypot(n.h, n.a);
      return {
        primary: fmtNum(vol, 3),
        unit: 'cubic units',
        label: 'Hexagonal Pyramid Volume',
        secondary: [
          { label: 'Total Surface Area', value: fmtNum(baseArea + lateralArea, 3) },
          { label: 'Lateral Surface Area', value: fmtNum(lateralArea, 3) },
          { label: 'Slant Height / Lateral Edge', value: `${fmtNum(slantH, 4)} / ${fmtNum(latEdge, 4)}` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'octagonal-pyramid-spire-volume-area-calculator',
    title: 'Regular Octagonal Pyramid Spire Volume & Roof Area Calculator',
    category: 'geometry',
    formulaDisplay: 'Base A = 2(1+√2)a²; V = ⅓ Base·h; Lateral Area = 4a·s',
    inputs: [
      { id: 'a', label: 'Octagon Side Length (a)', type: 'number', defaultValue: 4, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'h', label: 'Spire Height (h)', type: 'number', defaultValue: 9, min: 0.001, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      if (n.a <= 0 || n.h <= 0) return { primary: 0, unit: '', label: '', error: 'Side length and height must be positive.' };
      const baseArea = 2 * (1 + Math.SQRT2) * n.a * n.a;
      const vol = (baseArea * n.h) / 3;
      const inradius = 0.5 * (1 + Math.SQRT2) * n.a;
      const slant = Math.hypot(n.h, inradius);
      const lateralArea = 4 * n.a * slant;
      const circumR = n.a / (2 * Math.sin(Math.PI / 8));
      return {
        primary: fmtNum(vol, 3),
        unit: 'cubic units',
        label: 'Octagonal Pyramid Volume',
        secondary: [
          { label: 'Lateral Roof Area (8 Triangles)', value: fmtNum(lateralArea, 3) },
          { label: 'Total Surface Area', value: fmtNum(baseArea + lateralArea, 3) },
          { label: 'Slant Height / Hip Rafter Edge', value: `${fmtNum(slant, 4)} / ${fmtNum(Math.hypot(n.h, circumR), 4)}` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'truncated-cube-archimedean-volume-area-calculator',
    title: 'Archimedean Truncated Cube Volume & Surface Area Calculator',
    category: 'geometry',
    formulaDisplay: 'V = (21 + 14√2)/3 · a³; A = 2(6 + 6√2 + √3)a²',
    inputs: [
      { id: 'a', label: 'Edge Length (a)', type: 'number', defaultValue: 4, min: 0.001, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      if (n.a <= 0) return { primary: 0, unit: '', label: '', error: 'Edge length must be positive.' };
      const vol = ((21 + 14 * Math.SQRT2) / 3) * Math.pow(n.a, 3);
      const area = 2 * (6 + 6 * Math.SQRT2 + Math.sqrt(3)) * n.a * n.a;
      const circumR = 0.5 * Math.sqrt(7 + 4 * Math.SQRT2) * n.a;
      return {
        primary: fmtNum(vol, 3),
        unit: 'cubic units',
        label: 'Truncated Cube Volume',
        secondary: [
          { label: 'Total Surface Area (6 Oct + 8 Tri)', value: fmtNum(area, 3) },
          { label: 'Circumradius', value: fmtNum(circumR, 4) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'cuboctahedron-archimedean-solid-volume-area-calculator',
    title: 'Cuboctahedron Archimedean Solid Volume & Surface Area Calculator',
    category: 'geometry',
    formulaDisplay: 'V = (5√2 / 3)a³; A = (6 + 2√3)a²; Circumradius R = a',
    inputs: [
      { id: 'a', label: 'Edge Length (a)', type: 'number', defaultValue: 6, min: 0.001, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      if (n.a <= 0) return { primary: 0, unit: '', label: '', error: 'Edge length must be positive.' };
      const vol = ((5 * Math.SQRT2) / 3) * Math.pow(n.a, 3);
      const area = (6 + 2 * Math.sqrt(3)) * n.a * n.a;
      const midR = (Math.sqrt(3) / 2) * n.a;
      return {
        primary: fmtNum(vol, 4),
        unit: 'cubic units',
        label: 'Cuboctahedron Volume',
        secondary: [
          { label: 'Surface Area (6 Squares + 8 Tri)', value: fmtNum(area, 4) },
          { label: 'Circumradius / Midradius', value: `${fmtNum(n.a, 4)} / ${fmtNum(midR, 4)}` },
        ],
      };
    },
  })
];

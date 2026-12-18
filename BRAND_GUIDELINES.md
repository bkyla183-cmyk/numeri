# NUMERIQ – Visual Brand Identity Guidelines

Version 1.0 · International Online Calculator Platform

---

## 1. Brand Concept & Positioning

**Brand Name:** NUMERIQ  
**Category:** International Double-Precision Online Calculator & Quantitative Knowledge Platform

**Brand Personality:**
- **Intelligent:** Built on disciplined mathematics, clear formulas, and engineered accuracy.
- **Professional:** Composed, authoritative visual hierarchy suited for financial, scientific, academic, and engineering workflows.
- **Modern & Minimalist:** Clean modular geometry with generous negative space and zero decorative clutter.
- **Trustworthy & Precise:** High-contrast typography, aligned tabular numerals, and transparent calculation logic.
- **Globally Recognizable:** Language-neutral geometric symbol paired with balanced Latin and Arabic typography support.

**Core Idea — "The Precision Vector":**  
Every visual element in the NUMERIQ identity derives from coordinate geometry, modular grids (`8px` unit), and the instant clarity of solving a problem cleanly from input to output.

---

## 2. Logo Design & Variations

### Primary Symbol ("Precision Axis N")
Constructed on an exact `64 × 64` mathematical coordinate grid:
- **Left Ascension Pillar (`16..23`, `17..47`):** Structural stability and numerical input.
- **Diagonal Computation Vector (`16.5,17 → 47.5,47`):** Direct logical transformation linking input to verified output.
- **Right Computation Pillar (`41..48`, `26.5..47`):** Structured result delivery.
- **Accent Cyan Origin Node (`41..48`, `17..24`):** Computational apex representing digital precision and insight.

### Implemented Formats & Asset Locations
- **Full Horizontal Lockup (Light Surface):** `/public/brand/logo-horizontal-light.svg` and `<NumeriqLogo variant="horizontal" surface="badge" />`
- **Full Horizontal Lockup (Dark Surface):** `/public/brand/logo-horizontal-dark.svg` and `<NumeriqLogo variant="horizontal" surface="dark" />`
- **Icon-Only Navy Badge (Primary UI / Favicon / App Icon):** `/public/favicon.svg`, `/public/brand/logo-icon-navy.svg`
- **Icon-Only Light Tile:** `/public/brand/logo-icon-light.svg`
- **Icon-Only Monochrome:** `/public/brand/logo-icon-monochrome.svg`
- **PWA & Mobile Icons:** `/public/apple-touch-icon.png` (`180×180`), `/public/pwa-192x192.png` (`192×192`), `/public/pwa-512x512.png` (`512×512`), `/public/pwa-maskable-512x512.png` (`512×512` with safe-zone margin)
- **React Component:** `src/components/brand/NumeriqLogo.tsx` (`NumeriqLogo` and `NumeriqIconMark`)

---

## 3. Official Color Palette

Defined in `src/styles/brand.css` as CSS custom properties:

| Role | Token Name | HEX | Usage |
|---|---|---|---|
| **Primary Brand Color** | `--numeriq-navy` | `#102A56` | Brand badge container, dark anchors, authority headers, theme color |
| **Secondary Brand Color** | `--numeriq-blue` | `#2563EB` | Interactive focus states, primary geometric vector accents, active highlights |
| **Accent Color** | `--numeriq-cyan` | `#06B6D4` | Computational apex node, precision markers, data-point indicators |
| **Pure White** | `--numeriq-white` | `#FFFFFF` | Card surfaces, negative space, symbol foreground on Primary Navy |
| **Light Background** | `--numeriq-bg-light` | `#F7F9FC` | Primary page canvas, subtle editorial containers |
| **Dark Text** | `--numeriq-text-primary` | `#172033` | Headings, wordmark on light surfaces, primary body copy |
| **Secondary Text** | `--numeriq-text-secondary` | `#64748B` | Captions, metadata labels, helper copy |
| **Dark Mode Canvas** | `--numeriq-bg-dark` | `#0B1324` | Dark mode primary background |
| **Dark Mode Surface** | `--numeriq-surface-dark` | `#101B33` | Dark mode elevated cards and containers |

### Approved High-Contrast Pairings
- `#FFFFFF` text/symbol on `#102A56` Primary Navy (high-authority header & icon badge contrast)
- `#172033` Dark Text on `#FFFFFF` / `#F7F9FC` Light Background (primary editorial legibility)
- `#FFFFFF` text on `#2563EB` Primary Blue (primary action readability)
- `#06B6D4` Accent Cyan strictly on `#102A56` or `#0B1324` dark surfaces for small precision indicators (never as small body copy on white)

---

## 4. Typography Identity

Configured across `index.html`, `src/index.css`, and `src/styles/brand.css`:

- **Primary Sans-Serif (Latin Brand Wordmark, Headings, Body, UI):** `Plus Jakarta Sans` (`400, 500, 600, 700, 800`)
- **Primary Arabic Companion:** `IBM Plex Sans Arabic` (`400, 500, 600, 700`) — harmonized geometric x-height and stroke weight alongside `Plus Jakarta Sans` for seamless bilingual parity without layout shifts.
- **Numerical & Formula Monospace:** `JetBrains Mono` (`400, 500, 600`) paired with `font-variant-numeric: tabular-nums lining-nums` (`.numeriq-tabular`) so multi-column values, currencies, and live outputs stay vertically aligned.

---

## 5. Iconography Principles

- **Construction:** Crisp `1.5px`–`2px` uniform geometric stroke weight matching Lucide precision iconography (`w-4 h-4`, `w-5 h-5`).
- **Terminals:** Clean `2px` (`round`/`square`) terminals calibrated to the `8px` grid.
- **Clarity Rule:** Prefer universal mathematical and directional metaphors (grids, axes, arrows, bookmarks, sliders) over ornate skeuomorphic clipart.

---

## 6. Brand Graphic Elements

- **Modular Grid System (`--numeriq-grid-unit: 8px`):** Subtle `32px × 32px` coordinate hairline grid (`.numeriq-grid-pattern`) at `4.5%` navy opacity on light backgrounds and `6%` cyan opacity on dark backgrounds.
- **Mathematical Curve Motifs:** Smooth cubic Bezier vectors (`#2563EB` & `#06B6D4`) anchored by discrete circular origin nodes.
- **Border & Radius Scale:**
  - `--numeriq-radius-xs`: `4px` (internal emblem terminals)
  - `--numeriq-radius-sm`: `8px` (inputs, kbd chips, small icons)
  - `--numeriq-radius-md`: `12px` (cards, navigation badges)
  - `--numeriq-radius-lg`: `16px` (feature panels)
  - `--numeriq-radius-xl`: `24px` (modal & showcase surfaces)
- **Strict Restraint:** Zero heavy neon glow, zero rainbow gradients, zero decorative drop-shadow noise.

---

## 7. Logo Clear Space & Minimum Sizes

- **Clear Space (`x`):** Define `x` as the width of the logo vertical pillar (`7/64` of emblem width). Maintain at least **`1.5x`** unobstructed clear space on all four sides of the horizontal lockup and **`1x`** around standalone icons.
- **Minimum Digital Sizes:**
  - **Icon-Only Mark:** `16 × 16 px` (browser favicon), `28 × 28 px` (footer emblem), `32 × 32 px` (navbar emblem).
  - **Horizontal Lockup:** Minimum width `128 px` (or height `28 px`) on web; `24 mm` in print.

---

## 8. Correct & Incorrect Logo Usage

**Correct Usage:**
- Use the `#102A56` Navy badge or light-surface horizontal lockup on `#FFFFFF` and `#F7F9FC`.
- Use the dark-surface white/cyan lockup on `#102A56`, `#0B1324`, and dark slate headers.
- Keep the vector aspect ratio (`1:1` icon, balanced horizontal lockup) strictly proportional.

**Prohibited Usage:**
- Never stretch, skew, rotate, or alter the `45°` geometric slope of the diagonal vector.
- Never replace the Accent Cyan (`#06B6D4`) node with off-brand neon, warm orange, or low-contrast grays.
- Never apply multi-color gradients, heavy drop shadows, bevels, or glossy overlays to the logo mark.
- Never place the dark-navy unboxed symbol on dark navy/black surfaces.

---

## 9. Light & Dark Brand Variations

- **Light Identity Mode:** `#F7F9FC` background, `#FFFFFF` elevated cards, `#172033` headings, `#64748B` secondary copy, `#E2E8F0` hairlines, `#102A56` Navy badge mark.
- **Dark Identity Mode:** `#0B1324` canvas, `#101B33` cards, `#F1F5F9` headings, `#94A3B8` secondary copy, `#1E293B` hairlines, crisp white + `#06B6D4` icon mark (`surface="dark"` or Navy badge with `#2563EB` hairline frame).

---

## 10. Digital & Social Media Brand Applications

| Application | Asset / Specification | Path |
|---|---|---|
| Browser Favicon | Vector SVG, `16×16` to scalable | `/public/favicon.svg` |
| Apple Touch Icon | `180 × 180 px` PNG on `#102A56` | `/public/apple-touch-icon.png` |
| PWA Home Icons | `192 × 192 px` & `512 × 512 px` PNG | `/public/pwa-192x192.png`, `/public/pwa-512x512.png` |
| PWA Maskable Icon | `512 × 512 px` safe-zone centered | `/public/pwa-maskable-512x512.png` |
| Social Profile Avatar | `1080 × 1080 px` Navy Coordinate Grid | `/public/brand/social-profile.svg` |
| Social Cover (Dark) | `1500 × 500 px` X / LinkedIn / YouTube | `/public/brand/social-cover-dark.svg` |
| Social Cover (Light) | `1500 × 500 px` Editorial Light Cover | `/public/brand/social-cover-light.svg` |
| Promotional Brand Card | `1200 × 630 px` Vector Card Template | `/public/brand/promo-card.svg` |
| OpenGraph Share Card | `1408 × 768 px` Social Preview | `/public/og-image.jpg` |

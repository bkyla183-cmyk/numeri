# Numeriq

Numeriq is an English-language calculator platform built with React, TypeScript, Vite, and a prerendered SEO architecture. Calculator definitions and calculation logic are maintained in the repository; the production build generates static calculator pages, search data, and a sitemap.

## Requirements

- Node.js 22
- npm (use the committed `package-lock.json`)

## Local development

```bash
npm ci
npm run dev
```

The Vite development server listens on port 3000.

## Quality checks

Run these before merging content or calculator changes:

```bash
npm run lint
npm test
npm run qa:prelaunch
```

The pre-launch suite checks catalog integrity, calculation results against independent formulas, search quality, expansion quality, guide overlap, and other launch requirements.

## Production build

Set `SITE_URL` to the final canonical site origin, then run:

```bash
SITE_URL=https://your-domain.example npm run build:production
```

The production build validates content, references, claim wording, and guide overlap; generates catalog and search data; builds the application; prerenders eligible routes; and synchronizes the production sitemap into `dist/`.

Do not use the reserved CI hostname `https://numeriq.test` as a public production URL. It is used only for local build verification in GitHub Actions.

## Main project areas

- `src/data/allCalculatorsData.json` — calculator catalog records.
- `src/data/calculatorRegistry/` — executable calculator specifications and input definitions.
- `src/utils/calculatorFormulas.ts` — shared calculation formulas.
- `src/data/postsData.json` — editorial guides.
- `src/config/holdSlugs.json` — calculator slugs held back from indexability.
- `src/config/launchIndexSet.json` — optional launch allowlist; currently disabled by default.
- `scripts/` — catalog generation, search index, sitemap, prerendering, and QA checks.

## Indexing and release safeguards

A calculator record is not automatically an indexable page. Category completion and explicit hold rules determine which calculator routes are eligible for indexing. Keep incomplete or held calculators out of the sitemap and internal indexable links until their content and calculation checks are complete.

The GitHub Actions workflow runs quality checks and a production-mode build against a reserved test hostname. It does not deploy to Cloud Run or change the live hosting environment.

## Dependency security

See [SECURITY.md](SECURITY.md) for the latest dependency-audit status and the documented Workbox/PWA development-tool advisories. Avoid automatic breaking dependency downgrades; refresh the lockfile and rerun the complete QA suite when compatible upstream fixes are available.

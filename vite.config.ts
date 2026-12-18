import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

const DESIGN_PREVIEW_SRC_DIR = '/tmp/design-screenshots';
const DESIGN_PREVIEW_FILES = [
  'home-mobile-360-light.svg',
  'home-desktop-1440-light.svg',
  'identity-icons-sheet.svg',
] as const;

function buildDesignPreviewHtml(): string {
  const loadSvg = (file: string) => {
    const p = path.join(DESIGN_PREVIEW_SRC_DIR, file);
    if (!fs.existsSync(p)) return `<p style="color:#b91c1c">Missing ${file}</p>`;
    return fs.readFileSync(p, 'utf8').replace(/^<\?xml[^>]*\?>\s*/i, '');
  };
  return `<!doctype html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Numeriq — Temporary Design Preview (noindex)</title>
  <style>
    :root { --bg:#f7f9fc; --card:#ffffff; --ink:#0f2242; --muted:#516178; --border:#d8e1ec; --teal:#0b6e75; }
    * { box-sizing:border-box; }
    body { margin:0; padding:16px; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; background:var(--bg); color:var(--ink); }
    header { max-width:1180px; margin:0 auto 16px; padding:14px 16px; background:var(--card); border:1px solid var(--border); border-radius:12px; }
    h1 { margin:0 0 4px; font-size:18px; }
    .meta { margin:0 0 10px; font-size:12px; color:var(--muted); }
    nav { display:flex; flex-wrap:wrap; gap:12px; font-size:13px; font-weight:600; }
    nav a { color:var(--teal); text-decoration:none; }
    nav a:hover { text-decoration:underline; }
    main { max-width:1180px; margin:0 auto; display:flex; flex-direction:column; gap:20px; }
    section { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:14px; }
    h2 { margin:0 0 4px; font-size:15px; }
    .hint { margin:0 0 12px; font-size:12px; color:var(--muted); }
    .scroll-box { overflow-x:auto; -webkit-overflow-scrolling:touch; border:1px solid var(--border); border-radius:8px; background:#fff; }
    .scroll-box svg { display:block; height:auto; }
    .fit svg { width:100%; max-width:100%; height:auto; }
    .mobile-wrap { max-width:360px; margin:0 auto; }
    .mobile-wrap svg { width:100%; height:auto; }
    .actions { margin-top:8px; font-size:12px; display:flex; gap:12px; }
    .actions a { color:var(--teal); }
  </style>
</head>
<body>
  <header>
    <h1>Numeriq — Temporary Design Preview</h1>
    <p class="meta">noindex, nofollow · Excluded from production builds · Pinch to zoom or scroll horizontally for full-size SVGs</p>
    <nav>
      <a href="#mobile">1. Mobile (360px)</a>
      <a href="#desktop">2. Desktop (1440px)</a>
      <a href="#icons">3. Logo &amp; 17 Duotone Icons</a>
    </nav>
  </header>
  <main>
    <section id="mobile">
      <h2>1. Mobile Home Wireframe (360px)</h2>
      <p class="hint">Fold marker at y=640px. Header 56px, H1 Option 1, search box, 2-column duotone category grid.</p>
      <div class="scroll-box mobile-wrap">${loadSvg('home-mobile-360-light.svg')}</div>
      <div class="actions"><a href="/__design-preview/home-mobile-360-light.svg" target="_blank" rel="noopener">Open raw SVG ↗</a></div>
    </section>
    <section id="desktop">
      <h2>2. Desktop Home Wireframe (1440px)</h2>
      <p class="hint">Scaled to fit screen width below. Open raw SVG to inspect 1:1.</p>
      <div class="scroll-box fit">${loadSvg('home-desktop-1440-light.svg')}</div>
      <div class="actions"><a href="/__design-preview/home-desktop-1440-light.svg" target="_blank" rel="noopener">Open raw SVG ↗</a></div>
    </section>
    <section id="icons">
      <h2>3. Logo Lockups &amp; Duotone SVG Icon Sheet</h2>
      <p class="hint">Light &amp; Dark lockups, 24px badge, palette swatches, 11 category icons (9 active + 2 upcoming), and 6 popular icons.</p>
      <div class="scroll-box fit">${loadSvg('identity-icons-sheet.svg')}</div>
      <div class="actions"><a href="/__design-preview/identity-icons-sheet.svg" target="_blank" rel="noopener">Open raw SVG ↗</a></div>
    </section>
  </main>
</body>
</html>`;
}

function designPreviewPlugin(): Plugin {
  const isProdBuild = process.env.PRODUCTION_BUILD === '1';
  const serveMiddleware = (req: any, res: any, next: any) => {
    const urlPath = (req.url || '').split('?')[0];
    if (urlPath === '/__design-preview' || urlPath === '/__design-preview/') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      res.setHeader('Cache-Control', 'no-store');
      res.end(buildDesignPreviewHtml());
      return;
    }
    for (const file of DESIGN_PREVIEW_FILES) {
      if (urlPath === `/__design-preview/${file}`) {
        const p = path.join(DESIGN_PREVIEW_SRC_DIR, file);
        if (fs.existsSync(p)) {
          res.statusCode = 200;
          res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
          res.setHeader('Cache-Control', 'no-store');
          res.end(fs.readFileSync(p));
          return;
        }
      }
    }
    next();
  };

  return {
    name: 'numeriq-temp-design-preview',
    configureServer(server) {
      server.middlewares.use(serveMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveMiddleware);
    },
    closeBundle() {
      const outDir = path.resolve(__dirname, 'dist', '__design-preview');
      if (isProdBuild) {
        if (fs.existsSync(outDir)) fs.rmSync(outDir, {recursive: true, force: true});
        return;
      }
      if (!fs.existsSync(DESIGN_PREVIEW_SRC_DIR)) return;
      fs.mkdirSync(outDir, {recursive: true});
      fs.writeFileSync(path.join(outDir, 'index.html'), buildDesignPreviewHtml(), 'utf8');
      for (const file of DESIGN_PREVIEW_FILES) {
        const src = path.join(DESIGN_PREVIEW_SRC_DIR, file);
        if (fs.existsSync(src)) fs.copyFileSync(src, path.join(outDir, file));
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      designPreviewPlugin(),
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        manifest: false,
        includeAssets: [
          'favicon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'manifest.json',
          'search-index.json',
        ],
        workbox: {
          globPatterns: ['**/*.{js,css,ico,png,svg,woff,woff2}', 'index.html'],
          globIgnores: [
            '**/assets/specs-*',
            '**/assets/editorial-*',
            '**/assets/faqs-*',
            '**/assets/catalog-*',
            '**/assets/data-*',
            '**/assets/vendor-recharts-*',
          ],
          maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [
            /^\/sitemap.*\.xml$/,
            /^\/robots\.txt$/,
            /^\/ads\.txt$/,
            /^\/manifest\.json$/,
            /^\/search-index\.json$/,
            /^\/google.*\.html$/,
            /^\/404(\.html)?$/,
            /^\/__design-preview(\/.*)?$/,
          ],
          runtimeCaching: [
            {
              urlPattern: /\/assets\/(?:specs|editorial|faqs|catalog|data|vendor-recharts)-.*\.js$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'numeriq-shards-cache',
                expiration: {
                  maxEntries: 150,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: process.env.DISABLE_HMR !== 'true',
          type: 'module',
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (
              id.includes('node_modules/recharts') ||
              id.includes('node_modules/d3-') ||
              id.includes('node_modules/victory-vendor')
            ) {
              return 'vendor-recharts';
            }
            if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
              return 'vendor-react';
            }
            if (id.includes('node_modules/lucide-react/')) {
              return 'vendor-lucide';
            }
            if (id.includes('src/engine/kernels/')) {
              return 'engine-kernels';
            }
            if (
              id.includes('src/data/calculatorRegistry/validation') ||
              id.includes('src/data/calculatorRegistry/types') ||
              id.includes('src/engine/runtime') ||
              id.includes('src/engine/shardedLoader') ||
              id.includes('src/engine/types') ||
              id.includes('src/engine/index') ||
              id.includes('src/data/editorialFallback')
            ) {
              return 'engine-core';
            }
            if (id.includes('src/data/postsData.json')) {
              return 'data-knowledge-posts';
            }
            if (id.includes('src/data/allCalculatorsData.json')) {
              return 'data-all-calculators';
            }
            if (id.includes('src/data/catalog/slugCategoryMap.json')) {
              return 'data-slug-cat-map';
            }
            if (id.includes('src/data/catalog/calculatorGuideLinks.json')) {
              return 'data-calc-guide-links';
            }
            const catCatalogMatch = id.match(/src\/data\/catalog\/(cat-[^/.]+)\.json$/);
            if (catCatalogMatch) {
              return `catalog-${catCatalogMatch[1]}`;
            }
            if (
              id.includes('src/data/calculatorRegistry/activeFinanceBusinessSpecs') ||
              id.includes('src/data/calculatorRegistry/batch1FinanceSpecs') ||
              id.includes('src/data/calculatorRegistry/batch2DebtMortgageSpecs') ||
              id.includes('src/data/calculatorRegistry/batch2TaxBusinessSpecs') ||
              id.includes('src/data/calculatorRegistry/batch4FinanceSpecs') ||
              id.includes('src/data/calculatorRegistry/batch4BusinessTaxSpecs')
            ) {
              return 'specs-finance-business';
            }
            if (
              id.includes('src/data/calculatorRegistry/activeMathStatsGeoSpecs') ||
              id.includes('src/data/calculatorRegistry/batch4MathSpecs') ||
              id.includes('src/data/calculatorRegistry/batch4GeometrySpecs') ||
              id.includes('src/data/calculatorRegistry/batch4StatsSpecs')
            ) {
              return 'specs-math-stats-geo';
            }
            if (
              id.includes('src/data/calculatorRegistry/activeHealthSpecs') ||
              id.includes('src/data/calculatorRegistry/batch3HealthSpecs') ||
              id.includes('src/data/calculatorRegistry/batch4HealthSpecs')
            ) {
              return 'specs-health-fitness';
            }
            if (
              id.includes('src/data/calculatorRegistry/activeUtilityDomainSpecs') ||
              id.includes('src/data/calculatorRegistry/batch3EngineeringStatsSpecs') ||
              id.includes('src/data/calculatorRegistry/batch4DateEduSpecs') ||
              id.includes('src/data/calculatorRegistry/batch4ScienceSpecs') ||
              id.includes('src/data/calculatorRegistry/batch4UnitConverterSpecs') ||
              id.includes('src/data/calculatorRegistry/batch4HomeTechSpecs')
            ) {
              return 'specs-science-utilities';
            }
            if (
              id.includes('src/data/editorial/financeBusinessEditorial') ||
              id.includes('src/data/editorial/batch1FinanceEditorial') ||
              id.includes('src/data/editorial/batch2Editorial') ||
              id.includes('src/data/editorial/batch4FinanceBusinessEditorial')
            ) {
              return 'editorial-finance-business';
            }
            if (
              id.includes('src/data/editorial/mathStatsGeoEditorial') ||
              id.includes('src/data/editorial/batch4MathStatsGeoEduDateEditorial')
            ) {
              return 'editorial-math-stats-geo';
            }
            if (
              id.includes('src/data/editorial/healthScienceEditorial') ||
              id.includes('src/data/editorial/batch3HealthEditorial') ||
              id.includes('src/data/editorial/batch4HealthScienceConvHomeEditorial')
            ) {
              return 'editorial-health-science';
            }
            if (
              id.includes('src/data/editorial/convertersDateEduHomeEditorial') ||
              id.includes('src/data/editorial/batch3EngineeringStatsEditorial')
            ) {
              return 'editorial-utilities';
            }
            if (
              id.includes('src/data/editorial/calculatorFaqsPart1') ||
              id.includes('src/data/editorial/batch1FinanceFaqs') ||
              id.includes('src/data/editorial/batch2Faqs') ||
              id.includes('src/data/editorial/batch4FaqsPart1')
            ) {
              return 'faqs-finance-math';
            }
            if (id.includes('src/data/calculatorRegistry/stage')) {
              const stageMatch = id.match(/stage(\d+)\/([^/.]+)/);
              if (stageMatch) {
                return `specs-stage${stageMatch[1]}-${stageMatch[2]}`;
              }
            }
            if (id.includes('src/data/editorial/shards/')) {
              const shardMatch = id.match(/editorial\/shards\/([^/.]+)/);
              if (shardMatch) {
                return `editorial-shard-${shardMatch[1]}`;
              }
            }
            if (
              id.includes('src/data/editorial/calculatorFaqsPart2') ||
              id.includes('src/data/editorial/batch3Faqs') ||
              id.includes('src/data/editorial/batch4FaqsPart2') ||
              id.includes('src/data/editorial/batch4FaqsPart3')
            ) {
              return 'faqs-health-utilities';
            }
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

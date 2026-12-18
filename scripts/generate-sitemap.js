import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const PLACEHOLDER_HOSTS = new Set([
  'numeriq.example',
  'example.com',
  'www.example.com',
  'example.org',
  'example.net',
  'localhost',
  '127.0.0.1',
  '0.0.0.0',
  'your-domain.com',
  'yourdomain.com',
  'my-app.com',
]);

function resolveSitemapBaseUrl() {
  const isStrict = process.env.PRODUCTION_BUILD === '1';
  const raw = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');

  if (!raw) {
    if (isStrict) {
      throw new Error(
        'SITE_URL is unset during PRODUCTION_BUILD=1. Set SITE_URL=https://<your-domain> before running build:production.'
      );
    }
    return null;
  }

  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error(`Invalid SITE_URL "${raw}". Expected an absolute https:// origin.`);
  }

  if (parsed.protocol !== 'https:') {
    throw new Error(`SITE_URL must use https:// (received "${parsed.protocol}//${parsed.host}").`);
  }

  const host = parsed.hostname.toLowerCase();
  // Allow the reserved numeriq.test origin only for CI validation; never for a deployed sitemap.
  const allowCiReservedTestHost =
    host === 'numeriq.test' &&
    process.env.CI === 'true' &&
    process.env.ALLOW_RESERVED_TEST_SITE_URL === '1';
  if (
    PLACEHOLDER_HOSTS.has(host) ||
    host.endsWith('.example') ||
    host.endsWith('.invalid') ||
    (host.endsWith('.test') && !allowCiReservedTestHost) ||
    host.endsWith('.local') ||
    host.includes('calcuniverse') ||
    host.includes('ais-dev-')
  ) {
    throw new Error(`SITE_URL "${raw}" is not allowed for sitemap generation.`);
  }

  return `${parsed.protocol}//${parsed.host}`;
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function loadDataExports() {
  try {
    const dataModule = await import('../src/data.ts');
    return {
      calculators: dataModule.calculators,
      posts: dataModule.posts,
      calcCategories: dataModule.calcCategories,
    };
  } catch {
    // Fallback for plain Node execution without a TypeScript loader
    const calcCategories = JSON.parse(
      fs.readFileSync(path.resolve(rootDir, 'src/data/calcCategoriesData.json'), 'utf8')
    );
    const calculators = JSON.parse(
      fs.readFileSync(path.resolve(rootDir, 'src/data/allCalculatorsData.json'), 'utf8')
    );
    const posts = JSON.parse(
      fs.readFileSync(path.resolve(rootDir, 'src/data/postsData.json'), 'utf8')
    );
    return { calculators, posts, calcCategories };
  }
}

const COMPLETED_CATEGORY_SLUGS = new Set([
  'finance',
  'business-tax',
  'health-fitness',
  'math',
  'unit-converters',
  'home-tech',
  'science',
  'geometry',
  'statistics-probability',
]);

async function main() {
  const baseUrl = resolveSitemapBaseUrl();
  const raw = await loadDataExports();
  const holdSlugsPath = path.resolve(rootDir, 'src/config/holdSlugs.json');
  const heldSlugs = new Set(
    fs.existsSync(holdSlugsPath)
      ? JSON.parse(fs.readFileSync(holdSlugsPath, 'utf8')).map((s) => String(s).trim().toLowerCase())
      : []
  );
  const launchSetPath = path.resolve(rootDir, 'src/config/launchIndexSet.json');
  let activeLaunchSet = null;
  if (fs.existsSync(launchSetPath)) {
    const lt = JSON.parse(fs.readFileSync(launchSetPath, 'utf8'));
    if (lt && lt.enabled) {
      const batchN = Math.max(0, Math.floor(Number(lt.activeBatch || 0)));
      activeLaunchSet = new Set([
        ...(lt.launchIndexSet || []).map((s) => String(s).trim().toLowerCase()).filter(Boolean),
        ...(lt.releaseBatches || [])
          .slice(0, batchN)
          .flat()
          .map((s) => String(s).trim().toLowerCase())
          .filter(Boolean),
      ]);
    }
  }
  const calcCategories = raw.calcCategories.filter((c) => COMPLETED_CATEGORY_SLUGS.has(String(c.slug)));
  const calculators = raw.calculators.filter((c) => {
    const slug = String(c.slug || '').trim().toLowerCase();
    return (
      COMPLETED_CATEGORY_SLUGS.has(String(c.category_slug)) &&
      !heldSlugs.has(slug) &&
      (!activeLaunchSet || activeLaunchSet.has(slug))
    );
  });
  const posts = raw.posts;
  const currentDate = new Date().toISOString().split('T')[0];

  console.log('====================================================');
  console.log('🗺️  NUMERIQ SITEMAP XML GENERATOR (generate-sitemap.js)');
  console.log('====================================================\n');

  if (!baseUrl) {
    const emptyXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n</urlset>\n`;
    const publicSitemapPath = path.resolve(rootDir, 'public/sitemap.xml');
    fs.mkdirSync(path.dirname(publicSitemapPath), { recursive: true });
    fs.writeFileSync(publicSitemapPath, emptyXml, 'utf8');
    console.warn('⚠️  SITE_URL is unset. Wrote empty public/sitemap.xml without domain URLs.');
    console.warn('   Set SITE_URL=https://<your-domain> to generate full absolute sitemap URLs.\n');
    console.log('====================================================\n');
    return;
  }

  console.log(`Base URL: ${baseUrl}`);
  console.log(`Timestamp: ${currentDate}`);
  console.log(
    `Scanned ${calculators.length} indexable Calculators (of ${raw.calculators.length}), ${posts.length} Guides, ${calcCategories.length} indexable Categories (of ${raw.calcCategories.length})`
  );

  const MAX_URLS_PER_SHARD = 2000;
  const emittedUrls = new Set();

  const buildEntry = (routePath, lastmod, changefreq, priority) => {
    const normalizedPath = routePath === '/' ? '/' : `/${routePath.replace(/^\/+/, '')}`;
    const absoluteUrl = `${baseUrl}${normalizedPath}`;

    if (!absoluteUrl.startsWith('https://') || /\s/.test(absoluteUrl)) {
      throw new Error(`Invalid sitemap URL detected: "${absoluteUrl}"`);
    }
    if (normalizedPath === '/saved' || normalizedPath === '/compare' || normalizedPath === '/404') {
      throw new Error(`Noindex route must not be included in sitemap: "${absoluteUrl}"`);
    }
    if (emittedUrls.has(absoluteUrl)) {
      throw new Error(`Duplicate sitemap URL detected: "${absoluteUrl}"`);
    }

    emittedUrls.add(absoluteUrl);
    return (
      `  <url>\n` +
      `    <loc>${escapeXml(absoluteUrl)}</loc>\n` +
      `    <lastmod>${escapeXml(lastmod)}</lastmod>\n` +
      `    <changefreq>${escapeXml(changefreq)}</changefreq>\n` +
      `    <priority>${escapeXml(priority)}</priority>\n` +
      `  </url>\n`
    );
  };

  // 1. Core & Legal Indexable Static Pages (excludes noindex routes /saved and /404)
  const coreRoutes = [
    { path: '/', changefreq: 'daily', priority: '1.0' },
    { path: '/calculators', changefreq: 'daily', priority: '0.9' },
    { path: '/categories', changefreq: 'weekly', priority: '0.9' },
    { path: '/blog', changefreq: 'daily', priority: '0.9' },
    { path: '/about', changefreq: 'monthly', priority: '0.7' },
    { path: '/methodology', changefreq: 'monthly', priority: '0.7' },
    { path: '/editorial-policy', changefreq: 'monthly', priority: '0.7' },
    { path: '/privacy', changefreq: 'monthly', priority: '0.5' },
    { path: '/terms', changefreq: 'monthly', priority: '0.5' },
    { path: '/disclaimer', changefreq: 'monthly', priority: '0.5' },
    { path: '/contact', changefreq: 'monthly', priority: '0.6' },
  ];

  const coreAndCategoryEntries = [];
  for (const route of coreRoutes) {
    coreAndCategoryEntries.push(buildEntry(route.path, currentDate, route.changefreq, route.priority));
  }
  for (const cat of calcCategories) {
    const catDate = String(cat.updated_at || currentDate).split('T')[0];
    coreAndCategoryEntries.push(buildEntry(`/category/${cat.slug}`, catDate, 'weekly', '0.85'));
  }

  // 2. Dedicated Calculator Pages
  const calculatorEntries = [];
  for (const calc of calculators) {
    const calcDate = String(calc.updated_at || currentDate).split('T')[0];
    const priority = calc.is_popular ? '0.9' : '0.8';
    calculatorEntries.push(buildEntry(`/calculator/${calc.slug}`, calcDate, 'weekly', priority));
  }

  // 3. Knowledge Hub Editorial Guides
  const publishedPosts = posts.filter((post) => post.published !== false && post.published !== 'false');
  const guideEntries = [];
  for (const post of publishedPosts) {
    const rawDate = post.updated_at || post.published_at || post.created_at || currentDate;
    const postDate = String(rawDate).split('T')[0];
    guideEntries.push(buildEntry(`/guide/${post.slug}`, postDate, 'weekly', '0.8'));
  }

  const expectedCount = coreRoutes.length + calcCategories.length + calculators.length + publishedPosts.length;
  if (emittedUrls.size !== expectedCount) {
    throw new Error(`Expected ${expectedCount} sitemap URLs, generated ${emittedUrls.size}.`);
  }

  const wrapUrlset = (entries) =>
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('')}</urlset>\n`;

  const publicDir = path.resolve(rootDir, 'public');
  const distDir = path.resolve(rootDir, 'dist');
  const syncDist = process.argv.includes('--sync-dist') || fs.existsSync(distDir);

  const writeArtifact = (filename, contents) => {
    fs.mkdirSync(publicDir, { recursive: true });
    fs.writeFileSync(path.resolve(publicDir, filename), contents, 'utf8');
    if (syncDist) {
      fs.mkdirSync(distDir, { recursive: true });
      fs.writeFileSync(path.resolve(distDir, filename), contents, 'utf8');
    }
  };

  if (emittedUrls.size <= MAX_URLS_PER_SHARD) {
    const xml = wrapUrlset([...coreAndCategoryEntries, ...calculatorEntries, ...guideEntries]);
    writeArtifact('sitemap.xml', xml);
    if (syncDist) {
      fs.writeFileSync(path.resolve(distDir, 'sitemap-main.xml'), xml, 'utf8');
    }
    console.log(`\n✅ Generated public/sitemap.xml (${emittedUrls.size} URLs)`);
  } else {
    const shardNames = ['sitemap-core.xml', 'sitemap-guides.xml'];
    writeArtifact('sitemap-core.xml', wrapUrlset(coreAndCategoryEntries));
    writeArtifact('sitemap-guides.xml', wrapUrlset(guideEntries));

    for (let i = 0; i < calculatorEntries.length; i += MAX_URLS_PER_SHARD) {
      const shardIdx = Math.floor(i / MAX_URLS_PER_SHARD) + 1;
      const shardName = `sitemap-calculators-${shardIdx}.xml`;
      shardNames.push(shardName);
      writeArtifact(shardName, wrapUrlset(calculatorEntries.slice(i, i + MAX_URLS_PER_SHARD)));
    }

    const indexXml =
      `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      shardNames
        .map(
          (name) =>
            `  <sitemap>\n    <loc>${escapeXml(`${baseUrl}/${name}`)}</loc>\n    <lastmod>${escapeXml(currentDate)}</lastmod>\n  </sitemap>\n`
        )
        .join('') +
      `</sitemapindex>\n`;

    writeArtifact('sitemap.xml', indexXml);
    console.log(
      `\n✅ Generated sharded sitemap index public/sitemap.xml (${shardNames.length} child sitemaps, ${emittedUrls.size} total URLs)`
    );
  }

  console.log('====================================================\n');
}

main().catch((err) => {
  console.error('❌ Sitemap generation failed:', err);
  process.exit(1);
});

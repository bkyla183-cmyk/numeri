import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { resolveSiteUrl } from './siteUrl.ts';
import { getRelatedCalculatorForPost } from '../src/data/index.ts';
import { COMPLETED_CATEGORY_SLUGS, HELD_CALCULATOR_SLUGS, isIndexableCalculator } from '../src/config/features.ts';
import { TOTAL_CALCULATORS, TOTAL_CATEGORIES } from '../src/data/lightCatalog.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const baseUrl = resolveSiteUrl(true)!;

console.log('====================================================');
console.log('🔍 NUMERIQ INFRASTRUCTURE & SEO VALIDATION SUITE');
console.log('====================================================\n');
console.log(`Validated SITE_URL: ${baseUrl}\n`);

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, testName: string, details?: any) {
  if (condition) {
    passCount++;
    console.log(`  ✅ PASS: ${testName}`);
  } else {
    failCount++;
    console.error(`  ❌ FAIL: ${testName}`, details || '');
  }
}

function extractJsonLdObjects(html: string): any[] {
  const matches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  const parsed: any[] = [];
  for (const m of matches) {
    parsed.push(JSON.parse(m[1]));
  }
  return parsed;
}

// ----------------------------------------------------
// TEST 1: Standard SEO Compliance (public/ Directory)
// ----------------------------------------------------
console.log('🚀 1. Standard SEO Compliance (public/ Directory)');
const publicDir = path.resolve(rootDir, 'public');

const publicRobotsPath = path.resolve(publicDir, 'robots.txt');
assert(fs.existsSync(publicRobotsPath), 'public/robots.txt exists');
if (fs.existsSync(publicRobotsPath)) {
  const pubRobots = fs.readFileSync(publicRobotsPath, 'utf8');
  assert(
    /^User-agent:\s*\*/m.test(pubRobots) && /^Allow:\s*\//m.test(pubRobots),
    'public/robots.txt declares standard User-agent and Allow directives'
  );
}

const publicSitemapPath = path.resolve(publicDir, 'sitemap.xml');
assert(fs.existsSync(publicSitemapPath), 'public/sitemap.xml exists');
if (fs.existsSync(publicSitemapPath)) {
  const pubSitemap = fs.readFileSync(publicSitemapPath, 'utf8');
  assert(
    pubSitemap.includes('<?xml version="1.0" encoding="UTF-8"?>') &&
      pubSitemap.includes('http://www.sitemaps.org/schemas/sitemap/0.9'),
    'public/sitemap.xml uses standard Sitemaps 0.9 XML schema'
  );
}

const publicAdsPath = path.resolve(publicDir, 'ads.txt');
assert(fs.existsSync(publicAdsPath), 'public/ads.txt exists');
if (fs.existsSync(publicAdsPath)) {
  const pubAds = fs.readFileSync(publicAdsPath, 'utf8');
  assert(!pubAds.includes('pub-') && pubAds.includes('Numeriq'), 'public/ads.txt is clean with Numeriq header');
}

const publicFaviconPath = path.resolve(publicDir, 'favicon.svg');
assert(
  fs.existsSync(publicFaviconPath) && fs.readFileSync(publicFaviconPath, 'utf8').includes('<svg'),
  'public/favicon.svg exists and is a valid SVG'
);

const publicOgImagePath = path.resolve(publicDir, 'og-image.jpg');
assert(
  fs.existsSync(publicOgImagePath) && fs.statSync(publicOgImagePath).size > 10000,
  'public/og-image.jpg exists and is a valid raster image (>10 KB)'
);

const publicGscPath = path.resolve(publicDir, 'google67a32af1e25185f1.html');
assert(
  fs.existsSync(publicGscPath) && fs.readFileSync(publicGscPath, 'utf8').includes('google-site-verification:'),
  'public/google67a32af1e25185f1.html exists for Google Search Console verification'
);

const redirectsJsonPath = path.resolve(rootDir, 'scripts/legacy-redirects.json');
assert(fs.existsSync(redirectsJsonPath), 'scripts/legacy-redirects.json exists for consolidated slug checks');

// ----------------------------------------------------
// TEST 2: Static Prerendered HTML Coverage
// ----------------------------------------------------
console.log('\n📄 2. Static Prerendered File Output');

const allCalcs = JSON.parse(fs.readFileSync(path.resolve(rootDir, 'src/data/allCalculatorsData.json'), 'utf8'));
const allPosts = JSON.parse(fs.readFileSync(path.resolve(rootDir, 'src/data/postsData.json'), 'utf8'));
const allCategories = JSON.parse(fs.readFileSync(path.resolve(rootDir, 'src/data/calcCategoriesData.json'), 'utf8'));

const indexableCalcs = allCalcs.filter((calc: any) =>
  isIndexableCalculator(calc.slug, calc.category_slug)
);
const indexableCategories = allCategories.filter((category: any) =>
  COMPLETED_CATEGORY_SLUGS.has(category.slug)
);
const publishedPosts = allPosts.filter((post: any) => post.published !== false && post.published !== 'false');

assert(allCalcs.length === 1000, `Calculator catalog matches the agreed 1,000-calculator scope (found ${allCalcs.length})`);
assert(new Set(allCalcs.map((calc: any) => calc.slug)).size === allCalcs.length, 'All calculator slugs are unique');
assert(new Set(allPosts.map((post: any) => post.slug)).size === allPosts.length, 'All guide slugs are unique');

const catCountMap: Record<string, number> = {};
for (const c of allCalcs) catCountMap[c.category_slug] = (catCountMap[c.category_slug] || 0) + 1;
const mismatchCats = allCategories.filter((cat: any) => cat.calculator_count !== (catCountMap[cat.slug] || 0));
assert(mismatchCats.length === 0, `All ${allCategories.length} category counts match the source calculator catalog`);
assert(indexableCategories.length === COMPLETED_CATEGORY_SLUGS.size, 'All completed categories are represented in the category catalog');
assert(indexableCalcs.every((calc: any) => !HELD_CALCULATOR_SLUGS.has(calc.slug)), 'Held calculators are excluded from indexable calculator routes');
console.log(`Catalog: ${allCalcs.length} total calculators; ${indexableCalcs.length} indexable; ${allCalcs.length - indexableCalcs.length} held or unfinished. ${publishedPosts.length} published guides.`);
assert(TOTAL_CALCULATORS === indexableCalcs.length, `Homepage calculator metric matches the actual indexable set (${indexableCalcs.length})`);
assert(TOTAL_CATEGORIES === indexableCategories.length, `Homepage category metric matches the actual indexable categories (${indexableCategories.length})`);

function countVisibleWords(html: string): number {
  const body = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<script/i)?.[1] || html;
  const plain = body
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .trim();
  return plain ? plain.split(/\s+/).length : 0;
}

const ogImagePath = path.resolve(distDir, 'og-image.jpg');
assert(
  fs.existsSync(ogImagePath) && fs.statSync(ogImagePath).size > 10000,
  'dist/og-image.jpg exists and is a valid raster image (>10 KB)'
);

let missingCalcs = 0;
let faqSchemaLeaks = 0;
let invalidCalcSchemas = 0;
let missingCalcOgImages = 0;
let thinCalcPages = 0;
for (const calc of indexableCalcs) {
  const filePath = path.resolve(distDir, `calculator/${calc.slug}/index.html`);
  if (!fs.existsSync(filePath)) {
    missingCalcs++;
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf8');
  if (html.includes('FAQPage')) {
    faqSchemaLeaks++;
  }
  if (!html.includes(`${baseUrl}/og-image.jpg`) || !html.includes('name="twitter:image"')) {
    missingCalcOgImages++;
  }
  if (countVisibleWords(html) < 120) {
    thinCalcPages++;
  }
  try {
    const ld = extractJsonLdObjects(html);
    if (ld.length === 0) invalidCalcSchemas++;
  } catch {
    invalidCalcSchemas++;
  }
}
assert(missingCalcs === 0, `All ${indexableCalcs.length} indexable calculator HTML files generated in dist/ (missing: ${missingCalcs})`);
assert(faqSchemaLeaks === 0, `0 occurrences of deprecated FAQPage JSON-LD across all ${indexableCalcs.length} indexable calculators`);
assert(invalidCalcSchemas === 0, `All ${indexableCalcs.length} indexable calculator pages contain valid parseable JSON-LD`);
assert(missingCalcOgImages === 0, `All ${indexableCalcs.length} indexable calculator pages emit og:image & twitter:image`);
assert(thinCalcPages === 0, `All ${indexableCalcs.length} indexable calculator pages contain substantive static HTML (>=120 words)`);

const distCalcDirs = fs.readdirSync(path.resolve(distDir, 'calculator'));
assert(distCalcDirs.length === allCalcs.length, `All ${allCalcs.length} calculator routes are prerendered, including noindex routes (${distCalcDirs.length} found)`);

const nonIndexableCalcs = allCalcs.filter((calc: any) =>
  !isIndexableCalculator(calc.slug, calc.category_slug)
);
let missingNoindexCalcPages = 0;
let indexableLeakCalcPages = 0;
for (const calc of nonIndexableCalcs) {
  const filePath = path.resolve(distDir, `calculator/${calc.slug}/index.html`);
  if (!fs.existsSync(filePath)) {
    missingNoindexCalcPages++;
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf8');
  if (!html.includes('<meta name="robots" content="noindex, nofollow" />')) {
    missingNoindexCalcPages++;
  }
  if (html.includes('<link rel="canonical"') || html.includes('property="og:url"')) {
    indexableLeakCalcPages++;
  }
}
assert(missingNoindexCalcPages === 0, `All ${nonIndexableCalcs.length} held or unfinished calculator pages are explicitly noindex,nofollow`);
assert(indexableLeakCalcPages === 0, `No canonical or og:url tags leak from the ${nonIndexableCalcs.length} noindex calculator pages`);

let missingGuides = 0;
let orphanedGuideMappings = 0;
let invalidGuideSchemas = 0;
let unrenderedMarkdownLinks = 0;
let unrenderedMarkdownTables = 0;
let missingGuideOgImages = 0;
let thinGuidePages = 0;
for (const post of publishedPosts) {
  const filePath = path.resolve(distDir, `guide/${post.slug}/index.html`);
  if (!fs.existsSync(filePath)) {
    missingGuides++;
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf8');
  if (/\[[^\]]+\]\(\/calculator\/[^)]+\)/.test(html)) {
    unrenderedMarkdownLinks++;
  }
  if (/<p>\s*\|[^<]+\|/.test(html)) {
    unrenderedMarkdownTables++;
  }
  if (!html.includes(`${baseUrl}/og-image.jpg`) || !html.includes('name="twitter:image"')) {
    missingGuideOgImages++;
  }
  if (countVisibleWords(html) < 200) {
    thinGuidePages++;
  }
  try {
    const ld = extractJsonLdObjects(html);
    if (ld.length === 0) invalidGuideSchemas++;
  } catch {
    invalidGuideSchemas++;
  }
  const relCalc = getRelatedCalculatorForPost(post.slug);
  if (!relCalc) orphanedGuideMappings++;
}
assert(missingGuides === 0, `All ${publishedPosts.length} published guide HTML files generated in dist/ (missing: ${missingGuides})`);
assert(orphanedGuideMappings === 0, `All ${publishedPosts.length} published Knowledge Hub guides map to active retained calculators`);
assert(invalidGuideSchemas === 0, `All ${publishedPosts.length} published guide pages contain valid parseable Article JSON-LD`);
assert(unrenderedMarkdownLinks === 0, `All markdown links in prerendered guides compiled into proper HTML anchors`);
assert(unrenderedMarkdownTables === 0, `All markdown tables in prerendered guides compiled into proper HTML tables`);
assert(missingGuideOgImages === 0, `All ${publishedPosts.length} published guide pages emit og:image & twitter:image`);
assert(thinGuidePages === 0, `All ${publishedPosts.length} published guide pages contain rich editorial HTML (>=200 words)`);

let missingCats = 0;
for (const cat of indexableCategories) {
  const filePath = path.resolve(distDir, `category/${cat.slug}/index.html`);
  if (!fs.existsSync(filePath)) missingCats++;
}
assert(missingCats === 0, `All ${indexableCategories.length} indexable category HTML files generated in dist/ (missing: ${missingCats})`);
const distCatDirs = fs.readdirSync(path.resolve(distDir, 'category'));
assert(distCatDirs.length === allCategories.length, `All ${allCategories.length} category routes are prerendered (${distCatDirs.length} found)`);

const nonIndexableCategories = allCategories.filter((cat: any) => !COMPLETED_CATEGORY_SLUGS.has(cat.slug));
let missingNoindexCategoryPages = 0;
let indexableLeakCategoryPages = 0;
for (const cat of nonIndexableCategories) {
  const filePath = path.resolve(distDir, `category/${cat.slug}/index.html`);
  if (!fs.existsSync(filePath)) {
    missingNoindexCategoryPages++;
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf8');
  if (!html.includes('<meta name="robots" content="noindex, nofollow" />')) {
    missingNoindexCategoryPages++;
  }
  if (html.includes('<link rel="canonical"') || html.includes('property="og:url"')) {
    indexableLeakCategoryPages++;
  }
}
assert(missingNoindexCategoryPages === 0, `All ${nonIndexableCategories.length} unfinished category pages are explicitly noindex,nofollow`);
assert(indexableLeakCategoryPages === 0, `No canonical or og:url tags leak from the ${nonIndexableCategories.length} noindex category pages`);

for (const coreFile of [
  '404.html',
  'index.html',
  'favicon.svg',
  'calculators/index.html',
  'categories/index.html',
  'blog/index.html',
  'about/index.html',
  'methodology/index.html',
  'privacy/index.html',
  'terms/index.html',
  'disclaimer/index.html',
  'contact/index.html',
  'editorial-policy/index.html',
  'saved/index.html',
  'compare/index.html',
]) {
  assert(fs.existsSync(path.resolve(distDir, coreFile)), `dist/${coreFile} exists`);
}

let thinCorePages = 0;
let coreOgMissing = 0;
for (const indexableCore of [
  'index.html',
  'calculators/index.html',
  'categories/index.html',
  'blog/index.html',
  'about/index.html',
  'methodology/index.html',
  'privacy/index.html',
  'terms/index.html',
  'disclaimer/index.html',
  'contact/index.html',
  'editorial-policy/index.html',
]) {
  const coreHtml = fs.readFileSync(path.resolve(distDir, indexableCore), 'utf8');
  if (countVisibleWords(coreHtml) < 120 || coreHtml.includes('Interactive workspace ready.')) {
    thinCorePages++;
    console.error(`Thin or stub core HTML detected: ${indexableCore}`);
  }
  if (!coreHtml.includes(`${baseUrl}/og-image.jpg`)) {
    coreOgMissing++;
  }
}
assert(thinCorePages === 0, 'All 11 indexable core & legal pages have full substantive HTML (>=120 words, 0 stubs)');
assert(coreOgMissing === 0, 'All 11 indexable core & legal pages emit og:image');

// ----------------------------------------------------
// TEST 3: Metadata, Canonical, Branding & Schema.org Quality
// ----------------------------------------------------
console.log('\n🏷️  3. Metadata, Canonical, Branding & JSON-LD Inspection');

{
  const homeHtml = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf8');
  assert(homeHtml.includes('<link rel="icon" type="image/svg+xml" href="/favicon.svg"'), 'Homepage references /favicon.svg');
  assert(homeHtml.includes('"@type": "Organization"') && homeHtml.includes('"@type": "WebSite"'), 'Homepage includes Organization + WebSite JSON-LD');
}

{
  const html = fs.readFileSync(path.resolve(distDir, 'calculator/mortgage-calculator/index.html'), 'utf8');
  const mortgageTitle = html.match(/<title>([^<]+)<\/title>/i)?.[1] || '';
  assert(mortgageTitle.includes('Mortgage Calculator') && mortgageTitle.includes('Numeriq') && !mortgageTitle.includes('Homepage'), 'Mortgage calc: unique topic-specific Numeriq title in raw HTML');
  assert(html.includes(`<link rel="canonical" href="${baseUrl}/calculator/mortgage-calculator" />`), 'Mortgage calc: exact unique canonical URL in raw HTML');
  assert(!html.includes(`<link rel="canonical" href="${baseUrl}/" />`), 'Mortgage calc: homepage canonical eliminated');
  assert(html.includes('"@type": "WebApplication"'), 'Mortgage calc: Schema.org WebApplication present');
  assert(!html.includes('"@type": "FAQPage"'), 'Mortgage calc: FAQPage JSON-LD absent (rendered as HTML FAQ)');
}

{
  const html = fs.readFileSync(path.resolve(distDir, 'calculator/scientific-calculator/index.html'), 'utf8');
  const scientificTitle = html.match(/<title>([^<]+)<\/title>/i)?.[1] || '';
  assert(scientificTitle.includes('Scientific Calculator') && scientificTitle.includes('Numeriq') && !scientificTitle.includes('Homepage'), 'Scientific calc: dedicated topic-specific Numeriq title in raw HTML');
  assert(html.includes(`<link rel="canonical" href="${baseUrl}/calculator/scientific-calculator" />`), 'Scientific calc: exact unique canonical URL in raw HTML');
}

{
  const html = fs.readFileSync(path.resolve(distDir, 'guide/how-to-calculate-bmi-complete-guide/index.html'), 'utf8');
  assert(html.includes('<title>How to Calculate BMI: Complete Guide with Examples | Numeriq Knowledge Hub</title>'), 'BMI Guide: unique Numeriq article title in raw HTML');
  assert(html.includes(`<link rel="canonical" href="${baseUrl}/guide/how-to-calculate-bmi-complete-guide" />`), 'BMI Guide: exact unique canonical URL in raw HTML');
  assert(html.includes('"@type": "Article"'), 'BMI Guide: Schema.org Article present');
}

{
  const html = fs.readFileSync(path.resolve(distDir, 'category/finance/index.html'), 'utf8');
  assert(html.includes('<title>Finance &amp; Investing Calculators (Free Online Tools) – Numeriq</title>'), 'Finance Category: unique Numeriq title in raw HTML');
  assert(html.includes(`<link rel="canonical" href="${baseUrl}/category/finance" />`), 'Finance Category: exact unique canonical URL in raw HTML');
  assert(html.includes('"@type": "CollectionPage"'), 'Finance Category: Schema.org CollectionPage present');
}

for (const noindexFile of ['404.html', 'saved/index.html', 'compare/index.html']) {
  const html = fs.readFileSync(path.resolve(distDir, noindexFile), 'utf8');
  assert(html.includes('<meta name="robots" content="noindex, follow" />'), `${noindexFile}: has noindex, follow directive`);
  assert(!html.includes('<link rel="canonical"') && !html.includes('property="og:url"'), `${noindexFile}: no canonical or og:url tag emitted`);
}

// ----------------------------------------------------
// TEST 4: Uniqueness & Zero Placeholder/Legacy Brand Leak Check Across Dist
// ----------------------------------------------------
console.log('\n🔒 4. Uniqueness & Zero Placeholder/Legacy Leak Check Across Dist');

const canonicalSet = new Set<string>();
const titleSet = new Set<string>();
const descSet = new Set<string>();
const routeLinks = new Map<string, Set<string>>();
let duplicateCanonicals = 0;
let duplicateTitles = 0;
let duplicateDescriptions = 0;
let invalidH1Pages = 0;
let legacyBrandLeaks = 0;
let placeholderDomainLeaks = 0;
let objectObjectLeaks = 0;
let stubTextLeaks = 0;

function routeFromDistHtml(fullPath: string): string {
  const rel = path.relative(distDir, fullPath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'/index.html'.length);
  return '/' + rel;
}

function scanDir(dir: string) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDir(fullPath);
    } else if (/\.(html|js|css|xml|txt|json|csv|svg)$/i.test(entry.name)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (/calcuniverse/i.test(content)) {
        legacyBrandLeaks++;
        console.error(`Legacy brand string found in: ${fullPath}`);
      }
      if (/numeriq\.example/i.test(content)) {
        placeholderDomainLeaks++;
        console.error(`Placeholder numeriq.example string found in: ${fullPath}`);
      }
      if (entry.name.endsWith('.html')) {
        const route = routeFromDistHtml(fullPath);
        if (route.startsWith('/google')) continue;

        if (content.includes('[object Object]')) {
          objectObjectLeaks++;
          console.error(`[object Object] found in: ${fullPath}`);
        }
        if (content.includes('Interactive workspace ready.')) {
          stubTextLeaks++;
          console.error(`Stub placeholder text found in: ${fullPath}`);
        }
        const canonicalMatch = content.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
        if (canonicalMatch?.[1]) {
          const canUrl = canonicalMatch[1];
          if (canonicalSet.has(canUrl)) {
            duplicateCanonicals++;
            console.error(`Duplicate canonical found: ${canUrl} in ${fullPath}`);
          } else {
            canonicalSet.add(canUrl);
          }
        }
        const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
        if (titleMatch?.[1]) {
          const title = titleMatch[1];
          if (titleSet.has(title)) {
            duplicateTitles++;
            console.error(`Duplicate title found: "${title}" in ${fullPath}`);
          } else {
            titleSet.add(title);
          }
        }
        const descMatch = content.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
        if (descMatch?.[1]) {
          const desc = descMatch[1];
          if (descSet.has(desc)) {
            duplicateDescriptions++;
            console.error(`Duplicate description found in ${fullPath}`);
          } else {
            descSet.add(desc);
          }
        }
        const h1Count = (content.match(/<h1[\s>]/gi) || []).length;
        if (h1Count !== 1) {
          invalidH1Pages++;
          console.error(`Expected 1 <h1>, found ${h1Count} in ${fullPath}`);
        }
        const hrefSet = new Set<string>();
        for (const m of content.matchAll(/<a\s+[^>]*href="([^"]+)"/gi)) {
          const href = m[1].trim();
          if (href.startsWith('/') && !href.startsWith('//')) {
            const clean = href.split('#')[0].split('?')[0].replace(/\/$/, '') || '/';
            hrefSet.add(clean);
          }
        }
        routeLinks.set(route, hrefSet);
      }
    }
  }
}

scanDir(distDir);

const expectedSitemapCount = 11 + indexableCategories.length + indexableCalcs.length + publishedPosts.length;
assert(duplicateCanonicals === 0, `0 duplicate canonical URLs found across ${canonicalSet.size} indexable HTML files`);
assert(duplicateTitles === 0, `0 duplicate titles found across ${titleSet.size} HTML files`);
assert(duplicateDescriptions === 0, `0 duplicate meta descriptions found across ${descSet.size} HTML files`);
assert(invalidH1Pages === 0, `Every single one of ${routeLinks.size} HTML files contains strictly 1 <h1> heading`);
assert(canonicalSet.size === expectedSitemapCount, `Total unique canonical URLs match exact ${expectedSitemapCount} sitemap URLs (found ${canonicalSet.size})`);
assert(legacyBrandLeaks === 0, `0 occurrences of legacy CalcUniverse branding across dist/`);
assert(placeholderDomainLeaks === 0, `0 occurrences of placeholder numeriq.example across dist/`);
assert(objectObjectLeaks === 0, `0 occurrences of [object Object] across all HTML files in dist/`);
assert(stubTextLeaks === 0, `0 occurrences of "Interactive workspace ready." stub text across dist/`);

let brokenInternalLinks = 0;
for (const [route, links] of routeLinks) {
  for (const target of links) {
    if (
      !routeLinks.has(target) &&
      !fs.existsSync(path.resolve(distDir, target.replace(/^\/+/, '')))
    ) {
      brokenInternalLinks++;
      console.error(`Broken internal link from ${route} -> ${target}`);
    }
  }
}
assert(brokenInternalLinks === 0, `0 broken internal <a href> links across all ${routeLinks.size} HTML pages`);

const visited = new Set<string>(['/']);
const bfsQueue: string[] = ['/'];
while (bfsQueue.length > 0) {
  const cur = bfsQueue.shift()!;
  for (const nxt of routeLinks.get(cur) || []) {
    if (routeLinks.has(nxt) && !visited.has(nxt)) {
      visited.add(nxt);
      bfsQueue.push(nxt);
    }
  }
}
const indexableRoutePaths = new Set(
  [...canonicalSet].map((url) => {
    const pathname = new URL(url).pathname.replace(/\/$/, '');
    return pathname || '/';
  })
);
const orphanIndexableRoutes = [...indexableRoutePaths].filter((route) => !visited.has(route));
assert(
  orphanIndexableRoutes.length === 0,
  `0 orphan indexable pages — all ${indexableRoutePaths.size} canonical routes reachable via internal HTML links from / (sample: ${orphanIndexableRoutes.slice(0, 5).join(', ') || 'none'})`
);

const nonIndexableCalculatorPaths = new Set(
  allCalcs
    .filter((calc: any) => !isIndexableCalculator(calc.slug, calc.category_slug))
    .map((calc: any) => `/calculator/${calc.slug}`)
);
const linksToNonIndexableCalculators: Array<{ from: string; to: string }> = [];
for (const route of indexableRoutePaths) {
  for (const target of routeLinks.get(route) || []) {
    if (nonIndexableCalculatorPaths.has(target)) {
      linksToNonIndexableCalculators.push({ from: route, to: target });
    }
  }
}
assert(
  linksToNonIndexableCalculators.length === 0,
  `0 internal links from indexable pages to held or unfinished calculators (found ${linksToNonIndexableCalculators.length})`,
  linksToNonIndexableCalculators.slice(0, 20)
);

// ----------------------------------------------------
// TEST 5: Sitemap Synchronization (dist/sitemap.xml + shards)
// ----------------------------------------------------
console.log('\n🗺️  5. Sitemap URL Coverage (dist/sitemap.xml)');
const distSitemapPath = path.resolve(distDir, 'sitemap.xml');
assert(fs.existsSync(distSitemapPath), 'dist/sitemap.xml exists');
const sitemapContent = fs.existsSync(distSitemapPath) ? fs.readFileSync(distSitemapPath, 'utf8') : '';
let sitemapUrls: string[] = [];
if (sitemapContent.includes('<sitemapindex')) {
  const shardLocs = (sitemapContent.match(/<loc>[^<]+<\/loc>/g) || []).map((m) => m.replace(/<\/?loc>/g, ''));
  for (const shardLoc of shardLocs) {
    const shardRel = shardLoc.replace(baseUrl, '').replace(/^\/+/, '');
    const shardPath = path.resolve(distDir, shardRel);
    if (fs.existsSync(shardPath)) {
      const shardXml = fs.readFileSync(shardPath, 'utf8');
      const locs = (shardXml.match(/<loc>[^<]+<\/loc>/g) || []).map((m) => m.replace(/<\/?loc>/g, ''));
      sitemapUrls.push(...locs);
    } else {
      console.error(`Missing sitemap shard file: ${shardPath}`);
    }
  }
} else {
  sitemapUrls = (sitemapContent.match(/<loc>[^<]+<\/loc>/g) || []).map((m) => m.replace(/<\/?loc>/g, ''));
}
assert(sitemapUrls.length === expectedSitemapCount, `Sitemap contains exact ${expectedSitemapCount} URLs (found ${sitemapUrls.length})`);

let missingSitemapUrls = 0;
for (const url of sitemapUrls) {
  if (!canonicalSet.has(url)) {
    missingSitemapUrls++;
    console.error(`Sitemap URL missing from prerendered canonicals: ${url}`);
  }
}
assert(missingSitemapUrls === 0, `All ${expectedSitemapCount} sitemap URLs match prerendered canonical HTML pages 1-to-1 (missing: ${missingSitemapUrls})`);

const indexHtmlSrc = fs.readFileSync(path.resolve(rootDir, 'index.html'), 'utf8');
const seoHeadSrc = fs.readFileSync(path.resolve(rootDir, 'src/components/seo/SEOHead.tsx'), 'utf8');
const distHomeHtml = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf8');
assert(indexHtmlSrc.includes('rel="sitemap"') && indexHtmlSrc.includes('/sitemap.xml'), 'index.html head links to /sitemap.xml');
assert(seoHeadSrc.includes("setAttribute('rel', 'sitemap')") && seoHeadSrc.includes('/sitemap.xml'), 'SEOHead.tsx dynamically sets sitemap link in head');
assert(distHomeHtml.includes(`rel="sitemap"`) && distHomeHtml.includes(`${baseUrl}/sitemap.xml`), 'Prerendered dist/index.html head links to canonical sitemap.xml');

// ----------------------------------------------------
// TEST 6: ads.txt & robots.txt Check (dist/)
// ----------------------------------------------------
console.log('\n🛡️  6. ads.txt & robots.txt Compliance (dist/)');
const adsTxt = fs.readFileSync(path.resolve(distDir, 'ads.txt'), 'utf8');
const robotsTxt = fs.readFileSync(path.resolve(distDir, 'robots.txt'), 'utf8');
assert(!adsTxt.includes('pub-') && adsTxt.includes('Numeriq'), 'dist/ads.txt rebranded to Numeriq with no fabricated publisher ID');
assert(robotsTxt.includes('Numeriq') && robotsTxt.includes(`Sitemap: ${baseUrl}/sitemap.xml`), 'dist/robots.txt includes Sitemap directive matching SITE_URL');

// ----------------------------------------------------
// TEST 7: Internal Semantic Linking
// ----------------------------------------------------
console.log('\n🔗 7. Semantic Internal Linking Audit');
const navbarSrc = fs.readFileSync(path.resolve(rootDir, 'src/components/layout/Navbar.tsx'), 'utf8');
assert(navbarSrc.includes('Numeriq') && navbarSrc.includes('href="/calculators"'), 'Navbar displays Numeriq and links to /calculators');
assert(navbarSrc.includes('href="/categories"') && navbarSrc.includes('href="/blog"'), 'Navbar links to /categories and /blog');

const footerSrc = fs.readFileSync(path.resolve(rootDir, 'src/components/layout/Footer.tsx'), 'utf8');
assert(footerSrc.includes('Numeriq') && footerSrc.includes('calcCategories.map') && footerSrc.includes('href={`/category/${cat.slug}`}'), 'Footer displays Numeriq and dynamically links to completed categories');
assert(footerSrc.includes('href="/calculator/scientific-calculator"'), 'Footer links to scientific-calculator');

const heroSrc = fs.readFileSync(path.resolve(rootDir, 'src/components/home/HeroSection.tsx'), 'utf8');
assert(heroSrc.includes('TOTAL_CALCULATORS') && heroSrc.includes('TOTAL_CATEGORIES') && !heroSrc.includes('470'), 'HeroSection uses current indexable catalog totals without outdated hard-coded counts');
assert(heroSrc.includes('Browser-Based Calculations') && !heroSrc.includes('Client-Side Precision'), 'HeroSection describes browser execution without implying perfect mathematical precision');

const launchSrc = fs.readFileSync(path.resolve(rootDir, 'scripts/launch.ts'), 'utf8');
assert(
  launchSrc.includes('allCalculatorsData.filter(') &&
    launchSrc.includes('COMPLETED_CATEGORY_SLUGS.has(calc.category_slug)') &&
    launchSrc.includes('!activeHoldSet.has(calc.slug)') &&
    !/890\s*-\s*activeHoldSlugs\.length/.test(launchSrc),
  'Launch pipeline derives sitemap calculator count from the active catalog and hold rules'
);

console.log('\n====================================================');
console.log(`TOTAL TESTS: ${passCount + failCount}`);
console.log(`PASSED: ${passCount}`);
console.log(`FAILED: ${failCount}`);
console.log('====================================================');

if (failCount > 0) {
  process.exit(1);
} else {
  console.log('🎉 ALL NUMERIQ INFRASTRUCTURE & SEO CHECKS PASSED WITH 100% SUCCESS!');
}

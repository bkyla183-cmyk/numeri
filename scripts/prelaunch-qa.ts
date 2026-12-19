import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  auditCalculatorSpec,
  loadCalculatorEditorialAsync,
  loadCalculatorFaqsAsync,
  loadCalculatorSpecAsync,
} from '../src/engine/index.ts';
import { bespokeEditorials } from '../src/data/calculatorEditorial.ts';
import { getCalculatorSpec } from '../src/data/calculatorRegistry/index.ts';
import { getRelatedCalculatorForPost, getRelatedPostsForCalculator } from '../src/data/index.ts';
import type { ExpansionMilestoneStatus } from '../src/engine/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

interface CalcRecord {
  slug: string;
  name: string;
  category_slug: string;
  formula?: string;
}

interface CategoryRecord {
  slug: string;
  name: string;
  calculator_count?: number;
}

interface PostRecord {
  slug: string;
  title: string;
  published?: boolean | string;
}

let passed = 0;
let failed = 0;

function check(ok: boolean, label: string, detail?: unknown) {
  if (ok) {
    passed++;
    console.log(`  ✅ PASS: ${label}`);
  } else {
    failed++;
    console.error(`  ❌ FAIL: ${label}`, detail ?? '');
  }
}

function collectFiles(dir: string, exts: Set<string>, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, exts, out);
    } else if (exts.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

async function main() {
  console.log('====================================================');
  console.log('🚀 NUMERIQ PRE-LAUNCH QA & 1,000-CALCULATOR READINESS');
  console.log('====================================================\n');

  const allCalcs: CalcRecord[] = JSON.parse(
    fs.readFileSync(path.resolve(rootDir, 'src/data/allCalculatorsData.json'), 'utf8')
  );
  const allCategories: CategoryRecord[] = JSON.parse(
    fs.readFileSync(path.resolve(rootDir, 'src/data/calcCategoriesData.json'), 'utf8')
  );
  const allPosts: PostRecord[] = JSON.parse(
    fs.readFileSync(path.resolve(rootDir, 'src/data/postsData.json'), 'utf8')
  );

  // 1. Category counts consistency check
  const categoryActualCounts = new Map<string, number>();
  for (const c of allCalcs) {
    categoryActualCounts.set(c.category_slug, (categoryActualCounts.get(c.category_slug) ?? 0) + 1);
  }
  const staleCategoryCounts = allCategories
    .filter((cat) => (categoryActualCounts.get(cat.slug) ?? 0) !== cat.calculator_count)
    .map((cat) => `${cat.slug}(declared=${cat.calculator_count},actual=${categoryActualCounts.get(cat.slug) ?? 0})`);
  check(
    staleCategoryCounts.length === 0,
    `All ${allCategories.length} categories declare accurate calculator_count totals`,
    staleCategoryCounts
  );

  // 2. Central Engine Audit & Sharded Async Loader Parity across ALL calculators
  const engineFailures: string[] = [];
  const asyncSpecMisses: string[] = [];
  const asyncEditorialMisses: string[] = [];
  const asyncFaqMisses: string[] = [];

  for (const calc of allCalcs) {
    const syncSpec = getCalculatorSpec(calc.slug);
    const asyncSpec = await loadCalculatorSpecAsync(calc.slug, calc.category_slug);

    if (!asyncSpec || !syncSpec || asyncSpec.slug !== syncSpec.slug) {
      asyncSpecMisses.push(calc.slug);
    } else {
      const report = auditCalculatorSpec(asyncSpec);
      if (!report.valid) {
        engineFailures.push(`${calc.slug}: ${report.issues.join('; ')}`);
      }
    }

    const asyncEd = await loadCalculatorEditorialAsync(
      calc.slug,
      calc.name,
      calc.category_slug,
      calc.formula
    );
    const syncEd = bespokeEditorials[calc.slug];
    if (!syncEd || asyncEd.whatIs !== syncEd.whatIs || !asyncEd.eeat) {
      asyncEditorialMisses.push(calc.slug);
    }

    const asyncFaqs = await loadCalculatorFaqsAsync(
      calc.slug,
      calc.name,
      calc.category_slug,
      calc.formula
    );
    if (!Array.isArray(asyncFaqs) || asyncFaqs.length < 2) {
      asyncFaqMisses.push(calc.slug);
    }
  }

  check(
    asyncSpecMisses.length === 0,
    `Sharded loader resolves all ${allCalcs.length}/${allCalcs.length} calculator specs with sync parity`,
    asyncSpecMisses
  );
  check(
    engineFailures.length === 0,
    `Central engine auditCalculatorSpec passes ${allCalcs.length}/${allCalcs.length} calculators`,
    engineFailures
  );
  check(
    asyncEditorialMisses.length === 0,
    `Sharded loader resolves bespoke E-E-A-T editorials for ${allCalcs.length}/${allCalcs.length} calculators`,
    asyncEditorialMisses
  );
  check(
    asyncFaqMisses.length === 0,
    `Sharded loader resolves >=2 FAQs for ${allCalcs.length}/${allCalcs.length} calculators`,
    asyncFaqMisses
  );

  // Textile fabric-weight conversion is non-clinical and must have an explicit numeric regression.
  const fabricWeightSpec = getCalculatorSpec('fabric-weight-gsm-oz-yd2-momme-converter');
  const fabricOzYd2ToGsm = fabricWeightSpec?.calculate({ amount: 12, from: 'ozyd2', to: 'gsm' });
  const fabricMommeToGsm = fabricWeightSpec?.calculate({ amount: 12, from: 'momme', to: 'gsm' });
  check(
    Boolean(fabricOzYd2ToGsm) && Math.abs(Number(fabricOzYd2ToGsm?.primaryValue) - 406.869) < 1e-9,
    'Fabric weight: 12 oz/yd² converts to 406.869 GSM'
  );
  check(
    Boolean(fabricMommeToGsm) && Math.abs(Number(fabricMommeToGsm?.primaryValue) - 52.08) < 1e-9,
    'Silk weight: 12 momme converts to 52.08 GSM'
  );

  // 3. Knowledge Hub bidirectional link parity via getRelatedPostsForCalculator & getRelatedCalculatorForPost
  const brokenGuideRefs = allCalcs
    .filter((c) => getRelatedPostsForCalculator(c.slug).length === 0)
    .map((c) => c.slug);
  const brokenPostRefs = allPosts
    .filter((post) => !getRelatedCalculatorForPost(post.slug))
    .map((post) => post.slug);
  check(
    brokenGuideRefs.length === 0,
    `All ${allCalcs.length} calculators resolve >=1 valid Knowledge Hub guide via getRelatedPostsForCalculator`,
    brokenGuideRefs
  );
  check(
    brokenPostRefs.length === 0,
    `All ${allPosts.length} Knowledge Hub guides resolve a valid calculator via getRelatedCalculatorForPost`,
    brokenPostRefs
  );

  // 4. Pre-launch non-deployment & clean brand checks
  const robotsTxt = fs.readFileSync(path.resolve(rootDir, 'public/robots.txt'), 'utf8');
  const adsTxt = fs.readFileSync(path.resolve(rootDir, 'public/ads.txt'), 'utf8');
  const hasRealPublisherLine = /^google\.com,\s*pub-\d+/m.test(adsTxt);
  check(
    robotsTxt.includes('User-agent: *') && robotsTxt.includes('Allow: /'),
    'public/robots.txt is present and crawler-friendly'
  );
  check(
    !hasRealPublisherLine,
    'public/ads.txt remains free of premature production AdSense publisher records'
  );

  const srcFiles = collectFiles(path.resolve(rootDir, 'src'), new Set(['.ts', '.tsx', '.css', '.json']));
  const leakedDomainFiles: string[] = [];
  for (const file of srcFiles) {
    const content = fs.readFileSync(file, 'utf8');
    if (/calcuniverse|numeriq\.example/i.test(content)) {
      leakedDomainFiles.push(path.relative(rootDir, file));
    }
  }
  check(
    leakedDomainFiles.length === 0,
    '0 legacy calcuniverse or numeriq.example domain leaks across src/',
    leakedDomainFiles
  );

  const publicSitemapPath = path.resolve(rootDir, 'public/sitemap.xml');
  const publicSitemap = fs.existsSync(publicSitemapPath)
    ? fs.readFileSync(publicSitemapPath, 'utf8')
    : '';
  const hasUnapprovedDomainInSitemap = /https?:\/\//i.test(
    publicSitemap.replace(/https?:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9/gi, '')
  );
  check(
    !hasUnapprovedDomainInSitemap || Boolean(process.env.SITE_URL || process.env.VITE_SITE_URL),
    'Pre-launch public/sitemap.xml contains zero fabricated production domain URLs while SITE_URL is unset'
  );

  // 5. Category breakdown & agreed 1,000-calculator target
  console.log('\n📊 CURRENT CATEGORY INVENTORY:');
  for (const cat of allCategories) {
    const count = categoryActualCounts.get(cat.slug) ?? 0;
    console.log(`   • ${cat.name.padEnd(28)} (${cat.slug.padEnd(22)}): ${count}`);
  }

  const milestones: ExpansionMilestoneStatus[] = [
    { targetTotal: 500, label: 'Baseline Audit & Architecture Sharding', currentCount: allCalcs.length, completed: allCalcs.length >= 500, progressPct: Math.min(100, Math.round((allCalcs.length / 500) * 100)) },
    { targetTotal: 1000, label: 'Agreed Launch Target (Verified Calculator Catalog)', currentCount: allCalcs.length, completed: allCalcs.length >= 1000, progressPct: allCalcs.length >= 1000 ? 100 : Math.floor((allCalcs.length / 1000) * 100) },
  ];

  console.log('\n🧭 EXPANSION MILESTONE STATUS (NO DOMAIN / NO PUBLIC LAUNCH):');
  for (const m of milestones) {
    const status = m.completed ? 'COMPLETE' : `${m.currentCount}/${m.targetTotal} (${m.progressPct}%)`;
    console.log(`   • ${String(m.targetTotal).padStart(4)} — ${m.label.padEnd(44)} [${status}]`);
  }

  console.log('\n====================================================');
  console.log(`PRE-LAUNCH QA SUMMARY: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
  console.log('====================================================');
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error('❌ Pre-launch QA failed with fatal error:', err);
  process.exit(1);
});

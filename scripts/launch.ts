import fs from 'fs';
import path from 'path';
import http from 'http';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import allCalculatorsData from '../src/data/allCalculatorsData.json';
import { COMPLETED_CATEGORY_SLUGS } from '../src/config/features.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

interface LaunchConfig {
  siteUrl: string;
  publisherName: string;
  publisherLocation: string;
  contactEmail: string;
  editorialEmail: string;
  privacyEmail: string;
  editorName: string;
  editorRole: string;
  adsensePublisherId?: string;
  holdSlugs?: string[];
}

const REQUIRED_FIELDS: Array<keyof LaunchConfig> = [
  'siteUrl',
  'publisherName',
  'publisherLocation',
  'contactEmail',
  'editorialEmail',
  'privacyEmail',
  'editorName',
  'editorRole',
];

const PLACEHOLDER_VALUE_RE = /your-real-domain|example\.com|PLACEHOLDER|REPLACE_ME|TODO/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ADSENSE_RE = /^pub-\d{10,20}$/;

function parseArgs() {
  const args = process.argv.slice(2);
  let configPath = path.resolve(rootDir, 'launch.config.json');
  let allowExampleDomain = false;
  let batchNum: number | null = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--config' && args[i + 1]) {
      configPath = path.resolve(args[i + 1]);
      i++;
    } else if (args[i] === '--batch' && args[i + 1]) {
      const parsed = Number(args[i + 1]);
      if (!Number.isInteger(parsed) || parsed < 0) {
        console.error(`ERROR: --batch must be a non-negative integer (got "${args[i + 1]}")`);
        process.exit(1);
      }
      batchNum = parsed;
      i++;
    } else if (args[i] === '--dry-run-allow-test-values') {
      allowExampleDomain = true;
    }
  }
  return { configPath, allowExampleDomain, batchNum };
}

function validateConfig(cfg: Partial<LaunchConfig>, allowTestValues: boolean): LaunchConfig {
  const errors: string[] = [];
  for (const field of REQUIRED_FIELDS) {
    const val = String(cfg[field] ?? '').trim();
    if (!val) {
      errors.push(`Missing required field: "${field}"`);
    } else if (!allowTestValues && PLACEHOLDER_VALUE_RE.test(val)) {
      errors.push(`Field "${field}" still looks like a placeholder: "${val}"`);
    }
  }
  if (cfg.siteUrl) {
    try {
      const u = new URL(cfg.siteUrl.trim());
      if (u.protocol !== 'https:' && u.protocol !== 'http:') {
        errors.push(`siteUrl must start with https:// (got "${cfg.siteUrl}")`);
      }
      if (!allowTestValues && u.protocol !== 'https:') {
        errors.push(`Production siteUrl must use https:// (got "${cfg.siteUrl}")`);
      }
    } catch {
      errors.push(`Invalid siteUrl: "${cfg.siteUrl}"`);
    }
  }
  for (const emailField of ['contactEmail', 'editorialEmail', 'privacyEmail'] as const) {
    const v = String(cfg[emailField] ?? '').trim();
    if (v && !EMAIL_RE.test(v)) {
      errors.push(`Invalid email format for "${emailField}": "${v}"`);
    }
  }
  const pubId = String(cfg.adsensePublisherId ?? '').trim();
  if (pubId && !ADSENSE_RE.test(pubId)) {
    errors.push(`adsensePublisherId must match pub-XXXXXXXXXXXXXXXX (got "${pubId}")`);
  }

  if (errors.length > 0) {
    console.error('LAUNCH CONFIG VALIDATION FAILED:');
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }

  return {
    siteUrl: cfg.siteUrl!.trim().replace(/\/+$/, ''),
    publisherName: cfg.publisherName!.trim(),
    publisherLocation: cfg.publisherLocation!.trim(),
    contactEmail: cfg.contactEmail!.trim(),
    editorialEmail: cfg.editorialEmail!.trim(),
    privacyEmail: cfg.privacyEmail!.trim(),
    editorName: cfg.editorName!.trim(),
    editorRole: cfg.editorRole!.trim(),
    adsensePublisherId: pubId || undefined,
    holdSlugs: Array.isArray(cfg.holdSlugs)
      ? [...new Set(cfg.holdSlugs.map((s) => String(s).trim().toLowerCase()).filter(Boolean))]
      : undefined,
  };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function runStep(label: string, cmd: string, envExtra: Record<string, string> = {}) {
  console.log(`\n▶ [${label}] ${cmd}`);
  execSync(cmd, {
    cwd: rootDir,
    stdio: 'inherit',
    env: { ...process.env, ...envExtra },
  });
}

function scanArabicChars(distDir: string): { filesChecked: number; hits: string[] } {
  const ARABIC_RE = /[\u0600-\u06FF]/;
  const exts = new Set(['.html', '.xml', '.txt', '.json']);
  const hits: string[] = [];
  let filesChecked = 0;

  const walk = (d: string) => {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (exts.has(path.extname(entry.name).toLowerCase())) {
        filesChecked++;
        const txt = fs.readFileSync(full, 'utf8');
        if (ARABIC_RE.test(txt)) {
          hits.push(path.relative(distDir, full));
        }
      }
    }
  };
  walk(distDir);
  return { filesChecked, hits };
}

function extractSitemapPaths(distDir: string): string[] {
  const sitemapIndexPath = path.join(distDir, 'sitemap.xml');
  if (!fs.existsSync(sitemapIndexPath)) {
    throw new Error('dist/sitemap.xml not found');
  }
  const xmlFiles = fs
    .readdirSync(distDir)
    .filter((f) => /^sitemap.*\.xml$/i.test(f))
    .map((f) => path.join(distDir, f));

  const urls = new Set<string>();
  for (const xf of xmlFiles) {
    const content = fs.readFileSync(xf, 'utf8');
    if (content.includes('<sitemapindex')) continue;
    for (const m of content.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const loc = m[1].trim();
      try {
        const u = new URL(loc);
        urls.add(u.pathname || '/');
      } catch {
        // ignore invalid loc
      }
    }
  }
  return [...urls].sort();
}

function runOrphanBfsCheck(distDir: string, sitemapPaths: string[]): { reachable: number; orphans: string[] } {
  const normalize = (p: string) => {
    if (!p || p === '/') return '/';
    return p.replace(/\/+$/, '');
  };
  const readHtml = (routePath: string): string | null => {
    const clean = normalize(routePath);
    const candidates =
      clean === '/'
        ? [path.join(distDir, 'index.html')]
        : [
            path.join(distDir, clean.slice(1), 'index.html'),
            path.join(distDir, `${clean.slice(1)}.html`),
          ];
    for (const c of candidates) {
      if (fs.existsSync(c)) return fs.readFileSync(c, 'utf8');
    }
    return null;
  };

  const visited = new Set<string>(['/']);
  const queue: string[] = ['/'];
  while (queue.length > 0) {
    const cur = queue.shift()!;
    const html = readHtml(cur);
    if (!html) continue;
    for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
      const target = normalize(m[1]);
      if (/\.(css|js|svg|png|jpg|jpeg|webp|woff2|ico|xml|json|txt)$/i.test(target)) continue;
      if (!visited.has(target)) {
        visited.add(target);
        queue.push(target);
      }
    }
  }

  const orphans = sitemapPaths.map(normalize).filter((p) => !visited.has(p));
  return { reachable: visited.size, orphans };
}

async function verifyStaticServer(distDir: string, sitemapPaths: string[]) {
  const server = http.createServer((req, res) => {
    const rawUrl = (req.url || '/').split('?')[0];
    const clean = rawUrl === '/' ? '/' : rawUrl.replace(/\/+$/, '');
    const fileCandidates =
      clean === '/'
        ? [path.join(distDir, 'index.html')]
        : [
            path.join(distDir, clean.slice(1), 'index.html'),
            path.join(distDir, clean.slice(1)),
          ];
    for (const f of fileCandidates) {
      if (fs.existsSync(f) && fs.statSync(f).isFile()) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        fs.createReadStream(f).pipe(res);
        return;
      }
    }
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  });

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address() as { port: number };
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  const fetchWithUA = (routePath: string, ua: string): Promise<{ status: number; body: string }> =>
    new Promise((resolve, reject) => {
      http
        .get(`${baseUrl}${routePath}`, { headers: { 'User-Agent': ua } }, (res) => {
          const chunks: Buffer[] = [];
          res.on('data', (c) => chunks.push(c));
          res.on('end', () =>
            resolve({ status: res.statusCode || 0, body: Buffer.concat(chunks).toString('utf8') })
          );
        })
        .on('error', reject);
    });

  try {
    // 1. HTTP 200 check for every sitemap URL (in batches of 40)
    const non200: Array<{ path: string; status: number }> = [];
    for (let i = 0; i < sitemapPaths.length; i += 40) {
      const batch = sitemapPaths.slice(i, i + 40);
      const results = await Promise.all(
        batch.map(async (p) => {
          const r = await fetchWithUA(p, 'Mozilla/5.0');
          return { path: p, status: r.status };
        })
      );
      for (const r of results) {
        if (r.status !== 200) non200.push(r);
      }
    }
    if (non200.length > 0) {
      throw new Error(`HTTP non-200 sitemap URLs (${non200.length}): ${JSON.stringify(non200.slice(0, 10))}`);
    }
    console.log(`✅ HTTP 200 verified for all ${sitemapPaths.length} sitemap URLs.`);

    // 2. Raw-HTML identity check (Browser vs Googlebot vs Mediapartners-Google)
    const sampleRoutes = [
      '/',
      '/finance',
      '/calculator/mortgage-calculator',
      '/calculator/income-tax-calculator',
      '/calculator/bmi-calculator',
      '/about',
      '/contact',
    ];
    const uas = [
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36',
      'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
      'Mediapartners-Google',
    ];
    for (const r of sampleRoutes) {
      const bodies = await Promise.all(uas.map((ua) => fetchWithUA(r, ua)));
      if (bodies[0].body !== bodies[1].body || bodies[0].body !== bodies[2].body) {
        throw new Error(`Raw-HTML cloaking/mismatch detected on route ${r}`);
      }
    }
    console.log(
      `✅ Raw-HTML identity verified (Browser === Googlebot === Mediapartners-Google) across ${sampleRoutes.length} routes.`
    );
  } finally {
    server.close();
  }
}

async function main() {
  const { configPath, allowExampleDomain, batchNum } = parseArgs();
  if (!fs.existsSync(configPath)) {
    console.error(`ERROR: Launch config not found at ${configPath}`);
    console.error('Copy launch.config.example.json to launch.config.json and fill in real values.');
    process.exit(1);
  }

  const raw = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const cfg = validateConfig(raw, allowExampleDomain);
  console.log(`✅ Launch config validated for ${cfg.siteUrl} (${cfg.publisherName})`);

  const replacements: Array<[string, string]> = [
    ['[PUBLISHER_NAME_PLACEHOLDER]', escapeHtml(cfg.publisherName)],
    ['[PUBLISHER_LOCATION_PLACEHOLDER]', escapeHtml(cfg.publisherLocation)],
    ['[CONTACT_EMAIL_PLACEHOLDER]', escapeHtml(cfg.contactEmail)],
    ['[EDITORIAL_EMAIL_PLACEHOLDER]', escapeHtml(cfg.editorialEmail)],
    ['[PRIVACY_EMAIL_PLACEHOLDER]', escapeHtml(cfg.privacyEmail)],
    ['[EDITOR_NAME_AND_ROLE_PLACEHOLDER]', escapeHtml(`${cfg.editorName}, ${cfg.editorRole}`)],
    ['[FINANCE_REVIEWER_NAME_AND_CREDENTIALS_PLACEHOLDER]', ''],
    ['[HEALTH_REVIEWER_NAME_AND_CREDENTIALS_PLACEHOLDER]', ''],
  ];

  const targetFiles = [
    'src/components/legal/AboutEditorial.tsx',
    'src/components/legal/EditorialPolicy.tsx',
    'src/components/legal/PrivacyPolicy.tsx',
    'src/components/legal/ContactUs.tsx',
    'scripts/prerender.ts',
  ].map((f) => path.resolve(rootDir, f));

  let totalReplaced = 0;
  for (const file of targetFiles) {
    let txt = fs.readFileSync(file, 'utf8');
    let fileReplaced = 0;
    for (const [token, val] of replacements) {
      if (txt.includes(token)) {
        const parts = txt.split(token);
        fileReplaced += parts.length - 1;
        txt = parts.join(val);
      }
    }
    if (fileReplaced > 0) {
      fs.writeFileSync(file, txt);
      totalReplaced += fileReplaced;
      console.log(`  • Replaced ${fileReplaced} placeholder(s) in ${path.relative(rootDir, file)}`);
    }
  }
  console.log(`✅ Total placeholders replaced: ${totalReplaced}`);

  const adsTxtPath = path.resolve(rootDir, 'public/ads.txt');
  if (cfg.adsensePublisherId) {
    fs.writeFileSync(
      adsTxtPath,
      `google.com, ${cfg.adsensePublisherId}, DIRECT, f08c47fec0942fa0\n`
    );
    console.log(`✅ Wrote public/ads.txt for ${cfg.adsensePublisherId}`);
  } else {
    if (fs.existsSync(adsTxtPath)) fs.unlinkSync(adsTxtPath);
    console.log('ℹ️  No adsensePublisherId provided — public/ads.txt not written.');
  }

  const holdSlugsPath = path.resolve(rootDir, 'src/config/holdSlugs.json');
  let activeHoldSlugs: string[] = [];
  if (cfg.holdSlugs !== undefined) {
    fs.writeFileSync(holdSlugsPath, JSON.stringify(cfg.holdSlugs, null, 2) + '\n');
    activeHoldSlugs = cfg.holdSlugs;
    console.log(`✅ Wrote src/config/holdSlugs.json (${activeHoldSlugs.length} held slug(s)).`);
  } else if (fs.existsSync(holdSlugsPath)) {
    activeHoldSlugs = JSON.parse(fs.readFileSync(holdSlugsPath, 'utf8')).map((s: string) =>
      String(s).trim().toLowerCase()
    );
    console.log(`ℹ️  Using existing src/config/holdSlugs.json (${activeHoldSlugs.length} held slug(s)).`);
  }

  const launchSetPath = path.resolve(rootDir, 'src/config/launchIndexSet.json');
  if (fs.existsSync(launchSetPath)) {
    const lt = JSON.parse(fs.readFileSync(launchSetPath, 'utf8'));
    if (batchNum !== null) {
      const totalBatches = Array.isArray(lt.releaseBatches) ? lt.releaseBatches.length : 0;
      lt.activeBatch = Math.min(batchNum, totalBatches);
      lt.enabled = true;
      fs.writeFileSync(launchSetPath, JSON.stringify(lt, null, 2) + '\n');
      console.log(`✅ Opened launch tier through batch ${lt.activeBatch} of ${totalBatches}.`);
    } else if (lt.enabled) {
      const openCount =
        (lt.launchIndexSet?.length || 0) +
        (lt.releaseBatches || []).slice(0, lt.activeBatch || 0).flat().length;
      console.log(`ℹ️  Launch tier enabled: ${openCount} allowlisted slug(s) (activeBatch=${lt.activeBatch || 0}).`);
    }
    if (lt.enabled) {
      const ledgerPath = path.resolve(rootDir, 'src/data/editorial/faqOriginLedger.json');
      if (!fs.existsSync(ledgerPath)) {
        console.error('ERROR: Missing src/data/editorial/faqOriginLedger.json required to validate launchIndexSet.');
        process.exit(1);
      }
      const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf8'));
      const openSlugs: string[] = [
        ...(lt.launchIndexSet || []),
        ...((lt.releaseBatches || []).slice(0, lt.activeBatch || 0).flat()),
      ];
      const bad = openSlugs.filter((s) => {
        const st = ledger.entries?.[s]?.gateStatus;
        return st !== 'hand-written' && st !== 'plain-generated-passed';
      });
      if (bad.length > 0) {
        console.error(`ERROR: ${bad.length} launchIndexSet slug(s) failed J4 FAQ origin gate (must be hand-written or plain-generated-passed): ${bad.slice(0, 10).join(', ')}`);
        process.exit(1);
      }
      const badFormula = openSlugs.filter((s) => ledger.entries?.[s]?.formulaAudit !== 'pass');
      if (badFormula.length > 0) {
        console.error(`ERROR: ${badFormula.length} launchIndexSet slug(s) failed K1 formulaAudit gate (must be formulaAudit = pass): ${badFormula.slice(0, 10).join(', ')}`);
        process.exit(1);
      }
      console.log(`✅ J4 FAQ origin + K1 formulaAudit gates passed for all ${openSlugs.length} launchIndexSet slug(s).`);
    }
  }

  // Run full production build (includes require-site-url, content-integrity, reference-relevance,
  // claim-words --strict, catalog splits, search index, sitemap, vite build, prerender --strict, check-no-placeholders)
  runStep('build:production', 'npm run build:production', {
    SITE_URL: cfg.siteUrl,
    VITE_SITE_URL: cfg.siteUrl,
    PRODUCTION_BUILD: '1',
  });

  const distDir = path.resolve(rootDir, 'dist');

  // Arabic character check across dist/
  const arabic = scanArabicChars(distDir);
  if (arabic.hits.length > 0) {
    console.error(`❌ Arabic characters detected in ${arabic.hits.length} dist/ files:`, arabic.hits.slice(0, 10));
    process.exit(1);
  }
  console.log(`✅ Arabic char scan passed: 0 matches across ${arabic.filesChecked} dist/ files.`);

  // Sitemap URL count + Hold-slug isolation check + Orphan BFS check
  const sitemapPaths = extractSitemapPaths(distDir);
  const calcUrls = sitemapPaths.filter((p) => p.startsWith('/calculator/'));
  const activeHoldSet = new Set(activeHoldSlugs);
  const expectedCalcCount = allCalculatorsData.filter(
    (calc) => COMPLETED_CATEGORY_SLUGS.has(calc.category_slug) && !activeHoldSet.has(calc.slug)
  ).length;
  console.log(`✅ Sitemap URLs: ${sitemapPaths.length} total (${calcUrls.length} indexable calculators, ${activeHoldSlugs.length} held).`);
  if (calcUrls.length !== expectedCalcCount) {
    console.error(`❌ Expected ${expectedCalcCount} indexable calculators in sitemap, got ${calcUrls.length}`);
    process.exit(1);
  }

  if (activeHoldSlugs.length > 0) {
    const sitemapSet = new Set(sitemapPaths);
    const leakedInSitemap = activeHoldSlugs.filter((s) => sitemapSet.has(`/calculator/${s}`));
    if (leakedInSitemap.length > 0) {
      console.error('❌ Held slug(s) leaked into sitemap:', leakedInSitemap);
      process.exit(1);
    }
    const missingNoindex: string[] = [];
    for (const s of activeHoldSlugs) {
      const f = path.join(distDir, 'calculator', s, 'index.html');
      const html = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
      if (!/content="noindex,\s*nofollow"/i.test(html)) {
        missingNoindex.push(s);
      }
    }
    if (missingNoindex.length > 0) {
      console.error('❌ Held page(s) missing meta noindex, nofollow:', missingNoindex);
      process.exit(1);
    }
    const heldHrefRe = new RegExp(
      `href="/calculator/(${activeHoldSlugs.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?:"|/|\\?|#)`,
      'i'
    );
    const leakingPages: string[] = [];
    for (const sp of sitemapPaths) {
      const f = sp === '/' ? path.join(distDir, 'index.html') : path.join(distDir, sp.slice(1), 'index.html');
      if (fs.existsSync(f) && heldHrefRe.test(fs.readFileSync(f, 'utf8'))) {
        leakingPages.push(sp);
      }
    }
    if (leakingPages.length > 0) {
      console.error(`❌ ${leakingPages.length} indexable page(s) link to held slug(s):`, leakingPages.slice(0, 10));
      process.exit(1);
    }
    console.log(
      `✅ Hold-slug isolation verified: all ${activeHoldSlugs.length} held pages are noindex+nofollow, excluded from sitemap, and have 0 inbound links from indexable pages.`
    );
  }

  const bfs = runOrphanBfsCheck(distDir, sitemapPaths);
  if (bfs.orphans.length > 0) {
    console.error(`❌ Orphan sitemap URLs unreachable from / (${bfs.orphans.length}):`, bfs.orphans.slice(0, 15));
    process.exit(1);
  }
  console.log(`✅ Orphan/BFS check passed: 0 orphans (${bfs.reachable} routes reachable from /).`);

  // HTTP 200 on every sitemap URL + raw-HTML identity check
  await verifyStaticServer(distDir, sitemapPaths);

  console.log('\n🎉 LAUNCH PIPELINE PASSED ALL GATES — dist/ is ready to deploy.');
}

main().catch((err) => {
  console.error('❌ LAUNCH FAILED:', err instanceof Error ? err.message : err);
  process.exit(1);
});

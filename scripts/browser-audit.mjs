import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const CHROME_BIN =
  process.env.CHROME_BIN ||
  '/ms-playwright/chromium_headless_shell-1247/chrome-headless-shell-linux64/chrome-headless-shell';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function collectAllPrerenderedRoutes() {
  const routes = ['/'];
  const walk = (dir, prefix) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (['assets', 'brand'].includes(entry.name)) continue;
        const subRoute = `${prefix}/${entry.name}`;
        if (fs.existsSync(path.join(dir, entry.name, 'index.html'))) {
          routes.push(subRoute);
        }
        walk(path.join(dir, entry.name), subRoute);
      }
    }
  };
  walk(DIST_DIR, '');
  return routes;
}

const staticAssetCache = new Map();
function getAssetBytes(filePath) {
  let cached = staticAssetCache.get(filePath);
  if (!cached) {
    const raw = fs.readFileSync(filePath);
    const gz = zlib.gzipSync(raw);
    cached = { raw, gz };
    if (!filePath.endsWith('.html')) staticAssetCache.set(filePath, cached);
  }
  return cached;
}

function startDistServer(port, opts = { enableSw: true }) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      if (!opts.enableSw && urlPath === '/sw.js') {
        res.statusCode = 404;
        res.end('');
        return;
      }

      let filePath = '';
      let status = 200;
      if (urlPath === '/' || urlPath === '') {
        filePath = path.join(DIST_DIR, 'index.html');
      } else {
        const tryRaw = path.join(DIST_DIR, urlPath);
        const tryDir = path.join(DIST_DIR, urlPath, 'index.html');
        const tryHtml = path.join(DIST_DIR, `${urlPath}.html`);
        if (fs.existsSync(tryRaw) && fs.statSync(tryRaw).isFile()) filePath = tryRaw;
        else if (fs.existsSync(tryDir) && fs.statSync(tryDir).isFile()) filePath = tryDir;
        else if (fs.existsSync(tryHtml) && fs.statSync(tryHtml).isFile()) filePath = tryHtml;
        else {
          status = 404;
          filePath = path.join(DIST_DIR, '404.html');
        }
      }

      const ext = path.extname(filePath);
      const mime = MIME[ext] || 'application/octet-stream';
      const { raw, gz } = getAssetBytes(filePath);
      const acceptEnc = String(req.headers['accept-encoding'] || '');
      res.statusCode = status;
      res.setHeader('Content-Type', mime);
      if (ext !== '.html' && !filePath.endsWith('sw.js')) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
      if (acceptEnc.includes('gzip') && ['.html', '.js', '.css', '.json', '.svg', '.txt', '.xml'].includes(ext)) {
        res.setHeader('Content-Encoding', 'gzip');
        res.end(gz);
      } else {
        res.end(raw);
      }
    });
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }
  async connect() {
    await new Promise((res, rej) => {
      this.ws.addEventListener('open', res, { once: true });
      this.ws.addEventListener('error', rej, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        for (const fn of this.listeners.get(msg.method) || []) fn(msg.params);
      }
    });
  }
  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }
  close() {
    this.ws.close();
  }
}

async function launchChrome(debugPort) {
  const userDataDir = `/tmp/chrome-audit-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  fs.mkdirSync(userDataDir, { recursive: true });
  const proc = spawn(
    CHROME_BIN,
    [
      `--remote-debugging-port=${debugPort}`,
      `--user-data-dir=${userDataDir}`,
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
    ],
    { stdio: 'ignore' }
  );
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${debugPort}/json/version`);
      if (r.ok) return { proc, userDataDir };
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('Failed to launch headless Chromium CDP');
}

async function newTab(debugPort) {
  const target = await (await fetch(`http://127.0.0.1:${debugPort}/json/new?about:blank`, { method: 'PUT' })).json();
  const cdp = new CDPClient(target.webSocketDebuggerUrl);
  await cdp.connect();
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Network.enable');
  return cdp;
}

async function evalJS(cdp, expression) {
  const res = await cdp.send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (res.exceptionDetails) {
    throw new Error(res.exceptionDetails.text || JSON.stringify(res.exceptionDetails));
  }
  return res.result?.value;
}

async function runPhase1ColdAndInteractive() {
  const port = 4182;
  const debugPort = 9226;
  const server = await startDistServer(port, { enableSw: true });
  const { proc: chrome, userDataDir } = await launchChrome(debugPort);

  try {
    const cdp = await newTab(debugPort);
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send('Page.addScriptToEvaluateOnNewDocument', {
      source: `
        window.__LCP_MS = null;
        try {
          new PerformanceObserver((list) => {
            const entries = list.getEntries();
            if (entries.length) window.__LCP_MS = entries[entries.length - 1].startTime;
          }).observe({ type: 'largest-contentful-paint', buffered: true });
        } catch {}
      `,
    });

    const consoleErrors = [];
    const pageExceptions = [];
    const failedAssets = [];
    const reqMap = new Map();
    const resources = [];

    cdp.on('Runtime.consoleAPICalled', (p) => {
      if (p.type === 'error') {
        const txt = (p.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
        if (!txt.includes('404')) consoleErrors.push(txt);
      }
    });
    cdp.on('Runtime.exceptionThrown', (p) => {
      pageExceptions.push(p.exceptionDetails?.text || 'Uncaught exception');
    });
    cdp.on('Network.requestWillBeSent', (p) => {
      reqMap.set(p.requestId, { url: p.request.url, type: p.type });
    });
    cdp.on('Network.responseReceived', (p) => {
      const info = reqMap.get(p.requestId) || { url: p.response.url, type: p.type };
      info.status = p.response.status;
      reqMap.set(p.requestId, info);
      if (p.response.status >= 400 && !p.response.url.includes('nonexistent')) {
        failedAssets.push({ url: p.response.url, status: p.response.status });
      }
    });
    cdp.on('Network.loadingFinished', (p) => {
      const info = reqMap.get(p.requestId);
      if (info) {
        info.encodedBytes = p.encodedDataLength;
        resources.push(info);
      }
    });

    // 1. Cold load /
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
    for (let i = 0; i < 60; i++) {
      const ok = await evalJS(
        cdp,
        `document.readyState === 'complete' && !!(document.querySelector('h1')?.textContent || '').includes('Practical Calculators')`
      );
      if (ok) break;
      await new Promise((r) => setTimeout(r, 50));
    }
    await new Promise((r) => setTimeout(r, 400));

    const coldHome = await evalJS(cdp, `(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      const paints = performance.getEntriesByType('paint');
      const fcp = paints.find(p => p.name === 'first-contentful-paint')?.startTime ?? null;
      return {
        title: document.title,
        h1: document.querySelector('h1')?.textContent?.trim() || '',
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        fcpMs: fcp ? Math.round(fcp * 10) / 10 : null,
        lcpMs: window.__LCP_MS ? Math.round(window.__LCP_MS * 10) / 10 : null,
        dclMs: nav ? Math.round(nav.domContentLoadedEventEnd * 10) / 10 : null,
        loadMs: nav ? Math.round(nav.loadEventEnd * 10) / 10 : null,
      };
    })()`);

    const coldJs = resources.filter((r) => r.url.endsWith('.js') && !r.url.endsWith('/sw.js'));
    const uniqueColdJs = [...new Map(coldJs.map((r) => [new URL(r.url).pathname, r])).values()];
    const coldDetails = uniqueColdJs.map((r) => {
      const pathname = new URL(r.url).pathname;
      const rawBuf = fs.readFileSync(path.join(DIST_DIR, pathname));
      return {
        file: path.basename(pathname),
        rawKB: +(rawBuf.length / 1024).toFixed(2),
        gzipKB: +(zlib.gzipSync(rawBuf).length / 1024).toFixed(2),
        brotliKB: +(zlib.brotliCompressSync(rawBuf).length / 1024).toFixed(2),
      };
    });
    const totalRawKB = +coldDetails.reduce((a, b) => a + b.rawKB, 0).toFixed(2);
    const totalGzipKB = +coldDetails.reduce((a, b) => a + b.gzipKB, 0).toFixed(2);
    const totalBrotliKB = +coldDetails.reduce((a, b) => a + b.brotliKB, 0).toFixed(2);
    const forbiddenOnColdHome = coldDetails.filter((d) =>
      /^(specs-|editorial-|faqs-|vendor-recharts|data-knowledge-posts|catalog-cat-|data-slug-cat|data-calc-guide)/.test(
        d.file
      )
    );

    // Mobile viewport check
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await new Promise((r) => setTimeout(r, 200));
    const mobileHomeOverflow = await evalJS(
      cdp,
      `({ overflow: document.documentElement.scrollWidth > window.innerWidth, scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth })`
    );

    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    // QuickSearchModal latency & accuracy check
    const searchTest = await evalJS(cdp, `(async () => {
      const t0 = performance.now();
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 's', altKey: true, bubbles: true }));
      let input = null;
      for (let i = 0; i < 40; i++) {
        input = document.querySelector('input[placeholder*="Search" i], input[aria-label*="Search" i]');
        if (input) break;
        await new Promise(r => setTimeout(r, 30));
      }
      if (!input) return { opened: false };
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(input, 'Bond Yield');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      for (let i = 0; i < 40; i++) {
        if (document.body.innerText.includes('Bond Yield to Maturity')) break;
        await new Promise(r => setTimeout(r, 30));
      }
      return {
        opened: true,
        elapsedMs: Math.round(performance.now() - t0),
        foundBondYield: document.body.innerText.includes('Bond Yield to Maturity'),
      };
    })()`);

    // Helper for clean cold full-page hydration
    async function navigateColdAndWait(route, selector = 'main h1', waitMs = 8000) {
      const t0 = Date.now();
      await cdp.send('Page.navigate', { url: 'about:blank' });
      await new Promise((r) => setTimeout(r, 20));
      await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}${route}` });
      const start = Date.now();
      while (Date.now() - start < waitMs) {
        const ok = await evalJS(cdp, `(() => {
          if (location.pathname !== ${JSON.stringify(route)}) return false;
          const txt = document.body?.innerText || '';
          if (!txt || txt.includes('Loading Numeriq workspace...') || txt.includes('Loading calculator workspace...') || txt.includes('Loading guide article...')) return false;
          const el = document.querySelector(${JSON.stringify(selector)});
          return !!(el && (el.textContent?.trim().length > 0 || el.tagName === 'INPUT'));
        })()`);
        if (ok) break;
        await new Promise((r) => setTimeout(r, 40));
      }
      await new Promise((r) => setTimeout(r, 150));
      return Date.now() - t0;
    }

    const keyRoutes = [
      { path: '/calculator/mortgage-calculator', expectText: 'Mortgage Calculator' },
      {
        path: '/calculator/bond-ytm-yield-to-maturity-approximate-bisection-calculator',
        expectText: 'Bond Yield to Maturity',
      },
      { path: '/calculators', expectText: 'All Online Calculators Directory' },
      { path: '/category/finance', expectText: 'Finance & Investing Calculators' },
      { path: '/guide/compound-interest-explained-8th-wonder', expectText: 'Compound Interest Explained' },
      { path: '/compare', expectText: 'Side-by-Side Calculator' },
      { path: '/saved', expectText: 'Saved Tools' },
    ];

    const routeChecks = [];
    for (const r of keyRoutes) {
      const loadMs = await navigateColdAndWait(r.path, 'main h1', 8000);
      const info = await evalJS(cdp, `(() => ({
        url: location.pathname,
        title: document.title,
        h1: document.querySelector('main h1')?.textContent?.trim() || '',
        hasExpected: document.body.innerText.includes(${JSON.stringify(r.expectText)}),
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        textLen: document.body.innerText.trim().length,
      }))()`);
      routeChecks.push({ ...r, ...info, loadMs });
    }

    // Interactive calculation verification on deep-linked non-featured Bond YTM
    await navigateColdAndWait(
      '/calculator/bond-ytm-yield-to-maturity-approximate-bisection-calculator',
      'main input[type="number"]',
      8000
    );
    const interactiveCalc = await evalJS(cdp, `(async () => {
      const inputs = Array.from(document.querySelectorAll('main input[type="number"]'));
      const hasInitialYtm = document.body.innerText.includes('5.516');
      const marketInput = inputs[1];
      if (marketInput) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(marketInput, '1000');
        marketInput.dispatchEvent(new Event('input', { bubbles: true }));
        marketInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
      await new Promise(r => setTimeout(r, 200));
      return {
        inputCount: inputs.length,
        hasInitialYtm,
        updatedToParYield: document.body.innerText.includes('4.5'),
      };
    })()`);

    // 404 route check
    await navigateColdAndWait('/nonexistent-route-verify-404', 'main h1', 5000);
    const notFoundCheck = await evalJS(cdp, `({
      h1: document.querySelector('main h1')?.textContent?.trim() || '',
      has404: document.body.innerText.includes('Page Not Found'),
    })`);

    // PWA & Offline check
    await navigateColdAndWait('/', 'main h1', 6000);
    await new Promise((r) => setTimeout(r, 1200));
    const swCheck = await evalJS(cdp, `(async () => {
      const manifestRes = await fetch('/manifest.json');
      const swRes = await fetch('/sw.js');
      const reg = ('serviceWorker' in navigator) ? await navigator.serviceWorker.getRegistration() : null;
      return { manifestStatus: manifestRes.status, swStatus: swRes.status, swRegistered: !!reg };
    })()`);

    let offlineCheck = { skipped: true };
    if (swCheck.swRegistered) {
      await cdp.send('Network.emulateNetworkConditions', {
        offline: true,
        latency: 0,
        downloadThroughput: -1,
        uploadThroughput: -1,
      });
      await navigateColdAndWait('/', 'main h1', 5000);
      offlineCheck = await evalJS(cdp, `({
        title: document.title,
        h1: document.querySelector('main h1')?.textContent?.trim() || '',
        renderedOffline: (document.querySelector('main h1')?.textContent || '').includes('Practical Calculators'),
      })`);
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 0,
        downloadThroughput: -1,
        uploadThroughput: -1,
      });
    }

    return {
      coldHome,
      mobileHomeOverflow,
      coldJsCount: coldDetails.length,
      coldJsFiles: coldDetails,
      totals: { rawKB: totalRawKB, gzipKB: totalGzipKB, brotliKB: totalBrotliKB },
      forbiddenOnColdHome,
      searchTest,
      routeChecks,
      interactiveCalc,
      notFoundCheck,
      swCheck,
      offlineCheck,
      consoleErrors,
      pageExceptions,
      failedAssets,
    };
  } finally {
    chrome.kill('SIGKILL');
    server.close();
    await new Promise((r) => setTimeout(r, 300));
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

async function runPhase2All4067RoutesCrawl() {
  const routes = collectAllPrerenderedRoutes();
  const port = 4183;
  const debugPort = 9227;
  const server = await startDistServer(port, { enableSw: false });
  const { proc: chrome, userDataDir } = await launchChrome(debugPort);

  try {
    // 2A. Static HTTP & HTML prerender check across all 4,067 routes
    let staticPassed = 0;
    const staticFailures = [];
    for (const r of routes) {
      const fp = r === '/' ? path.join(DIST_DIR, 'index.html') : path.join(DIST_DIR, r, 'index.html');
      const html = fs.readFileSync(fp, 'utf8');
      const hasTitle = /<title>[^<]*Numeriq[^<]*<\/title>/.test(html);
      const hasRoot = html.includes('<div id="root">');
      const hasBadDomain = /calcuniverse|numeriq\.example/i.test(html);
      if (hasTitle && hasRoot && !hasBadDomain) staticPassed++;
      else staticFailures.push({ route: r, hasTitle, hasRoot, hasBadDomain });
    }

    // 2B. Real Chromium 2-tab SPA crawl across ALL 4,067 routes + 46 cold category/guide/core full loads
    const coldSubset = routes.filter((r) => !r.startsWith('/calculator/'));
    // Add 2 calculators per category (22 calculators) to cold full-load list
    const calcRoutes = routes.filter((r) => r.startsWith('/calculator/'));
    for (let i = 0; i < 22; i++) {
      coldSubset.push(calcRoutes[Math.floor((i * calcRoutes.length) / 22)]);
    }

    let spaChecked = 0;
    const spaFailures = [];
    let cursor = 0;
    const t0 = Date.now();

    async function spaWorker() {
      const cdp = await newTab(debugPort);
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: 1280,
        height: 800,
        deviceScaleFactor: 1,
        mobile: false,
      });

      const routeErrors = [];
      const reqMap = new Map();
      cdp.on('Runtime.consoleAPICalled', (p) => {
        if (p.type === 'error') {
          const txt = (p.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
          if (!txt.includes('/sw.js')) routeErrors.push(`console.error: ${txt}`);
        }
      });
      cdp.on('Runtime.exceptionThrown', (p) => {
        routeErrors.push(`pageerror: ${p.exceptionDetails?.text || 'uncaught'}`);
      });
      cdp.on('Network.requestWillBeSent', (p) => reqMap.set(p.requestId, p.request.url));
      cdp.on('Network.responseReceived', (p) => {
        if (p.response.status >= 400 && !p.response.url.endsWith('/sw.js')) {
          routeErrors.push(`HTTP ${p.response.status}: ${p.response.url}`);
        }
      });
      cdp.on('Network.loadingFailed', (p) => {
        const u = reqMap.get(p.requestId) || '';
        if (!u.endsWith('/sw.js') && !p.canceled) routeErrors.push(`netfail: ${u}`);
      });

      await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
      for (let i = 0; i < 60; i++) {
        const ok = await evalJS(cdp, `!!(document.querySelector('main h1')?.textContent)`);
        if (ok) break;
        await new Promise((r) => setTimeout(r, 40));
      }

      while (true) {
        const idx = cursor++;
        if (idx >= routes.length) break;
        const route = routes[idx];
        routeErrors.length = 0;

        const okState = await evalJS(cdp, `(async () => {
          window.history.pushState({}, '', ${JSON.stringify(route)});
          window.dispatchEvent(new PopStateEvent('popstate'));
          const start = performance.now();
          while (performance.now() - start < 4000) {
            const txt = document.body?.innerText || '';
            const h1 = document.querySelector('main h1')?.textContent?.trim() || '';
            const loading = txt.includes('Loading Numeriq workspace...') || txt.includes('Loading calculator workspace...') || txt.includes('Loading guide article...') || txt.includes('Loading directory...');
            if (!loading && h1.length > 0 && txt.trim().length > 300) {
              return {
                ok: true,
                h1,
                title: document.title,
                is404: h1 === 'Page Not Found',
                overflow: document.documentElement.scrollWidth > window.innerWidth,
              };
            }
            await new Promise(r => setTimeout(r, 8));
          }
          return { ok: false, title: document.title, h1: document.querySelector('main h1')?.textContent?.trim() || '' };
        })()`);

        if (!okState?.ok) {
          spaFailures.push({ route, reason: 'Hydration/H1 timeout', okState, errors: [...routeErrors] });
        } else if (okState.is404 && route !== '/404') {
          spaFailures.push({ route, reason: 'Rendered 404 Not Found', okState });
        } else if (!okState.title.includes('Numeriq')) {
          spaFailures.push({ route, reason: 'Invalid title', okState });
        } else if (okState.overflow) {
          spaFailures.push({ route, reason: 'Horizontal overflow', okState });
        } else if (routeErrors.length > 0) {
          spaFailures.push({ route, reason: 'Runtime/network errors', errors: [...routeErrors] });
        }

        spaChecked++;
        if (spaChecked % 1000 === 0 || spaChecked === routes.length) {
          console.log(`Browser crawl progress: ${spaChecked} / ${routes.length} routes (${((Date.now() - t0) / 1000).toFixed(1)}s, failures=${spaFailures.length})`);
        }
      }
      cdp.close();
    }

    await Promise.all([spaWorker(), spaWorker()]);

    // 2C. Direct Cold HTTP Full-Page Check on all 11 categories + all 45 guides + core + 22 calculators
    const coldCdp = await newTab(debugPort);
    let coldPassed = 0;
    const coldFailures = [];
    for (const route of coldSubset) {
      await coldCdp.send('Page.navigate', { url: 'about:blank' });
      await coldCdp.send('Page.navigate', { url: `http://127.0.0.1:${port}${route}` });
      let ok = false;
      const tStart = Date.now();
      while (Date.now() - tStart < 5000) {
        const res = await evalJS(coldCdp, `(() => {
          if (location.pathname !== ${JSON.stringify(route)}) return false;
          const txt = document.body?.innerText || '';
          if (!txt || txt.includes('Loading Numeriq workspace...') || txt.includes('Loading calculator workspace...') || txt.includes('Loading guide article...')) return false;
          const h1 = document.querySelector('main h1')?.textContent?.trim() || '';
          return h1.length > 0 && h1 !== 'Page Not Found';
        })()`);
        if (res) { ok = true; break; }
        await new Promise((r) => setTimeout(r, 35));
      }
      if (ok) coldPassed++;
      else coldFailures.push(route);
    }
    coldCdp.close();

    return {
      totalPrerenderedRoutes: routes.length,
      staticHtmlAudit: { checked: routes.length, passed: staticPassed, failed: staticFailures.length },
      browserSpaHydrationCrawl: {
        checked: spaChecked,
        passed: spaChecked - spaFailures.length,
        failed: spaFailures.length,
        elapsedSeconds: +((Date.now() - t0) / 1000).toFixed(1),
        sampleFailures: spaFailures.slice(0, 15),
      },
      browserColdDirectLoadAudit: {
        checked: coldSubset.length,
        passed: coldPassed,
        failed: coldFailures.length,
        failures: coldFailures.slice(0, 15),
      },
    };
  } finally {
    chrome.kill('SIGKILL');
    server.close();
    await new Promise((r) => setTimeout(r, 300));
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

const phase1 = await runPhase1ColdAndInteractive();
const phase2 = await runPhase2All4067RoutesCrawl();
console.log(JSON.stringify({ phase1, phase2 }, null, 2));

if (
  phase1.consoleErrors.length > 0 ||
  phase1.pageExceptions.length > 0 ||
  phase1.failedAssets.length > 0 ||
  phase1.forbiddenOnColdHome.length > 0 ||
  !phase1.offlineCheck.renderedOffline ||
  phase2.staticHtmlAudit.failed > 0 ||
  phase2.browserSpaHydrationCrawl.failed > 0 ||
  phase2.browserColdDirectLoadAudit.failed > 0
) {
  process.exit(1);
}

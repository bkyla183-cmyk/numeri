import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { resolveSiteUrl } from './siteUrl.ts';
import { getCalculatorSpec } from '../src/data/calculatorRegistry/index.ts';
import { executeCalculatorSpec } from '../src/engine/runtime.ts';
import { getCalculatorEditorial } from '../src/data/calculatorEditorial.ts';
import { getFaqsForCalculator } from '../src/data/calculatorFaqs.ts';
import { getRelatedCalculatorForPost, getRelatedPostsForCalculator } from '../src/data/index.ts';
import { isHeldCalculator, isIndexableCalculator, isIndexableCategory, SHOW_REVIEWER_BOARD } from '../src/config/features.ts';
import { formatNumberHalfUp } from '../src/utils/decimalRounding.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');

const strictMode = process.argv.includes('--strict') || process.env.PRODUCTION_BUILD === '1';
const baseUrl = resolveSiteUrl(strictMode);

// Load the complete source catalog; public indexing is gated by completed categories and per-calculator holds.
const allCalcs: any[] = JSON.parse(
  fs.readFileSync(path.resolve(rootDir, 'src/data/allCalculatorsData.json'), 'utf8')
);
const allPosts: any[] = JSON.parse(
  fs.readFileSync(path.resolve(rootDir, 'src/data/postsData.json'), 'utf8')
);
const allCategories: any[] = JSON.parse(
  fs.readFileSync(path.resolve(rootDir, 'src/data/calcCategoriesData.json'), 'utf8')
);

const indexableCategories: any[] = allCategories.filter((c) => isIndexableCategory(c.slug));
const indexableCalcs: any[] = allCalcs.filter((c) => isIndexableCalculator(c.slug, c.category_slug));
const indexableCalcSlugs = new Set<string>(indexableCalcs.map((c) => String(c.slug).toLowerCase()));
const calcBySlugMap = new Map<string, any>(allCalcs.map((item) => [item.slug, item]));

const calcsByCategory = new Map<string, any[]>();
for (const c of allCalcs) {
  if (isHeldCalculator(c.slug)) continue;
  const arr = calcsByCategory.get(c.category_slug);
  if (arr) arr.push(c);
  else calcsByCategory.set(c.category_slug, [c]);
}

function isLinkToUnfinishedRoute(rawHref: string): boolean {
  const href = rawHref.trim().toLowerCase();
  const calcMatch = href.match(/^\/calculator\/([^/?#]+)/);
  if (calcMatch) {
    return !indexableCalcSlugs.has(calcMatch[1]);
  }
  const catMatch = href.match(/^\/category\/([^/?#]+)/);
  if (catMatch) {
    return !isIndexableCategory(catMatch[1]);
  }
  return false;
}

function escapeHtml(val: any): string {
  if (val === undefined || val === null) return '';
  const str = typeof val === 'object' ? JSON.stringify(val) : String(val);
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function isSafeHref(url: string): boolean {
  const trimmed = url.trim();
  return trimmed.startsWith('/') || /^https?:\/\//i.test(trimmed);
}

function slugifyHeading(text: string): string {
  return text.toLowerCase().replace(/[^\w]+/g, '-');
}

function renderInlineMarkdown(text: string): string {
  const tokenPattern = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g;
  let result = '';
  let lastIndex = 0;

  for (const match of text.matchAll(tokenPattern)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      result += escapeHtml(text.slice(lastIndex, idx));
    }

    const token = match[0];
    if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch && isSafeHref(linkMatch[2])) {
        const rawHref = linkMatch[2].trim();
        const label = escapeHtml(linkMatch[1]);
        if (isLinkToUnfinishedRoute(rawHref)) {
          result += `<span>${label}</span>`;
        } else {
          const href = escapeHtml(rawHref);
          result += `<a href="${href}" class="text-blue-700 dark:text-blue-400 font-medium underline underline-offset-2">${label}</a>`;
        }
      } else {
        result += escapeHtml(token);
      }
    } else if (token.startsWith('**') && token.endsWith('**')) {
      result += `<strong>${escapeHtml(token.slice(2, -2))}</strong>`;
    } else if (token.startsWith('`') && token.endsWith('`')) {
      result += `<code class="px-1.5 py-0.5 bg-slate-100 rounded text-xs font-mono">${escapeHtml(token.slice(1, -1))}</code>`;
    } else {
      result += escapeHtml(token);
    }

    lastIndex = idx + token.length;
  }

  if (lastIndex < text.length) {
    result += escapeHtml(text.slice(lastIndex));
  }
  return result;
}

function formatWorkedExample(we: any): string {
  if (!we) return '';
  if (typeof we === 'string') return `<p class="text-xs">${escapeHtml(we)}</p>`;
  return `
    <div class="space-y-2 text-xs">
      ${we.scenario ? `<p class="font-medium text-slate-800"><strong>Scenario:</strong> ${escapeHtml(we.scenario)}</p>` : ''}
      ${Array.isArray(we.steps) && we.steps.length > 0 ? `<ul class="list-disc pl-4 space-y-1">${we.steps.map((s: string) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>` : ''}
      ${we.result ? `<p class="font-semibold text-indigo-700"><strong>Result:</strong> ${escapeHtml(we.result)}</p>` : ''}
      ${we.interpretation ? `<p class="text-slate-600 italic">${escapeHtml(we.interpretation)}</p>` : ''}
    </div>
  `;
}

function formatCommonMistakes(cm: any): string {
  if (!cm) return '';
  const items: { title?: string; explanation?: string }[] = Array.isArray(cm)
    ? cm
    : typeof cm === 'object'
      ? [cm]
      : [{ title: 'Common Pitfalls to Avoid', explanation: String(cm) }];

  if (items.length === 0) return '';

  return `
    <div class="p-4 bg-amber-50/60 border border-amber-200 rounded-xl text-xs space-y-2">
      <h3 class="font-bold text-amber-900 uppercase tracking-wider">${escapeHtml(items[0]?.title || 'Common Pitfalls to Avoid')}</h3>
      ${items
        .map(
          (item, idx) =>
            `<p class="text-amber-800 leading-relaxed">${idx > 0 && item.title ? `<strong>${escapeHtml(item.title)}:</strong> ` : ''}${escapeHtml(item.explanation || '')}</p>`
        )
        .join('\n')}
    </div>
  `;
}

function markdownToHtml(md: string): string {
  if (!md) return '';
  const lines = md.split('\n');
  const htmlLines: string[] = [];
  let inList = false;
  let inOrderedList = false;
  let inTable = false;
  let tableRows: string[][] = [];

  const closeLists = () => {
    if (inList) {
      htmlLines.push('</ul>');
      inList = false;
    }
    if (inOrderedList) {
      htmlLines.push('</ol>');
      inOrderedList = false;
    }
  };

  const closeTable = () => {
    if (inTable && tableRows.length > 0) {
      const header = tableRows[0];
      const body = tableRows.slice(1).filter((r) => !r.every((c) => /^[-:\s]+$/.test(c)));
      htmlLines.push('<div class="my-6 overflow-x-auto border border-slate-200 rounded-xl">');
      htmlLines.push('<table class="w-full text-left text-xs sm:text-sm">');
      htmlLines.push(
        `<thead class="bg-slate-100 text-slate-800 font-semibold font-mono"><tr>${header
          .map((col) => `<th class="py-2.5 px-3.5">${escapeHtml(col.trim())}</th>`)
          .join('')}</tr></thead>`
      );
      htmlLines.push(
        `<tbody class="divide-y divide-slate-200 text-slate-700">${body
          .map(
            (row) =>
              `<tr>${row.map((cell) => `<td class="py-2 px-3.5 font-mono">${renderInlineMarkdown(cell.trim())}</td>`).join('')}</tr>`
          )
          .join('')}</tbody>`
      );
      htmlLines.push('</table></div>');
      tableRows = [];
      inTable = false;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (line.startsWith('|') && line.endsWith('|')) {
      closeLists();
      inTable = true;
      tableRows.push(line.slice(1, -1).split('|'));
      continue;
    } else if (inTable) {
      closeTable();
    }

    if (!line) {
      closeLists();
      continue;
    }

    if (line.startsWith('### ')) {
      closeLists();
      const text = line.slice(4).trim();
      htmlLines.push(`<h3 id="${escapeHtml(slugifyHeading(text))}" class="text-lg font-bold mt-4 mb-2 text-slate-900">${renderInlineMarkdown(text)}</h3>`);
    } else if (line.startsWith('## ')) {
      closeLists();
      const text = line.slice(3).trim();
      htmlLines.push(`<h2 id="${escapeHtml(slugifyHeading(text))}" class="text-xl font-bold mt-6 mb-3 text-slate-900">${renderInlineMarkdown(text)}</h2>`);
    } else if (line.startsWith('# ')) {
      closeLists();
      const text = line.slice(2).trim();
      htmlLines.push(`<h1 class="text-2xl font-bold mt-6 mb-3 text-slate-900">${renderInlineMarkdown(text)}</h1>`);
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      if (inOrderedList) {
        htmlLines.push('</ol>');
        inOrderedList = false;
      }
      if (!inList) {
        htmlLines.push('<ul class="list-disc pl-5 my-2 space-y-1 text-slate-700">');
        inList = true;
      }
      htmlLines.push(`<li>${renderInlineMarkdown(line.slice(2))}</li>`);
    } else if (/^\d+\.\s+/.test(line)) {
      if (inList) {
        htmlLines.push('</ul>');
        inList = false;
      }
      if (!inOrderedList) {
        htmlLines.push('<ol class="list-decimal pl-5 my-2 space-y-1 text-slate-700">');
        inOrderedList = true;
      }
      htmlLines.push(`<li>${renderInlineMarkdown(line.replace(/^\d+\.\s+/, ''))}</li>`);
    } else {
      closeLists();
      htmlLines.push(`<p class="my-2 leading-relaxed text-slate-700">${renderInlineMarkdown(line)}</p>`);
    }
  }

  closeLists();
  closeTable();
  return htmlLines.join('\n');
}

function getCalculatorSeoTitle(calc: any): string {
  if (calc.meta_title) return calc.meta_title;
  const withBrand = `${calc.name} | Numeriq`;
  return withBrand.length <= 60 ? withBrand : calc.name;
}

function getGuideSeoTitle(post: any): string {
  const full = `${post.title} | Numeriq Knowledge Hub`;
  return full.length <= 76 ? full : `${post.title} | Numeriq`;
}

const STATIC_HEADER_HTML = `
  <header class="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 border-b border-slate-200 dark:border-slate-800">
    <div class="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5">
      <a href="/" class="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">Numeriq</a>
      <nav aria-label="Primary navigation" class="flex flex-wrap items-center gap-4 sm:gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
        <a href="/calculators" class="hover:text-slate-900 dark:hover:text-white whitespace-nowrap">Calculators</a>
        <a href="/categories" class="hover:text-slate-900 dark:hover:text-white whitespace-nowrap">Categories</a>
        <a href="/blog" class="hover:text-slate-900 dark:hover:text-white whitespace-nowrap">Knowledge Hub</a>
        <a href="/about" class="hover:text-slate-900 dark:hover:text-white whitespace-nowrap hidden sm:inline">About</a>
      </nav>
    </div>
  </header>
`;

const STATIC_TRUST_FOOTER_HTML = `
  <footer class="mt-16 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-600 dark:text-slate-400">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div class="col-span-2 md:col-span-1 space-y-2">
          <a href="/" class="text-base font-bold text-slate-900 dark:text-white block">Numeriq</a>
          <p class="leading-relaxed text-slate-500 dark:text-slate-400">${indexableCalcs.length} double-precision browser calculators across ${indexableCategories.length} categories with transparent formulas and ${allPosts.length} educational guides.</p>
        </div>
        <div>
          <h2 class="font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider text-[11px] mb-2.5">Categories</h2>
          <ul class="space-y-1.5">
            ${indexableCategories
              .map((cat) => `<li><a href="/category/${cat.slug}" class="hover:text-slate-900 dark:hover:text-white hover:underline">${escapeHtml(cat.name)}</a></li>`)
              .join('\n            ')}
          </ul>
        </div>
        <div>
          <h2 class="font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider text-[11px] mb-2.5">Popular Calculators</h2>
          <ul class="space-y-1.5">
            <li><a href="/calculator/mortgage-calculator" class="hover:text-slate-900 dark:hover:text-white hover:underline">Mortgage Calculator</a></li>
            <li><a href="/calculator/compound-interest-calculator" class="hover:text-slate-900 dark:hover:text-white hover:underline">Compound Interest</a></li>
            <li><a href="/calculator/percentage-calculator" class="hover:text-slate-900 dark:hover:text-white hover:underline">Percentage Calculator</a></li>
            <li><a href="/calculator/bmi-calculator" class="hover:text-slate-900 dark:hover:text-white hover:underline">BMI Calculator</a></li>
            <li><a href="/calculator/calorie-calculator" class="hover:text-slate-900 dark:hover:text-white hover:underline">Calorie &amp; TDEE</a></li>
            <li><a href="/calculator/standard-deviation-calculator" class="hover:text-slate-900 dark:hover:text-white hover:underline">Standard Deviation</a></li>
          </ul>
        </div>
        <div>
          <h2 class="font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider text-[11px] mb-2.5">Company &amp; Legal</h2>
          <ul class="space-y-1.5">
            <li><a href="/about" class="hover:text-slate-900 dark:hover:text-white hover:underline">About &amp; Standards</a></li>
            <li><a href="/methodology" class="hover:text-slate-900 dark:hover:text-white hover:underline">Methodology</a></li>
            <li><a href="/editorial-policy" class="hover:text-slate-900 dark:hover:text-white hover:underline">Editorial Policy</a></li>
            <li><a href="/privacy" class="hover:text-slate-900 dark:hover:text-white hover:underline">Privacy Policy</a></li>
            <li><a href="/terms" class="hover:text-slate-900 dark:hover:text-white hover:underline">Terms of Service</a></li>
            <li><a href="/disclaimer" class="hover:text-slate-900 dark:hover:text-white hover:underline">Disclaimers</a></li>
            <li><a href="/contact" class="hover:text-slate-900 dark:hover:text-white hover:underline">Contact</a></li>
          </ul>
        </div>
      </div>
      <div class="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-500 dark:text-slate-400">
        <span>&copy; 2026 Numeriq. Double-precision browser calculators &amp; educational reference guides.</span>
        <nav aria-label="Footer quick links" class="flex flex-wrap items-center gap-4">
          <a href="/calculators" class="hover:underline">All Calculators</a>
          <a href="/categories" class="hover:underline">Categories</a>
          <a href="/blog" class="hover:underline">Knowledge Hub</a>
        </nav>
      </div>
    </div>
  </footer>
`;

function renderReservedAdSlot(placement: string, _minHeightClass = 'min-h-[90px]'): string {
  return `<div data-ad-slot-reserved="${escapeHtml(placement)}" aria-hidden="true" hidden class="hidden"></div>`;
}

function formatStaticInputDisplay(inp: any): string {
  const raw = inp.defaultValue ?? '';
  if (inp.type === 'select' && Array.isArray(inp.options)) {
    const match = inp.options.find((o: any) => String(o.value) === String(raw));
    if (match) return String(match.label);
  }
  return String(raw);
}

function buildStaticCalculatorCard(spec: any, calc: any): string {
  if (!spec || !Array.isArray(spec.inputs)) {
    return `
      <section aria-label="Interactive calculator" class="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-8">
        <h2 class="text-base font-bold text-slate-900 dark:text-slate-100 mb-2">${escapeHtml(calc.name)}</h2>
        <p class="text-sm text-slate-600 dark:text-slate-400">${escapeHtml(calc.description)}</p>
      </section>
    `;
  }

  const defaultValues: Record<string, unknown> = {};
  for (const inp of spec.inputs) {
    defaultValues[inp.id] = inp.defaultValue;
  }

  const execResult = executeCalculatorSpec(spec, defaultValues);
  const primaryRaw = execResult.primaryOutput ?? execResult.primaryValue;
  const hasValidResult =
    !execResult.error &&
    !execResult.isError &&
    primaryRaw !== undefined &&
    primaryRaw !== null &&
    String(primaryRaw).trim() !== '';

  const primaryLabel = execResult.primaryLabel || 'Result';
  const primaryValueStr = hasValidResult
    ? typeof primaryRaw === 'number'
      ? formatNumberHalfUp(primaryRaw, 6, { minDecimals: 0 })
      : String(primaryRaw)
    : 'Enter valid inputs';
  const primaryUnit = execResult.primaryUnit ? ` ${execResult.primaryUnit}` : '';
  const secondaryOutputs = Array.isArray(execResult.secondaryOutputs)
    ? execResult.secondaryOutputs.slice(0, 8)
    : [];

  const visibleInputs = spec.inputs.filter((inp: any) => {
    if (inp.advanced) return false;
    if (typeof inp.visibleWhen === 'function') {
      try {
        return Boolean(inp.visibleWhen(defaultValues));
      } catch {
        return true;
      }
    }
    return true;
  });
  const displayInputs = visibleInputs.length > 0 ? visibleInputs : spec.inputs;

  const inputsHtml = displayInputs
    .map((inp: any) => {
      const valStr = formatStaticInputDisplay(inp);
      const inputId = `static-inp-${String(inp.id).replace(/[^a-zA-Z0-9_-]/g, '')}`;
      const unitBadge = inp.unit
        ? `<span class="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0 pl-2">${escapeHtml(inp.unit)}</span>`
        : '';
      const prefixBadge = inp.prefix
        ? `<span class="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0 pr-1.5">${escapeHtml(inp.prefix)}</span>`
        : '';

      return `
        <div class="space-y-1">
          <label for="${escapeHtml(inputId)}" class="block text-xs font-semibold text-slate-700 dark:text-slate-200">${escapeHtml(inp.label || inp.id)}</label>
          <div class="min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 flex items-center justify-between text-sm text-slate-900 dark:text-slate-100 font-mono tabular-nums">
            ${prefixBadge}<input id="${escapeHtml(inputId)}" name="${escapeHtml(String(inp.id))}" type="text" value="${escapeHtml(valStr)}" readonly aria-readonly="true" class="w-full bg-transparent outline-none font-mono tabular-nums text-sm text-slate-900 dark:text-slate-100" />${unitBadge}
          </div>
        </div>
      `;
    })
    .join('\n');

  const secondaryHtml =
    secondaryOutputs.length > 0
      ? `
        <dl class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          ${secondaryOutputs
            .map((out: any) => {
              const formatted =
                typeof out.value === 'number'
                  ? formatNumberHalfUp(out.value, 6, { minDecimals: 0 })
                  : String(out.value ?? '');
              const unitStr = out.unit ? ` ${escapeHtml(out.unit)}` : '';
              return `
                <div class="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <dt class="text-slate-500 dark:text-slate-400 font-medium">${escapeHtml(out.label)}</dt>
                  <dd class="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100 font-mono tabular-nums">${escapeHtml(formatted)}${unitStr}</dd>
                </div>
              `;
            })
            .join('\n')}
        </dl>
      `
      : '';

  return `
    <section aria-label="Calculator inputs and default computed result" class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 mb-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-6 space-y-3">
          <h2 class="text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">Inputs (Default Values)</h2>
          <div class="space-y-3">
            ${inputsHtml}
          </div>
        </div>
        <div class="lg:col-span-6 p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
          <div class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">${escapeHtml(primaryLabel)}</div>
          <div data-default-result="true" class="mt-1.5 text-3xl sm:text-4xl font-extrabold text-blue-700 dark:text-blue-400 font-mono tabular-nums break-words">${escapeHtml(primaryValueStr)}<span class="text-lg font-semibold text-slate-600 dark:text-slate-300">${escapeHtml(primaryUnit)}</span></div>
          <p class="mt-2 text-xs text-slate-500 dark:text-slate-400">Computed automatically with the default inputs shown. Adjust any input to recalculate in your browser.</p>
          ${secondaryHtml}
        </div>
      </div>
    </section>
  `;
}

interface PageMeta {
  title: string;
  description: string;
  canonicalPath: string;
  type?: string;
  isNoindex?: boolean;
  nofollow?: boolean;
  schema?: Record<string, any>[];
  bodyHtml: string;
}

function upsertHeadTag(html: string, pattern: RegExp, replacement: string): string {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return replacement ? html.replace('</head>', `  ${replacement}\n</head>`) : html;
}

function renderHtml(templateHtml: string, meta: PageMeta): string {
  let html = templateHtml;

  const fullCanonical = baseUrl
    ? meta.canonicalPath === '/'
      ? `${baseUrl}/`
      : `${baseUrl}${meta.canonicalPath}`
    : null;

  // 1. Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);

  // 2. Replace or Inject Meta Description
  html = upsertHeadTag(
    html,
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`
  );

  // 3. Canonical URL (only for indexable routes when SITE_URL is set)
  if (!meta.isNoindex && fullCanonical) {
    html = upsertHeadTag(
      html,
      /<link\s+rel="canonical"[^>]*>/i,
      `<link rel="canonical" href="${escapeHtml(fullCanonical)}" />`
    );
  } else {
    html = html.replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '');
  }

  const sitemapHref = baseUrl ? `${baseUrl}/sitemap.xml` : '/sitemap.xml';
  html = upsertHeadTag(
    html,
    /<link\s+rel="sitemap"[^>]*>/i,
    `<link rel="sitemap" type="application/xml" title="Sitemap" href="${escapeHtml(sitemapHref)}" />`
  );

  // 4. Robots Tag
  const robotsTag = meta.isNoindex
    ? `<meta name="robots" content="noindex, ${meta.nofollow ? 'nofollow' : 'follow'}" />`
    : '<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />';
  html = upsertHeadTag(html, /<meta\s+name="robots"[^>]*>/i, robotsTag);

  // 5. OpenGraph Tags
  html = upsertHeadTag(
    html,
    /<meta\s+property="og:title"[^>]*>/i,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
  );
  html = upsertHeadTag(
    html,
    /<meta\s+property="og:description"[^>]*>/i,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
  );
  if (!meta.isNoindex && fullCanonical) {
    html = upsertHeadTag(
      html,
      /<meta\s+property="og:url"[^>]*>/i,
      `<meta property="og:url" content="${escapeHtml(fullCanonical)}" />`
    );
  } else {
    html = html.replace(/<meta\s+property="og:url"[^>]*>\s*/gi, '');
  }
  html = upsertHeadTag(
    html,
    /<meta\s+property="og:type"[^>]*>/i,
    `<meta property="og:type" content="${meta.type || 'website'}" />`
  );
  if (baseUrl) {
    html = upsertHeadTag(
      html,
      /<meta\s+property="og:image"[^>]*>/i,
      `<meta property="og:image" content="${escapeHtml(`${baseUrl}/og-image.jpg`)}" />`
    );
    html = upsertHeadTag(
      html,
      /<meta\s+property="og:image:alt"[^>]*>/i,
      `<meta property="og:image:alt" content="${escapeHtml(meta.title)}" />`
    );
  }

  // 6. Twitter Tags
  html = upsertHeadTag(
    html,
    /<meta\s+name="twitter:title"[^>]*>/i,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`
  );
  html = upsertHeadTag(
    html,
    /<meta\s+name="twitter:description"[^>]*>/i,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`
  );
  if (baseUrl) {
    html = upsertHeadTag(
      html,
      /<meta\s+name="twitter:image"[^>]*>/i,
      `<meta name="twitter:image" content="${escapeHtml(`${baseUrl}/og-image.jpg`)}" />`
    );
    html = upsertHeadTag(
      html,
      /<meta\s+name="twitter:image:alt"[^>]*>/i,
      `<meta name="twitter:image:alt" content="${escapeHtml(meta.title)}" />`
    );
  }

  // 7. Schema.org JSON-LD (inject cleanly into <head> when baseUrl and schema exist)
  html = html.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, '');
  if (!meta.isNoindex && baseUrl && meta.schema && meta.schema.length > 0) {
    const jsonLd = `<script type="application/ld+json">\n${JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@graph': meta.schema,
      },
      null,
      2
    )}\n  </script>`;
    html = html.replace('</head>', `  ${jsonLd}\n</head>`);
  }

  // 8. Inject meaningful visible HTML into <div id="root">
  const rootReplacement = `<div id="root">${meta.bodyHtml}</div>`;
  html = html.replace('<div id="root"></div>', rootReplacement);

  return html;
}

function writePage(subPath: string, content: string) {
  const targetPath = subPath.endsWith('.html')
    ? path.resolve(distDir, subPath)
    : path.resolve(distDir, subPath, 'index.html');

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, content, 'utf8');
}

export async function runPrerender() {
  console.log('====================================================');
  console.log('🚀 NUMERIQ BUILD-TIME PRERENDERING ENGINE');
  console.log('====================================================\n');

  if (!fs.existsSync(distDir)) {
    console.error('❌ Error: dist directory not found! Run "vite build" first.');
    process.exit(1);
  }

  if (baseUrl) {
    console.log(`🌐 Base Origin: ${baseUrl}`);
  } else {
    console.warn('⚠️  Preview Build Mode: SITE_URL is unset. Omitting canonical links, og:url, JSON-LD, and sitemap directive from dist/.');
  }

  // Ensure dist/robots.txt accurately includes Sitemap directive only when baseUrl is configured
  const distRobotsPath = path.resolve(distDir, 'robots.txt');
  if (fs.existsSync(distRobotsPath)) {
    const rawRobots = fs.readFileSync(distRobotsPath, 'utf8').replace(/^Sitemap:.*$/gim, '').trimEnd();
    const updatedRobots = baseUrl
      ? `${rawRobots}\n\n# Canonical Sitemap Index\nSitemap: ${baseUrl}/sitemap.xml\n`
      : `${rawRobots}\n`;
    fs.writeFileSync(distRobotsPath, updatedRobots, 'utf8');
  }

  const templateHtml = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf8');

  let countCalcs = 0;
  let countGuides = 0;
  let countCategories = 0;
  let countCore = 0;

  // ----------------------------------------------------
  // 1. Core and Legal Pages (Rich Crawl & AdSense Content)
  // ----------------------------------------------------
  console.log('📄 Prerendering Core & Legal Pages...');

  // Home Page (indexable completed categories and calculators only; counts are derived from the active launch rules).
  {
    const homeDesc = `Use ${indexableCalcs.length} double-precision online calculators across ${indexableCategories.length} categories — backed by transparent formulas, worked examples, and ${allPosts.length} guides.`;
    const popularTop = indexableCalcs.filter((c) => c.is_popular).slice(0, 12);
    const fallbackTop = popularTop.length >= 12 ? popularTop : indexableCalcs.slice(0, 12);
    const recentlyAdded = (calcsByCategory.get('statistics-probability') || []).slice(0, 6);

    const homeHtml = renderHtml(templateHtml, {
      title: 'Numeriq – Practical Online Calculators & Clear Answers',
      description: homeDesc,
      canonicalPath: '/',
      schema: baseUrl
        ? [
            {
              '@type': 'Organization',
              '@id': `${baseUrl}/#organization`,
              name: 'Numeriq',
              url: `${baseUrl}/`,
              logo: { '@type': 'ImageObject', url: `${baseUrl}/favicon.svg` },
              image: `${baseUrl}/og-image.jpg`,
              description: 'Practical Calculators. Clear Answers.',
            },
            {
              '@type': 'WebSite',
              '@id': `${baseUrl}/#website`,
              name: 'Numeriq',
              url: `${baseUrl}/`,
              description: homeDesc,
              inLanguage: ['en-US', 'en-GB', 'en-CA', 'en-AU'],
              publisher: { '@id': `${baseUrl}/#organization` },
              potentialAction: {
                '@type': 'SearchAction',
                target: `${baseUrl}/calculators?q={search_term_string}`,
                'query-input': 'required name=search_term_string',
              },
            },
          ]
        : undefined,
      bodyHtml: `
        <div class="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
          ${STATIC_HEADER_HTML}
          <main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 space-y-12">
            <section class="py-8 border-b border-slate-200 dark:border-slate-800 text-center space-y-5">
              <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">Practical Online Calculators. Clear Answers.</h1>
              <p class="text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">Browse ${indexableCalcs.length} double-precision browser calculators across ${indexableCategories.length} categories, each with its governing formula, worked example, and primary references.</p>
              <form action="/calculators" method="get" role="search" class="max-w-xl mx-auto flex gap-2">
                <label for="home-static-search" class="sr-only">Search calculators</label>
                <input id="home-static-search" name="q" type="search" placeholder="Search mortgage, BMI, percentage, t-test..." class="flex-1 min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100" />
                <button type="submit" class="min-h-[44px] px-5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800">Search</button>
              </form>
              <div class="flex flex-wrap justify-center gap-3 pt-1 text-sm">
                <a href="/calculators" class="px-4 py-2.5 bg-blue-700 text-white rounded-lg font-medium">Browse All ${indexableCalcs.length} Calculators</a>
                <a href="/categories" class="px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-lg font-medium">Explore ${indexableCategories.length} Categories</a>
                <a href="/blog" class="px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-lg font-medium">Read ${allPosts.length} Knowledge Guides</a>
              </div>
            </section>

            <section class="space-y-4">
              <div class="flex items-baseline justify-between gap-4">
                <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Popular Calculators</h2>
                <a href="/calculators" class="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline">View all ${indexableCalcs.length} &rarr;</a>
              </div>
              <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                ${fallbackTop
                  .map(
                    (c) => `<li class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"><a href="/calculator/${c.slug}" class="font-bold text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 block">${escapeHtml(c.name)}</a><p class="text-xs text-slate-600 dark:text-slate-400 mt-1">${escapeHtml(c.description)}</p></li>`
                  )
                  .join('\n')}
              </ul>
            </section>

            <section class="space-y-4">
              <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Browse by Category</h2>
              <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                ${indexableCategories
                  .map((cat) => {
                    const count = (calcsByCategory.get(cat.slug) || []).length;
                    return `<li class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"><a href="/category/${cat.slug}" class="font-bold text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 block">${escapeHtml(cat.name)} <span class="font-mono text-xs text-slate-500">(${count})</span></a><p class="text-xs text-slate-600 dark:text-slate-400 mt-1">${escapeHtml(cat.description)}</p></li>`;
                  })
                  .join('\n')}
              </ul>
            </section>

            <section class="space-y-4">
              <div class="flex items-baseline justify-between gap-4">
                <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Recently Added: Statistics &amp; Probability</h2>
                <a href="/category/statistics-probability" class="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline">All 65 statistics tools &rarr;</a>
              </div>
              <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                ${recentlyAdded
                  .map(
                    (c) => `<li class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"><a href="/calculator/${c.slug}" class="font-bold text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 block">${escapeHtml(c.name)}</a><p class="text-xs text-slate-600 dark:text-slate-400 mt-1">${escapeHtml(c.description)}</p></li>`
                  )
                  .join('\n')}
              </ul>
            </section>

            <section class="space-y-4">
              <div class="flex items-baseline justify-between gap-4">
                <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Featured Knowledge Hub Guides</h2>
                <a href="/blog" class="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline">All ${allPosts.length} guides &rarr;</a>
              </div>
              <ul class="grid grid-cols-1 md:grid-cols-3 gap-4">
                ${allPosts
                  .slice(0, 6)
                  .map(
                    (p) => `<li class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"><a href="/guide/${p.slug}" class="font-bold text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 block">${escapeHtml(p.title)}</a><p class="text-xs text-slate-600 dark:text-slate-400 mt-1">${escapeHtml(p.excerpt)}</p></li>`
                  )
                  .join('\n')}
              </ul>
            </section>

            <section class="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <h2 class="text-lg font-bold text-slate-900 dark:text-white">About Numeriq</h2>
              <p class="leading-relaxed">Numeriq runs all ${indexableCalcs.length} calculators directly inside your browser using IEEE 754 64-bit floating-point arithmetic. Every page documents its mathematical equation, step-by-step worked example, and primary external references. Review our <a href="/methodology" class="text-blue-700 dark:text-blue-400 underline">calculation methodology</a>, <a href="/about" class="text-blue-700 dark:text-blue-400 underline">editorial standards</a>, or <a href="/disclaimer" class="text-blue-700 dark:text-blue-400 underline">disclaimers</a>.</p>
            </section>
          </main>
          ${STATIC_TRUST_FOOTER_HTML}
        </div>
      `,
    });
    fs.writeFileSync(path.resolve(distDir, 'index.html'), homeHtml, 'utf8');
    countCore++;
  }

  // 404 Page (dist/404.html)
  {
    const notFoundHtml = renderHtml(templateHtml, {
      title: 'Page Not Found (404) – Numeriq',
      description: 'The requested calculator, computational tool, or educational guide could not be located on Numeriq.',
      canonicalPath: '/404',
      isNoindex: true,
      bodyHtml: `
        <div class="max-w-2xl mx-auto px-4 py-20 text-center">
          <div class="text-5xl font-black font-mono text-teal-600 mb-4">404</div>
          <h1 class="text-3xl font-bold text-slate-900 mb-2">Page Not Found</h1>
          <p class="text-slate-600 mb-8">The requested calculator, guide, or page does not exist or may have been relocated.</p>
          <div class="flex justify-center gap-4">
            <a href="/" class="px-5 py-2.5 bg-teal-600 text-white rounded-xl font-medium">Return Home</a>
            <a href="/calculators" class="px-5 py-2.5 bg-slate-100 text-slate-800 rounded-xl font-medium">Browse All Calculators</a>
          </div>
        </div>
      `,
    });
    fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml, 'utf8');
    countCore++;
  }

  // Rich Directory Pages (/calculators hub, /categories, /blog)
  {
    const categoryGridHtml = indexableCategories
      .map((cat) => {
        const items = calcsByCategory.get(cat.slug) || [];
        return `
          <a href="/category/${cat.slug}" class="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 transition-colors flex flex-col justify-between gap-2">
            <div>
              <div class="flex items-center justify-between gap-2">
                <h2 class="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400">${escapeHtml(cat.name)}</h2>
                <span class="text-xs font-mono text-slate-500 dark:text-slate-400">${items.length}</span>
              </div>
              <p class="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">${escapeHtml(cat.description || '')}</p>
            </div>
            <span class="text-xs font-semibold text-blue-700 dark:text-blue-400 pt-1">Browse ${items.length} tools &rarr;</span>
          </a>
        `;
      })
      .join('\n');

    const popularCalcs = [...indexableCalcs]
      .sort((a, b) => (b.is_popular ? 1 : 0) - (a.is_popular ? 1 : 0) || (a.sort_order ?? 9999) - (b.sort_order ?? 9999))
      .slice(0, 18);

    const popularGridHtml = popularCalcs
      .map(
        (c) => `
          <li class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <span class="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">${escapeHtml(c.category_slug.replace('-', ' '))}</span>
            <a href="/calculator/${c.slug}" class="font-semibold text-sm text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 block mt-0.5">${escapeHtml(c.name)}</a>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">${escapeHtml(c.description)}</p>
          </li>
        `
      )
      .join('\n');

    const directoryHtml = renderHtml(templateHtml, {
      title: `Online Calculators Directory (${indexableCalcs.length} Tools) | Numeriq`,
      description: `Browse ${indexableCalcs.length} free online calculators organized across ${indexableCategories.length} categories including finance, tax, math, statistics, geometry, science, unit conversions, and health.`,
      canonicalPath: '/calculators',
      schema: baseUrl
        ? [
            {
              '@type': 'CollectionPage',
              '@id': `${baseUrl}/calculators`,
              name: `All ${indexableCalcs.length} Online Calculators Directory`,
              url: `${baseUrl}/calculators`,
            },
          ]
        : undefined,
      bodyHtml: `
        <div class="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
          ${STATIC_HEADER_HTML}
          <main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 space-y-10">
            <nav aria-label="Breadcrumb" class="text-xs text-slate-500 dark:text-slate-400"><a href="/" class="hover:underline">Home</a> / <span class="font-semibold text-slate-800 dark:text-slate-200">All Calculators</span></nav>
            <header class="max-w-2xl space-y-2">
              <h1 class="text-3xl font-extrabold text-slate-900 dark:text-white">Online Calculators Directory (${indexableCalcs.length} Tools)</h1>
              <p class="text-slate-600 dark:text-slate-300">Explore ${indexableCalcs.length} browser-based calculators organized across ${indexableCategories.length} categories. Select a category below to view every calculator in that domain, or start with a popular tool.</p>
            </header>
            <section class="space-y-4">
              <h2 class="text-xl font-bold text-slate-900 dark:text-white">Browse by Category</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${categoryGridHtml}</div>
            </section>
            <section class="space-y-4">
              <h2 class="text-xl font-bold text-slate-900 dark:text-white">Popular Calculators</h2>
              <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${popularGridHtml}</ul>
            </section>
          </main>
          ${STATIC_TRUST_FOOTER_HTML}
        </div>
      `,
    });
    writePage('calculators', directoryHtml);
    countCore++;
  }

  {
    const categoriesHtml = renderHtml(templateHtml, {
      title: `All ${indexableCategories.length} Calculator Categories – Numeriq`,
      description: `Explore ${indexableCategories.length} focused domains covering finance, business tax, algebra, statistics, geometry, health, science, home & tech, and unit conversions.`,
      canonicalPath: '/categories',
      schema: baseUrl
        ? [
            {
              '@type': 'CollectionPage',
              '@id': `${baseUrl}/categories`,
              name: `All ${indexableCategories.length} Calculator Categories`,
              url: `${baseUrl}/categories`,
            },
          ]
        : undefined,
      bodyHtml: `
        <div class="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
          ${STATIC_HEADER_HTML}
          <main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 space-y-8">
            <nav aria-label="Breadcrumb" class="text-xs text-slate-500 dark:text-slate-400"><a href="/" class="hover:underline">Home</a> / <span class="font-semibold text-slate-800 dark:text-slate-200">Categories</span></nav>
            <header>
              <h1 class="text-3xl font-extrabold text-slate-900 dark:text-white">All ${indexableCategories.length} Calculator Categories</h1>
              <p class="text-slate-600 dark:text-slate-300 mt-2">Browse ${indexableCalcs.length} double-precision calculators grouped by mathematical, financial, scientific, and everyday utility discipline.</p>
            </header>
            <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${indexableCategories
                .map((cat) => {
                  const catItems = calcsByCategory.get(cat.slug) || [];
                  const topTools = catItems.slice(0, 4);
                  return `
                    <li class="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                      <a href="/category/${cat.slug}" class="text-lg font-bold text-slate-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-400 block">${escapeHtml(cat.name)} (${catItems.length} tools)</a>
                      <p class="text-xs text-slate-600 dark:text-slate-400">${escapeHtml(cat.description)}</p>
                      <div class="pt-2 flex flex-wrap gap-2 text-xs">
                        ${topTools.map((t) => `<a href="/calculator/${t.slug}" class="text-blue-700 dark:text-blue-400 underline">${escapeHtml(t.name)}</a>`).join(' &middot; ')}
                      </div>
                    </li>
                  `;
                })
                .join('\n')}
            </ul>
          </main>
          ${STATIC_TRUST_FOOTER_HTML}
        </div>
      `,
    });
    writePage('categories', categoriesHtml);
    countCore++;
  }

  {
    const blogHtml = renderHtml(templateHtml, {
      title: `Knowledge Hub – ${allPosts.length} Calculation Guides & Formulas | Numeriq`,
      description: `Understand the mathematics, scientific formulas, and 2026 financial frameworks behind Numeriq calculators with ${allPosts.length} step-by-step guides.`,
      canonicalPath: '/blog',
      schema: baseUrl
        ? [
            {
              '@type': 'CollectionPage',
              '@id': `${baseUrl}/blog`,
              name: `Numeriq Knowledge Hub (${allPosts.length} Guides)`,
              url: `${baseUrl}/blog`,
            },
          ]
        : undefined,
      bodyHtml: `
        <div class="max-w-5xl mx-auto px-4 py-10 space-y-8">
          <nav class="text-xs text-slate-500"><a href="/">Home</a> / <span class="font-semibold text-slate-800">Knowledge Hub</span></nav>
          <header>
            <h1 class="text-3xl font-extrabold text-slate-900">Numeriq Knowledge Hub (${allPosts.length} Guides)</h1>
            <p class="text-slate-600 mt-2">In-depth tutorials, worked examples, tax schedules, and mathematical explanations paired directly with Numeriq calculators.</p>
          </header>
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${allPosts
              .map(
                (p) => `
                  <li class="p-5 rounded-2xl border border-slate-200 bg-white space-y-2">
                    <span class="text-xs font-semibold text-emerald-700 uppercase">${escapeHtml(p.categories)} · ${p.read_time} min read</span>
                    <a href="/guide/${p.slug}" class="text-lg font-bold text-slate-900 block">${escapeHtml(p.title)}</a>
                    <p class="text-xs text-slate-600">${escapeHtml(p.excerpt)}</p>
                  </li>
                `
              )
              .join('\n')}
          </ul>
          ${STATIC_TRUST_FOOTER_HTML}
        </div>
      `,
    });
    writePage('blog', blogHtml);
    countCore++;
  }

  // Full Static Legal & Editorial Trust Pages (Mandatory for AdSense, Google & Bing E-E-A-T)
  const legalPages = [
    {
      path: 'about',
      title: 'About & Editorial Standards – Numeriq',
      desc: 'Learn about Numeriq editorial principles, 2026 regulatory benchmarks, double-precision formulas, and reference methodology.',
      heading: 'About Numeriq & Mathematical Standards',
      contentHtml: `
        <div class="space-y-6 text-sm text-slate-700 leading-relaxed">
          <p><strong>Numeriq</strong> was created to connect published mathematical, financial, clinical, and scientific equations with everyday decision-making—offering ${indexableCalcs.length} client-side calculators with transparent equations, worked examples, and ${allPosts.length} explanatory guides.</p>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">1. Published Regulatory &amp; Scientific Equations</h2>
            <p>Financial, tax, retirement, clinical, and engineering calculators implement primary published standards including IRS Revenue Procedure 2025-32 and IRS Notice 2025-67 (2026 brackets, $16,100/$32,200 standard deductions, $24,500 401(k) and $7,500 IRA limits), HMRC 2026–27 allowances, CRA 2026 RRSP/TFSA rules, ATO FY 2026–27 Superannuation thresholds, CDC/WHO health standards, and NIST/CODATA physical constants.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">2. Formula Structure &amp; Quality Standards</h2>
            <ul class="list-disc pl-5 space-y-1.5">
              <li><strong>Primary Source Grounding:</strong> Every regulatory rule and physical constant is documented with its effective date and authoritative institutional link.</li>
              <li><strong>Independent Arithmetic Checks:</strong> Worked examples explicitly declare compounding frequency, payment timing, and intermediate rounding steps.</li>
              <li><strong>Boundary &amp; Edge-Case Guards:</strong> All calculators validate zero divisors, negative domains, empty inputs, and extreme magnitudes cleanly without NaN or Infinity leaks.</li>
              <li><strong>Client-Side Privacy:</strong> Computations execute strictly in your browser using IEEE 754 double-precision JavaScript arithmetic without transmitting entered numbers to external servers.</li>
            </ul>
          </section>
          <section class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
            <h2 class="text-base font-bold text-slate-900">3. Publisher${SHOW_REVIEWER_BOARD ? ', Review Board' : ''} &amp; Contact</h2>
            <ul class="space-y-1 font-mono text-slate-700">
              <li>Publisher / Project: Numeriq</li>
              <li>Editorial responsibility: Numeriq editorial content team</li>
              <li>Contact: use the report-preparation feature on the Contact page; reports are not transmitted automatically.</li>
            </ul>
          </section>
          <p>For questions or formula corrections, prepare a report on the <a href="/contact" class="text-indigo-600 underline font-medium">Contact page</a>. The page creates a copyable report locally; it does not send or store submissions. You can also read our <a href="/editorial-policy" class="text-indigo-600 underline font-medium">Editorial Policy</a>, <a href="/methodology" class="text-indigo-600 underline font-medium">Methodology</a>, and <a href="/disclaimer" class="text-indigo-600 underline font-medium">Disclaimers</a>.</p>
        </div>
      `,
    },
    {
      path: 'editorial-policy',
      title: 'Editorial Policy – Numeriq',
      desc: 'How Numeriq writes, checks, and updates calculators and guides, our citation standards, advertising independence, and non-advice boundaries.',
      heading: 'Editorial Policy',
      contentHtml: `
        <div class="space-y-6 text-sm text-slate-700 leading-relaxed">
          <p class="text-xs font-mono text-slate-500">Last Updated: December 5, 2026</p>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">1. How Calculators &amp; Explanations Are Written</h2>
            <p>Every calculator page pairs a browser-executed equation with an overview, explicit formula notation, variable definitions, a worked example checked against the same engine, common mistakes, FAQs, and primary external references (IRS, CFPB, HMRC, CRA, ATO, CDC, NIH/NHLBI, NIST, ISO, IEEE, WHO, or neutral academic sources).</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">2. Review, Updates &amp; Corrections</h2>
            <p>Time-sensitive calculators (such as tax brackets and contribution limits) are reviewed annually after official publications take effect. Automated tests verify boundary inputs and independent formula benchmarks before release. Prepare a correction report on the Contact page. The form creates a local, copyable summary and does not transmit submissions automatically.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">3. What Numeriq Tools Are Not</h2>
            <p>Numeriq is an educational and analytical reference library, not a licensed advisor. Calculators do not constitute personalized financial, tax, legal, medical, or structural engineering advice.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">4. Advertising Independence</h2>
            <p>When display advertising (such as Google AdSense) is enabled after domain approval, formulas, reference citations, and calculation outputs remain strictly independent of advertisers.</p>
          </section>
          <section class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs font-mono">
            <h2 class="text-sm font-sans font-bold text-slate-900">5. Ownership${SHOW_REVIEWER_BOARD ? ' &amp; Reviewer Attribution' : ''}</h2>
            <p>Publisher / Project: Numeriq</p>
            <p>Editorial responsibility: Numeriq editorial content team</p>
            <p>Corrections: use the local report-preparation feature on the Contact page; submissions are not transmitted automatically.</p>
          </section>
        </div>
      `,
    },
    {
      path: 'methodology',
      title: 'Calculation Methodology & Reference Standards – Numeriq',
      desc: 'How Numeriq structures published equations, 64-bit IEEE 754 floating-point arithmetic, boundary handling, and primary reference sources.',
      heading: 'Numeriq Calculation Methodology & Reference Standards',
      contentHtml: `
        <div class="space-y-6 text-sm text-slate-700 leading-relaxed">
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">1. Arithmetic Precision &amp; Client-Side Execution</h2>
            <p>All ${indexableCalcs.length} published calculators execute strictly inside your browser using IEEE 754 64-bit double-precision arithmetic (~15–17 significant decimal digits). Intermediate steps retain full precision and round only for display.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">2. Primary Domain References</h2>
            <ul class="list-disc pl-5 space-y-1.5">
              <li><strong>Mathematics &amp; Geometry:</strong> Closed-form Euclidean mensuration, trigonometric identities, and algebraic definitions aligned with NIST DLMF and Wolfram MathWorld.</li>
              <li><strong>Finance &amp; Tax:</strong> Declining-balance amortization, compounding schedules, and published 2026 statutory tables (IRS, HMRC, CRA, ATO, CFPB).</li>
              <li><strong>Health &amp; Fitness:</strong> Standardized demographic equations (BMI, Mifflin-St Jeor, US Navy body fat, Karvonen) paired with non-medical notices.</li>
              <li><strong>Science &amp; Unit Conversions:</strong> Exact SI / BIPM conversion factors (NIST SP 811) and CODATA fundamental physical constants.</li>
            </ul>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">3. Boundary Handling &amp; Domain Limits</h2>
            <p>Every calculator enforces explicit domain bounds for zero divisors, negative radicands, non-numeric entries, and invalid geometric inputs (such as triangle inequality violations) before rendering outputs.</p>
          </section>
          <p>See also: <a href="/about" class="text-indigo-600 underline font-medium">About &amp; Standards</a> · <a href="/disclaimer" class="text-indigo-600 underline font-medium">Disclaimers</a> · <a href="/contact" class="text-indigo-600 underline font-medium">Contact</a>.</p>
        </div>
      `,
    },
    {
      path: 'privacy',
      title: 'Privacy Policy – Numeriq (GDPR & CCPA Compliant)',
      desc: 'Numeriq privacy policy: client-side calculation privacy, local browser storage, Google AdSense advertising cookies, GDPR, CCPA, and PIPEDA rights.',
      heading: 'Privacy Policy (GDPR, UK GDPR & CCPA Compliant)',
      contentHtml: `
        <div class="space-y-6 text-sm text-slate-700 leading-relaxed">
          <p class="text-xs font-mono text-slate-500">Last Updated: November 20, 2026</p>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">1. Client-Side Calculation Privacy</h2>
            <p><strong>Numeriq</strong> executes all calculator computations directly inside your browser. Financial figures, tax salaries, health measurements, and dates entered into tools are never stored on or transmitted to an application database.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">2. First-Party Browser Storage</h2>
            <p>Numeriq uses non-personal browser <code>localStorage</code> keys strictly on your device to remember optional UI preferences: light/dark theme (<code>calc_theme</code>), bookmarked tools and guides (<code>calc_saved_calcs</code>, <code>calc_saved_posts</code>), local usage sorting (<code>numeriq_calc_usage</code>), recent calculation snapshots (<code>numeriq_calculation_history</code>), scratchpad notes (<code>numeriq_calculator_notes</code>), decimal rounding preference (<code>numeriq_rounding_precision</code>), and local feedback drafts (<code>numeriq_editorial_feedback</code>). You can inspect or clear all entries anytime via browser controls or in-app clear buttons.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">3. Google AdSense, Advertising &amp; Third-Party Cookies</h2>
            <p>When display advertising (including Google AdSense) is enabled following domain approval and regional consent verification, third-party vendors including Google use cookies to serve ads based on a visitor's prior visits to this site or other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your visit to this site and/or other sites on the Internet. Where required (EEA, UK, Switzerland), non-essential advertising cookies remain blocked until you give consent via a Consent Management Platform (CMP).</p>
            <ul class="list-disc pl-5 space-y-1">
              <li>Opt out of personalized Google ads: <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" class="text-indigo-600 underline">google.com/settings/ads</a></li>
              <li>Opt out of participating third-party vendor cookies: <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" class="text-indigo-600 underline">aboutads.info/choices</a></li>
              <li>How Google uses information from partner sites: <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" class="text-indigo-600 underline">policies.google.com/technologies/ads</a></li>
            </ul>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">4. International Privacy Rights (GDPR, CCPA/CPRA, PIPEDA)</h2>
            <p>Numeriq does not sell personal data. Visitors in the EEA, UK, California and other US states, Canada, Australia, and New Zealand retain consent, access, and opt-out controls. Prepare a local report through our <a href="/contact" class="text-indigo-600 underline font-medium">Contact page</a>. The form does not transmit submissions; a verified privacy contact channel must be added before public launch.</p>
          </section>
        </div>
      `,
    },
    {
      path: 'terms',
      title: 'Terms of Service & Usage Agreement – Numeriq',
      desc: 'Terms of service and mathematical calculation guidelines for Numeriq online tools, educational guides, intellectual property, and warranties.',
      heading: 'Terms of Service & Mathematical Usage Agreement',
      contentHtml: `
        <div class="space-y-6 text-sm text-slate-700 leading-relaxed">
          <p class="text-xs font-mono text-slate-500">Effective Date: November 20, 2026</p>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p>By accessing and using the interactive calculators, formulas, and Knowledge Hub guides published on <strong>Numeriq</strong>, you agree to be bound by these Terms of Service and applicable laws.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">2. Educational Use License &amp; Intellectual Property</h2>
            <p>You are granted permission to use Numeriq tools and guides for personal, academic, and analytical evaluation. Automated scraping, mirroring, or commercial redistribution of compiled specifications and editorial libraries without written authorization is prohibited.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">3. Disclaimer of Warranties &amp; Limitation of Liability</h2>
            <p>All calculators and reference articles are provided on an "as is" basis for educational planning. Numeriq disclaims liability for financial, medical, structural, or commercial outcomes arising from reliance on unverified estimates. Always confirm contractual, tax, and clinical decisions with qualified professionals.</p>
          </section>
        </div>
      `,
    },
    {
      path: 'disclaimer',
      title: 'Mathematical, Financial & Medical Disclaimers – Numeriq',
      desc: 'Statutory disclaimers for financial estimates, 2026 tax models, medical formulas (BMI, TDEE, pregnancy), and engineering calculators on Numeriq.',
      heading: 'Statutory Financial, Medical & Engineering Disclaimers',
      contentHtml: `
        <div class="space-y-6 text-sm text-slate-700 leading-relaxed">
          <p class="text-xs font-mono text-slate-500">Last Updated: November 20, 2026</p>
          <section class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900">
            <h2 class="text-base font-bold mb-1">General Educational Notice</h2>
            <p class="text-xs">All interactive calculators and educational guides on Numeriq are provided solely for informational and planning illustration. Nothing on Numeriq constitutes licensed financial, tax, legal, medical, or structural engineering advice.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">1. Financial, Tax &amp; Investment Estimates</h2>
            <p>Mortgage, loan, retirement, compounding, and tax models depend on user assumptions and statutory snapshots (such as 2026 IRS, HMRC, CRA, and ATO schedules). Consult a Certified Public Accountant (CPA) or Certified Financial Planner (CFP) before signing binding agreements or filing returns.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">2. Health, Nutrition &amp; Clinical Calculators</h2>
            <p>BMI, TDEE, body fat, heart rate, clinical scoring, and due date tools reflect broad demographic equations and do not diagnose medical conditions or replace licensed care from a physician (MD) or registered dietitian (RD).</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-xl font-bold text-slate-900">3. Engineering, Construction &amp; Energy Estimators</h2>
            <p>Concrete volume, lumber, HVAC, electrical, and solar sizing outputs are preliminary approximations and never substitute for local municipal building codes or stamped Professional Engineer (PE) blueprints.</p>
          </section>
        </div>
      `,
    },
    {
      path: 'contact',
      title: 'Contact Numeriq – Feedback & Formula Reports',
      desc: 'Contact Numeriq to report mathematical edge cases, formula questions, or compliance inquiries.',
      heading: 'Contact Numeriq',
      contentHtml: `
        <div class="space-y-6 text-sm text-slate-700 leading-relaxed">
          <p>We welcome boundary-case bug reports, accessibility feedback, and general inquiries across any of our ${indexableCalcs.length} calculators and ${allPosts.length} Knowledge Hub guides.</p>
          <section class="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5 text-xs">
            <h2 class="text-sm font-sans font-bold text-slate-900">Contact &amp; Report Delivery</h2>
            <p>This pre-launch site does not publish an unverified email address or physical mailing address. The Contact page prepares a report locally in your browser. It does not send, receive, or store submissions. Before public launch, the publisher must add a verified contact channel.</p>
          </section>
          <section class="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <h2 class="text-lg font-bold text-slate-900">How to Prepare a Formula or Content Report</h2>
            <ul class="list-disc pl-5 space-y-1.5">
              <li>Include the exact calculator or guide URL path (for example, <code>/calculator/mortgage-calculator</code>).</li>
              <li>List every entered input value, dropdown option, and unit selection used.</li>
              <li>State the displayed output alongside your expected analytical figure and primary source reference.</li>
            </ul>
            <p class="text-xs text-slate-500 pt-2">This interactive workspace operates client-side without collecting form submissions on external servers. Use the interactive summary formatter on this page to copy a structured report cleanly.</p>
          </section>
        </div>
      `,
    },
  ];

  for (const page of legalPages) {
    const pageHtml = renderHtml(templateHtml, {
      title: page.title,
      description: page.desc,
      canonicalPath: `/${page.path}`,
      schema: baseUrl
        ? [
            {
              '@type': 'WebPage',
              '@id': `${baseUrl}/${page.path}`,
              name: page.heading,
              description: page.desc,
              url: `${baseUrl}/${page.path}`,
              inLanguage: 'en-US',
            },
          ]
        : undefined,
      bodyHtml: `
        <article class="max-w-4xl mx-auto px-4 py-12 space-y-6">
          <nav class="text-xs text-slate-500"><a href="/">Home</a> / <span class="font-semibold text-slate-800">${escapeHtml(page.heading)}</span></nav>
          <header class="border-b border-slate-200 pb-4">
            <h1 class="text-3xl font-extrabold text-slate-900">${escapeHtml(page.heading)}</h1>
            <p class="text-slate-600 mt-2">${escapeHtml(page.desc)}</p>
          </header>
          ${page.contentHtml}
          ${STATIC_TRUST_FOOTER_HTML}
        </article>
      `,
    });
    writePage(page.path, pageHtml);
    countCore++;
  }

  // Saved page (noindex utility workspace)
  {
    const savedHtml = renderHtml(templateHtml, {
      title: 'Saved Calculators & Bookmarked Guides – Numeriq',
      description: 'Access your bookmarked formulas, saved calculation tools, and favorite editorial guides in one private browser workspace.',
      canonicalPath: '/saved',
      isNoindex: true,
      bodyHtml: `
        <div class="max-w-4xl mx-auto px-4 py-12 space-y-6">
          <nav class="text-xs text-slate-500"><a href="/">Home</a> / <span class="font-semibold text-slate-800">Saved Workspace</span></nav>
          <h1 class="text-3xl font-extrabold text-slate-900">Your Saved Calculators &amp; Workspace</h1>
          <p class="text-slate-600">Bookmarked calculators and Knowledge Hub guides are stored privately inside your browser's local storage.</p>
          <div class="flex gap-3">
            <a href="/calculators" class="px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium">Browse Calculators</a>
            <a href="/blog" class="px-4 py-2 bg-slate-100 text-slate-800 rounded-lg text-sm font-medium">Explore Guides</a>
          </div>
          ${STATIC_TRUST_FOOTER_HTML}
        </div>
      `,
    });
    writePage('saved', savedHtml);
    countCore++;
  }

  // Side-by-Side Compare workspace (noindex utility route)
  {
    const compareHtml = renderHtml(templateHtml, {
      title: 'Side-by-Side Calculator Comparison – Numeriq',
      description: 'Compare any two Numeriq calculators in a live split-pane layout, including Loan vs. Savings and Mortgage vs. Investing.',
      canonicalPath: '/compare',
      isNoindex: true,
      bodyHtml: `
        <div class="max-w-4xl mx-auto px-4 py-12 space-y-6">
          <nav class="text-xs text-slate-500"><a href="/">Home</a> / <span class="font-semibold text-slate-800">Side-by-Side Compare</span></nav>
          <h1 class="text-3xl font-extrabold text-slate-900">Side-by-Side Calculator Comparison</h1>
          <p class="text-slate-600">Select two calculators to run in a split-pane layout and compare results in real time.</p>
          <div class="flex gap-3">
            <a href="/calculator/loan-calculator" class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium">Loan Calculator</a>
            <a href="/calculator/savings-goal-calculator" class="px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium">Savings Goal Calculator</a>
          </div>
          ${STATIC_TRUST_FOOTER_HTML}
        </div>
      `,
    });
    writePage('compare', compareHtml);
    countCore++;
  }

  // ----------------------------------------------------
  // 2. Category Pages (9 completed indexable; 2 unfinished marked noindex, nofollow)
  // ----------------------------------------------------
  console.log(`📁 Prerendering ${allCategories.length} Category Directories (${indexableCategories.length} indexable, ${allCategories.length - indexableCategories.length} noindex)...`);

  for (const cat of allCategories) {
    const catIsIndexable = isIndexableCategory(cat.slug);
    const catCalcs = calcsByCategory.get(cat.slug) || [];
    const catTitle = `${cat.name} Calculators (Free Online Tools) – Numeriq`;
    const catDesc = `Browse ${catCalcs.length} ${cat.name} calculators available on Numeriq. Double-precision formulas and worked examples for ${cat.description}`;
    const canonicalPath = `/category/${cat.slug}`;

    const calcsListHtml = catCalcs
      .map(
        (c) => `
      <li class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400 dark:hover:border-blue-600">
        <a href="/calculator/${c.slug}" class="font-bold text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 block">${escapeHtml(c.name)}</a>
        <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">${escapeHtml(c.description)}</p>
        ${c.formula ? `<div class="mt-2 text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 inline-block px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">${escapeHtml(c.formula)}</div>` : ''}
      </li>
    `
      )
      .join('\n');

    const categoryNoticeHtml =
      cat.slug === 'health-fitness'
        ? `<div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300" role="note"><strong>Informational Health Notice:</strong> These health and fitness calculators provide general informational estimates from standard published equations and do not replace medical advice or professional healthcare guidance.</div>`
        : cat.slug === 'finance' || cat.slug === 'business-tax'
          ? `<div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300" role="note"><strong>Informational Notice:</strong> Results are provided for educational planning only and do not constitute licensed financial, tax, or legal advice.</div>`
          : '';

    const catTotalPages = Math.max(1, Math.ceil(catCalcs.length / 36));
    const catPaginationHtml =
      catTotalPages > 1
        ? `
          <nav aria-label="Category calculators pagination" class="flex flex-wrap items-center justify-center gap-2 pt-4">
            ${Array.from({ length: catTotalPages }, (_, idx) => idx + 1)
              .map((p) => {
                const pageHref = p === 1 ? `/category/${cat.slug}` : `/category/${cat.slug}?page=${p}`;
                return `<a href="${pageHref}"${p === 1 ? ' aria-current="page"' : ''} class="min-w-[44px] min-h-[44px] inline-flex items-center justify-center px-3 py-1.5 rounded-lg border text-xs font-semibold ${
                  p === 1
                    ? 'bg-slate-900 dark:bg-blue-700 text-white border-slate-900 dark:border-blue-700'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                }">${p}</a>`;
              })
              .join('\n            ')}
          </nav>
        `
        : '';

    const siblingCategoriesHtml = `
      <aside aria-label="Browse other categories" class="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
        <h2 class="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">Other Categories</h2>
        <ul class="space-y-1.5 text-xs">
          ${indexableCategories
            .filter((s) => s.slug !== cat.slug)
            .map((s) => {
              const cnt = (calcsByCategory.get(s.slug) || []).length;
              return `<li><a href="/category/${s.slug}" class="flex items-center justify-between py-1 text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400"><span>${escapeHtml(s.name)}</span><span class="font-mono text-slate-400">${cnt}</span></a></li>`;
            })
            .join('\n          ')}
        </ul>
      </aside>
    `;

    const catHtml = renderHtml(templateHtml, {
      title: catTitle,
      description: catDesc,
      canonicalPath,
      isNoindex: !catIsIndexable,
      nofollow: !catIsIndexable,
      schema:
        catIsIndexable && baseUrl
          ? [
              {
                '@type': 'CollectionPage',
                '@id': `${baseUrl}${canonicalPath}`,
                name: `${cat.name} Calculators`,
                description: catDesc,
                url: `${baseUrl}${canonicalPath}`,
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                  { '@type': 'ListItem', position: 2, name: 'Categories', item: `${baseUrl}/categories` },
                  { '@type': 'ListItem', position: 3, name: cat.name, item: `${baseUrl}${canonicalPath}` },
                ],
              },
            ]
          : undefined,
      bodyHtml: catIsIndexable
        ? `
        <div class="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
          ${STATIC_HEADER_HTML}
          <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-10">
            <nav aria-label="Breadcrumb" class="text-xs text-slate-500 dark:text-slate-400 mb-4">
              <a href="/" class="hover:underline">Home</a> / <a href="/categories" class="hover:underline">Categories</a> / <span class="font-semibold text-slate-800 dark:text-slate-200">${escapeHtml(cat.name)}</span>
            </nav>
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div class="lg:col-span-9 space-y-6">
                <header>
                  <p class="text-xs font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-wider">Category Directory</p>
                  <h1 class="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">${escapeHtml(cat.name)} Calculators</h1>
                  <p class="text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">${escapeHtml(cat.description)} (${catCalcs.length} calculators available).</p>
                </header>
                ${categoryNoticeHtml}
                <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  ${calcsListHtml}
                </ul>
                ${catPaginationHtml}
                ${renderReservedAdSlot('category-bottom', 'min-h-[90px]')}
              </div>
              <div class="lg:col-span-3 space-y-6">
                ${siblingCategoriesHtml}
                ${renderReservedAdSlot('category-sidebar', 'min-h-[250px]')}
              </div>
            </div>
          </main>
          ${STATIC_TRUST_FOOTER_HTML}
        </div>
      `
        : `
        <div class="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
          ${STATIC_HEADER_HTML}
          <main class="flex-1 max-w-3xl w-full mx-auto px-4 py-16 text-center space-y-4">
            <h1 class="text-3xl font-extrabold text-slate-900 dark:text-white">${escapeHtml(cat.name)} Calculators (In Preparation)</h1>
            <p class="text-sm text-slate-600 dark:text-slate-400">This category is currently excluded from public indexing while editorial review is pending.</p>
            <div class="pt-2">
              <a href="/calculators" class="inline-block px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-semibold">Browse Published Calculators</a>
            </div>
          </main>
          ${STATIC_TRUST_FOOTER_HTML}
        </div>
      `,
    });

    writePage(`category/${cat.slug}`, catHtml);
    countCategories++;
  }

  // ----------------------------------------------------
  // 3. Calculator Pages (864 indexable; 136 noindex: 105 unfinished plus 31 held)
  // ----------------------------------------------------
  console.log(`🧮 Prerendering ${allCalcs.length} Calculator Pages (${indexableCalcs.length} indexable, ${allCalcs.length - indexableCalcs.length} noindex)...`);

  for (const calc of allCalcs) {
    const calcIsIndexable = isIndexableCalculator(calc.slug, calc.category_slug);
    const spec = getCalculatorSpec(calc.slug);
    const editorial = getCalculatorEditorial(calc.slug, calc.name, calc.category_slug, calc.formula);
    const faqs = getFaqsForCalculator(calc.slug, calc.name, calc.category_slug, calc.formula);

    const calcTitle = getCalculatorSeoTitle(calc);
    const calcDesc = calc.meta_description || calc.description;
    const canonicalPath = `/calculator/${calc.slug}`;
    const fullUrl = baseUrl ? `${baseUrl}${canonicalPath}` : '';

    const cat =
      allCategories.find((c) => c.slug === calc.category_slug) || { name: calc.category_slug, slug: calc.category_slug };

    const preferredRelated = Array.isArray(editorial?.relatedCalculatorSlugs)
      ? editorial.relatedCalculatorSlugs
          .map((s: string) => calcBySlugMap.get(s))
          .filter(
            (item: any) =>
              Boolean(item) &&
              item.slug !== calc.slug &&
              item.category_slug === calc.category_slug &&
              (!calcIsIndexable || isIndexableCalculator(item.slug, item.category_slug))
          )
      : [];
    const seenRelated = new Set(preferredRelated.map((item: any) => item.slug));
    const categoryPad = (calcsByCategory.get(calc.category_slug) || []).filter(
      (c) =>
        c.slug !== calc.slug &&
        !seenRelated.has(c.slug) &&
        (!calcIsIndexable || isIndexableCalculator(c.slug, c.category_slug))
    );
    const siblingCalcs = [...preferredRelated, ...categoryPad].slice(0, 6);
    const relatedGuides = getRelatedPostsForCalculator(calc.slug).slice(0, 3);

    const staticCalcCardHtml = buildStaticCalculatorCard(spec, calc);

    const hasFormula = Boolean(editorial?.formulaDisplay?.formula || calc.formula);
    const hasWorkedExample = Boolean(editorial?.workedExample);
    const hasFaqs = Array.isArray(faqs) && faqs.length > 0;
    const hasRefs = Array.isArray(editorial?.references) && editorial.references.length > 0;

    const tocHtml = `
      <nav aria-label="On this page" class="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 dark:border-slate-800 pb-3 text-xs font-medium text-slate-600 dark:text-slate-300">
        <span class="font-semibold uppercase tracking-wider text-slate-400">Contents:</span>
        <a href="#overview" class="hover:text-blue-700 dark:hover:text-blue-400 hover:underline">Overview</a>
        ${hasFormula ? '<a href="#formula" class="hover:text-blue-700 dark:hover:text-blue-400 hover:underline">Formula</a>' : ''}
        ${hasWorkedExample ? '<a href="#worked-example" class="hover:text-blue-700 dark:hover:text-blue-400 hover:underline">Worked Example</a>' : ''}
        ${hasFaqs ? '<a href="#faq" class="hover:text-blue-700 dark:hover:text-blue-400 hover:underline">FAQs</a>' : ''}
        ${hasRefs ? '<a href="#references" class="hover:text-blue-700 dark:hover:text-blue-400 hover:underline">References</a>' : ''}
        <a href="#related" class="hover:text-blue-700 dark:hover:text-blue-400 hover:underline">Related Calculators</a>
      </nav>
    `;

    const categoryDisclaimerHtml =
      calc.category_slug === 'health-fitness'
        ? `<div role="note" class="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 mb-6"><strong>Health Disclaimer:</strong> Provided for general educational estimation only. Not a substitute for diagnosis or advice from a qualified healthcare professional.</div>`
        : calc.category_slug === 'finance' || calc.category_slug === 'business-tax'
          ? `<div role="note" class="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 mb-6"><strong>Financial &amp; Tax Disclaimer:</strong> Provided for educational planning illustration only. Confirm tax, investment, or contractual figures with a qualified advisor.</div>`
          : '';

    const editorialHtml = editorial
      ? `
      <section id="overview" class="mt-6 border-t border-slate-200 dark:border-slate-800 pt-6 space-y-6">
        <div>
          <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-2">How It Works &amp; Mathematical Principles</h2>
          <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-3">${escapeHtml(editorial.overview || '')}</p>
          ${editorial.detailedExplanation ? `<p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">${escapeHtml(editorial.detailedExplanation)}</p>` : ''}
        </div>

        ${
          editorial.formulaDisplay?.formula
            ? `
          <div id="formula" class="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 class="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Governing Equation</h3>
            <div class="font-mono text-xs sm:text-sm text-blue-800 dark:text-blue-300 bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-200 dark:border-slate-800 overflow-x-auto">${escapeHtml(editorial.formulaDisplay.formula)}</div>
          </div>
        `
            : ''
        }

        ${
          editorial.formulaDisplay?.variableDefinitions && editorial.formulaDisplay.variableDefinitions.length > 0
            ? `
          <div>
            <h3 class="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-2">Variable Definitions &amp; Units</h3>
            <div class="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg">
              <table class="w-full text-left text-xs">
                <thead class="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400"><tr><th class="p-2.5">Variable</th><th class="p-2.5">Name</th><th class="p-2.5">Unit</th></tr></thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-950">${editorial.formulaDisplay.variableDefinitions.map((v: any) => `<tr><td class="p-2.5 font-mono font-bold text-blue-700 dark:text-blue-400">${escapeHtml(v.symbol)}</td><td class="p-2.5 text-slate-800 dark:text-slate-200">${escapeHtml(v.name)}</td><td class="p-2.5 text-slate-500 dark:text-slate-400">${escapeHtml(v.unit || 'Standard')}</td></tr>`).join('')}</tbody>
              </table>
            </div>
          </div>
        `
            : ''
        }

        ${
          editorial.workedExample
            ? `
          <div id="worked-example" class="p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl space-y-2">
            <h3 class="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-slate-100">Step-by-Step Worked Calculation Example</h3>
            ${formatWorkedExample(editorial.workedExample)}
          </div>
        `
            : ''
        }

        ${formatCommonMistakes(editorial.commonMistakes)}

        ${renderReservedAdSlot('mid-editorial', 'min-h-[90px]')}

        ${
          hasRefs
            ? `
          <div id="references" class="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs space-y-2">
            <h3 class="font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Authoritative Sources &amp; References</h3>
            <ul class="list-disc pl-4 space-y-1.5 text-slate-700 dark:text-slate-300">
              ${editorial.references
                .map(
                  (r: any) =>
                    `<li><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="text-blue-700 dark:text-blue-400 underline font-semibold">${escapeHtml(r.name)}</a> — ${escapeHtml(r.organization)}${r.effectiveDate ? ` (${escapeHtml(r.effectiveDate)})` : ''}: ${escapeHtml(r.note)}</li>`
                )
                .join('\n')}
            </ul>
          </div>
        `
            : ''
        }

        <div class="p-5 bg-slate-100/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Methodology &amp; Limitations</h3>
            <span class="font-mono text-slate-500 dark:text-slate-400">Updated: ${escapeHtml(editorial.eeat?.lastVerifiedDate || editorial.editorialReview?.reviewDate || '2026-11-20')}${editorial.eeat?.taxOrRegulationYear ? ` · ${escapeHtml(editorial.eeat.taxOrRegulationYear)}` : ''}</span>
          </div>
          <p class="text-slate-700 dark:text-slate-200"><strong>Numeriq</strong></p>
          <p class="text-slate-600 dark:text-slate-300">${escapeHtml(editorial.eeat?.methodology || editorial.editorialReview?.accuracyStandard || '')}</p>
          ${
            Array.isArray(editorial.eeat?.limitations) && editorial.eeat.limitations.length > 0
              ? `<ul class="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300">${editorial.eeat.limitations.map((l: string) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>`
              : ''
          }
          <p class="text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200 dark:border-slate-800"><strong>Non-Advice Notice:</strong> ${escapeHtml(editorial.eeat?.nonAdviceDisclaimer || 'Outputs are provided strictly for educational and planning illustration; consult a licensed advisor for individualized financial, tax, or legal advice.')} · <a href="/methodology" class="text-blue-700 dark:text-blue-400 underline">Methodology</a> · <a href="/about" class="text-blue-700 dark:text-blue-400 underline">Standards</a> · <a href="/disclaimer" class="text-blue-700 dark:text-blue-400 underline">Disclaimers</a></p>
        </div>
      </section>
    `
      : '';

    const faqsHtml = hasFaqs
      ? `
      <section id="faq" class="mt-8 border-t border-slate-200 dark:border-slate-800 pt-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h2>
        <div class="space-y-3">
          ${faqs
            .map(
              (f: any) => `
            <details class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <summary class="font-semibold text-sm text-slate-900 dark:text-slate-100 cursor-pointer">${escapeHtml(f.question)}</summary>
              <p class="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(f.answer)}</p>
            </details>
          `
            )
            .join('\n')}
        </div>
      </section>
    `
      : '';

    const internalLinksHtml = `
      <section id="related" class="mt-8 border-t border-slate-200 dark:border-slate-800 pt-6 space-y-4">
        ${
          siblingCalcs.length > 0
            ? `
          <div>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-3">More ${escapeHtml(cat.name)} Tools</h2>
            <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              ${siblingCalcs
                .map(
                  (s) => `<li class="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"><a href="/calculator/${s.slug}" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline block">${escapeHtml(s.name)}</a><span class="text-slate-500 dark:text-slate-400 mt-0.5 block line-clamp-2">${escapeHtml(s.description || '')}</span></li>`
                )
                .join('\n')}
            </ul>
          </div>
        `
            : ''
        }
        ${
          relatedGuides.length > 0
            ? `
          <div>
            <h3 class="text-base font-bold text-slate-900 dark:text-white mb-2">Related Knowledge Hub Guides</h3>
            <ul class="space-y-1 text-xs">
              ${relatedGuides
                .map(
                  (g) => `<li><a href="/guide/${g.slug}" class="text-blue-700 dark:text-blue-400 font-medium hover:underline">${escapeHtml(g.title)}</a></li>`
                )
                .join('\n')}
            </ul>
          </div>
        `
            : ''
        }
      </section>
    `;

    const schemaGraph: Record<string, any>[] | undefined =
      calcIsIndexable && baseUrl
        ? [
            {
              '@type': 'WebApplication',
              '@id': fullUrl,
              name: calc.name,
              applicationCategory: 'EducationalApplication',
              operatingSystem: 'All',
              url: fullUrl,
              description: calc.description,
              inLanguage: ['en-US', 'en-GB', 'en-CA', 'en-AU'],
              dateModified: editorial?.eeat?.lastVerifiedDate || '2026-11-20',
              author: { '@type': 'Organization', name: 'Numeriq' },
              publisher: { '@type': 'Organization', name: 'Numeriq', url: `${baseUrl}/` },
              publishingPrinciples: `${baseUrl}/about`,
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
              ...(calc.formula ? { featureList: `Formula: ${calc.formula}` } : {}),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                { '@type': 'ListItem', position: 2, name: 'Calculators', item: `${baseUrl}/calculators` },
                { '@type': 'ListItem', position: 3, name: cat.name, item: `${baseUrl}/category/${cat.slug}` },
                { '@type': 'ListItem', position: 4, name: calc.name, item: fullUrl },
              ],
            },
          ]
        : undefined;

    const calcHtml = renderHtml(templateHtml, {
      title: calcTitle,
      description: calcDesc,
      canonicalPath,
      isNoindex: !calcIsIndexable,
      nofollow: !calcIsIndexable,
      schema: schemaGraph,
      bodyHtml: `
        <div class="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
          ${STATIC_HEADER_HTML}
          <main class="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
            <article>
              <nav aria-label="Breadcrumb" class="text-xs text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-1.5 flex-wrap">
                <a href="/" class="hover:underline">Home</a> / <a href="/calculators" class="hover:underline">Calculators</a>${calcIsIndexable ? ` / <a href="/category/${cat.slug}" class="hover:underline">${escapeHtml(cat.name)}</a>` : ''} / <span class="font-semibold text-slate-800 dark:text-slate-200">${escapeHtml(calc.name)}</span>
              </nav>

              <header class="border-b border-slate-200 dark:border-slate-800 pb-5 mb-6">
                <p class="text-xs font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-wider">${escapeHtml(cat.name)} &middot; Double-Precision Tool</p>
                <h1 class="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">${escapeHtml(calc.name)}</h1>
                <p class="text-slate-600 dark:text-slate-300 text-sm mt-2 leading-relaxed">${escapeHtml(calc.description)}</p>
              </header>

              ${staticCalcCardHtml}
              ${renderReservedAdSlot('post-results', 'min-h-[90px]')}
              ${tocHtml}
              ${categoryDisclaimerHtml}
              ${editorialHtml}
              ${faqsHtml}
              ${internalLinksHtml}
            </article>
          </main>
          ${STATIC_TRUST_FOOTER_HTML}
        </div>
      `,
    });

    writePage(`calculator/${calc.slug}`, calcHtml);
    countCalcs++;
  }

  // ----------------------------------------------------
  // 4. All Editorial Guide Pages
  // ----------------------------------------------------
  console.log(`📚 Prerendering ${allPosts.length} Editorial Guides...`);

  for (const post of allPosts) {
    const postTitle = getGuideSeoTitle(post);
    const postDesc = post.meta_description || post.excerpt;
    const canonicalPath = `/guide/${post.slug}`;
    const fullUrl = baseUrl ? `${baseUrl}${canonicalPath}` : '';

    const contentHtml = markdownToHtml(post.content);
    const rawRelatedCalc = getRelatedCalculatorForPost(post.slug);
    const relatedCalc =
      rawRelatedCalc && isIndexableCalculator(rawRelatedCalc.slug, rawRelatedCalc.category_slug) ? rawRelatedCalc : undefined;
    const updatedDate = String(post.updated_at || post.published_at || post.created_at || '2026-11-20').split('T')[0];

    const postHtml = renderHtml(templateHtml, {
      title: postTitle,
      description: postDesc,
      canonicalPath,
      type: 'article',
      schema: baseUrl
        ? [
            {
              '@type': 'Article',
              '@id': fullUrl,
              headline: post.title,
              description: post.excerpt,
              url: fullUrl,
              image: `${baseUrl}/og-image.jpg`,
              inLanguage: 'en-US',
              author: { '@type': 'Organization', name: 'Numeriq' },
              publisher: {
                '@type': 'Organization',
                name: 'Numeriq',
                url: `${baseUrl}/`,
                logo: { '@type': 'ImageObject', url: `${baseUrl}/favicon.svg` },
              },
              datePublished: post.published_at || post.created_at || '2024-11-15T10:00:00Z',
              dateModified: post.updated_at || post.published_at || post.created_at || '2026-11-20T10:00:00Z',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                { '@type': 'ListItem', position: 2, name: 'Knowledge Hub', item: `${baseUrl}/blog` },
                { '@type': 'ListItem', position: 3, name: post.title, item: fullUrl },
              ],
            },
          ]
        : undefined,
      bodyHtml: `
        <article class="max-w-4xl mx-auto px-4 py-8 space-y-6">
          <nav class="text-xs text-slate-500">
            <a href="/">Home</a> / <a href="/blog">Knowledge Hub</a> / <span class="font-semibold text-slate-800">${escapeHtml(post.title)}</span>
          </nav>

          <header class="border-b border-slate-200 pb-5">
            <span class="text-xs font-semibold text-emerald-600 uppercase tracking-wider">${escapeHtml(post.categories || 'Guide')} · ${post.read_time || 5} min read</span>
            <h1 class="text-3xl font-extrabold text-slate-900 mt-1">${escapeHtml(post.title)}</h1>
            <p class="text-slate-600 text-base mt-2 leading-relaxed">${escapeHtml(post.excerpt)}</p>
            <div class="mt-3 text-xs text-slate-500">By Numeriq · Updated ${escapeHtml(updatedDate)}</div>
          </header>

          ${
            relatedCalc
              ? `
            <div class="p-4 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-between gap-4">
              <div>
                <span class="text-[11px] font-bold uppercase text-indigo-700 block">Interactive Companion Tool</span>
                <a href="/calculator/${relatedCalc.slug}" class="text-sm font-bold text-slate-900 underline">${escapeHtml(relatedCalc.name)}</a>
              </div>
              <a href="/calculator/${relatedCalc.slug}" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold">Launch Tool</a>
            </div>
          `
              : ''
          }

          <div class="prose prose-slate max-w-none text-slate-800 leading-relaxed">
            ${contentHtml}
          </div>

          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
            <strong>Editorial &amp; Informational Notice:</strong> Published by Numeriq for educational illustration. Confirm individualized financial, tax, engineering, or health decisions with a qualified professional. <a href="/about" class="text-indigo-600 underline">Editorial Standards</a> · <a href="/disclaimer" class="text-indigo-600 underline">Disclaimers</a> · <a href="/privacy" class="text-indigo-600 underline">Privacy Policy</a>
          </div>

          ${STATIC_TRUST_FOOTER_HTML}
        </article>
      `,
    });

    writePage(`guide/${post.slug}`, postHtml);
    countGuides++;
  }

  console.log('\n====================================================');
  console.log('✅ NUMERIQ PRERENDERING SUMMARY REPORT');
  console.log('====================================================');
  console.log(`  📄 Core & Legal Pages:   ${countCore}`);
  console.log(`  📁 Category Directories: ${countCategories}`);
  console.log(`  🧮 Calculator Pages:     ${countCalcs}`);
  console.log(`  📚 Editorial Guides:     ${countGuides}`);
  console.log(`  -----------------------------------------`);
  console.log(`  🎉 TOTAL HTML PAGES:     ${countCore + countCategories + countCalcs + countGuides}`);
  console.log('====================================================\n');
}

runPrerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});

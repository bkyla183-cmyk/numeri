import fs from 'node:fs';
import path from 'node:path';

type Guide = { slug?: string; content?: string; published?: boolean | string };
type Calculator = { slug?: string };

const readJson = <T>(relativePath: string): T => {
  const filePath = path.resolve(process.cwd(), relativePath);
  return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
};

const posts = readJson<Guide[]>('src/data/postsData.json');
const calculators = readJson<Calculator[]>('src/data/allCalculatorsData.json');
const guideSlugs = new Set(posts.map((post) => post.slug).filter((slug): slug is string => Boolean(slug)));
const calculatorSlugs = new Set(calculators.map((calc) => calc.slug).filter((slug): slug is string => Boolean(slug)));

const broken: Array<{ from: string; url: string }> = [];
let checked = 0;

for (const post of posts) {
  if (post.published === false || post.published === 'false' || typeof post.content !== 'string') continue;

  for (const match of post.content.matchAll(/\]\((\/(?:guide|calculator)\/[^)#?]+)(?:[?#][^)]*)?\)/g)) {
    const url = match[1];
    const slug = url.split('/').pop() || '';
    const valid = url.startsWith('/guide/') ? guideSlugs.has(slug) : calculatorSlugs.has(slug);
    checked += 1;
    if (!valid) broken.push({ from: String(post.slug || 'unknown'), url });
  }
}

console.log(JSON.stringify({
  publishedGuides: posts.filter((post) => post.published !== false && post.published !== 'false').length,
  calculatorRecords: calculators.length,
  internalGuideAndCalculatorLinksChecked: checked,
  brokenLinks: broken,
}, null, 2));

if (broken.length > 0) {
  console.error(`Editorial link audit failed: ${broken.length} broken internal guide/calculator link(s).`);
  process.exitCode = 1;
} else {
  console.log(`Editorial link audit passed: all ${checked} checked guide and calculator links resolve to catalog records.`);
}

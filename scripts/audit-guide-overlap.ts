import fs from 'node:fs';
import path from 'node:path';

type Guide = {
  slug?: string;
  title?: string;
  content?: string;
  published?: boolean | string;
};

const postsPath = path.resolve(process.cwd(), 'src/data/postsData.json');
const posts = JSON.parse(fs.readFileSync(postsPath, 'utf8')) as Guide[];

const guides = posts
  .filter((post) => post.published !== false && post.published !== 'false')
  .filter((post) => typeof post.slug === 'string' && typeof post.content === 'string')
  .map((post) => {
    const normalized = String(post.content)
      .toLowerCase()
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/https?:\/\/\S+/g, ' ')
      .replace(/[^a-z0-9]+/g, ' ')
      .split(/\s+/)
      .filter((token) => token.length > 2);

    return {
      slug: String(post.slug),
      title: String(post.title || post.slug),
      tokens: new Set(normalized),
    };
  });

const threshold = 0.30;
const comparisons: Array<{ a: string; b: string; similarity: number }> = [];
const overlaps: Array<{ a: string; b: string; similarity: number }> = [];

for (let i = 0; i < guides.length; i += 1) {
  for (let j = i + 1; j < guides.length; j += 1) {
    const a = guides[i];
    const b = guides[j];
    let intersection = 0;

    for (const token of a.tokens) {
      if (b.tokens.has(token)) intersection += 1;
    }

    const union = a.tokens.size + b.tokens.size - intersection;
    const similarity = union > 0 ? intersection / union : 0;
    const result = {
      a: a.slug,
      b: b.slug,
      similarity: Number(similarity.toFixed(3)),
    };

    comparisons.push(result);
    if (similarity > threshold) overlaps.push(result);
  }
}

const topPairs = comparisons.sort((a, b) => b.similarity - a.similarity).slice(0, 5);
console.log(JSON.stringify({
  publishedGuides: guides.length,
  comparedPairs: comparisons.length,
  threshold,
  highestOverlapPairs: topPairs,
  violations: overlaps,
}, null, 2));

if (overlaps.length > 0) {
  console.error(
    `Guide overlap gate failed: ${overlaps.length} pair(s) exceed the ${threshold} lexical Jaccard threshold. Review search intent and distinguish or consolidate the guides.`
  );
  process.exitCode = 1;
} else {
  console.log(`Guide overlap gate passed: no published guide pair exceeds ${threshold}.`);
}

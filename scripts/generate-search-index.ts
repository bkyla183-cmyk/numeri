import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { isIndexableCalculator } from '../src/config/features.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

export interface SearchIndexCalculatorEntry {
  id: string;
  title: string;
  slug: string;
  category: string;
  categorySlug: string;
  description: string;
  isPopular?: boolean;
}

export interface SearchIndexPostEntry {
  id: string;
  title: string;
  slug: string;
  category: string;
  tags: string;
  readTime: number;
}

export interface StaticSearchIndex {
  generatedAt: string;
  counts: {
    calculators: number;
    posts: number;
  };
  calculators: SearchIndexCalculatorEntry[];
  posts: SearchIndexPostEntry[];
}

function main() {
  const calcCategories: any[] = JSON.parse(
    fs.readFileSync(path.resolve(rootDir, 'src/data/calcCategoriesData.json'), 'utf8')
  );
  const allCalcs: any[] = JSON.parse(
    fs.readFileSync(path.resolve(rootDir, 'src/data/allCalculatorsData.json'), 'utf8')
  );
  const allPosts: any[] = JSON.parse(
    fs.readFileSync(path.resolve(rootDir, 'src/data/postsData.json'), 'utf8')
  );

  const categoryNameBySlug = new Map<string, string>(
    calcCategories.map((c) => [String(c.slug), String(c.name)])
  );

  const calculators: SearchIndexCalculatorEntry[] = allCalcs
    .filter((c) => isIndexableCalculator(String(c.slug || ''), String(c.category_slug || '')))
    .map((c) => {
      const categorySlug = String(c.category_slug || '');
      return {
        id: String(c.id),
        title: String(c.name || ''),
        slug: String(c.slug || ''),
        category: categoryNameBySlug.get(categorySlug) || categorySlug.replace(/-/g, ' '),
        categorySlug,
        description: String(c.description || ''),
        ...(c.is_popular ? { isPopular: true } : {}),
      };
    });

  const posts: SearchIndexPostEntry[] = allPosts
    .filter((p) => p.published !== false && p.published !== 'false')
    .map((p) => ({
      id: String(p.id),
      title: String(p.title || ''),
      slug: String(p.slug || ''),
      category: String(p.categories || 'Guides'),
      tags: String(p.tags || ''),
      readTime: Number(p.read_time) || 6,
    }));

  const indexPayload: StaticSearchIndex = {
    generatedAt: new Date().toISOString(),
    counts: {
      calculators: calculators.length,
      posts: posts.length,
    },
    calculators,
    posts,
  };

  const jsonContent = JSON.stringify(indexPayload);
  const publicOutPath = path.resolve(rootDir, 'public/search-index.json');
  fs.mkdirSync(path.dirname(publicOutPath), { recursive: true });
  fs.writeFileSync(publicOutPath, jsonContent, 'utf8');

  const sizeKb = (Buffer.byteLength(jsonContent, 'utf8') / 1024).toFixed(1);
  console.log(
    `✅ Generated ${publicOutPath} (${calculators.length} calculators, ${posts.length} posts, ${sizeKb} KB)`
  );

  const distDir = path.resolve(rootDir, 'dist');
  if (process.argv.includes('--sync-dist') || fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
    fs.writeFileSync(path.resolve(distDir, 'search-index.json'), jsonContent, 'utf8');
    console.log(`✅ Synced dist/search-index.json`);
  }
}

main();

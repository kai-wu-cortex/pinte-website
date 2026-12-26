import fs from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';
import { renderBlogCover } from './lib/blog-cover.mjs';

dotenv.config({ path: '.env.production' });
dotenv.config();

const notionToken = process.env.NOTION_API_KEY || process.env.VITE_NOTION_API_KEY;
const databaseId = process.env.VITE_NOTION_DATABASE_ID || '30cf8285a7fd80018526e6f2c0e3e6cd';
const siteUrl = (process.env.SITE_URL || 'https://www.pintecl.com').replace(/\/+$/, '');
const outputDir = path.join(process.cwd(), 'public', 'images', 'blog-covers');
const notionVersion = '2022-06-28';
const maxPages = Number(process.env.NOTION_BLOG_COVER_MAX_PAGES || 1000);
const dryRun = process.argv.includes('--dry-run');
const skipNotion = process.argv.includes('--skip-notion');

if (!notionToken && !skipNotion) {
  console.error('Missing NOTION_API_KEY or VITE_NOTION_API_KEY.');
  process.exit(1);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function plainText(prop) {
  if (!prop) return '';
  const values = prop.title || prop.rich_text;
  return Array.isArray(values) ? values.map((item) => item.plain_text || '').join('') : '';
}

function selectName(prop) {
  return prop?.select?.name || prop?.status?.name || '';
}

function cleanText(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim();
}

function truncate(value, maxLength) {
  const text = cleanText(value);
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
}

function categoryFor(page) {
  const props = page.properties || {};
  return selectName(props['主题分类'] || props.Category || props.categories) || 'Technical Blog';
}

function titleFor(page) {
  const props = page.properties || {};
  return plainText(props['文章标题'] || props.Name || props.Title || props.title) || 'PINTE Foil Technical Blog';
}

function summaryFor(page) {
  const props = page.properties || {};
  return truncate(
    plainText(props.Summary || props.Description || props['SEO Description'] || props.excerpt || props.摘要 || props.描述) ||
      plainText(props['主关键词'] || props.Keywords || props.keywords) ||
      titleFor(page),
    230
  );
}

function slugFor(page) {
  return page.id.replace(/-/g, '');
}

function coverUrlFor(page) {
  return `${siteUrl}/images/blog-covers/${slugFor(page)}.svg`;
}

function renderCover(page) {
  const title = titleFor(page);
  const summary = summaryFor(page);
  const category = categoryFor(page);
  const keyword = truncate(
    cleanText(plainText((page.properties || {})['主关键词']) || category)
      .split(',')
      .slice(0, 2)
      .join(' / '),
    58
  );

  return renderBlogCover({ title, summary, category, keyword });
}

async function notionRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${notionToken}`,
      'Notion-Version': notionVersion,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`${response.status} ${response.statusText}: ${text.slice(0, 300)}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

async function fetchPages() {
  const pages = [];
  let cursor;

  do {
    const data = await notionRequest(`https://api.notion.com/v1/databases/${databaseId}/query`, {
      method: 'POST',
      body: JSON.stringify({
        page_size: 100,
        ...(cursor ? { start_cursor: cursor } : {}),
      }),
    });
    pages.push(...(data.results || []));
    cursor = data.has_more ? data.next_cursor || undefined : undefined;
  } while (cursor && pages.length < maxPages);

  return pages;
}

async function updateCover(page) {
  const url = coverUrlFor(page);
  if (dryRun || skipNotion) return { id: page.id, url, updated: false };

  await notionRequest(`https://api.notion.com/v1/pages/${page.id}`, {
    method: 'PATCH',
    body: JSON.stringify({
      cover: {
        type: 'external',
        external: { url },
      },
    }),
  });

  return { id: page.id, url, updated: true };
}

async function main() {
  await fs.mkdir(outputDir, { recursive: true });
  const pages = await fetchPages();
  const results = [];

  for (const [index, page] of pages.entries()) {
    const filePath = path.join(outputDir, `${slugFor(page)}.svg`);
    await fs.writeFile(filePath, renderCover(page), 'utf8');
    const result = await updateCover(page);
    results.push(result);

    if ((index + 1) % 25 === 0 || index + 1 === pages.length) {
      console.log(`Processed ${index + 1}/${pages.length} covers`);
    }
    if (!dryRun && !skipNotion) await sleep(130);
  }

  const report = {
    generatedAt: new Date().toISOString(),
    total: pages.length,
    updatedInNotion: results.filter((item) => item.updated).length,
    outputDir,
    sample: results.slice(0, 5),
  };
  await fs.mkdir(path.join(process.cwd(), 'reports'), { recursive: true });
  await fs.writeFile(
    path.join(process.cwd(), 'reports', 'notion-blog-covers-2026-09-08.json'),
    JSON.stringify(report, null, 2),
    'utf8'
  );
  console.log(JSON.stringify(report, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

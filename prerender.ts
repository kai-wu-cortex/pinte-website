import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DomUtils, parseDocument } from 'htmlparser2';
import { htmlLangAttr, type Lang } from './prerender/i18n.js';
import guides from './data/generatedGuides.js';
import { GEO_GUIDES, guideCustomerText } from './data/geoGuides.js';
import { publishEditions } from './scripts/lib/blog-editions.mjs';
import {
  buildCanonicalUrl,
  buildSnapshot,
  escapeHtml,
  renderJsonLdScripts,
  socialImage,
  staticRoutes,
  type BlogArticleLike,
  type SnapshotResult,
} from './prerender/snapshot-builder.js';

// Vite has already copied the synchronized public cache. Use exactly the files
// the browser will fetch, even when Notion credentials are present.
function readArticles(dist: string): Map<string, BlogArticleLike> {
  const read = (name: string) =>
    JSON.parse(fs.readFileSync(path.join(dist, 'blog-data', name + '.json'), 'utf8'));
  const { articles } = read('index');
  if (!Array.isArray(articles) || !articles.length) {
    throw new Error('Empty blog-data/index.json. Run sync-blog-cache before building.');
  }

  const posts = new Map<string, BlogArticleLike>();
  for (const { slug, id, title } of articles) {
    if (typeof slug !== 'string' || !/^[\w-]+$/.test(slug) || posts.has(slug)) {
      throw new Error(`Invalid or duplicate blog slug: ${slug}`);
    }
    const post: BlogArticleLike = read(slug);
    if (!id || !title?.trim() || post.slug !== slug || post.id !== id || post.title !== title ||
        !post.content?.trim() || post.content.trim() === post.summary?.trim()) {
      throw new Error(`Incomplete or mismatched blog-data/${slug}.json. Re-sync the Notion cache.`);
    }
    posts.set(slug, post);
  }
  return posts;
}

// Strip only page-specific metadata. Keep analytics, identity JSON-LD and
// Vite's complete set of entry, stylesheet and modulepreload tags intact.
function prepareShell(template: string, lang: Lang) {
  const doc = parseDocument(template);
  const elements = DomUtils.findAll(() => true, doc.children);
  const html = elements.filter(el => el.name === 'html');
  const head = elements.filter(el => el.name === 'head');
  const root = elements.filter(el => el.attribs.id === 'root');
  if (html.length !== 1 || head.length !== 1 || root.length !== 1 ||
      root[0].name !== 'div' || DomUtils.getInnerHTML(root[0]).trim()) {
    throw new Error('Expected one html, head and empty div#root in Vite index.html');
  }

  html[0].attribs.lang = htmlLangAttr(lang);
  const pageMeta = /^(description|keywords|author|robots|googlebot|served-markets|geo\..*|og:.*|twitter:.*|article:.*)$/i;
  let entries = 0;
  for (const el of elements) {
    const { name, property, rel, hreflang, type, src, href } = el.attribs;
    const key = property || name || '';
    if ((el.name === 'title' && el.parent === head[0]) ||
        (el.name === 'meta' && pageMeta.test(key)) ||
        (el.name === 'link' && (rel === 'canonical' || (rel === 'alternate' && hreflang)))) {
      DomUtils.removeElement(el);
    }
    if (el.name === 'script' && type === 'application/ld+json') {
      const schema = JSON.parse(DomUtils.textContent(el));
      if (!['Organization', 'WebSite'].includes(schema['@type'])) DomUtils.removeElement(el);
    }
    if (el.name === 'script' && type === 'module' && src) {
      if (!src.startsWith('/assets/')) throw new Error(`Unexpected module URL: ${src}`);
      entries++;
    }
    if (el.name === 'link' && (rel === 'modulepreload' || rel === 'stylesheet') &&
        !href?.startsWith('/assets/') && !(rel === 'stylesheet' && href?.startsWith('https://'))) {
      throw new Error(`Unexpected ${rel} URL: ${href}`);
    }
  }
  if (entries !== 1) throw new Error(`Expected one Vite module entry, found ${entries}`);

  // Compile the shell once per locale. Concatenate rather than passing
  // arbitrary article text through String.replace replacement patterns.
  const marker = '<!--pinte-snapshot-slot-->';
  for (const target of [head[0], root[0]]) {
    DomUtils.appendChild(target, parseDocument(marker).children[0]);
  }
  const parts = DomUtils.getOuterHTML(doc, { encodeEntities: 'utf8' }).split(marker);
  if (parts.length !== 3) throw new Error('Invalid prerender template slots');
  return (metadata: string, content: string) => parts[0] + metadata + parts[1] + content + parts[2];
}

function formatPageTitle(title: string): string {
  return /pinte|品特/i.test(title) ? title : `${title} | PINTE 品特`;
}

function buildStaticHeadLinks(route: string, lang: Lang): string {
  const canonical = buildCanonicalUrl(route, lang);
  const en = buildCanonicalUrl(route, 'en');
  const cn = buildCanonicalUrl(route, 'cn');

  return `
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${en}">
  <link rel="alternate" hreflang="zh-CN" href="${cn}">
  <link rel="alternate" hreflang="x-default" href="${en}">`.trim();
}

function renderHead(
  snapshot: SnapshotResult,
  route: string,
  lang: Lang,
  blogData?: BlogArticleLike
): string {
  const { jsonLd, meta } = snapshot;
  const canonical = buildCanonicalUrl(route, lang);
  const ogLocale = lang === 'cn' ? 'zh_CN' : 'en_US';
  const ogLocaleAlt = lang === 'cn' ? 'en_US' : 'zh_CN';
  const ogImage = socialImage(meta.image);
  const pageTitle = formatPageTitle(meta.title);
  const serializedBlogData = blogData ? JSON.stringify(blogData).replace(/</g, '\\u003c') : '';

  return `
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(meta.description)}">
  ${meta.keywords.length ? `<meta name="keywords" content="${escapeHtml(meta.keywords.join(', '))}">` : ''}
  <meta name="author" content="${escapeHtml(blogData?.author || 'Dongguan Best Craftwork Products Co., Ltd.')}">
  <meta name="robots" content="${meta.noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
  <meta name="googlebot" content="${meta.noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
  <meta name="geo.region" content="CN-44">
  <meta name="geo.placename" content="Dongguan">
  <meta name="geo.position" content="23.0489;113.7447">

  <meta property="og:type" content="${meta.type || 'website'}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:title" content="${escapeHtml(pageTitle)}">
  <meta property="og:description" content="${escapeHtml(meta.description)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta property="og:image:alt" content="${escapeHtml(meta.title)}">
  <meta property="og:site_name" content="PINTE 品特">
  <meta property="og:locale" content="${ogLocale}">
  <meta property="og:locale:alternate" content="${ogLocaleAlt}">
  ${
    meta.type === 'article' && meta.publishedTime
      ? `<meta property="article:published_time" content="${escapeHtml(meta.publishedTime)}">`
      : ''
  }

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="${escapeHtml(canonical)}">
  <meta name="twitter:title" content="${escapeHtml(pageTitle)}">
  <meta name="twitter:description" content="${escapeHtml(meta.description)}">
  <meta name="twitter:image" content="${escapeHtml(ogImage)}">
  <meta name="twitter:image:alt" content="${escapeHtml(meta.title)}">

  <meta name="served-markets" content="${escapeHtml(meta.geoTargets.join(', '))}">
  ${buildStaticHeadLinks(route, lang)}
  ${renderJsonLdScripts(jsonLd)}
  ${serializedBlogData ? `<script id="pinte-blog-data" type="application/json">${serializedBlogData}</script>` : ''}`.trim();
}

export function prerenderSite(dist: string) {
  const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const posts = readArticles(dist);
  const articles = [...posts.values()];
  const rendered = new Set<string>();

  for (const lang of ['cn', 'en'] as const) {
    const render = prepareShell(template, lang);
    const routes = [...staticRoutes(lang), ...articles.map(post => 'blog/' + post.slug)];
    for (const route of routes) {
      if (route && !/^[\w-]+(?:\/[\w-]+)*$/.test(route)) throw new Error(`Invalid route: ${route}`);
      const article = route.startsWith('blog/') ? posts.get(route.slice(5)) : undefined;
      const snapshot = buildSnapshot(route, lang, { article, articles });
      const canonical = buildCanonicalUrl(route, lang);
      if (!snapshot?.meta.title.trim() || !snapshot.meta.description.trim() ||
          !/<h1[\s>]/.test(snapshot.html) || !snapshot.jsonLd.length) {
        throw new Error(`Missing or incomplete snapshot for ${canonical}`);
      }
      const dir = path.join(dist, lang, route);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), render(renderHead(snapshot, route, lang, article), snapshot.html));
      rendered.add(canonical);
    }
  }

  const sitemap = parseDocument(fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8'), { xmlMode: true });
  const pages = DomUtils.getElementsByTagName('loc', sitemap);
  if (!pages.length) throw new Error('Empty sitemap.xml');
  for (const page of pages) {
    const url = DomUtils.textContent(page).trim();
    if (!rendered.has(url)) throw new Error(`No static page for sitemap URL: ${url}`);
  }
  console.log(`Prerendered ${rendered.size} pages including ${posts.size} articles in both languages.`);
}

export const prerender = {
  name: 'prerender',
  writeBundle({ dir }: { dir?: string }) {
    if (!dir) throw new Error('Prerender requires a Vite output directory');
    // Work only on Vite's copy. A build must never rewrite the source cache.
    if (path.resolve(dir) !== path.resolve('dist')) throw new Error('Expected dist output');
    execFileSync(process.execPath, ['scripts/sync-blog-cache.mjs', '--fallback', '--dist'], { stdio: 'inherit' });
    const guideLinks = new Map<string, { slug: string; title: string }>();
    for (const guide of guides) {
      if (guide.status === 'published') guideLinks.set(guide.topicId + ':' + guide.lang, guide);
    }
    for (const { slug, title } of GEO_GUIDES) {
      for (const lang of ['en', 'cn'] as const) {
        guideLinks.set(slug + ':' + lang, { slug, title: guideCustomerText(title[lang], lang) });
      }
    }
    publishEditions(dir, guideLinks);
    execFileSync(process.execPath, ['--loader', 'ts-node/esm', 'scripts/generate-sitemap.js', '--dist'], { stdio: 'inherit' });
    prerenderSite(dir);
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  prerenderSite(path.resolve('dist'));
}

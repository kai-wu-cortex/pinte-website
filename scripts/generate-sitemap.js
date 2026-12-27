/**
 * Complete Sitemap Generator for PINTE Website
 * Generates a proper XML sitemap from the same content IDs used by routes.
 * Run: npm run generate-sitemap
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { CONTENT_EN, CONTENT_ZH } from '../data/content.ts';
import { FOIL_CATALOG, foilAlt } from '../data/foil_data.ts';
import { GEO_GUIDES } from '../data/geoGuides.ts';
import { GUIDE_IMAGE_ASSETS, resolveGuideImageAsset } from '../data/guideImages.ts';
import GENERATED_GUIDES from '../data/generatedGuides.ts';
import { findCatalogItem, mergeProductSeoProfile } from '../data/productSeoProfiles.ts';
import { publishedIndexItem } from './lib/blog-editions.mjs';

dotenv.config({ path: '.env.production' });
dotenv.config();

const siteUrl = process.env.SITE_URL || 'https://www.pintecl.com';
const languages = ['cn', 'en'];
const routePath = (lang, route = '') => route ? `/${lang}/${route}/` : `/${lang}/`;
const notionDatabaseId = process.env.NOTION_DATABASE_ID || '30cf8285a7fd80979ba1000b8469ba95';
const notionDatabasePageId = process.env.VITE_NOTION_DATABASE_ID || '30cf8285a7fd80018526e6f2c0e3e6cd';
const notionApiKey = process.env.NOTION_API_KEY || process.env.VITE_NOTION_API_KEY || '';
const notionTimeoutMs = Number(process.env.NOTION_SITEMAP_TIMEOUT_MS || 15000);
// In production Vite has already copied public assets into the output directory.
const outputDir = process.argv.includes('--dist') ? 'dist' : 'public';
const blogSitemapPath = path.join(process.cwd(), outputDir, 'sitemap-blog.json');
const blogDataCachePath = path.join(process.cwd(), outputDir, 'blog-data', 'index.json');

// Several grades share the same photograph. List each file once per page.
function swatchImages(preview) {
  const groups = new Map();
  for (const foil of FOIL_CATALOG) {
    const loc = preview ? foil.previewImage : foil.image;
    if (!loc) continue;
    if (!groups.has(loc)) groups.set(loc, []);
    groups.get(loc).push(foil);
  }
  return Array.from(groups, ([loc, foils]) => {
    const names = [...new Set(foils.map(foil => foil.name))].join(', ');
    return {
      loc,
      caption: foils.length === 1
        ? { cn: foilAlt(foils[0], 'cn', preview), en: foilAlt(foils[0], 'en', preview) }
        : {
            cn: '品特 ' + names + (preview ? ' 烫印效果示例' : ' 烫金膜色样'),
            en: names + (preview ? ' foil stamping preview' : ' foil swatch'),
          },
    };
  });
}

// A grade can be listed in several series. The catalogue shows grade photos,
// while category banners belong only to the corresponding category pages.
const productItems = [...new Set(Object.values(CONTENT_EN.CATALOG_DATA).flat().map(item => item.id))];
const catalogImages = new Map();
for (const id of productItems) {
  const { item } = findCatalogItem(CONTENT_EN.CATALOG_DATA, id);
  if (!item.image || catalogImages.has(item.image)) continue;
  const cn = findCatalogItem(CONTENT_ZH.CATALOG_DATA, id)?.item;
  catalogImages.set(item.image, { loc: item.image, caption: { en: item.name, cn: cn?.name || item.name } });
}

// Define all static pages with their priorities and change frequencies
const staticPages = [
  {
    loc: '',
    lastmod: '2026-12-27',
    images: [{
      loc: CONTENT_EN.HERO_SLIDES[0].image,
      caption: { en: 'PINTE hot stamping foil for packaging, labels, plastic parts and leather', cn: '品特烫金膜：纸盒包装、标签、塑料件与皮革烫印' },
    }],
    changefreq: 'daily',
    priority: '1.0',
  },
  {
    loc: 'about',
    lastmod: '2026-12-26',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    loc: 'products',
    lastmod: '2026-12-27',
    images: [...catalogImages.values()],
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    loc: 'products/foils',
    images: swatchImages(false),
    lastmod: '2026-12-26',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    loc: 'culture',
    lastmod: '2026-12-27',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    loc: 'quote',
    lastmod: '2026-12-26',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    loc: 'tour',
    lastmod: '2026-12-26',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    loc: 'blog',
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    loc: 'guides',
    images: [{
      loc: GUIDE_IMAGE_ASSETS.sourceMetallicFoilRollLibrary.src,
      caption: GUIDE_IMAGE_ASSETS.sourceMetallicFoilRollLibrary.alt,
    }],
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    loc: 'pintefoils',
    images: swatchImages(true),
    lastmod: '2026-12-26',
    changefreq: 'monthly',
    priority: '0.8',
  },

];

const productCategories = Object.keys(CONTENT_EN.PRODUCT_DATA);
const solutions = Object.keys(CONTENT_EN.SOLUTIONS_DATA);
const legacyGuidePages = GEO_GUIDES.map(guide => {
  const image = resolveGuideImageAsset(guide.slug);
  return {
    loc: `guides/${guide.slug}`,
    lastmod: guide.dateModified || guide.datePublished,
    images: [{ loc: image.src, caption: image.alt }],
    changefreq: 'monthly',
    priority: guide.priority <= 2 ? '0.9' : '0.8',
  };
});

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function trimText(value, maxLength = 180) {
  const text = String(value ?? '').replace(/\s+/g, ' ').trim();
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
}

function localizedCaption(caption, lang) {
  if (!caption) return '';
  return typeof caption === 'object' ? caption[lang] || caption.en || caption.cn || '' : caption;
}

export function localizedImageLocation(location, lang) {
  const localized = typeof location === 'object' && location !== null
    ? location[lang] || ''
    : location;

  if (typeof localized !== 'string' || !localized.trim()) return '';

  try {
    const url = new URL(localized, siteUrl);
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname || url.username || url.password) {
      return '';
    }
    return url.href;
  } catch {
    return '';
  }
}

function normalizedDateModified(value) {
  const timestamp = Date.parse(value);
  return !Number.isFinite(timestamp) || timestamp > Date.now() ? '' : new Date(timestamp).toISOString().slice(0, 10);
}

function getGeneratedGuidePages() {
  const guidesBySlug = new Map();

  GENERATED_GUIDES.forEach((guide) => {
    if (guide.status !== 'published' || !guide.slug || !['en', 'cn'].includes(guide.lang)) return;
    const records = guidesBySlug.get(guide.slug) || [];
    records.push(guide);
    guidesBySlug.set(guide.slug, records);
  });

  return Array.from(guidesBySlug, ([slug, records]) => {
    const en = records.filter((guide) => guide.lang === 'en');
    const cn = records.filter((guide) => guide.lang === 'cn');
    if (en.length !== 1 || cn.length !== 1) return null;

    const [enGuide] = en;
    const [cnGuide] = cn;
    return {
      loc: `guides/${slug}`,
      changefreq: 'monthly',
      priority: '0.8',
      lastmod: { en: enGuide.dateModified, cn: cnGuide.dateModified },
      images: [
        {
          loc: { en: enGuide.heroImage, cn: cnGuide.heroImage },
          caption: { en: enGuide.heroAlt, cn: cnGuide.heroAlt },
        },
      ],
    };
  }).filter(Boolean);
}

function getGuidePages() {
  return Array.from(
    new Map(
      [...legacyGuidePages, ...getGeneratedGuidePages()].map((guide) => [guide.loc, guide])
    ).values()
  );
}

function getNotionDate(page) {
  const props = page.properties || {};
  const dateCandidates = [
    props['更新日期'],
    props.LastEdited,
    props.Date,
    props.Published,
    props.published,
  ];

  for (const dateProp of dateCandidates) {
    const value = dateProp?.date?.start || dateProp?.formula?.date?.start;
    if (!value) continue;

    const date = normalizedDateModified(value);
    if (date) return date;
  }

  return normalizedDateModified(page.last_edited_time);
}

function getNotionPlainText(prop) {
  if (!prop) return '';
  const values = prop.title || prop.rich_text;
  return Array.isArray(values) ? values.map((item) => item.plain_text || '').join('') : '';
}

function notionPageToBlogSitemapEntry(page) {
  const props = page.properties || {};
  const slug = page.id.replace(/-/g, '');
  const title = getNotionPlainText(props['文章标题'] || props.Name || props.Title || props.title);
  const summary = getNotionPlainText(props.Summary || props.Description || props['SEO Description'] || props.excerpt || props.摘要 || props.描述);
  const cover = page.cover?.external?.url || page.cover?.file?.url || '';

  return {
    loc: `${siteUrl}/blog/${slug}`,
    lastmod: getNotionDate(page),
    changefreq: 'weekly',
    priority: 0.8,
    images: cover ? [{
      loc: cover,
      caption: trimText(`${title}${summary ? ` - ${summary}` : ''}`, 220),
    }] : [],
  };
}

function cachedArticleToBlogSitemapEntry(article) {
  const slug = String(article?.slug || article?.id || '').replace(/-/g, '');
  if (!slug) return null;

  const title = article?.title || article?.seo?.title || '';
  const summary = article?.summary || article?.seo?.description || '';
  const cover = article.cnEdition?.cover
    ? { cn: article.cnEdition.cover, en: article.cover }
    : article?.cover || article?.seo?.ogImage || '';

  return {
    loc: `${siteUrl}/blog/${slug}`,
    lastmod: [
      normalizedDateModified(article.dateModified || article.date),
      normalizedDateModified(article.searchUpdated),
    ].sort().at(-1),
    changefreq: 'weekly',
    priority: 0.8,
    images: cover ? [{
      loc: cover,
      caption: article.cnEdition ? { cn: article.cnEdition.title, en: title } :
        trimText(`${title}${summary ? ` - ${summary}` : ''}`, 220),
    }] : [],
  };
}

function readBlogPagesFromArticleCache() {
  if (!fs.existsSync(blogDataCachePath)) return [];

  try {
    const cache = JSON.parse(fs.readFileSync(blogDataCachePath, 'utf8'));
    if (!Array.isArray(cache.articles)) return [];
    return cache.articles.map(item => publishedIndexItem(item, path.dirname(blogDataCachePath)))
      .map(cachedArticleToBlogSitemapEntry).filter(Boolean);
  } catch (error) {
    console.warn('⚠️ Could not read static blog data cache:', error.message);
    return [];
  }
}

async function fetchWithTimeout(url, options = {}, timeoutMs = notionTimeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchBlogPagesFromNotion() {
  if (!notionDatabasePageId && !notionDatabaseId) return [];

  const pages = [];
  let cursor;

  if (notionApiKey && notionDatabasePageId) {
    do {
      const response = await fetchWithTimeout(`https://api.notion.com/v1/databases/${notionDatabasePageId}/query`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${notionApiKey}`,
          'Content-Type': 'application/json',
          'Notion-Version': '2022-06-28',
        },
        body: JSON.stringify({
          page_size: 100,
          ...(cursor ? { start_cursor: cursor } : {}),
        }),
      });

      if (!response.ok) {
        throw new Error(`Notion API returned ${response.status}`);
      }

      const data = await response.json();
      pages.push(...(data.results || []).map(notionPageToBlogSitemapEntry));
      cursor = data.has_more ? data.next_cursor : undefined;
    } while (cursor);

    return pages;
  }

  do {
    const response = await fetchWithTimeout(`https://api.pintecl.com/v1/data_sources/${notionDatabaseId}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Notion-Version': '2025-09-03',
      },
      body: JSON.stringify({
        page_size: 100,
        ...(cursor ? { start_cursor: cursor } : {}),
      }),
    });

    if (!response.ok) {
      throw new Error(`Notion proxy returned ${response.status}`);
    }

    const data = await response.json();
    pages.push(...(data.results || []).map(notionPageToBlogSitemapEntry));
    cursor = data.has_more ? data.next_cursor : undefined;
  } while (cursor);

  return pages;
}

function readCachedBlogPages() {
  if (!fs.existsSync(blogSitemapPath)) return [];

  try {
    const blogSitemap = JSON.parse(fs.readFileSync(blogSitemapPath, 'utf8'));
    return Array.isArray(blogSitemap.pages) ? blogSitemap.pages : [];
  } catch (error) {
    console.warn('⚠️ Could not read cached blog sitemap:', error.message);
    return [];
  }
}

async function collectBlogPages() {
  const cachedArticles = readBlogPagesFromArticleCache();
  if (cachedArticles.length > 0) {
    const pages = [
      {
        loc: `${siteUrl}/blog`,
        lastmod: cachedArticles.map(page => page.lastmod).filter(Boolean).sort().at(-1),
        changefreq: 'daily',
        priority: 0.9,
      },
      ...cachedArticles,
    ];

    fs.writeFileSync(blogSitemapPath, JSON.stringify({ pages }, null, 2), 'utf8');
    console.log(`✅ Generated blog sitemap cache from ${cachedArticles.length} static articles`);
    return pages;
  }

  try {
    const fetchedPages = await fetchBlogPagesFromNotion();

    if (fetchedPages.length > 0) {
      const pages = [
        {
          loc: `${siteUrl}/blog`,
          lastmod: fetchedPages.map(page => page.lastmod).filter(Boolean).sort().at(-1),
          changefreq: 'daily',
          priority: 0.9,
        },
        ...fetchedPages,
      ];

      fs.writeFileSync(blogSitemapPath, JSON.stringify({ pages }, null, 2), 'utf8');
      console.log(`✅ Refreshed blog sitemap cache with ${fetchedPages.length} Notion articles`);
      return pages;
    }
  } catch (error) {
    console.warn('⚠️ Could not refresh blog sitemap from Notion proxy:', error.message);
  }

  const cachedPages = readCachedBlogPages();
  console.log(`↩️ Using cached blog sitemap with ${Math.max(cachedPages.length - 1, 0)} articles`);
  return cachedPages;
}

// Generate XML sitemap
export function generateSitemap(blogPages = [], guidePages = getGuidePages()) {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;

  const addUrl = ({ route, changefreq, priority, lastmod, images = [] }) => {
    languages.forEach((lang) => {
      // A deployment is not an editorial update. Omit unknown and future dates.
      const modified = normalizedDateModified(lastmod?.[lang] || lastmod);
      const loc = `${siteUrl}${routePath(lang, route)}`;
      const enHref = `${siteUrl}${routePath('en', route)}`;
      const cnHref = `${siteUrl}${routePath('cn', route)}`;
      const imageXml = images
        .map((image) => ({ ...image, loc: localizedImageLocation(image?.loc, lang) }))
        .filter((image) => image.loc)
        .map((image) => {
          const caption = localizedCaption(image.caption, lang);
          return `    <image:image>
      <image:loc>${escapeXml(image.loc)}</image:loc>${caption ? `
      <image:caption>${escapeXml(caption)}</image:caption>` : ''}
    </image:image>`;
        })
        .join('\n');

      xml += `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${cnHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enHref}" />
${modified ? `    <lastmod>${modified}</lastmod>\n` : ''}    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${imageXml ? `${imageXml}\n` : ''}  </url>
`;
    });
  };

  const latestGuideDates = Object.fromEntries(languages.map(lang => [
    lang, guidePages.map(guide => normalizedDateModified(guide.lastmod?.[lang] || guide.lastmod)).sort().at(-1),
  ]));

  // Add static pages
  staticPages.forEach((page) => {
    addUrl({
      route: page.loc,
      lastmod: page.loc === 'guides' ? latestGuideDates : page.loc === 'blog' ? blogPages.find(entry => /\/blog\/?$/.test(entry.loc))?.lastmod : page.lastmod,
      images: page.images,
      changefreq: page.changefreq,
      priority: page.priority,
    });
  });

  guidePages.forEach((page) => {
    addUrl({
      route: page.loc,
      changefreq: page.changefreq,
      priority: page.priority,
      lastmod: page.lastmod,
      images: page.images,
    });
  });

  // Add product categories
  productCategories.forEach((categoryId) => {
    const product = CONTENT_EN.PRODUCT_DATA[categoryId];
    const cnProduct = CONTENT_ZH.PRODUCT_DATA[categoryId] || product;
    addUrl({
      route: `products/category/${categoryId}`,
      lastmod: ['GLITTER', 'DIGITAL'].includes(categoryId) ? '2026-12-27' : undefined,
      changefreq: 'weekly',
      priority: '0.8',
      images: product?.heroImage ? [{
        loc: product.heroImage,
        caption: {
          en: `${product.name} product roll for ${product.applications.join(', ')}. Compatible substrates include ${product.substrates.join(', ')}.`,
          cn: `${cnProduct.name} 产品卷料，适用于${cnProduct.applications.join('、')}，适配底材包括${cnProduct.substrates.join('、')}。`,
        },
      }] : [],
    });
  });

  // Add product detail pages
  productItems.forEach((productId) => {
    const { item: rawItem, seriesId } = findCatalogItem(CONTENT_EN.CATALOG_DATA, productId);
    const series = CONTENT_EN.PRODUCT_DATA[seriesId];
    const item = mergeProductSeoProfile(rawItem, 'en');
    const cnRaw = findCatalogItem(CONTENT_ZH.CATALOG_DATA, productId)?.item;
    const cnItem = cnRaw ? mergeProductSeoProfile(cnRaw, 'cn') : item;
    addUrl({
      route: `products/item/${productId}`,
      lastmod: productId === 'PK-Matte' ? '2026-12-27' : undefined,
      changefreq: 'weekly',
      priority: '0.8',
      images: item?.image ? [{
        loc: item.image,
        caption: {
          en: `${item.imageAlt || item.name} - ${trimText(item.description || item.content || series?.description || '', 140)}`,
          cn: `${cnItem.name}：${trimText(cnItem.description || cnItem.content || cnItem.name, 100)}`,
        },
      }] : [],
    });
  });

  // Add solution detail pages
  solutions.forEach((solutionId) => {
    const solution = CONTENT_EN.SOLUTIONS_DATA[solutionId];
    const cnSolution = CONTENT_ZH.SOLUTIONS_DATA[solutionId] || solution;
    addUrl({
      route: `solutions/${solutionId}`,
      lastmod: solutionId === 'bottles' ? '2026-12-27' : '2026-12-26',
      changefreq: 'weekly',
      priority: '0.8',
      images: solution?.img ? [{
        loc: solution.img,
        caption: {
          en: `${solution.title}: ${solution.features.join(', ')}.`,
          cn: `${cnSolution.title}：${cnSolution.features.join('、')}。`,
        },
      }] : [],
    });
  });

  const addedBlogUrls = new Set();
  blogPages.forEach((page) => {
    if (page.loc && !addedBlogUrls.has(page.loc) && !page.loc.endsWith('/blog') && !page.loc.endsWith('/blog/')) {
      addedBlogUrls.add(page.loc);
      const route = page.loc
        .replace(siteUrl, '')
        .replace(/^\/(cn|en)\//, '')
        .replace(/^\/(cn|en)$/, '')
        .replace(/^\/+/, '')
        .replace(/\/+$/, '');

      if (route) {
        addUrl({
          route,
          lastmod: page.lastmod,
          changefreq: page.changefreq || 'weekly',
          priority: page.priority || '0.8',
          images: page.images || [],
        });
      }
    }
  });

  xml += '</urlset>';
  return xml;
}

// Write sitemap to file
async function writeSitemap() {
  console.log('🗺️ Generating XML sitemap...');

  try {
    const blogPages = await collectBlogPages();
    const sitemapXml = generateSitemap(blogPages);
    const outputPath = path.join(process.cwd(), outputDir, 'sitemap.xml');

    fs.writeFileSync(outputPath, sitemapXml, 'utf8');
    console.log(`✅ XML sitemap generated successfully at: ${outputPath}`);

    // Count URLs
    const urlCount = (sitemapXml.match(/<url>/g) || []).length;
    console.log(`📊 Total URLs in sitemap: ${urlCount}`);

  } catch (error) {
    console.error('❌ Error generating sitemap:', error);
    process.exit(1);
  }
}

// Generate robots.txt
function generateRobotsTxt() {
  const robotsPath = path.join(process.cwd(), outputDir, 'robots.txt');

  const robotsContent = `User-agent: *
Content-Signal: search=yes,ai-input=yes,ai-train=yes,use=full
Allow: /
Disallow: /api/

User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: GoogleOther
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Bytespider
Allow: /

User-agent: Applebot
Allow: /

User-agent: CCBot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: meta-externalagent
Allow: /

User-agent: Baiduspider
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

  fs.writeFileSync(robotsPath, robotsContent, 'utf8');
  console.log(`✅ robots.txt generated at: ${robotsPath}`);
}

function generateProductFeed() {
  const products = [];

  for (const [seriesId, series] of Object.entries(CONTENT_EN.PRODUCT_DATA)) {
    products.push({
      id: `series-${seriesId}`,
      title: series.name,
      description: series.description,
      link: `${siteUrl}/en/products/category/${seriesId}/`,
      image_link: series.heroImage,
      brand: 'PINTE',
      product_type: series.subtitle || 'Hot Stamping Foil',
      availability_note: 'Confirm stock and lead time when requesting a quote.',
      quote_url: `${siteUrl}/en/quote/`,
      substrates: series.substrates,
      applications: series.applications,
      colors: series.colors,
      specifications: series.params,
      grades: CONTENT_EN.CATALOG_DATA[seriesId].map(item => item.id),
      target_markets: ['Vietnam', 'Thailand', 'Malaysia', 'Indonesia', 'Singapore', 'Southeast Asia', 'United States', 'Europe'],
    });
  }

  const byId = new Map();
  for (const [seriesId, items] of Object.entries(CONTENT_EN.CATALOG_DATA)) {
    const series = CONTENT_EN.PRODUCT_DATA[seriesId];
    for (const item of items) {
      const enrichedItem = mergeProductSeoProfile(item, 'en');
      const existing = byId.get(enrichedItem.id);
      if (existing) {
        existing.categories.push(series.name);
        existing.tags = [...new Set([...existing.tags, ...(enrichedItem.tags || [])])];
        continue;
      }
      products.push({
        id: enrichedItem.id,
        title: enrichedItem.name,
        description: enrichedItem.description,
        link: `${siteUrl}/en/products/item/${enrichedItem.id}/`,
        image_link: enrichedItem.image,
        image_alt: enrichedItem.imageAlt || enrichedItem.name,
        brand: 'PINTE',
        product_type: enrichedItem.subtitle || series?.name || 'Hot Stamping Foil',
        availability_note: 'Confirm stock and lead time when requesting a quote.',
        quote_url: `${siteUrl}/en/quote/`,
        series: CONTENT_EN.PRODUCT_DATA[findCatalogItem(CONTENT_EN.CATALOG_DATA, item.id).seriesId].name,
        categories: [series.name],
        substrates: enrichedItem.compatibleSubstrates || series?.substrates || [],
        applications: enrichedItem.applications || series?.applications || [],
        colors: enrichedItem.colors || series?.colors || [],
        processes: enrichedItem.processes || [],
        tags: enrichedItem.tags || [],
        specifications: enrichedItem.specifications || enrichedItem.params || [],
        technical_parameters: enrichedItem.technicalParameters || [],
        quality_tests: enrichedItem.qualityTests || [],
        recommended_temperature: enrichedItem.temp,
        moq: enrichedItem.moq || 'MOQ depends on color, finish, roll width, and customization scope.',
        sample_policy: enrichedItem.samplePolicy || 'Sample rolls, color cards, slitting options, and substrate-based model recommendations are available before bulk orders.',
        customization_lead_time: enrichedItem.customizationLeadTime,
        faq: enrichedItem.faqs || [],
      });
      byId.set(enrichedItem.id, products.at(-1));
    }
  }

  const outputPath = path.join(process.cwd(), outputDir, 'product-feed.json');
  fs.writeFileSync(outputPath, JSON.stringify({
    generated_at: new Date().toISOString(),
    merchant: 'PINTE',
    website: siteUrl,
    feed_type: 'b2b_hot_stamping_foil_catalog',
    note: 'Quote-based B2B catalog for AI/product discovery. Prices are omitted because orders require substrate, width, color, and sample confirmation.',
    products,
  }, null, 2), 'utf8');
  console.log(`✅ product-feed.json generated at: ${outputPath}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await writeSitemap();
  generateRobotsTxt();
  generateProductFeed();

  console.log('\n🎉 Sitemap generation complete!');
  console.log(`📌 Next steps:
1. Test the sitemap at ${siteUrl}/sitemap.xml
2. Submit the sitemap to Google Search Console
3. Submit the sitemap to Bing Webmaster Tools
4. Submit with IndexNow after deployment`);
}

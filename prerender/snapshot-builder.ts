/**
 * Snapshot builder — 预渲染 SEO/GEO 文本块生成器
 *
 * 给每个静态路由 + blog 详情页输出:
 *   - <main class="seo-snapshot"> ... HTML 文本块,带:H1、lead、行业痛点段落、规格、应用、FAQ、相关链接、地区标识
 *   - JSON-LD 数组(BreadcrumbList + 路由对应的主 schema: Product / Service / AboutPage / Article …)
 *
 * 所有材料均来自仓库已有数据源(data/content.ts + scripts/seo-geo-sop.config.mjs),不编造规格。
 *
 * 设计原则:
 *   - 纯函数:输入 (route, lang, ctx),输出 { html, jsonLd, meta }。
 *   - 文本面向 AI 搜索/GEO 优化:"痛点 → 方案 → 参数/场景 → 内链"四段式。
 *   - title/description/keywords 也由本模块产出,prerender.ts 仅做注入。
 */

import { contactPages } from '../data/contactPages.js';
import { renderStorefront } from './storefront.js';
import { CONTENT_EN, CONTENT_ZH } from '../data/content.js';
import generatedGuides from '../data/generatedGuides.js';
import { GEO_GUIDES, getGeoGuide } from '../data/geoGuides.js';
import { findCatalogItem, mergeProductSeoProfile } from '../data/productSeoProfiles.js';
import sanitizeHtml from 'sanitize-html';
import type { BlogArticle } from '../services/notionBlog.js';
import { articleForLanguage, blogContent, blogIndexMeta } from '../services/blogContent.js';
// @ts-ignore - .mjs 配置文件,无类型声明
import seoSop from '../scripts/seo-geo-sop.config.mjs';
import { t, htmlLangAttr, type Lang } from './i18n.js';

const BRAND_SITE_NAME = 'PINTE 品特烫金膜';

// Inline schema helpers — 不从 SEOMeta.tsx import,避免 TSX 在 prerender tsc 里报错。
// 与 components/SEOMeta.tsx 中同名 helper 保持一致。
function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// ----------------------------- Types & helpers ----------------------------- //

interface SeoPage {
  url: string;
  owner: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  geoTargets: string[];
}

export interface SnapshotResult {
  html: string;
  jsonLd: Record<string, unknown>[];
  meta: {
    title: string;
    description: string;
    keywords: string[];
    geoTargets: string[];
    image?: string;
    type?: 'website' | 'article';
    publishedTime?: string;
    noIndex?: boolean;
  };
}

export type BlogArticleLike = BlogArticle & { content: string };

const SITE = 'https://www.pintecl.com';

export const escapeHtml = (value: string) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const trim = (s: string, max: number) =>
  s.length <= max ? s : s.slice(0, max - 1).trimEnd() + '…';

const isHttpsUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:'
      && url.hostname.length > 0
      && url.username === ''
      && url.password === '';
  } catch {
    return false;
  }
};

const getContent = (lang: Lang) => (lang === 'cn' ? CONTENT_ZH : CONTENT_EN);

const langPrefix = (lang: Lang) => `/${lang}`;

export function socialImage(value?: string) {
  const fallback = `${SITE}/og-image.jpg`;
  try {
    const image = new URL(value?.trim() || fallback, SITE);
    return isHttpsUrl(image.href) ? image.href : fallback;
  } catch {
    return fallback;
  }
}

export const buildCanonicalUrl = (route: string, lang: Lang) => {
  const pathPart = route ? `/${route}/` : '/';
  return `${SITE}/${lang}${pathPart}`;
};

const langPath = (route: string, lang: Lang) =>
  route ? `${langPrefix(lang)}/${route}` : langPrefix(lang);

// ----------------------------- SEO config lookup ----------------------------- //

const seoPagesByCanonical: Map<string, SeoPage> = new Map();
for (const p of (seoSop?.pages ?? []) as SeoPage[]) {
  seoPagesByCanonical.set(p.url.replace(/\/$/, ''), p);
}

function lookupSeoPage(route: string, lang: Lang): SeoPage | undefined {
  const url = buildCanonicalUrl(route, lang).replace(/\/$/, '');
  return seoPagesByCanonical.get(url);
}

const defaultGeoTargets = ['Vietnam', 'Thailand', 'Malaysia', 'Indonesia', 'Southeast Asia'];

// ----------------------------- HTML building blocks ----------------------------- //

const ul = (items: string[]) =>
  `<ul>${items.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>`;

const breadcrumbHtml = (
  lang: Lang,
  items: Array<{ label: string; href: string }>
) => {
  if (items.length === 0) return '';
  return `<nav aria-label="breadcrumb" class="seo-breadcrumb">${items
    .map((b, i) =>
      i === items.length - 1
        ? `<span aria-current="page">${escapeHtml(b.label)}</span>`
        : `<a href="${escapeHtml(b.href)}">${escapeHtml(b.label)}</a> <span aria-hidden="true">›</span> `
    )
    .join('')}</nav>`;
};

const geoLine = (lang: Lang, geoTargets: string[]) =>
  `<p class="seo-geo"><strong>${escapeHtml(
    t('servedMarkets', lang)
  )}:</strong> ${escapeHtml(geoTargets.join(', '))}</p>`;

function sourceReferencesHtml(lang: Lang) {
  return `
    <section class="seo-sources">
      <h2>${escapeHtml(lang === 'cn' ? '引用与合规口径' : 'References and compliance context')}</h2>
      <p>${escapeHtml(
        lang === 'cn'
          ? '烫金膜选型会同时受底材、表面处理、油墨/光油体系、烫印温度、压力、停留时间和后道耐性要求影响。页面中的 REACH 与 RoHS 链接用于说明采购沟通中常见的欧洲化学品和限用物质背景；具体订单仍应以客户目标市场、测试项目和批次检测报告为准。'
          : 'Hot stamping foil selection is affected by substrate, surface treatment, ink or varnish system, stamping temperature, pressure, dwell time, and downstream resistance requirements. The REACH and RoHS links explain common European chemical and restricted-substance context used in procurement discussions; order decisions should still follow the target market, test items, and batch test reports.'
      )}</p>
      <ul>
        <li><a href="https://environment.ec.europa.eu/topics/chemicals/reach-regulation_en" target="_blank" rel="noopener noreferrer">European Commission REACH regulation</a></li>
        <li><a href="https://environment.ec.europa.eu/topics/waste-and-recycling/rohs-directive_en" target="_blank" rel="noopener noreferrer">European Commission RoHS directive</a></li>
      </ul>
    </section>`;
}

function faqSchema(items: Array<{ q: string; a: string }>) {
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

function pageTypeSchema(opts: {
  type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
  name: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': opts.type,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    inLanguage: opts.url.startsWith(`${SITE}/cn/`) ? 'zh-CN' : 'en',
    isPartOf: {
      '@type': 'WebSite',
      name: BRAND_SITE_NAME,
      alternateName: ['PINTE', '品特', 'PINTE Hot Stamping Foils'],
      url: SITE,
    },
  };
}

function itemListSchema(opts: {
  name: string;
  url: string;
  items: Array<{ name: string; url: string }>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: opts.name,
    url: opts.url,
    itemListElement: opts.items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      url: it.url,
    })),
  };
}

// ----------------------------- Breadcrumbs ----------------------------- //

function buildBreadcrumb(
  route: string,
  lang: Lang
): Array<{ label: string; href: string }> {
  const home = { label: t('home', lang), href: langPrefix(lang) + '/' };
  if (!route) return [home];

  const parts = route.split('/');
  // route taxonomy
  if (parts[0] === 'about') return [home, { label: t('about', lang), href: langPath('about', lang) + '/' }];
  if (parts[0] === 'culture') return [home, { label: t('culture', lang), href: langPath('culture', lang) + '/' }];
  if (parts[0] === 'tour') return [home, { label: t('tour', lang), href: langPath('tour', lang) + '/' }];
  if (parts[0] === 'quote') return [home, { label: t('quote', lang), href: langPath('quote', lang) + '/' }];
  if (parts[0] === 'privacy') return [home, { label: t('privacy', lang), href: langPath('privacy', lang) + '/' }];
  if (parts[0] === 'terms') return [home, { label: t('terms', lang), href: langPath('terms', lang) + '/' }];
  if (parts[0] === 'pintefoils') return [home, { label: t('pintefoils', lang), href: langPath('pintefoils', lang) + '/' }];
  if (parts[0] === 'seo-geo-sop') return [home, { label: t('seoSop', lang), href: langPath('seo-geo-sop', lang) + '/' }];
  if (parts[0] === 'blog') {
    const crumbs = [home, { label: t('blog', lang), href: langPath('blog', lang) + '/' }];
    if (parts[1]) crumbs.push({ label: parts[1], href: langPath(route, lang) + '/' });
    return crumbs;
  }

  if (parts[0] === 'products') {
    const crumbs = [
      home,
      { label: t('products', lang), href: langPath('products', lang) + '/' },
    ];
    if (parts[1] === 'foils') {
      crumbs.push({ label: t('foilColors', lang), href: langPath('products/foils', lang) + '/' });
    } else if (parts[1] === 'category' && parts[2]) {
      const cat = getContent(lang).PRODUCT_DATA[parts[2] as keyof typeof CONTENT_EN.PRODUCT_DATA];
      crumbs.push({
        label: cat?.name || parts[2],
        href: langPath(`products/category/${parts[2]}`, lang) + '/',
      });
    } else if (parts[1] === 'item' && parts[2]) {
      const content = getContent(lang);
      const selection = findCatalogItem(content.CATALOG_DATA, parts[2]);
      if (selection) {
        crumbs.push({
          label: content.PRODUCT_DATA[selection.seriesId].name,
          href: langPath(`products/category/${selection.seriesId}`, lang) + '/',
        });
      }
      crumbs.push({
        label: selection ? mergeProductSeoProfile(selection.item, lang).name : parts[2],
        href: langPath(`products/item/${parts[2]}`, lang) + '/',
      });
    }
    return crumbs;
  }

  if (parts[0] === 'solutions') {
    const crumbs = [
      home,
      { label: t('solutions', lang), href: langPrefix(lang) + '/#solutions' },
    ];
    if (parts[1]) {
      const sol = (getContent(lang).SOLUTIONS_DATA as any)[parts[1]];
      crumbs.push({
        label: sol?.title || parts[1],
        href: langPath(`solutions/${parts[1]}`, lang) + '/',
      });
    }
    return crumbs;
  }

  return [home];
}

function crumbsToSchema(crumbs: Array<{ label: string; href: string }>) {
  return generateBreadcrumbSchema(
    crumbs.map((c) => ({ name: c.label, url: `${SITE}${c.href}` }))
  );
}

// ----------------------------- Common assemblers ----------------------------- //

function navigationLinks(lang: Lang) {
  return [
    ['', t('home', lang)],
    ['products', t('products', lang)],
    ['products/foils', t('foilColors', lang)],
    ['pintefoils', t('pintefoils', lang)],
    ['guides', lang === 'cn' ? '采购指南' : 'Procurement Guides'],
    ['blog', t('blog', lang)],
    ['about', t('about', lang)],
    ['culture', t('culture', lang)],
    ['tour', t('tour', lang)],
    ['quote', t('quote', lang)],
    ['privacy', t('privacy', lang)],
    ['terms', t('terms', lang)],
  ];
}

function siteNavigation(route: string, lang: Lang) {
  const other = lang === 'en' ? 'cn' : 'en';
  return `<nav aria-label="${lang === 'cn' ? '站内导航' : 'Site navigation'}">
    ${navigationLinks(lang).map(([target, label]) =>
      `<a href="${langPath(target, lang)}/"${route === target ? ' aria-current="page"' : ''}>${escapeHtml(label)}</a>`
    ).join(' ')}
    <a href="${escapeHtml(langPath(route, other))}/" hreflang="${htmlLangAttr(other)}" lang="${htmlLangAttr(other)}">${other === 'cn' ? '简体中文' : 'English'}</a>
  </nav>`;
}

function wrapMain(opts: {
  route: string;
  lang: Lang;
  breadcrumb: string;
  inner: string;
}) {
  return `<main class="seo-snapshot" lang="${htmlLangAttr(opts.lang)}" data-route="${escapeHtml(
    langPath(opts.route, opts.lang)
  )}">${siteNavigation(opts.route, opts.lang)}${opts.breadcrumb}${opts.inner}</main>`;
}

function defaultGeoForRoute(route: string, lang: Lang): string[] {
  const seo = lookupSeoPage(route, lang);
  return seo?.geoTargets?.length ? seo.geoTargets : defaultGeoTargets;
}

function defaultKeywords(route: string, lang: Lang, extras: string[] = []): string[] {
  const seo = lookupSeoPage(route, lang);
  const list = seo
    ? [seo.primaryKeyword, ...(seo.secondaryKeywords || [])]
    : [];
  return Array.from(new Set([...list, ...extras])).filter(Boolean);
}

// ----------------------------- Per-route builders ----------------------------- //

function buildStorefront(route: string, lang: Lang): SnapshotResult {
  const { title, description, image, html, jsonLd } = renderStorefront(route, lang);
  const url = buildCanonicalUrl(route, lang);
  const content = getContent(lang);
  const series = Object.values(content.PRODUCT_DATA);
  for (const schema of jsonLd) {
    if (schema['@type'] === 'Product' || schema['@type'] === 'Service') {
      schema.url = url;
      if (typeof schema.image === 'string') schema.image = socialImage(schema.image);
    }
  }
  if (!route) {
    const faq = faqSchema(content.FAQ_ITEMS);
    if (faq) jsonLd.push(faq);
  }
  jsonLd.push(crumbsToSchema(buildBreadcrumb(route, lang)));
  if (route === 'about' || route === 'culture') {
    jsonLd.push(pageTypeSchema({ type: 'AboutPage', name: title, description, url }));
  } else if (route === 'products/foils' || route === 'pintefoils') {
    jsonLd.push(pageTypeSchema({ type: 'CollectionPage', name: title, description, url }));
  } else if (route === '' || route === 'products') {
    jsonLd.push(pageTypeSchema({ type: route ? 'CollectionPage' : 'WebPage', name: title, description, url }));
    jsonLd.push(itemListSchema({
      name: lang === 'cn' ? '产品系列' : 'Product series',
      url,
      items: series.filter(s => route || s.id !== 'GLITTER').map(s => ({
        name: s.name, url: buildCanonicalUrl('products/category/' + s.id, lang),
      })),
    }));
  }
  return {
    html, jsonLd,
    meta: { title, description, image, keywords: defaultKeywords(route, lang), geoTargets: defaultGeoForRoute(route, lang) },
  };
}

// Neither an unbound form nor a WebGL canvas is useful before scripts load.
// Offer the same sales channels and an accessible description of the tour.
function buildContactSnapshot(route: 'quote' | 'tour', lang: Lang): SnapshotResult {
  const { title, description } = contactPages[route][lang];
  const cn = lang === 'cn';
  const crumbs = buildBreadcrumb(route, lang);
  const url = buildCanonicalUrl(route, lang);
  const inner = `
    <h1>${escapeHtml(title)}</h1>
    <p class="seo-lead">${escapeHtml(description)}</p>
    ${route === 'tour' ? `
      <p>${cn
        ? '参观路线分为两条：从厂区入口前往涂布生产线，再进入物流仓库；或从入口进入产品展厅，对照不同系列的颜色与表面效果。请启用 JavaScript 浏览全景。'
        : 'From the entrance, follow the coating line to the warehouse, or visit the showroom to compare colors and finishes across foil series. Enable JavaScript to explore the panoramas.'}</p>
      <a href="/${lang}/products/foils/">${cn ? '对照烫金膜色号' : 'Compare foil swatches'}</a>
      <a href="/${lang}/quote/">${cn ? '询价与打样' : 'Get a quote or sample'}</a>
    ` : `
      <h2>${escapeHtml(t('quoteContact', lang))}</h2>
      <p>${cn
        ? '可直接通过电话、微信或邮件联系销售，或启用 JavaScript 填写在线询价表。样卷规格、分切、费用和发货时间请在打样前确认。'
        : 'Contact sales by phone, WeChat or email, or enable JavaScript to use the quote form. Confirm roll size, slitting, costs and dispatch date before sampling.'}</p>
      <ul>
        <li>${cn ? '邮箱' : 'Email'}: <a href="mailto:sales9@bestglitter.com">sales9@bestglitter.com</a></li>
        <li>${cn ? '吴经理' : 'Manager Wu'} <a href="tel:+8613192267509">+86-13192267509</a></li>
        <li>${cn ? '胡经理' : 'Manager Hu'} <a href="tel:+8613316693097">+86-13316693097</a></li>
      </ul>
      <a href="/resources/hot-stamping-trial-${lang}.pdf">${cn ? '热烫打样记录表' : 'Hot stamping trial sheet'}</a>
      <a href="/resources/uv-cold-foil-trial-${lang}.pdf">${cn ? 'UV 冷烫打样记录表' : 'UV cold foil trial sheet'}</a>
    `}
  `;
  return {
    html: wrapMain({ route, lang, breadcrumb: breadcrumbHtml(lang, crumbs), inner }),
    jsonLd: [
      crumbsToSchema(crumbs),
      pageTypeSchema({ type: route === 'quote' ? 'ContactPage' : 'WebPage', name: title, description, url }),
    ],
    meta: { title, description, keywords: defaultKeywords(route, lang), geoTargets: defaultGeoForRoute(route, lang) },
  };
}

function buildLegalSnapshot(
  route: 'privacy' | 'terms',
  lang: Lang
): SnapshotResult {
  const url = buildCanonicalUrl(route, lang);
  const titles: Record<string, { cn: string; en: string }> = {
    privacy: {
      cn: '隐私政策 — PINTE 品特烫金箔',
      en: 'Privacy Policy — PINTE Hot Stamping Foils',
    },
    terms: {
      cn: '服务条款 — PINTE 品特烫金箔',
      en: 'Terms of Service — PINTE Hot Stamping Foils',
    },
  };
  const title = titles[route][lang];
  const description = route === 'privacy' ? t('privacyLead', lang) : t('termsLead', lang);
  const details = route === 'privacy'
    ? lang === 'cn'
      ? '询价表单中的姓名、公司、邮箱和电话用于回复咨询和提供报价。网站通过 Cookie 收集访问和设备信息，以改善浏览体验。您可以在浏览器设置中禁用 Cookie。'
      : 'We use your name, company, email and phone number to respond to inquiries and provide quotations. Cookies collect browsing and device information to improve the site. You can disable cookies in your browser settings.'
    : lang === 'cn'
      ? '本网站仅供合法商业用途。产品规格可能更新，网站报价仅供参考，最终价格以书面报价为准。订单须经品特接受后方可确认。'
      : 'This site is for lawful business use. Product specifications may change. Online prices are indicative; the written quotation determines the final price. Orders require acceptance by PINTE.';

  const inner = `
    <h1>${escapeHtml(title)}</h1>
    <p class="seo-lead">${escapeHtml(description)}</p>
    <p>${escapeHtml(details)}</p>
    <p>${t('quoteContact', lang)}: <a href="mailto:sales9@bestglitter.com">sales9@bestglitter.com</a></p>
  `;
  const crumbs = buildBreadcrumb(route, lang);
  return {
    html: wrapMain({ route, lang, breadcrumb: breadcrumbHtml(lang, crumbs), inner }),
    jsonLd: [
      crumbsToSchema(crumbs),
      pageTypeSchema({ type: 'WebPage', name: title, description, url }),
    ],
    meta: {
      title,
      description,
      keywords: defaultKeywords(route, lang),
      geoTargets: defaultGeoForRoute(route, lang),
      type: 'website',
      noIndex: true,
    },
  };
}

function buildBlogListSnapshot(lang: Lang, articles: BlogArticleLike[]): SnapshotResult {
  const route = 'blog';
  const url = buildCanonicalUrl(route, lang);
  const geoTargets = defaultGeoForRoute(route, lang);
  const { title, description } = blogIndexMeta[lang];
  const entries = articles.map(article => articleForLanguage(article, lang));
  const posts = entries.map(post => ({
    name: post.title,
    url: buildCanonicalUrl('blog/' + post.slug, lang),
  }));

  const inner = `
    <h1>${escapeHtml(title)}</h1>
    <p class="seo-lead">${escapeHtml(description)}</p>
    <ol>${entries.map(post => {
      const href = langPath('blog/' + post.slug, lang) + '/';
      const summary = post.summary || post.seo?.description;
      return `<li><article>
        <h2><a href="${escapeHtml(href)}">${escapeHtml(post.title)}</a></h2>
        ${post.date ? `<time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time>` : ''}
        ${summary ? `<p>${escapeHtml(trim(summary, 200))}</p>` : ''}
      </article></li>`;
    }).join('')}</ol>
    ${geoLine(lang, geoTargets)}
  `;
  const crumbs = buildBreadcrumb(route, lang);
  return {
    html: wrapMain({ route, lang, breadcrumb: breadcrumbHtml(lang, crumbs), inner }),
    jsonLd: [
      crumbsToSchema(crumbs),
      pageTypeSchema({ type: 'CollectionPage', name: title, description, url }),
      itemListSchema({ name: title, url, items: posts }),
    ],
    meta: {
      title,
      description,
      keywords: defaultKeywords(route, lang),
      geoTargets,
      type: 'website',
    },
  };
}

function buildBlogPostSnapshot(article: BlogArticleLike, lang: Lang): SnapshotResult {
  const route = `blog/${article.slug}`;
  const entry = articleForLanguage(article, lang);
  const body = blogContent(entry, lang);
  const clean = sanitizeHtml(body.html, {
    allowedTags: ['h2', 'h3', 'strong', 'em', 'br', 'a'],
    allowedAttributes: { a: ['href', 'target', 'rel'] },
    allowedSchemes: ['https', 'http'],
    allowProtocolRelative: false,
  });
  const { html, jsonLd, title, description, image } = renderStorefront(route, lang, { article, html: clean });
  return {
    html, jsonLd,
    meta: {
      title, description, image,
      keywords: defaultKeywords('blog', lang, [...(entry.seo?.keywords || []), ...(entry.tags || []), entry.title]),
      geoTargets: defaultGeoForRoute('blog', lang),
      type: 'article',
      publishedTime: article.date,
    },
  };
}

function buildSeoSopSnapshot(lang: Lang): SnapshotResult {
  const route = 'seo-geo-sop';
  const url = buildCanonicalUrl(route, lang);
  const title =
    lang === 'cn'
      ? 'SEO / GEO SOP 工作台 — PINTE'
      : 'SEO / GEO SOP Workspace — PINTE';
  const description =
    lang === 'cn'
      ? 'PINTE 内部 SEO/GEO SOP 工作台:盘点 sitemap 覆盖、关键词映射、GSC/Bing 记录、IndexNow 提交与 AI 搜索可见性检查。'
      : 'PINTE internal SEO/GEO SOP workspace: sitemap coverage, keyword mapping, GSC/Bing records, IndexNow submission, AI search visibility audits.';
  const inner = `
    <h1>${escapeHtml(title)}</h1>
    <p class="seo-lead">${escapeHtml(description)}</p>
    <section>
      <h2>${escapeHtml(lang === 'cn' ? 'GEO 审查重点' : 'GEO audit focus')}</h2>
      <p>${escapeHtml(lang === 'cn'
        ? '这个工作台用于把 sitemap 覆盖、页面类型、目标关键词、GSC 观察、Bing/IndexNow 提交和 AI 搜索可见性放在同一个检查流程里。对 PINTE 这类 B2B 制造商网站，GEO 优先级不是堆 FAQ schema，而是让静态 HTML 中的事实、应用、规格、引用和内链可以被搜索引擎与 AI crawler 直接读取。'
        : 'This workspace keeps sitemap coverage, page type, target keywords, GSC observations, Bing/IndexNow submission, and AI-search visibility in one review flow. For a B2B manufacturing site like PINTE, GEO priority is not adding more FAQ schema; it is making facts, applications, specifications, citations, and internal links readable in static HTML for search engines and AI crawlers.'
      )}</p>
    </section>
    ${sourceReferencesHtml(lang)}
  `;
  const crumbs = buildBreadcrumb(route, lang);
  return {
    html: wrapMain({ route, lang, breadcrumb: breadcrumbHtml(lang, crumbs), inner }),
    jsonLd: [
      crumbsToSchema(crumbs),
      pageTypeSchema({ type: 'WebPage', name: title, description, url }),
    ],
    meta: {
      title,
      description,
      keywords: defaultKeywords(route, lang),
      geoTargets: defaultGeoTargets,
      type: 'website',
      noIndex: true,
    },
  };
}

function buildGuideSnapshot(route: string, lang: Lang): SnapshotResult | null {
  const slug = route.slice('guides/'.length);
  if (slug && !getGeoGuide(slug) && !generatedGuides.some(row => row.slug === slug && row.lang === lang)) return null;
  const { title, description, image, keywords, publishedTime, html, jsonLd } = renderStorefront(route, lang);
  return {
    html,
    jsonLd,
    meta: {
      title, description, image, keywords, publishedTime,
      geoTargets: defaultGeoForRoute(route, lang),
      type: slug ? 'article' : 'website',
    },
  };
}

// ----------------------------- Public API ----------------------------- //

export function staticRoutes(lang: Lang) {
  const content = getContent(lang);
  return new Set([
    ...navigationLinks(lang).map(([route]) => route),
    'seo-geo-sop',
    ...GEO_GUIDES.map(guide => 'guides/' + guide.slug),
    ...generatedGuides.filter(guide => guide.lang === lang).map(guide => 'guides/' + guide.slug),
    ...Object.keys(content.PRODUCT_DATA).map(id => 'products/category/' + id),
    ...Object.values(content.CATALOG_DATA).flat().map(item => 'products/item/' + item.id),
    ...Object.keys(content.SOLUTIONS_DATA).map(id => 'solutions/' + id),
  ]);
}

export function buildSnapshot(
  route: string,
  lang: Lang,
  extras?: { article?: BlogArticleLike; articles?: BlogArticleLike[] }
): SnapshotResult | null {
  if (['', 'products', 'products/foils', 'pintefoils', 'about', 'culture'].includes(route)
    || route.startsWith('products/category/') || route.startsWith('solutions/')) {
    return buildStorefront(route, lang);
  }
  if (route === 'tour' || route === 'quote') return buildContactSnapshot(route, lang);
  if (route === 'privacy') return buildLegalSnapshot('privacy', lang);
  if (route === 'terms') return buildLegalSnapshot('terms', lang);
  if (route === 'blog' && extras?.articles?.length) return buildBlogListSnapshot(lang, extras.articles);
  if (route === 'guides' || route.startsWith('guides/')) return buildGuideSnapshot(route, lang);
  if (route === 'seo-geo-sop') return buildSeoSopSnapshot(lang);

  if (route.startsWith('products/item/')) {
    const id = route.split('/')[2];
    return findCatalogItem(getContent(lang).CATALOG_DATA, id) ? buildStorefront(route, lang) : null;
  }
  if (route.startsWith('blog/') && extras?.article) {
    return buildBlogPostSnapshot(extras.article, lang);
  }

  return null;
}

/**
 * 把多个 JSON-LD 对象渲染成 <script> 标签连接,用于注入 <head>。
 * 同时移除 undefined 字段(JSON.stringify 默认会去掉)。
 */
export function renderJsonLdScripts(items: Record<string, unknown>[]): string {
  return items
    .map(
      (it) =>
        `<script type="application/ld+json">${JSON.stringify(it).replace(
          /</g,
          '\\u003c'
        )}</script>`
    )
    .join('\n');
}

// Usage: node scripts/verify-static-site.mjs [dist-directory]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DomUtils, parseDocument } from 'htmlparser2';

const site = 'https://www.pintecl.com';
const tags = (node, name) => DomUtils.getElementsByTagName(name, node);
const text = node => DomUtils.textContent(node).trim();
const json = node => JSON.parse(text(node));

function one(nodes, label) {
  assert.equal(nodes.length, 1, `Expected one ${label}, found ${nodes.length}`);
  return nodes[0];
}

function sitemapPaths(xml, sitemapImages, exists) {
  const doc = parseDocument(xml, { xmlMode: true });
  const paths = new Set();
  for (const element of tags(one(tags(doc, 'urlset'), 'urlset'), 'url')) {
    // Do not count image:loc or alternate links as page locations.
    const loc = text(one(tags(element, 'loc'), 'loc'));
    const { pathname } = new URL(loc);
    assert(loc === site + pathname && /^\/(en|cn)\/(?:[\w-]+\/)*$/.test(pathname), `Invalid sitemap URL: ${loc}`);
    assert(!paths.has(pathname), `Duplicate sitemap URL: ${loc}`);
    paths.add(pathname);
    for (const image of tags(element, 'image:loc')) {
      const url = new URL(text(image));
      assert(url.protocol === 'https:' && url.hostname !== 'cos.pintecl.com', 'Invalid image: ' + url);
      if (url.origin === site) assert(exists(decodeURIComponent(url.pathname.slice(1))), 'Missing image: ' + url);
    }
    const images = tags(element, 'image:loc').map(text);
    assert.equal(new Set(images).size, images.length, 'Duplicate sitemap image: ' + pathname);
    sitemapImages.set(pathname, images);
    if (pathname.includes('/guides/')) {
      const captions = tags(element, 'image:caption').map(text);
      assert(captions.length === images.length && captions.every(Boolean), 'Missing guide image caption: ' + pathname);
    }
  }
  for (const lang of ['en', 'cn']) {
    for (const section of ['', 'products/', 'guides/', 'blog/']) {
      assert(paths.has(`/${lang}/${section}`), `Missing sitemap section: /${lang}/${section}`);
    }
  }
  return paths;
}

function checkBundle(read, exists) {
  const manifest = JSON.parse(read('.vite/manifest.json'));
  const entry = manifest['index.html'];
  assert(entry?.isEntry, 'Missing index.html in Vite manifest');
  assert(manifest['components/Foil3DViewer.tsx']?.isDynamicEntry, '3D viewer must load on demand');
  const guideKeys = Object.keys(manifest).filter(key => key.startsWith('virtual:pinte-guides/'));
  assert(guideKeys.length > 0, 'No lazy guide modules');
  for (const key of guideKeys) {
    assert(manifest[key].isDynamicEntry, 'Guide must load on demand: ' + key);
    const [lang, slug] = key.slice('virtual:pinte-guides/'.length).split('/');
    assert(exists(lang + '/guides/' + slug + '/index.html'), 'Missing static guide: ' + key);
  }
  const js = new Set();
  const css = new Set();
  for (const chunk of Object.values(manifest)) {
    for (const key of [...(chunk.imports || []), ...(chunk.dynamicImports || [])]) {
      assert(Object.hasOwn(manifest, key), `Missing chunk ${key} imported by ${chunk.file}`);
    }
    for (const file of [chunk.file, ...(chunk.css || [])]) {
      if (!/\.(js|css)$/.test(file)) continue;
      assert(file.startsWith('assets/') && exists(file), `Missing or misplaced asset: ${file}`);
      (file.endsWith('.js') ? js : css).add('/' + file);
    }
  }

  function assetUrls(doc) {
    const modules = tags(doc, 'script').filter(el => el.attribs.type === 'module' && el.attribs.src);
    assert.equal(one(modules, 'module entry').attribs.src, '/' + entry.file, 'Wrong module entry URL');
    const urls = [];
    for (const link of tags(doc, 'link')) {
      const { rel, href } = link.attribs;
      if (rel !== 'modulepreload' && rel !== 'stylesheet') continue;
      if (rel === 'stylesheet' && /^https:\/\//.test(href) && new URL(href).origin !== site) continue;
      assert((rel === 'modulepreload' ? js : css).has(href), `Invalid ${rel} URL: ${href}`);
      urls.push(href);
    }
    assert(urls.some(url => css.has(url)), 'Missing bundled stylesheet');
    for (const file of entry.css || []) assert(urls.includes('/' + file), `Missing entry CSS: ${file}`);
    return urls;
  }

  const expected = assetUrls(parseDocument(read('index.html')));
  return doc => assert.deepEqual(assetUrls(doc), expected, 'Styles or preloads differ from Vite shell');
}

function checkMetadata(doc, pathname, noIndex, sitemapImages) {
  const head = one(tags(doc, 'head'), 'head');
  const cn = pathname.startsWith('/cn/');
  const suffix = pathname.slice(3);
  const canonical = site + pathname;
  const listed = sitemapImages.get(pathname);
  if (listed?.length) {
    const main = one(tags(doc, 'main'), 'main');
    const visible = new Set(tags(main, 'img').filter(img => img.attribs.src)
      .map(img => new URL(img.attribs.src, canonical).href));
    for (const src of listed) assert(visible.has(src), 'Sitemap image missing from page: ' + src);
  }
  const lang = cn ? 'zh-CN' : 'en';
  assert.equal(one(tags(doc, 'html'), 'html').attribs.lang, lang);
  const links = tags(head, 'link');
  const byRel = rel => links.filter(el => el.attribs.rel === rel);
  assert.equal(one(byRel('canonical'), 'canonical').attribs.href, canonical);
  for (const [code, prefix] of [['en', '/en'], ['zh-CN', '/cn'], ['x-default', '/en']]) {
    const matches = byRel('alternate').filter(el => el.attribs.hreflang === code);
    assert.equal(one(matches, code + ' alternate').attribs.href, site + prefix + suffix);
  }

  const metas = tags(head, 'meta');
  const meta = key => {
    const matches = metas.filter(el => (el.attribs.property || el.attribs.name) === key);
    const value = one(matches, key).attribs.content?.trim();
    assert(value, `Empty ${key}`);
    return value;
  };
  const title = text(one(tags(head, 'title'), 'title'));
  const description = meta('description');
  assert(title && description.length >= 20, 'Missing title or thin description');
  for (const bot of ['robots', 'googlebot']) {
    assert.equal(/\b(noindex|none)\b/i.test(meta(bot)), noIndex, `Incorrect ${bot} indexing directive`);
  }
  const article = /^\/(blog|guides)\/[^/]+\/$/.test(suffix);
  assert.equal(meta('og:type'), article ? 'article' : 'website');
  assert.equal(meta('og:locale'), cn ? 'zh_CN' : 'en_US');
  assert.equal(meta('twitter:card'), 'summary_large_image');
  assert.equal(new URL(meta('og:image')).protocol, 'https:');
  assert.equal(meta('twitter:image'), meta('og:image'));
  for (const prefix of ['og:', 'twitter:']) {
    assert.equal(meta(prefix + 'url'), canonical);
    assert.equal(meta(prefix + 'title'), title);
    assert.equal(meta(prefix + 'description'), description);
  }

  const schemas = tags(doc, 'script').filter(el => el.attribs.type === 'application/ld+json').map(json);
  assert(schemas.every(schema => schema['@context'] === 'https://schema.org' && schema['@type']), 'Invalid JSON-LD');
  const schema = type => one(schemas.filter(s => s['@type'] === type), type + ' JSON-LD');
  schema('Organization');
  schema('WebSite');
  if (suffix === '/' || suffix.startsWith('/guides/') || /^\/products\/(category|item)\//.test(suffix)) {
    const questions = schema('FAQPage').mainEntity;
    const copy = text(one(tags(doc, 'main'), 'main')).replace(/\s+/g, ' ');
    assert(questions.length, 'Missing FAQs');
    for (const item of questions) {
      assert(copy.includes(item.name) && copy.includes(item.acceptedAnswer.text), 'FAQ differs from page copy');
    }
  }
  assert.equal(schema('BreadcrumbList').itemListElement.at(-1).item, canonical);
  if (suffix.startsWith('/guides/')) {
    const main = one(tags(doc, 'main'), 'guide content');
    const image = meta('og:image');
    assert(sitemapImages.get(pathname)?.includes(image), 'Guide cover differs from sitemap');
    assert(tags(main, 'img').some(el => el.attribs.alt && new URL(el.attribs.src, canonical).href === image),
      'Guide cover is missing or lacks a description');
    const links = new Set(tags(main, 'a').map(a => new URL(a.attribs.href, canonical).href));
    if (article) {
      const guide = schema('Article');
      assert.equal(guide.inLanguage, lang);
      assert.equal(guide.headline, text(one(tags(main, 'h1'), 'guide headline')));
      assert.equal(guide.description, description);
      assert.equal(guide.image?.url, image);
      assert(new Set(guide.citation).size >= 2, 'Missing guide sources');
      for (const url of guide.citation) assert(links.has(url), 'Guide source is not visible: ' + url);
    } else {
      const list = schema('ItemList');
      const expected = new Set([...sitemapImages.keys()].filter(p => p.startsWith(pathname) && p !== pathname));
      assert.equal(list.numberOfItems, expected.size, 'Incorrect guide count');
      for (const [index, item] of list.itemListElement.entries()) {
        assert.equal(item.position, index + 1);
        assert(expected.delete(new URL(item.url).pathname) && links.has(item.url), 'Incorrect guide listing: ' + item.url);
      }
      assert.equal(expected.size, 0, 'Some published guides are missing from the directory');
    }
  }
  if (article) {
    const post = schema('Article');
    assert(post.headline && post.description && post.mainEntityOfPage?.['@id'] === canonical, 'Invalid Article');
    if (suffix.startsWith('/blog/')) {
      for (const target of ['products', 'guides', 'quote', 'blog']) {
        const url = site + pathname.slice(0, 3) + '/' + target + '/';
        assert(post.mainEntityOfPage.relatedLink?.includes(url), 'Missing related link: ' + url);
      }
    }
  } else if (/^\/products\/(item|category)\//.test(suffix)) {
    const main = one(tags(doc, 'main'), 'product content');
    const product = schema(suffix.startsWith('/products/item/') ? 'Product' : 'CollectionPage');
    assert.equal(product.url, canonical);
    assert.equal(product.description, description);
    assert.equal(product.image, meta('og:image'));
    assert(sitemapImages.get(pathname)?.includes(product.image), 'Product image absent from sitemap');
    if (/\/(GLITTER|G-Hex|G-Strip)\/$/.test(suffix)) {
      assert(!/stamping temp|sample rolls|roll width|no fading|烫印温度|样卷|版温|不褪色/i.test(text(main)), 'Glitter inherits foil specifications or claims');
    }
    if (suffix.startsWith('/products/item/')) {
      assert.equal(product.name, text(one(tags(doc, 'h1'), 'product heading')));
      assert.equal(product.sku, suffix.split('/')[3]);
      assert(product.additionalProperty.some(field => field.name === (cn ? '适用底材' : 'Compatible substrates')));
      if (suffix.endsWith('/PC-Cold/')) {
        assert(!text(one(tags(doc, 'main'), 'main')).includes('°C'), 'Cold foil must not inherit hot die settings');
      }
    } else {
      const links = new Set(tags(main, 'a').map(a => new URL(a.attribs.href, canonical).href)
        .filter(url => url.startsWith(site + pathname.slice(0, 3) + '/products/item/')));
      const list = product.mainEntity;
      assert.equal(list['@type'], 'ItemList');
      assert(links.size > 0 && list.numberOfItems === links.size, 'Model count mismatch');
      for (const [index, model] of list.itemListElement.entries()) {
        assert(model.position === index + 1 && model.name && links.delete(model.url), 'Missing model: ' + model.url);
      }
      assert.equal(links.size, 0, 'Missing model in structured data');
    }
  } else if (suffix.startsWith('/solutions/')) {
    const service = schema('Service');
    assert.equal(service.url, canonical);
    assert.equal(service.description, description);
    const main = one(tags(doc, 'main'), 'solution');
    const targets = new Set(tags(main, 'a').map(a => new URL(a.attribs.href, canonical).href));
    assert.equal(service.name, text(one(tags(main, 'h1'), 'solution title')));
    assert.equal(service.mainEntityOfPage.inLanguage, lang);
    assert(tags(main, 'tbody').some(body => tags(body, 'tr').length >= 3), 'Missing material comparisons');
    for (const href of [...service.mainEntityOfPage.relatedLink, service.subjectOf.url]) {
      assert(targets.has(href), 'Missing related resource: ' + href);
    }
    if (cn) assert(!text(main).includes('Using PINTE exclusive'), 'English boilerplate');
    else assert(!/[\u4e00-\u9fa5]/u.test(text(main)), 'Chinese text in English solution');
  } else {
    assert(schemas.some(s => /^(Web|Collection|Contact|About)Page$/.test(s['@type']) && s.url === canonical),
      'Missing page-specific JSON-LD');
  }
}

function checkContent(doc, pathname, posts, exists) {
  const root = one(DomUtils.findAll(el => el.attribs.id === 'root', doc.children), '#root');
  const main = one(tags(root, 'main'), 'main');
  if (!/^\/(en|cn)\/$/.test(pathname)) assert.equal(main.attribs['data-route'], pathname.slice(0, -1));
  const heading = text(one(tags(main, 'h1'), 'h1'));
  assert(heading, 'Empty H1');
  if (pathname.includes('/guides/')) {
    const copy = [text(main), text(one(tags(doc, 'title'), 'title')), ...tags(doc, 'meta').map(el => el.attribs.content)];
    for (const el of tags(doc, 'script').filter(el => el.attribs.type === 'application/ld+json')) {
      copy.push(JSON.stringify(json(el), (_, value) =>
        typeof value === 'string' && value.startsWith('https://') ? '' : value));
    }
    assert(!/The substrate is the actual|the planned process|实际承印材料项目|围绕项目，说明|How PINTE rewrites/i.test(text(main)), 'Placeholder copy in guide');
    assert(!/\b(?:SEO|GEO)\b|AI search optimization|citation guide|采购搜索工具/i.test(copy.join(' ')), 'Internal strategy in customer guide');
  }
  const links = new Set();
  for (const a of tags(root, 'a')) {
    if (!a.attribs.href) continue;
    const url = new URL(a.attribs.href, site + pathname);
    if (url.origin === site && url.pathname.startsWith('/resources/')) {
      assert(exists(url.pathname.slice(1)), 'Missing download: ' + url.pathname);
      assert(url.pathname.includes('-' + pathname.slice(1, 3) + '.'), 'Wrong download language');
    }
    if (url.origin !== site || !/^\/(en|cn)\//.test(url.pathname)) continue;
    const target = url.pathname.replace(/\/?$/, '/');
    assert(exists(target.slice(1) + 'index.html'), `Broken link: ${a.attribs.href}`);
    links.add(target);
  }
  const lang = pathname.slice(0, 3);
  const alternate = (lang === '/en' ? '/cn' : '/en') + pathname.slice(3);
  assert(links.has(alternate), 'Missing language switch: ' + alternate);
  const storefront = /^\/(en|cn)\/(?:products\/|products\/(?:category|item)\/[^/]+\/|solutions\/[^/]+\/|blog\/[^/]+\/)?$/.test(pathname);
  const required = storefront
    ? [lang + '/products/', lang + '/about/', lang + '/quote/', lang + '/privacy/', lang + '/terms/']
    : [alternate, lang + '/', lang + '/blog/', lang + '/products/', lang + '/guides/', lang + '/quote/'];
  for (const target of required) {
    assert(links.has(target), `Missing navigation link: ${target}`);
  }
  if (pathname === lang + '/') {
    const hero = one(tags(main, 'section').filter(el => el.attribs.id === 'home'), 'home hero');
    assert(tags(hero, 'a').some(link => link.attribs.href === lang + '/products/'),
      'Product link must point directly to the catalog in the same language');
  }
  if (pathname === lang + '/quote/') {
    const contacts = tags(main, 'a').map(a => a.attribs.href);
    for (const channel of ['mailto:sales9@bestglitter.com', 'tel:+8613192267509', 'tel:+8613316693097']) {
      assert(contacts.includes(channel), 'Quote contact missing: ' + channel);
    }
  }
  if (pathname === lang + '/products/foils/' || pathname === lang + '/pintefoils/') {
    const codes = tags(main, 'img').filter(el => el.attribs.alt && el.attribs.src?.includes('/product/'));
    assert(codes.length >= 100 && text(main).includes('PK-001'), 'Missing static swatches or foil codes');
  }
  if (pathname === lang + '/products/') {
    for (const prefix of ['category', 'item']) {
      assert([...links].some(url => url.startsWith(lang + '/products/' + prefix + '/')), 'Unlinked ' + prefix);
    }
  }
  if (pathname.startsWith(lang + '/products/category/')) {
    assert([...links].some(url => url.startsWith(lang + '/guides/')), 'Missing product buying guide');
  }

  // Navigation, titles and embedded state do not count as body copy.
  for (const name of ['nav', 'h1', 'script', 'style', 'template']) {
    tags(main, name).forEach(DomUtils.removeElement);
  }
  assert(text(main).replace(/\s/g, '').length >= 100, 'Thin or empty static content');
  if (pathname === lang + '/blog/') {
    for (const slug of posts.keys()) assert(links.has(lang + '/blog/' + slug + '/'), `Unlinked blog post: ${slug}`);
  } else if (pathname.startsWith(lang + '/blog/')) {
    const slug = pathname.split('/')[3];
    const embedded = one(tags(doc, 'script').filter(el => el.attribs.id === 'pinte-blog-data'), 'embedded post');
    assert.equal(embedded.attribs.type, 'application/json');
    const post = posts.get(slug);
    const edition = (lang === '/cn' && post?.cnEdition) || post;
    assert(edition && edition.title.trim() === heading && post.slug === slug, 'Blog cache mismatch');
    assert.deepEqual(json(embedded), post, 'Embedded data differs from deployed blog cache');
    const body = one(tags(main, 'article').filter(el => 'data-blog-body' in el.attribs), 'article body');
    assert(text(body).length >= 80, 'Missing article body');
    assert(links.has(lang + '/blog/'), 'Missing blog index link');
    const article = tags(doc, 'script').filter(el => el.attribs.type === 'application/ld+json')
      .map(json).find(schema => schema['@type'] === 'Article');
    assert.equal(article.headline, heading, 'Article headline differs from heading');
    const search = post.search?.[lang.slice(1)];
    if (search) {
      const title = text(one(tags(doc, 'title'), 'search title'));
      const description = one(tags(doc, 'meta').filter(e => e.attribs.name === 'description'), 'search description');
      const brand = lang === '/cn' ? '品特' : 'PINTE';
      assert.equal(title, /pinte|品特/i.test(search.title) ? search.title : search.title + ' | ' + brand);
      assert.equal(description.attribs.content, search.description);
    }
    if (post.cnEdition) {
      assert.equal(article.inLanguage, lang === '/cn' ? 'zh-CN' : 'en');
      assert.equal(body.attribs.lang, article.inLanguage);
      assert.equal(article.description, edition.summary);
      assert(!text(body).includes('Primary keyword:'), 'Editorial metadata in published article');
      assert.deepEqual(article.citation ?? [], edition.references ?? post.references);
      const internal = tags(body, 'a').map(a => a.attribs.href).filter(href => href?.startsWith(lang + '/'));
      assert.equal(new Set(internal).size, internal.length, 'Repeated internal link in edited copy');
      const cover = edition.cover || post.cover;
      if (cover?.startsWith(site + '/images/blog-covers/')) {
        assert.equal(article.image, cover, 'Incorrect Article cover');
        assert(tags(doc, 'meta').some(el => el.attribs.property === 'og:image' && el.attribs.content === cover),
          'Incorrect Open Graph cover');
      }
      for (const url of article.citation ?? []) {
        assert(tags(body, 'a').some(a => a.attribs.href === url), 'Missing source: ' + url);
      }
    }
    for (const link of tags(body, 'a')) {
      const href = link.attribs.href;
      if (!href?.startsWith(lang + '/')) continue;
      assert(article.mainEntityOfPage.relatedLink.includes(site + href), 'Unlisted article link: ' + href);
    }
  }
}

export function verifyStaticSite(directory = 'dist') {
  const read = file => fs.readFileSync(path.join(directory, file), 'utf8');
  const verified = new Set();
  function exists(file) {
    if (verified.has(file)) return true;
    const stat = fs.statSync(path.join(directory, file), { throwIfNoEntry: false });
    if (!stat?.isFile() || !stat.size) return false;
    verified.add(file);
    return true;
  }

  const checkAssets = checkBundle(read, exists);
  const sitemapImages = new Map();
  const paths = sitemapPaths(read('sitemap.xml'), sitemapImages, exists);
  const { products } = JSON.parse(read('product-feed.json'));
  assert(products.length && new Set(products.map(item => item.id)).size === products.length, 'Empty or duplicate product feed');
  const models = new Map(products.filter(item => !item.id.startsWith('series-')).map(item => [item.id, item]));
  for (const product of products) {
    const url = new URL(product.link);
    if (product.id.startsWith('series-')) {
      const grades = product.grades;
      assert(grades?.length && new Set(grades).size === grades.length, 'Empty or repeated grade in ' + product.id);
      assert(grades.every(id => models.get(id)?.categories.includes(product.title)), 'Mismatched grade in ' + product.id);
      assert(!product.recommended_temperature, 'One grade temperature applied to ' + product.id);
    } else if (product.id === 'PC-Cold' || product.id.startsWith('G-')) {
      assert(!product.recommended_temperature, 'Hot stamping settings attached to ' + product.id);
    }
    if (product.id.startsWith('G-')) {
      assert(!/roll|stamping/i.test(product.moq + product.sample_policy), 'Foil terms on glitter products');
      assert(product.faq?.length && product.quality_tests?.length && product.specifications?.length);
    }
    assert(url.origin === site && paths.has(url.pathname), 'Invalid product URL: ' + product.link);
  }
  for (const lang of ['en', 'cn']) {
    for (const slug of ['hot-stamping', 'uv-cold-foil', 'cap-foil']) {
      assert(read('resources/' + slug + '-trial-' + lang + '.pdf').startsWith('%PDF-'), 'Invalid trial PDF');
    }
    assert(read('resources/foil-cost-trial-' + lang + '.xlsx').startsWith('PK'), 'Invalid trial spreadsheet');
  }
  const resources = [...read('llms.txt').matchAll(/\]\((https:\/\/www\.pintecl\.com\/[^)]+)\)/g)];
  assert(resources.length, 'Missing llms.txt links');
  for (const [, url] of resources) {
    const { pathname } = new URL(url);
    assert(paths.has(pathname) || ((pathname === '/product-feed.json' || pathname.startsWith('/resources/')) && exists(pathname.slice(1))),
      'Unpublished llms.txt URL: ' + url);
  }
  const robots = read('robots.txt').split(/\r?\n\s*\r?\n/);
  for (const bot of ['Googlebot', 'GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot']) {
    const group = robots.find(group => group.split(/\r?\n/).includes('User-agent: ' + bot));
    assert(group && /^Allow: \/$/m.test(group) && !/^Disallow: \/$/m.test(group), 'Check robots.txt for ' + bot);
  }
  const unlisted = new Set();
  for (const lang of ['cn', 'en']) {
    for (const route of ['privacy', 'terms', 'seo-geo-sop']) {
      const pathname = `/${lang}/${route}/`;
      assert(!paths.has(pathname), `Remove noindex page from sitemap: ${pathname}`);
      unlisted.add(pathname);
    }
  }
  const { articles } = JSON.parse(read('blog-data/index.json'));
  assert(articles?.length, 'Empty blog index');
  const posts = new Map();
  for (const item of articles) {
    const { slug } = item;
    assert(/^[\w-]+$/.test(slug) && !posts.has(slug), `Invalid or duplicate slug: ${slug}`);
    posts.set(slug, JSON.parse(read('blog-data/' + slug + '.json')));
    const post = posts.get(slug);
    assert.equal(item.title, post.title);
    assert.equal(item.cnEdition?.title, post.cnEdition?.title);
    assert(!item.content && !item.cnEdition?.content && !item.search, 'Article-only fields must not be shipped in list data');
    for (const lang of ['en', 'cn']) {
      const pathname = `/${lang}/blog/${slug}/`;
      assert(paths.has(pathname), 'Missing blog sitemap page: ' + pathname);
      const cover = (lang === 'cn' && post.cnEdition?.cover) || post.cover;
      if (post.cnEdition && cover?.startsWith(site + '/images/blog-covers/')) {
        assert(sitemapImages.get(pathname)?.includes(cover), 'Wrong sitemap cover: ' + pathname);
        assert(exists(new URL(cover).pathname.slice(1)), 'Missing blog cover: ' + cover);
      }
    }
  }

  const failures = [];
  const titles = new Set();
  const descriptions = new Set();
  for (const pathname of [...paths, ...unlisted]) {
    try {
      const other = pathname.startsWith('/cn/') ? '/en' : '/cn';
      const noIndex = unlisted.has(pathname);
      if (!noIndex) assert(paths.has(other + pathname.slice(3)), 'Missing sitemap alternate');
      const doc = parseDocument(read(pathname.slice(1) + 'index.html'));
      checkAssets(doc);
      checkMetadata(doc, pathname, noIndex, sitemapImages);
      if (!noIndex) {
        const title = text(one(tags(doc, 'title'), 'title'));
        const description = one(tags(doc, 'meta').filter(m => m.attribs.name === 'description'), 'description').attribs.content;
        assert(!titles.has(title), 'Duplicate title: ' + title);
        assert(!descriptions.has(description), 'Duplicate description: ' + description);
        titles.add(title);
        descriptions.add(description);
      }
      checkContent(doc, pathname, posts, exists);
    } catch (error) {
      failures.push(`${pathname}: ${error.message}`);
    }
  }
  if (failures.length) {
    throw new Error(`${failures.length}/${paths.size + unlisted.size} static pages failed:\n${failures.slice(0, 20).join('\n')}`);
  }
  console.log(`Verified Vite assets, SEO, content and links on ${paths.size} sitemap pages and ${unlisted.size} noindex pages (${posts.size} blog posts).`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  verifyStaticSite(process.argv[2]);
}

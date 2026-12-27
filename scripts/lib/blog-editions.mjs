import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { editions, reading } from '../../data/blogEditions.mjs';
import { renderBlogCover } from './blog-cover.mjs';

const categories = {
  应用场景: 'Applications', 综合概述: 'Overview', 生产工艺: 'Production',
  涂布技术: 'Coatings', 行业趋势: 'Industry',
};

// Only a matching legacy snapshot may use the local editorial copy.
export function sourceRevision(post) {
  const copy = [post.title, post.content, post.summary, post.seo?.title, post.seo?.description];
  return createHash('sha256').update(JSON.stringify(copy)).digest('hex');
}

const nextSteps = {
  cold: ['guides/uv-cold-foil-troubleshooting', 'Diagnose UV cold foil defects and download the trial sheet', '排查 UV 冷烫故障并下载试机表'],
  plastic: ['products/category/PC', 'Compare foil grades for plastic parts', '对照塑料件烫印型号'],
  digital: ['solutions/digital_cold', 'Check the digital or screen printing route', '核对数码或丝印工艺路线'],
  grade: ['products/item/PC-Cold', 'Review PINTE PC-Cold for a press trial', '查看品特 PC-Cold 试样资料'],
  sample: ['guides/hot-stamping-sampling-checklist', 'Prepare a hot stamping sample', '准备热烫打样材料'],
  quote: ['quote', 'Request a trial roll with your job details', '提交工单要求并咨询样卷'],
  hot: ['guides/hot-stamping-troubleshooting', 'Compare hot stamping defects and trial settings', '对照热烫故障与打样记录'],
  compare: ['guides/hot-foil-vs-cold-foil-vs-holographic', 'Compare hot, cold and holographic foil', '比较热烫、冷烫和镭射效果'],
  buyer: ['guides/hot-stamping-foil-buyer-questions', 'Review the foil purchasing checklist', '核对采购时要确认的问题'],
  gift: ['solutions/gift_pkg', 'Review proofing for rigid and gift boxes', '对照礼盒烫印的打样要求'],
  bags: ['solutions/pkg_bags', 'Compare bag materials and finishes', '查看包装袋材料与烫印方案'],
  leather: ['solutions/leather', 'Check the finish on the leather or PU sample', '对照真皮与 PU 表面选型'],
  paper: ['solutions/special_paper', 'Compare foil coverage on specialty papers', '查看特种纸烫印和覆盖方案'],
  cosmetic: ['guides/cosmetic-packaging-foil-guide', 'Compare cosmetic cartons, labels and caps', '核对化妆品纸盒、标签与瓶盖的选材'],
  bottle: ['solutions/bottles', 'Plan a trial on a finished bottle or cap', '查看瓶身与瓶盖打样方案'],
  carton: ['guides/paper-box-packaging-hot-stamping-foil-guide', 'Review paper box stock and finishing choices', '对照纸盒彩盒的材料和加工要求'],
  texture: ['products/category/PK', 'Review the PK series for textured stock', '查看 PK 系列粗面材料试样选择'],
  pigment: ['products/category/PLPY', 'Compare PL and PY pigment foils', '对照 PL 和 PY 颜料箔'],
};

function copyFor(post, entry, lang, guideLinks) {
  const cn = lang === 'cn';
  const [summary, ...parts] = entry[lang];
  const [enTitle, cnTitle] = entry.titles || post.title.split(' / ');
  const title = cn ? cnTitle : enTitle;
  const [route, enLabel, cnLabel] = nextSteps[entry.next];
  const guide = entry.guide && guideLinks?.get(entry.guide + ':' + lang);
  if (guideLinks && entry.guide && !guide) {
    throw new Error('Unknown guide for blog ' + post.slug + ': ' + entry.guide + ' (' + lang + ')');
  }
  const sources = entry.sources.map(key => {
    const [publisher, en, zh, url] = reading[key];
    return '[' + publisher + ': ' + (cn ? zh : en) + '](' + url + ')';
  });
  const content = [
    ...(parts.length ? parts : [post.content]),
    ...(entry.trial === 'hot-stamping'
      ? ['[' + (cn ? '下载热烫版温、速度与停留时间记录表' : 'Record die temperature, speed and dwell time') +
        ' (PDF)](/resources/hot-stamping-trial-' + lang + '.pdf)'] : []),
    ...(entry.worksheet ? ['[' + (cn ? '下载每千件成本与试机不良率计算表' : 'Download the cost and defect rate calculator') +
      ' (Excel)](/resources/foil-cost-trial-' + lang + '.xlsx)'] : []),
    '[' + (cn ? cnLabel : enLabel) + '](/' + lang + '/' + route + '/)',
    cn ? '## 延伸阅读' : '## Further reading',
    ...(guide ? ['[' + guide.title + '](/' + lang + '/guides/' + guide.slug + '/)'] : []),
    ...sources,
  ].join('\n\n');
  return { title, summary, content };
}

// Notion keeps one stable page name and URL. Each edition has its own
// heading and quoted summary; a divider separates the two bodies.
function notionEditions(post) {
  const content = post.content?.replace(/\r\n/g, '\n').trim() || '';
  const paired = post.seo?.title?.includes('\n') && post.seo?.description?.includes('\n');
  if (!content.startsWith('# ') && !paired) return;
  const sections = content.split(/\n+---\n+(?=# )/);
  if (sections.length === 1 && !paired) return;
  const parts = sections.map(section => {
    const match = section.match(/^# ([^\n]+)\n+> ([^\n]+)\n+([\s\S]+)$/);
    if (!match) return null;
    const [, title, summary, body] = match;
    return {
      title: title.trim(),
      summary: summary.trim(),
      content: body.trim().replace(/\]\(https:\/\/www\.pintecl\.com\/(en|cn|resources)\//g, '](/$1/'),
    };
  });
  if (parts.length !== 2 || !parts.every(p => p?.title && p.summary && p.content) ||
      !/[a-z]/i.test(parts[0].content) || !/\p{Script=Han}/u.test(parts[1].content)) {
    throw new Error('Incomplete bilingual Notion article: ' + post.slug);
  }
  return parts;
}

function citations(content, heading) {
  const readingList = content.split(heading).at(1) || '';
  return [...new Set(Array.from(readingList.matchAll(/\]\((https?:\/\/[^\s)]+)\)/g), match => match[1]))];
}

export function publication(post, guideLinks) {
  if (post.cnEdition) return post;
  const pair = notionEditions(post);
  const entry = editions[post.slug];
  if (!pair && (!entry || sourceRevision(post) !== entry.revision)) return post;
  const en = pair?.[0] || copyFor(post, entry, 'en', guideLinks);
  const cnEdition = pair?.[1] || copyFor(post, entry, 'cn', guideLinks);
  // A new Notion headline or summary retires only that language's search copy.
  const search = {};
  if (entry?.search && entry.titles) {
    for (const [lang, edition, title] of [['en', en, entry.titles[0]], ['cn', cnEdition, entry.titles[1]]]) {
      if (entry.search[lang] && edition.title === title && edition.summary === entry[lang][0]) {
        search[lang] = entry.search[lang];
      }
    }
  }
  const references = pair ? citations(en.content, '## Further reading') : entry.sources.map(key => reading[key][3]);
  if (pair) {
    const cnSources = citations(cnEdition.content, '## 延伸阅读');
    if (cnSources.join('\n') !== references.join('\n')) cnEdition.references = cnSources;
  }
  return {
    ...post, ...en, cnEdition,
    ...(Object.keys(search).length ? { search, searchUpdated: entry.searchUpdated } : {}),
    dateModified: pair ? post.dateModified || post.date : entry.reviewed,
    references,
    seo: { ...post.seo, title: en.title, description: en.summary, keywords: [] },
    geo: { ...post.geo, language: 'en' },
  };
}

function metadata({ content, search, cnEdition, ...post }) {
  if (!cnEdition) return post;
  const { content: body, ...cn } = cnEdition;
  return { ...post, cnEdition: cn };
}

function publishCovers(post, folder, write) {
  const cn = post.cnEdition;
  cn.category = post.category;
  post.category = post.category.map(key => categories[key] || key);
  const base = 'https://www.pintecl.com/images/blog-covers/';
  if (post.cover !== base + post.slug + '.svg') return;
  const destination = path.join(folder, '..', 'images', 'blog-covers');
  if (write) fs.mkdirSync(destination, { recursive: true });
  for (const lang of ['cn', 'en']) {
    const item = lang === 'cn' ? cn : post;
    const name = post.slug + '-' + lang + '.svg';
    item.cover = base + name;
    if (!write) continue;
    fs.writeFileSync(path.join(destination, name), renderBlogCover({
      ...item, category: item.category[0] || 'PINTE', keyword: 'www.pintecl.com', lang,
    }));
  }
}

export function publishedIndexItem(item, folder, write = false, guideLinks) {
  if (item.cnEdition || (!Object.hasOwn(editions, item.slug) && !item.seo?.title?.includes('\n'))) return item;
  const file = path.join(folder, item.slug + '.json');
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (raw.slug !== item.slug || raw.title !== item.title || raw.id !== item.id) {
    throw new Error('Mismatched article: ' + item.slug);
  }
  const post = publication(raw, guideLinks);
  if (post === raw) return item;
  publishCovers(post, folder, write);
  if (write) fs.writeFileSync(file, JSON.stringify(post) + '\n');
  return metadata(post);
}

// Build-only: never touch the source cache or make a request to Notion.
export function publishEditions(dist, guideLinks) {
  const folder = path.join(dist, 'blog-data');
  const index = path.join(folder, 'index.json');
  const data = JSON.parse(fs.readFileSync(index, 'utf8'));
  data.articles = data.articles.map(item => publishedIndexItem(item, folder, true, guideLinks));
  fs.writeFileSync(index, JSON.stringify(data) + '\n');
  console.log('Published ' + data.articles.filter(post => post.cnEdition).length + ' reviewed bilingual articles.');
}

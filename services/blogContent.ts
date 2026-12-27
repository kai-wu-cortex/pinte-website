import type { BlogArticle } from './notionBlog';

type PublishedPost = BlogArticle & {
  cnEdition?: Pick<BlogArticle, 'title' | 'summary' | 'content'> & Partial<Pick<BlogArticle, 'cover' | 'category'>>;
  dateModified?: string;
  references?: string[];
};

export function articleForLanguage(post: PublishedPost, lang: string): PublishedPost {
  if (lang !== 'cn' || !post.cnEdition) return post;
  const { title, summary } = post.cnEdition;
  return {
    ...post, ...post.cnEdition,
    seo: { ...post.seo, title, description: summary, keywords: [] },
    geo: { ...post.geo, language: 'zh-CN' },
  };
}

export const blogIndexMeta = {
  en: {
    title: 'Hot Stamping & UV Cold Foil Technical Articles | PINTE',
    description: 'Troubleshoot foil transfer, compare stamping methods and plan press trials for labels, folding cartons, plastic parts and leather.',
  },
  cn: {
    title: '烫金膜与 UV 冷烫技术文章 | 品特',
    description: '查找烫金掉金、冷烫缺金、套印不准等问题的排查方法，对照标签、纸盒、塑料件和皮革的工艺要求安排打样。',
  },
};

// Link at most one existing phrase per topic. Avoid changing headings, links,
// technical markup or the copy stored in Notion.
const topics: Array<[RegExp, string]> = [
  [/\b(?:PET carrier(?: film)?|release layer|metalli[sz]ed alumin(?:i)?um layer)\b|PET\s*基膜|离型层|镀铝层/i, 'guides/hot-stamping-foil-structure-selection-guide'],
  [/\b(?:foil colou?r (?:chart|card)s?|colou?r cards?)\b|烫金(?:膜|箔)?色卡|实物色卡/i, 'products/foils'],
  [/\b(?:digital foil|cold (?:stamping )?foil)(?:ing|s)?\b|数码烫金膜|冷烫(?:金膜|箔|膜)?/i, 'products/category/DIGITAL'],
  [/\b(?:UV|LED)[ -]?(?:curable )?(?:adhesive|varnish|curing)|UV光油|UV固化|固化能量|丝印冷烫|数码冷烫/i, 'solutions/digital_cold'],
  [/\bplastic (?:caps?|parts?|hot stamping foils?)\b|塑(?:胶|料)(?:烫金膜|瓶盖|件)/i, 'products/category/PC'],
  [/\bpigment foils?\b|颜料箔/i, 'products/category/PLPY'],
  [/\b(?:textured paper|leather stamping|rough paper)\b|特种纸|皮革烫金/i, 'products/category/PK'],
  [/\bhot stamping foils?\b|烫金膜|电化铝/i, 'products'],
  [/\bcosmetic packaging\b|化妆品包装/i, 'guides/cosmetic-packaging-foil-guide'],
  [/\b(?:paper boxes|folding cartons?)\b|纸盒包装|折叠纸盒/i, 'guides/paper-box-packaging-hot-stamping-foil-guide'],
  [/\b(?:poor adhesion|incomplete transfer|troubleshooting|foil peeling)\b|附着力不足|烫金不牢|掉金|转移不完整/i, 'guides/hot-stamping-troubleshooting'],
  [/\b(?:sampling|sample rolls?|press trials?|sample tests?)\b|打样(?:测试)?|样卷/i, 'guides/hot-stamping-sampling-checklist'],
  [/\bsubstrates?\b|底材|承印物/i, 'guides/hot-stamping-foil-substrate-compatibility-and-compliance'],
  [/\b(?:foil supplier|foil manufacturer|foil selection)\b|烫金膜选型|烫金膜厂家/i, 'guides/hot-stamping-foil-buyer-questions'],
];

export function blogContent(article: PublishedPost, language: string) {
  const lang = language === 'cn' ? 'cn' : 'en';
  const source = article.content || article.summary || '';
  const excerpt = source.replace(/^#+\s+.*$/gm, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_\x60]/g, '').replace(/\s+/g, ' ').trim();
  const summary = article.seo?.description?.trim() || article.summary?.trim() || excerpt;
  const description = summary.length <= 240 ? summary : summary.slice(0, 240)
    .replace(/([。！？]|[.?!](?=\s))[^。！？.?!]*$/, '$1').replace(/\s+\S*$/, word => /[.!?]$/.test(word) ? word : '');
  const cold = /cold (?:stamping )?foil|digital foil|冷烫/i.test(article.title);
  const existingTargets = new Set(Array.from(source.matchAll(/\]\((\/[^\s)]+)\)/g), match => match[1]));
  const internalLinks = new Set<string>();
  const links = new Set<string>();
  const html = source.split('\n').map(line => {
    const hasMarkup = /^\s*#|[\[\]<>*\x60|]|https?:/i.test(line);
    const escaped = line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    if (hasMarkup) {
      return escaped.replace(/^### (.*)$/i, '<h3>$1</h3>')
        .replace(/^##? (.*)$/i, '<h2>$1</h2>')
        .replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*)\*/g, '<em>$1</em>')
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s"<>]+|\/(?!\/)[^\s"<>]*)\)/gi, (_, label, url) => {
          if (url.startsWith('/' + lang + '/')) {
            internalLinks.add('https://www.pintecl.com' + url);
            return '<a href="' + url + '">' + label + '</a>';
          }
          return '<a href="' + url + '" target="_blank" rel="noopener">' + label + '</a>';
        });
    }
    if (links.size >= 2) return escaped;
    const matches: Array<{ start: number; end: number; route: string }> = [];
    for (const [pattern, target] of topics) {
      if (links.size >= 2) break;
      if (cold && target === 'guides/hot-stamping-foil-structure-selection-guide') continue;
      const match = pattern.exec(escaped);
      if (!match) continue;
      const start = match.index;
      const end = start + match[0].length;
      if (matches.some(m => start < m.end && end > m.start)) continue;
      const section = target.split('/')[0];
      if (Array.from(links).some(path => path.split('/')[0] === section)) continue;
      const route = cold && /hot-stamping-(troubleshooting|sampling-checklist)/.test(target)
        ? 'guides/uv-cold-foil-troubleshooting' : target;
      if (existingTargets.has('/' + lang + '/' + route + '/')) continue;
      matches.push({ start, end, route });
      links.add(route);
    }
    return matches.sort((a, b) => b.start - a.start).reduce((line, { start, end, route }) =>
      line.slice(0, start) + '<a href="/' + lang + '/' + route + '/">' + line.slice(start, end) + '</a>' + line.slice(end), escaped);
  }).join('<br />');
  const relatedLinks = Array.from(new Set([...links, 'products', 'guides', 'quote', 'blog']),
    route => 'https://www.pintecl.com/' + lang + '/' + route + '/');
  return { html, description, relatedLinks: [...new Set([...relatedLinks, ...internalLinks])] };
}

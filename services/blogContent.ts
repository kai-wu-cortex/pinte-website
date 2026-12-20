import type { BlogArticle } from './notionBlog';

// Link at most one existing phrase per topic. Avoid changing headings, links,
// technical markup or the copy stored in Notion.
const topics: Array<[RegExp, string]> = [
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

export function blogContent(article: BlogArticle, language: string) {
  const lang = language === 'cn' ? 'cn' : 'en';
  const source = article.content || article.summary || '';
  const excerpt = source.replace(/^#+\s+.*$/gm, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_\x60]/g, '').replace(/\s+/g, ' ').trim();
  const description = (article.seo?.description?.trim() || article.summary?.trim() || excerpt).slice(0, 280);
  const links = new Set<string>();
  const html = source.split('\n').map(line => {
    const hasMarkup = /^\s*#|[\[\]<>*\x60|]|https?:/i.test(line);
    const escaped = line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    if (hasMarkup) {
      return escaped.replace(/^### (.*)$/i, '<h3>$1</h3>')
        .replace(/^##? (.*)$/i, '<h2>$1</h2>')
        .replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*)\*/g, '<em>$1</em>')
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s"<>]+|\/(?!\/)[^\s"<>]*)\)/gi, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    }
    if (links.size === 2) return escaped;
    let linked = escaped;
    for (const [pattern, route] of topics) {
      if (links.size === 2) break;
      const section = route.split('/')[0];
      if (Array.from(links).some(path => path.startsWith(section + '/') || path === section)) continue;
      if (!pattern.test(escaped)) continue;
      links.add(route);
      linked = linked.replace(pattern, '<a href="/' + lang + '/' + route + '/">$&</a>');
    }
    return linked;
  }).join('<br />');
  const relatedLinks = Array.from(new Set([...links, 'products', 'guides', 'quote', 'blog']),
    route => 'https://www.pintecl.com/' + lang + '/' + route + '/');
  return { html, description, relatedLinks };
}

import type { Plugin } from 'vite';
import records from '../data/generatedGuides';

// The client can list all published titles without downloading every article body.
export function guideModules(): Plugin {
  const prefix = 'virtual:pinte-guides';
  const modules = new Map<string, string>();
  const summaries = records.filter(guide => guide.status === 'published').map(guide => {
    const { lang, slug, title, description, cluster, heroImage, heroAlt, dateModified } = guide;
    const id = prefix + '/' + lang + '/' + slug;
    modules.set(id, 'export default ' + JSON.stringify(guide));
    return { lang, slug, title, description, cluster, heroImage, heroAlt, dateModified };
  });
  const loaders = Array.from(modules.keys(), id =>
    JSON.stringify(id.slice(prefix.length + 1)) + ': () => import(' + JSON.stringify(id) + ')');
  modules.set(prefix, 'export const summaries = ' + JSON.stringify(summaries) +
    '; export const loaders = {' + loaders.join(',') + '};');

  return {
    name: 'pinte-guide-modules',
    resolveId(id) { return modules.has(id) ? '\0' + id : null; },
    load(id) { return id.startsWith('\0' + prefix) ? modules.get(id.slice(1)) : null; },
  };
}

import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { editions } from '../../data/blogEditions.mjs';
import { publication, publishEditions, publishedIndexItem, sourceRevision } from './blog-editions.mjs';

function fixture(t, cover) {
  const slug = 'test-foil-article';
  const item = {
    id: 'source-id', slug, title: 'Original', summary: 'Original summary', category: ['应用场景'],
    cover: cover || 'https://www.pintecl.com/images/blog-covers/' + slug + '.svg',
    seo: { title: 'Search headline', description: 'Original search description' },
  };
  const post = { ...item, content: 'Original body' };
  editions[slug] = {
    revision: sourceRevision(post), titles: ['Foil check', '烫印核对'], sources: ['rub'],
    reviewed: '2026-12-26', next: 'sample', worksheet: true,
    en: ['English summary'], cn: ['中文摘要', '打样前确认转移情况。'],
  };
  const dist = mkdtempSync(path.join(tmpdir(), 'pinte-editions-'));
  t.after(() => {
    delete editions[slug];
    rmSync(dist, { recursive: true, force: true });
  });
  const folder = path.join(dist, 'blog-data');
  mkdirSync(folder);
  const index = path.join(folder, 'index.json');
  const file = path.join(folder, slug + '.json');
  writeFileSync(index, JSON.stringify({ articles: [item] }));
  writeFileSync(file, JSON.stringify(post));
  return { item, post, dist, folder, index, file };
}

test('Notion edits have priority and new posts do not need an editorial entry', t => {
  const { post } = fixture(t);
  const candidates = [
    { slug: 'new-post' }, { content: 'Edited body' }, { title: 'New title' }, { summary: 'New summary' },
    { seo: { ...post.seo, title: 'New headline' } }, { seo: { ...post.seo, description: 'New description' } },
  ];
  for (const change of candidates) {
    const edited = { ...post, ...change };
    assert.equal(publication(edited), edited);
  }
  const updated = publication(post);
  assert.notEqual(updated, post);
  assert.equal(publication(updated), updated);
  assert.equal(post.title, 'Original');
});

test('sitemap projects the same published metadata without writing to the original cache', t => {
  const { item, post, folder, file, index, dist } = fixture(t);
  const preview = publishedIndexItem(item, folder);
  assert.deepEqual(JSON.parse(readFileSync(file)), post);
  assert.deepEqual(JSON.parse(readFileSync(index)).articles, [item]);
  publishEditions(dist);
  assert.deepEqual(JSON.parse(readFileSync(index)).articles, [preview]);
  assert(!('content' in preview) && !('content' in preview.cnEdition));
  const article = JSON.parse(readFileSync(file));
  assert.match(article.content, /^Original body/);
  assert.match(article.content, /foil-cost-trial-en\.xlsx/);
  assert.match(article.cnEdition.content, /foil-cost-trial-cn\.xlsx/);
  assert.match(article.cnEdition.content, /\/cn\/guides\//);
  assert(!article.cnEdition.content.includes('Original body'));
  for (const lang of ['en', 'cn']) {
    const copy = lang === 'cn' ? article.cnEdition : article;
    assert(copy.cover.endsWith('-' + lang + '.svg'));
    assert(readFileSync(path.join(dist, new URL(copy.cover).pathname), 'utf8').includes(copy.title));
  }
  assert.throws(() => publishedIndexItem({ ...item, id: 'other-id' }, folder), /Mismatched article/);
});

test('custom covers remain untouched and categories follow the display language', t => {
  const { item, folder } = fixture(t, 'https://example.org/original.png');
  const output = publishedIndexItem(item, folder);
  assert.equal(output.cover, item.cover);
  assert.equal(output.cnEdition.cover ?? output.cover, item.cover);
  assert.deepEqual(output.category, ['Applications']);
  assert.deepEqual(output.cnEdition.category, item.category);
});

test('a reviewed blog post links to the published guide in its own language', t => {
  const { post } = fixture(t);
  editions[post.slug].guide = 'HF-example';
  const links = new Map([
    ['HF-example:en', { slug: 'roll-size', title: 'Which roll width?' }],
    ['HF-example:cn', { slug: 'roll-size', title: '卷宽怎么定？' }],
  ]);
  const published = publication(post, links);
  assert(published.content.includes('[Which roll width?](/en/guides/roll-size/)'));
  assert(published.cnEdition.content.includes('[卷宽怎么定？](/cn/guides/roll-size/)'));
  links.delete('HF-example:cn');
  assert.throws(() => publication(post, links), /Unknown guide/);
  const edited = { ...post, title: 'Edited in Notion' };
  assert.equal(publication(edited, links), edited);
});

test('split a synced Notion page without changing the original page or duplicating links', t => {
  const { post, folder, index, file, dist } = fixture(t);
  const body = [
    '# Foil and paper', '> English summary', 'Current English text.',
    '[Press trial](https://www.pintecl.com/resources/hot-stamping-trial-en.pdf)',
    '## Further reading', '[Source](https://example.org/en/)', '---',
    '# 纸面烫印', '> 中文摘要', '在印刷后的纸面上测试。',
    '[试样](https://www.pintecl.com/cn/quote/)', '## 延伸阅读', '[来源](https://example.org/cn/)',
  ].join('\n\n');
  const raw = {
    ...post, content: body, date: '2026-05-03', dateModified: '2026-12-27',
    seo: { title: 'Foil and paper\n纸面烫印', description: 'English summary\n中文摘要' },
  };
  const { content, ...item } = raw;
  writeFileSync(file, JSON.stringify(raw));
  writeFileSync(index, JSON.stringify({ articles: [item] }));
  const projected = publishedIndexItem(item, folder);
  publishEditions(dist);
  const published = JSON.parse(readFileSync(file));
  assert.equal(published.slug, post.slug);
  assert.equal(published.id, post.id);
  assert.equal(published.date, raw.date);
  assert.equal(published.dateModified, raw.dateModified);
  assert.equal(published.title, 'Foil and paper');
  assert.equal(published.seo.description, 'English summary');
  assert.equal(published.cnEdition.title, '纸面烫印');
  assert.equal(published.cnEdition.summary, '中文摘要');
  assert.deepEqual(published.references, ['https://example.org/en/']);
  assert.deepEqual(published.cnEdition.references, ['https://example.org/cn/']);
  assert.match(published.content, /^Current English text\./);
  assert(published.content.includes('](/resources/hot-stamping-trial-en.pdf)'));
  assert(!published.content.includes('纸面'));
  assert(!published.cnEdition.content.includes('English'));
  assert(published.cnEdition.content.includes('](/cn/quote/)'));
  assert.deepEqual(JSON.parse(readFileSync(index)).articles, [projected]);
  assert.deepEqual(published.cnEdition.category, post.category);
  assert.equal(publication(published), published);
  const edit = publication({ ...raw, content: body.replace('印刷后', '覆膜后') });
  assert.equal(edit.content, published.content);
  assert(edit.cnEdition.content.includes('覆膜后'));
});

test('search copy follows only the reviewed edition, never the article heading or the list preview', t => {
  const { post, dist, file, index } = fixture(t);
  const search = {
    en: { title: 'How to test foil', description: 'Check the printed proof.' },
    cn: { title: '怎样试烫？', description: '用实物核对试烫效果。' },
  };
  editions[post.slug].search = search;
  editions[post.slug].searchUpdated = '2026-12-27';
  publishEditions(dist);
  const published = JSON.parse(readFileSync(file));
  assert.deepEqual(published.search, search);
  assert.equal(published.title, 'Foil check');
  assert.equal(published.dateModified, '2026-12-26');
  assert.equal(JSON.parse(readFileSync(index)).articles[0].searchUpdated, '2026-12-27');
  assert.equal(published.cnEdition.summary, '中文摘要');
  assert(!('search' in JSON.parse(readFileSync(index)).articles[0]));

  const synced = {
    ...post,
    content: '# Foil check\n\n> English summary\n\nThe proof.\n\n---\n\n# 烫印核对\n\n> 中文摘要\n\n试烫。',
  };
  assert.deepEqual(publication(synced).search, search);
  const changed = content => publication({ ...synced, content });
  assert.deepEqual(changed(synced.content.replace('中文摘要', '新摘要')).search, { en: search.en });
  assert.deepEqual(changed(synced.content.replace('Foil check', 'New heading')).search, { cn: search.cn });
  const newHeadings = changed(synced.content.replace('Foil check', 'New').replace('烫印核对', '新标题'));
  assert.equal(newHeadings.search, undefined);
  assert.equal(newHeadings.searchUpdated, undefined);
});

test('reject damaged bilingual boundaries instead of silently publishing both languages on both pages', t => {
  const { post } = fixture(t);
  const update = content => publication({ ...post, content, seo: { title: 'Foil\n烫印', description: 'Summary\n摘要' } });
  const en = '# Foil\n\n> Summary\n\nBody';
  assert.throws(() => update(en), /Incomplete bilingual/);
  assert.throws(() => update('---\n\n# 烫印\n\n> 摘要\n\n正文'), /Incomplete bilingual/);
  assert.throws(() => update(en + '\n\n---\n\n' + en), /Incomplete bilingual/);
  assert.throws(() => update(en + '\n\n---\n\n# 烫印\n\n> 摘要'), /Incomplete bilingual/);
  const single = { ...post, content: en };
  assert.equal(publication(single), single);
});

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

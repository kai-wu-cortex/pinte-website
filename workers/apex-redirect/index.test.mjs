import assert from 'node:assert/strict';
import test from 'node:test';
import worker from './index.mjs';

test('preserves paths, case, encoding and campaign parameters under the www host', () => {
  for (const protocol of ['http', 'https']) {
    for (const suffix of ['/', '/robots.txt', '/sitemap.xml', '/en/products/category/PC/',
      '/cn/blog/%E5%86%B7%E7%83%AB/?a=1&a=2&utm_campaign=foil%2F2026', '//example.org/']) {
      const res = worker.fetch(new Request(protocol + '://pintecl.com' + suffix));
      assert.equal(res.status, 301);
      assert.equal(res.headers.get('location'), 'https://www.pintecl.com' + suffix);
    }
  }
});

test('does not redirect www or other services', () => {
  for (const host of ['www.pintecl.com', 'api.pintecl.com', 'example.org']) {
    const res = worker.fetch(new Request('https://' + host + '/'));
    assert.equal(res.status, 404);
    assert.equal(res.headers.get('location'), null);
  }
});

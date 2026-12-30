// Static checks, no dependencies. Run with: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = f => readFileSync(new URL(f, root), 'utf8');
const PAGES = ['index.html', 'contact.html'];
const all = (s, re) => [...s.matchAll(re)].map(m => m[1]);

for (const page of PAGES) {
  const html = read(page);

  test(`${page}: ids are unique`, () => {
    const ids = all(html, /\sid="([^"]+)"/g);
    assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), []);
  });

  test(`${page}: internal links and files resolve`, () => {
    for (const ref of all(html, /\s(?:href|src)="([^"]+)"/g)) {
      if (ref === '#' || /^(https?:|data:)/.test(ref)) continue;
      const [file, hash] = ref.split('#');
      assert.ok(existsSync(new URL(file || page, root)), `missing file: ${ref}`);
      if (hash) assert.match(read(file || page), new RegExp(`id="${hash}"`), `missing anchor: ${ref}`);
    }
  });

  test(`${page}: CDN scripts are pinned with an integrity hash`, () => {
    const cdn = html.match(/<script src="https:[^>]+>/g);
    assert.ok(cdn.length >= 2);
    for (const tag of cdn) assert.match(tag, /integrity="sha512-[^"]+" crossorigin="anonymous"/);
  });

  test(`${page}: has a title, description and link preview text`, () => {
    for (const re of [/<title>[^<]+</, /name="description" content="[^"]+"/, /property="og:title" content="[^"]+"/]) assert.match(html, re);
  });
}

test('index.html: the figures in the markup match the ones counted up to', () => {
  const figures = [...read('index.html').matchAll(/data-count="([\d.]+)"[^>]*>([\d.]+)</g)];
  assert.equal(figures.length, 4);
  for (const [, count, shown] of figures) assert.equal(Number(shown), Number(count));
});

test('contact form: every field the visitor fills in is read by the script', () => {
  const js = read('main.js');
  for (const name of all(read('contact.html'), /<(?:input|textarea) name="([^"]+)"/g)) assert.ok(js.includes(`data.get('${name}')`), name);
});

test('clicking the page draws nothing: the ring effect is gone', () => {
  for (const f of ['main.js', 'styles.css', ...PAGES]) assert.doesNotMatch(read(f), /ripple/i, f);
});

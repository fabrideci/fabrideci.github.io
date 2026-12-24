const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html'), css = read('styles.css'), script = read('main.js');
const all = (re, text) => [...text.matchAll(re)].map(m => m[1]);

// the Italian dictionary, with the entries main.js derives from it
const from = script.indexOf('const IT = {'), to = script.indexOf('const META_IT');
const IT = vm.runInNewContext(`${script.slice(from, to)}; IT`);
const keys = new Set(all(/data-i18n(?:-aria)?="([^"]+)"/g, html));

test('every translatable string has an Italian version', () => {
  assert.deepEqual([...keys].filter(k => !IT[k]), []);
});

test('no Italian string is left without a use', () => {
  const rest = script.slice(0, from) + script.slice(to);
  // looked up by a composed key, or only used to build other entries
  const derived = /^(cv\.tier|fw\.(b|key|miss|mistake|r|s|tasks|tiers)|meta\.yrs)/;
  assert.deepEqual(Object.keys(IT).filter(k => !keys.has(k) && !derived.test(k) && !rest.includes(`"${k}"`)), []);
});

test('every gate and weather mark on the channel opens a note of its own', () => {
  const list = html.slice(html.indexOf('id="chan"')).match(/<ol[\s\S]*?<\/ol>/)[0];
  const items = all(/<li>([\s\S]*?)<\/li>/g, list).filter(li => li.includes('<button'));
  assert.equal(items.length, 6);
  assert.deepEqual(items.filter(li => !/^<button[^>]*>[^<]+<\/button><p data-i18n="[^"]+">[^<]+<\/p>$/.test(li)), []);
  assert.equal(all(/(<button)/g, list).length, items.length);
});

test('in-page links land on a section', () => {
  const ids = new Set(all(/\sid="([^"]+)"/g, html));
  const links = [...all(/href="#([^"]*)"/g, html), ...all(/href='#([^']*)'/g, script)];
  assert.ok(links.length > 10);
  assert.deepEqual(links.filter(id => !ids.has(id)), []);
});

test('every asset the site points to exists', () => {
  const files = [...all(/(?:href|src)="((?!https?:|mailto:|#)[^"]+)"/g, html), ...all(/url\((assets\/[^)]+)\)/g, css), ...all(/fabriziodecicco\.dev\/(assets\/[^"]+)/g, html)];
  assert.ok(files.length > 8);
  assert.deepEqual(files.filter(f => !fs.existsSync(path.join(root, f))), []);
});

test('nothing loads from another origin', () => {
  const loaded = [...all(/<link(?![^>]*rel="canonical")[^>]*href="(https?:[^"]+)"/g, html), ...all(/<(?:script|img|iframe)[^>]*src="(https?:[^"]+)"/g, html), ...all(/(?:@import|url\()\s*["']?(https?:[^"')]+)/g, css)];
  assert.deepEqual(loaded, []);
  assert.doesNotMatch(script, /\bfetch\(|XMLHttpRequest|sendBeacon/);
});

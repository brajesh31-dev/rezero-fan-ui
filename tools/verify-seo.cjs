'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const site = 'https://brajesh31-dev.github.io/rezero-fan-ui/';
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const components = manifest.files.filter(name => fs.existsSync(path.join(root, name, 'package.json'))).sort();
assert.equal(components.length, 25, 'existing component manifest count');
assert.equal(new Set(components).size, components.length, 'unique component routes');
for (const name of components) {
  assert.match(name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'safe standalone route');
  assert.ok(fs.statSync(path.join(root, name, 'index.html')).isFile(), 'route source exists');
}
const expected = [site, ...components.map(name => site + name + '/')];
const read = (directory, name) => fs.readFileSync(path.join(directory, name), 'utf8');
const index = read(root, 'index.html');
const head = index.match(/<head>([\s\S]*?)<\/head>/i);
assert.ok(head, 'document head exists');
const metadata = head[1];
assert.deepEqual([...metadata.matchAll(/<link rel="canonical" href="([^"]+)">/g)].map(match => match[1]), [site], 'single exact root canonical');
const required = {
  description: 'Explore 25 standalone Re:ZERO-inspired estate journal, library, garden, travel and puzzle controls. Unofficial original software with responsive browser demos.',
  'og:type': 'website', 'og:title': 'Re:ZERO Fan UI · Twilight Estate Archive',
  'og:description': 'Explore 25 standalone Re:ZERO-inspired estate journal, library, garden, travel and puzzle controls. Unofficial original software with responsive browser demos.', 'og:url': site,
  'twitter:card': 'summary', 'twitter:title': 'Re:ZERO Fan UI · Twilight Estate Archive',
  'twitter:description': 'Explore 25 standalone Re:ZERO-inspired estate journal, library, garden, travel and puzzle controls. Unofficial original software with responsive browser demos.',
};
for (const [key, value] of Object.entries(required)) {
  const entries = [...metadata.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)">/g)].filter(match => match[1] === key);
  assert.deepEqual(entries.map(match => match[2]), [value], 'exact metadata: ' + key);
}
const xml = read(root, 'sitemap.xml');
const expectedXml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + expected.map(url => '  <url><loc>' + url + '</loc></url>').join('\n') + '\n</urlset>\n';
assert.equal(xml, expectedXml, 'exact XML sitemap with root plus 25 real standalone routes');
assert.equal(new Set(expected).size, 26);
const robots = read(root, 'robots.txt');
assert.equal(robots, 'User-agent: *\nAllow: /\nSitemap: ' + site + 'sitemap.xml\n', 'project robots discovery file');
if (process.argv.length > 2) {
  assert.equal(process.argv.length, 3, 'one optional artifact directory');
  const artifact = path.resolve(root, process.argv[2]);
  for (const name of ['index.html', 'robots.txt', 'sitemap.xml']) {
    assert.equal(read(artifact, name), read(root, name), 'exact deployed metadata: ' + name);
  }
  for (const name of components) {
    assert.ok(fs.statSync(path.join(artifact, name, 'index.html')).isFile(), 'artifact route exists: ' + name);
  }
}
console.log('SEO verification: exact project head metadata, 26 existing sitemap URLs, robots discovery file and artifact route checks when requested.');

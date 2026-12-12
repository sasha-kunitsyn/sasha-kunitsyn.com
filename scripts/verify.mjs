import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';

const origin = 'https://sasha-kunitsyn.com';
const read = file => readFileSync('dist/' + file, 'utf8');
const includes = (data, item, file) => assert.ok(data.includes(item), file + ' missing ' + item);
const index = read('sitemap-index.xml');
includes(index, origin + '/sitemap-0.xml', 'sitemap-index.xml');
const sitemap = read('sitemap-0.xml');
assert.ok(!sitemap.includes('/404'));
const robots = read('robots.txt');
for (const bot of ['*', 'Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot']) {
  includes(robots, 'User-agent: ' + bot, 'robots.txt');
}
includes(robots, 'Sitemap: ' + origin + '/sitemap-index.xml', 'robots.txt');
includes(read('llms.txt'), origin + '/notes/ai-agent-chat-transcripts/', 'llms.txt');

const files = readdirSync('dist', { recursive: true }).filter(file => file.endsWith('.html')).map(f => f.replaceAll('\\', '/'));
const slugs = lang => readdirSync('src/content/notes/' + lang).filter(f => f.endsWith('.md')).sort();
assert.deepEqual(slugs('uk'), slugs('en'), 'Missing note translation');
const routes = ['', 'notes/', ...slugs('en').map(file => 'notes/' + file.slice(0, -3) + '/')];
const expected = ['404.html', ...routes.flatMap(route => [route + 'index.html', 'uk/' + route + 'index.html'])];
assert.deepEqual(files.sort(), expected.sort(), 'Unexpected routes');

for (const file of files) {
  const html = read(file);
  const path = '/' + file.replace(/index\.html$/, '');
  const url = origin + path;
  const lang = path.startsWith('/uk/') ? 'uk' : 'en';
  const base = path.replace(/^\/uk\//, '/');
  for (const tag of [
    '<html lang="' + lang + '"', '<link rel="canonical" href="' + url + '"',
    'property="og:url" content="' + url + '"', 'name="twitter:card" content="summary_large_image"',
    'property="og:image"', 'name="twitter:image"', 'property="og:title"', 'property="og:description"',
    'name="twitter:title"', 'name="twitter:description"', 'name="description"', '<h1',
  ]) includes(html, tag, file);
  assert.doesNotMatch(html, /<script(?! type="application\/ld\+json")|<iframe|\son(click|load|error)=/i);
  for (const [, target] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const targetPath = target.split('#')[0];
    const targetFile = targetPath.endsWith('/') ? targetPath + 'index.html' : targetPath;
    assert.ok(statSync('dist' + targetFile).isFile(), file + ' broken link ' + target);
  }
  if (file === '404.html') {
    includes(html, 'noindex', file);
    continue;
  }
  includes(sitemap, '<loc>' + url + '</loc>', file);
  for (const code of ['en', 'uk', 'x-default']) {
    const href = origin + (code === 'uk' ? '/uk' : '') + base;
    includes(html, 'hreflang="' + code + '" href="' + href + '"', file);
  }
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1]);
  assert.equal(schema.url, url);
  assert.equal(schema.inLanguage, lang);
  if (base === '/') {
    assert.equal(schema['@type'], 'ProfilePage');
    assert.equal(schema.mainEntity['@type'], 'Person');
    assert.equal(schema.mainEntity.homeLocation.name, 'Bavaria, Germany');
    assert.equal(schema.mainEntity.email, 'mailto:hello@sasha-kunitsyn.com');
    assert.deepEqual(schema.mainEntity.sameAs, ['https://x.com/sasha_kunitsyn', 'https://github.com/sasha-kunitsyn']);
  } else if (base === '/notes/') {
    assert.equal(schema['@type'], 'CollectionPage');
    assert.equal(schema.hasPart.length, slugs(lang).length);
  } else {
    assert.equal(schema['@type'], 'Article');
    assert.equal(schema.author.name, 'Sasha Kunitsyn');
    assert.ok(schema.description);
    includes(html, 'datetime="' + schema.datePublished + '"', file);
  }
}
assert.ok(statSync('dist/images/quiet-builder.jpg').size > 0);
console.log('Verified ' + files.length + ' pages, internal links, metadata, JSON-LD, sitemap, robots.txt and llms.txt.');

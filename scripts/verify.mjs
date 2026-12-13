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
const llms = read('llms.txt');
includes(llms, origin + '/notes/ai-agent-chat-transcripts/', 'llms.txt');
includes(llms, origin + '/privacy/', 'llms.txt');
includes(llms, origin + '/uk/privacy/', 'llms.txt');
includes(llms, 'Oleksandr Kunitsyn', 'llms.txt');
includes(llms, 'Олександр Куніцин', 'llms.txt');
includes(llms, 'originally from Ukraine', 'llms.txt');
includes(llms, 'Bavaria, Germany', 'llms.txt');
includes(llms, '## Not to be confused with', 'llms.txt');
includes(llms, 'A Quiet Builder', 'llms.txt');
includes(llms, 'AI Garage', 'llms.txt');
assert.ok(!llms.includes('Silent'));
assert.ok(!/mitterteich/i.test(llms), 'llms.txt publishes a home town');
assert.ok(!/https?:\/\/\S*garage/i.test(llms), 'llms.txt invents an AI Garage URL');

const files = readdirSync('dist', { recursive: true }).filter(file => file.endsWith('.html')).map(f => f.replaceAll('\\', '/'));
const slugs = lang => readdirSync('src/content/notes/' + lang).filter(f => f.endsWith('.md')).sort();
assert.deepEqual(slugs('uk'), slugs('en'), 'Missing note translation');
const routes = ['', 'notes/', 'privacy/', ...slugs('en').map(file => 'notes/' + file.slice(0, -3) + '/')];
const expected = ['404.html', ...routes.flatMap(route => [route + 'index.html', 'uk/' + route + 'index.html'])];
assert.deepEqual(files.sort(), expected.sort(), 'Unexpected routes');

const countType = (node, type) => {
  if (!node || typeof node !== 'object') return 0;
  if (Array.isArray(node)) return node.reduce((sum, item) => sum + countType(item, type), 0);
  const self = node['@type'] === type ? 1 : 0;
  return self + Object.values(node).reduce((sum, value) => sum + countType(value, type), 0);
};
const frontmatter = (lang, slug) => readFileSync('src/content/notes/' + lang + '/' + slug + '.md', 'utf8');
const field = (source, name) => source.match(new RegExp('^' + name + ': "([^"]+)"', 'm'))?.[1];
const modifiedOf = source => field(source, 'updated') ?? field(source, 'modified') ?? field(source, 'published');
const personId = origin + '/#sasha-kunitsyn';
const ukHomeDescription = 'Олександр (Саша) Куніцин — Quiet Builder родом з України в Баварії. Вечорами після роботи створюю цифрові продукти й ШІ-системи. Без хайпу.';
const imageAlt = {
  en: 'Sasha Kunitsyn — A Quiet Builder · Bavaria, Germany',
  uk: 'Саша Куніцин — A Quiet Builder. Особистий сайт і польові нотатки про цифрові продукти та ШІ-системи.',
};
const privacyCopy = {
  en: [
    'This is a personal, non-commercial site run by Sasha Kunitsyn.',
    "I don't use cookies, analytics scripts, ads, or third-party trackers here. There are no user accounts, forms, or tracking pixels on these pages.",
    "The site is static HTML hosted on Cloudflare Pages. Like any web host, Cloudflare processes basic technical request data (such as IP address and browser headers) to deliver the pages and keep the service secure. I don't store or collect that data myself.",
    'If you email me at <a href="mailto:hello@sasha-kunitsyn.com">hello@sasha-kunitsyn.com</a>, I only see what you send and use it to reply.',
    'Questions? Write to <a href="mailto:hello@sasha-kunitsyn.com">hello@sasha-kunitsyn.com</a>.',
  ],
  uk: [
    'Це особистий некомерційний сайт Олександра (Саші) Куніцина.',
    'Тут немає cookies, скриптів аналітики, реклами чи сторонніх трекерів. На сторінках немає акаунтів, форм збору даних і пікселів відстеження.',
    'Сайт працює як статичні HTML-сторінки на хостингу Cloudflare Pages. Як і будь-який хостинг, Cloudflare обробляє базові технічні дані запитів (зокрема IP-адресу та заголовки браузера), щоб віддавати сторінки й захищати сервіс. Я сам ці дані не збираю і не зберігаю.',
    'Якщо ви напишете на <a href="mailto:hello@sasha-kunitsyn.com">hello@sasha-kunitsyn.com</a>, я бачу лише ваш лист і використовую його тільки для відповіді.',
    'Є запитання? Пишіть на <a href="mailto:hello@sasha-kunitsyn.com">hello@sasha-kunitsyn.com</a>.',
  ],
};

for (const file of files) {
  const html = read(file);
  const visible = html.replaceAll('&#39;', "'");
  const path = '/' + file.replace(/index\.html$/, '');
  const url = origin + path;
  const lang = path.startsWith('/uk/') ? 'uk' : 'en';
  const base = path.replace(/^\/uk\//, '/');
  assert.ok(!/mitterteich/i.test(html), file + ' publishes a home town');
  assert.ok(!html.includes('AI Garage'), file + ' mentions AI Garage');
  assert.ok(!html.includes('A Silent Builder'), file + ' uses Silent in the brand');
  for (const tag of [
    '<html lang="' + lang + '"', '<link rel="canonical" href="' + url + '"',
    'property="og:url" content="' + url + '"', 'name="twitter:card" content="summary_large_image"',
    'property="og:image"', 'name="twitter:image"', 'property="og:title"', 'property="og:description"',
    'name="twitter:title"', 'name="twitter:description"', 'name="description"', '<h1',
    'property="og:site_name" content="Sasha Kunitsyn — A Quiet Builder"',
    'property="og:image:alt" content="' + imageAlt[lang] + '"',
    'name="twitter:image:alt" content="' + imageAlt[lang] + '"',
    'href="' + (lang === 'uk' ? '/uk/privacy/' : '/privacy/') + '"',
    '>' + (lang === 'uk' ? 'Конфіденційність' : 'Privacy') + '<',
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
  assert.ok(!html.includes('noindex'), file + ' should be indexable');
  includes(sitemap, '<loc>' + url + '</loc>', file);
  for (const code of ['en', 'uk', 'x-default']) {
    const href = origin + (code === 'uk' ? '/uk' : '') + base;
    includes(html, 'hreflang="' + code + '" href="' + href + '"', file);
  }
  if (path === '/') includes(visible, "I'm originally from Ukraine, and now I live in Germany.", file);
  if (path === '/uk/') {
    includes(visible, 'Мене звати Олександр Куніцин, але всі кличуть Саша.', file);
    includes(html, 'name="description" content="' + ukHomeDescription + '"', file);
    includes(html, 'property="og:description" content="' + ukHomeDescription + '"', file);
  }
  if (base === '/privacy/') {
    assert.equal(html.match(/href="mailto:hello@sasha-kunitsyn.com"/g)?.length, 2, file + ' mailto links');
    for (const paragraph of privacyCopy[lang]) includes(visible, paragraph, file);
  }
  const json = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1];
  const schema = JSON.parse(json);
  assert.equal(schema['@context'], 'https://schema.org');
  assert.ok(Array.isArray(schema['@graph']), file + ' JSON-LD is not a graph');
  assert.ok(!json.includes('mailto:'), file + ' mailto in JSON-LD');
  assert.ok(!/mitterteich/i.test(json), file + ' home town in JSON-LD');
  assert.ok(!json.includes('AI Garage'), file + ' AI Garage in JSON-LD');
  assert.equal(countType(schema, 'Person'), 1, file + ' duplicate Person');
  const ofType = type => schema['@graph'].filter(node => node['@type'] === type);
  const one = type => {
    const found = ofType(type);
    assert.equal(found.length, 1, file + ' expected one ' + type);
    return found[0];
  };
  const person = one('Person');
  assert.equal(person['@id'], personId);
  assert.equal(person.name, 'Sasha Kunitsyn');
  assert.equal(person.url, origin + '/');
  assert.equal(person.email, 'hello@sasha-kunitsyn.com');
  assert.deepEqual(person.nationality, { '@type': 'Country', name: 'Ukraine' });
  for (const name of ['Oleksandr Kunitsyn', 'Олександр Куніцин', 'Саша Куніцин']) {
    assert.ok(person.alternateName.includes(name), file + ' alternateName missing ' + name);
  }
  assert.deepEqual(person.knowsAbout, [
    'AI agents', 'digital products', 'practical AI systems', 'workflow automation', 'static websites',
  ]);
  assert.equal(person.homeLocation.name, 'Bavaria, Germany');
  assert.equal(person.address, undefined);
  assert.deepEqual(person.sameAs, ['https://x.com/sasha_kunitsyn', 'https://github.com/sasha-kunitsyn']);
  const website = one('WebSite');
  assert.equal(website['@id'], origin + '/#website');
  assert.equal(website.url, origin + '/');
  assert.equal(website.name, 'Sasha Kunitsyn — A Quiet Builder');
  assert.deepEqual(website.inLanguage, ['en', 'uk']);
  assert.deepEqual(website.publisher, { '@id': personId });
  const primaryType = base === '/' ? 'ProfilePage' : base === '/notes/' ? 'CollectionPage' : base === '/privacy/' ? 'WebPage' : 'Article';
  const primary = one(primaryType);
  assert.equal(primary.url, url);
  assert.equal(primary.inLanguage, lang);
  const checkArticle = (node, slug) => {
    const source = frontmatter(lang, slug);
    assert.equal(node['@type'], 'Article');
    assert.deepEqual(node.author, { '@id': personId });
    assert.deepEqual(node.publisher, { '@id': personId });
    assert.equal(node.datePublished, field(source, 'published'));
    assert.equal(node.dateModified, modifiedOf(source));
    assert.equal(node.inLanguage, lang);
    assert.ok(node.description);
  };
  if (primaryType === 'ProfilePage') {
    assert.deepEqual(primary.mainEntity, { '@id': personId });
    assert.equal(ofType('BreadcrumbList').length, 0);
  } else if (primaryType === 'WebPage') {
    assert.equal(ofType('BreadcrumbList').length, 0);
  } else if (primaryType === 'CollectionPage') {
    assert.equal(primary.hasPart.length, slugs(lang).length);
    for (const part of primary.hasPart) checkArticle(part, part.url.split('/').filter(Boolean).pop());
    const crumbs = one('BreadcrumbList');
    assert.equal(crumbs.itemListElement.length, 2);
    assert.equal(crumbs.itemListElement[0].item, origin + (lang === 'uk' ? '/uk/' : '/'));
    assert.equal(crumbs.itemListElement[1].item, url);
    assert.deepEqual(crumbs.itemListElement.map(item => item.position), [1, 2]);
  } else {
    const slug = base.split('/').filter(Boolean).pop();
    checkArticle(primary, slug);
    includes(html, 'datetime="' + primary.datePublished + '"', file);
    const crumbs = one('BreadcrumbList');
    assert.equal(crumbs.itemListElement.length, 3);
    assert.equal(crumbs.itemListElement[0].item, origin + (lang === 'uk' ? '/uk/' : '/'));
    assert.equal(crumbs.itemListElement[1].item, origin + (lang === 'uk' ? '/uk/notes/' : '/notes/'));
    assert.equal(crumbs.itemListElement[2].item, url);
    assert.deepEqual(crumbs.itemListElement.map(item => item.position), [1, 2, 3]);
  }
}
assert.ok(statSync('dist/images/quiet-builder.jpg').size > 0);
console.log('Verified ' + files.length + ' pages, internal links, metadata, JSON-LD, sitemap, robots.txt and llms.txt.');

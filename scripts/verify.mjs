import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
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
includes(llms, origin + '/tools/ai-md-exporter/', 'llms.txt');
includes(llms, origin + '/uk/tools/ai-md-exporter/', 'llms.txt');
includes(llms, origin + '/privacy/', 'llms.txt');
includes(llms, origin + '/uk/privacy/', 'llms.txt');
includes(llms, 'Sasha Kunitsyn (Oleksandr Kunitsyn)', 'llms.txt');
assert.equal(llms.split('Oleksandr Kunitsyn').length, 2, 'llms.txt should mention the full name once');
includes(llms, 'originally from Ukraine', 'llms.txt');
includes(llms, 'Bavaria, Germany, near a forest', 'llms.txt');
includes(llms, '## Not to be confused with', 'llms.txt');
includes(llms, 'A Quiet Builder', 'llms.txt');
includes(llms, 'AI Garage', 'llms.txt');
assert.ok(!llms.includes('Silent'));
assert.ok(!/mitterteich/i.test(llms), 'llms.txt publishes a home town');
assert.ok(!/https?:\/\/(?!sasha-kunitsyn\.com)\S*garage/i.test(llms), 'llms.txt invents an external AI Garage URL');

const files = readdirSync('dist', { recursive: true }).filter(file => file.endsWith('.html')).map(f => f.replaceAll('\\', '/'));
const listMd = (collection, lang) => readdirSync('src/content/' + collection + '/' + lang).filter(f => f.endsWith('.md')).sort();
const isDraft = (collection, lang, file) => /^draft:\s*true\s*$/m.test(readFileSync('src/content/' + collection + '/' + lang + '/' + file, 'utf8'));
for (const collection of ['diary', 'cases', 'projects', 'goals']) {
  assert.deepEqual(listMd(collection, 'uk'), listMd(collection, 'en'), 'Missing ' + collection + ' translation');
}
const slugs = lang => listMd('diary', lang);
const publishedDiary = lang => slugs(lang).filter(file => !isDraft('diary', lang, file));
const detailRoutes = (collection, prefix) => listMd(collection, 'en').filter(file => !isDraft(collection, 'en', file)).map(file => prefix + file.slice(0, -3) + '/');
const tagRoutes = [...new Set(['en', 'uk'].flatMap(lang => ['diary', 'cases', 'projects', 'goals'].flatMap(collection => listMd(collection, lang).filter(file => !isDraft(collection, lang, file)).flatMap(file => {
  const source = readFileSync('src/content/' + collection + '/' + lang + '/' + file, 'utf8');
  const line = source.match(/^tags:\s*\[(.*)\]/m)?.[1] ?? '';
  return [...line.matchAll(/"([^"]+)"/g)].map(match => match[1]);
}))))].sort().map(tag => 'tags/' + tag + '/');
const routes = [
  '', 'notes/', 'diary/', 'cases/', 'projects/', 'goals/', 'about/', 'now/', 'contact/', 'tags/',
  'privacy/', 'tools/ai-md-exporter/',
  ...detailRoutes('diary', 'notes/'),
  ...detailRoutes('cases', 'cases/'),
  ...detailRoutes('projects', 'projects/'),
  ...detailRoutes('goals', 'goals/'),
  ...tagRoutes,
];
const redirects = ['path/index.html', 'products/index.html', 'uk/path/index.html', 'uk/products/index.html'];
const expected = ['404.html', ...redirects, ...routes.flatMap(route => [route + 'index.html', 'uk/' + route + 'index.html'])];
assert.deepEqual(files.sort(), expected.sort(), 'Unexpected routes');
const rssEn = read('diary/rss.xml');
const rssUk = read('uk/diary/rss.xml');
includes(rssEn, origin + '/notes/ai-agent-chat-transcripts/', 'diary/rss.xml');
includes(rssUk, origin + '/uk/notes/ai-agent-chat-transcripts/', 'uk/diary/rss.xml');
assert.ok(!rssEn.includes('draft-entry') && !rssUk.includes('draft-entry'), 'RSS includes a draft');
assert.ok(!sitemap.includes('draft-'), 'sitemap includes a draft');
assert.ok(!sitemap.includes('/tags/draft/'), 'sitemap includes the draft tag');
assert.ok(!/https?:\/\/(?!sasha-kunitsyn\.com)\S*postige/i.test(sitemap + rssEn + rssUk + llms), 'llms or feeds invent an external Postige URL');

const countType = (node, type) => {
  if (!node || typeof node !== 'object') return 0;
  if (Array.isArray(node)) return node.reduce((sum, item) => sum + countType(item, type), 0);
  const self = node['@type'] === type ? 1 : 0;
  return self + Object.values(node).reduce((sum, value) => sum + countType(value, type), 0);
};
const frontmatter = (lang, slug) => readFileSync('src/content/diary/' + lang + '/' + slug + '.md', 'utf8');
const field = (source, name) => source.match(new RegExp('^' + name + ': "([^"]+)"', 'm'))?.[1];
const modifiedOf = source => field(source, 'updated') ?? field(source, 'modified') ?? field(source, 'published');
const personId = origin + '/#sasha-kunitsyn';
const ukHomeDescription = 'Саша Куніцин — Quiet Builder родом з України в Баварії. Досліджую, чого одна людина може досягти з ШІ.';
const imageAlt = {
  en: 'Sasha Kunitsyn — A Quiet Builder · Bavaria, Germany, near a forest',
  uk: 'Саша Куніцин — A Quiet Builder. Особистий сайт і польові нотатки про цифрові продукти та ШІ-системи.',
};
const siteSource = readFileSync('src/lib/site.ts', 'utf8');
const downloadUrl = siteSource.match(/downloadUrl: '([^']+)'/)?.[1];
assert.ok(downloadUrl, 'downloadUrl missing from src/lib/site.ts');
assert.equal(siteSource.split(downloadUrl).length, 2, 'download URL should be defined once');
assert.equal(downloadUrl, 'https://github.com/sasha-kunitsyn/ai-md-exporter/releases/download/v2.3.0/ai-md-exporter-v2.3.0.zip');
assert.ok(!siteSource.includes('archive/refs/heads/main.zip'), 'old branch ZIP still referenced');
const toolCopy = {
  en: {
    description: 'A free Chrome extension. One button saves ChatGPT, Claude, Gemini, and Grok chats as clean Markdown. It runs in your browser. MIT license.',
    download: 'Download',
    install: 'Install in 3 simple steps',
    unzip: 'Unzip the downloaded file.',
    mode: 'Developer mode',
    unpacked: 'Load unpacked',
    after: 'Then: make sure the extension is turned on. Open any chat in ChatGPT, Claude, Gemini, or Grok (including Grok Bots), refresh the page, and the Export button appears. One click saves the whole chat as a clean .md file.',
    videoName: 'Animated step-by-step guide to installing AI MD Exporter',
    videoAlt: 'Animated step-by-step guide to installing AI MD Exporter: click Download, unzip the file, open chrome://extensions, turn on Developer mode, click Load unpacked, then export a chat to .md with one click.',
    summary: 'It exports ChatGPT, Claude, Gemini, and Grok chats, including Grok Bots (grok.com/bot/...), to clean Markdown. It runs locally in your browser, and it is free under the MIT license.',
    source: 'Source on GitHub',
    alt: 'Illustration of AI MD Exporter: ChatGPT, Claude, Gemini, and Grok chats become Markdown files through one Export button. A badge says 100% local.',
  },
  uk: {
    description: 'Безкоштовне розширення для Chrome. Одна кнопка зберігає чати ChatGPT, Claude, Gemini та Grok як чистий Markdown. Працює у браузері. Ліцензія MIT.',
    download: 'Завантажити',
    install: 'Встановіть за 3 прості кроки',
    unzip: 'Розпакуйте завантажений файл.',
    mode: 'режим розробника',
    unpacked: 'Завантажити розпаковане',
    after: 'Далі: переконайтеся, що розширення увімкнене. Відкрийте будь-який чат у ChatGPT, Claude, Gemini або Grok (зокрема Grok Bots), оновіть сторінку, і з’явиться кнопка Export. Один клік, і весь чат збережено як чистий .md-файл.',
    videoName: 'Анімована покрокова інструкція встановлення AI MD Exporter',
    videoAlt: 'Анімована покрокова інструкція встановлення AI MD Exporter: натиснути Download, розпакувати файл, відкрити chrome://extensions, увімкнути Developer mode, натиснути Load unpacked і експортувати чат у .md одним кліком.',
    summary: 'Зберігає чати ChatGPT, Claude, Gemini та Grok, зокрема Grok Bots (grok.com/bot/...), як чистий Markdown. Працює локально у вашому браузері, безкоштовно, ліцензія MIT.',
    source: 'Вихідний код на GitHub',
    alt: 'Ілюстрація AI MD Exporter: чати ChatGPT, Claude, Gemini та Grok стають Markdown-файлами через одну кнопку Export. Позначка «100% локально».',
  },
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
    'Це особистий некомерційний сайт Саші Куніцина.',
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
  assert.ok(!/href="https?:\/\/(?!sasha-kunitsyn\.com)[^"]*postige/i.test(html), file + ' links out to Postige');
  assert.ok(!/facade|фасад|windows and facades|вікна й фасади/i.test(html), file + ' mentions windows or facades');
  assert.ok(!/financial independence|фінансової незалежності/i.test(html), file + ' mentions financial goals');
  assert.ok(!html.includes('A Silent Builder'), file + ' uses Silent in the brand');
  if (html.includes('Redirecting to:')) {
    includes(html, 'noindex', file);
    continue;
  }
  assert.ok(!/draft-case|draft-goal|draft-entry|tags\/draft\/|Drafts to fill in|Чернетки для заповнення|Draft placeholder|Чернетка-заготовка/.test(file + html), file + ' renders a draft placeholder');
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
  assert.doesNotMatch(html, /<iframe|\son(click|load|error)=/i);
  for (const [, attrs] of html.matchAll(/<script\b([^>]*)>/gi)) {
    const allowed = /type="application\/ld\+json"/.test(attrs)
      || /id="theme-boot"/.test(attrs)
      || /type="module"/.test(attrs)
      || /src="\/_astro\/[^"]+\.js"/.test(attrs);
    assert.ok(allowed, file + ' unexpected script ' + attrs);
  }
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
  const englishHref = origin + base;
  includes(sitemap, 'hreflang="en" href="' + englishHref + '"', file);
  includes(sitemap, 'hreflang="uk" href="' + origin + (base === '/' ? '/uk/' : '/uk' + base) + '"', file);
  includes(sitemap, 'hreflang="x-default" href="' + englishHref + '"', file);
  if (path === '/' || path === '/uk/') {
    includes(html, 'href="' + (lang === 'uk' ? '/uk' : '') + '/tools/ai-md-exporter/"', file);
  }
  if (path === '/') includes(visible, "I'm originally from Ukraine, and now I live in Germany.", file);
  if (path === '/uk/') {
    includes(visible, 'Мене звати Саша Куніцин.', file);
    includes(html, 'name="description" content="' + ukHomeDescription + '"', file);
    includes(html, 'property="og:description" content="' + ukHomeDescription + '"', file);
  }
  if (base === '/about/') {
    const fullName = lang === 'uk' ? 'Олександр (Саша) Куніцин' : 'Oleksandr (Sasha) Kunitsyn';
    assert.ok(!visible.includes(fullName), file + ' shows the full name');
    includes(html, lang === 'uk' ? 'Про Сашу Куніцина' : 'About Sasha Kunitsyn', file);
    includes(visible, lang === 'uk' ? 'У мене тиха мишка.' : 'I have a silent mouse.', file);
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
  assert.ok(!/https?:\/\/(?!sasha-kunitsyn\.com)[^"]*postige/i.test(json), file + ' Postige URL in JSON-LD');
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
  assert.deepEqual(person.alternateName, ['Oleksandr Kunitsyn', 'Олександр Куніцин']);
  assert.equal(person.jobTitle, 'Independent researcher of practical AI');
  assert.ok(person.description.startsWith('Independent researcher of practical AI possibilities'), file + ' Person description');
  assert.deepEqual(person.knowsAbout, [
    'AI agents', 'digital products', 'practical AI systems', 'workflow automation', 'static websites',
  ]);
  assert.equal(person.homeLocation.name, 'Bavaria, Germany, near a forest');
  assert.ok(!/alps|mountain|гори|гірськ/i.test(html), file + ' mentions mountains');
  assert.equal(person.address, undefined);
  assert.deepEqual(person.sameAs, ['https://x.com/sasha_kunitsyn', 'https://github.com/sasha-kunitsyn']);
  const website = one('WebSite');
  assert.equal(website['@id'], origin + '/#website');
  assert.equal(website.url, origin + '/');
  assert.equal(website.name, 'Sasha Kunitsyn — A Quiet Builder');
  assert.deepEqual(website.inLanguage, ['en', 'uk']);
  assert.deepEqual(website.publisher, { '@id': personId });
  const articlePage = /^\/notes\/[^/]+\/$/.test(base);
  const hub = base !== '/' && base !== '/notes/' && !articlePage && base !== '/privacy/' && base !== '/tools/ai-md-exporter/';
  const primaryType = base === '/' ? 'ProfilePage' : base === '/notes/' ? 'CollectionPage' : articlePage ? 'Article' : 'WebPage';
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
    if (hub) {
      const crumbs = one('BreadcrumbList');
      const depth = base.split('/').filter(Boolean).length;
      assert.equal(crumbs.itemListElement.length, depth + 1);
      assert.equal(crumbs.itemListElement[0].item, origin + (lang === 'uk' ? '/uk/' : '/'));
      assert.equal(crumbs.itemListElement.at(-1).item, url);
    } else {
      assert.equal(ofType('BreadcrumbList').length, 0);
    }
  } else if (primaryType === 'CollectionPage') {
    assert.equal(primary.hasPart.length, publishedDiary(lang).length);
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
  if (base === '/notes/ai-agent-chat-transcripts/') {
    includes(html, 'href="' + (lang === 'uk' ? '/uk' : '') + '/tools/ai-md-exporter/"', file);
  }
  if (base === '/tools/ai-md-exporter/') {
    const copy = toolCopy[lang];
    const software = one('SoftwareApplication');
    assert.equal(software.name, 'AI MD Exporter');
    assert.equal(software.softwareVersion, '2.3.0');
    assert.equal(software.applicationCategory, 'BrowserApplication');
    assert.equal(software.operatingSystem, 'Chrome');
    assert.equal(software.offers['@type'], 'Offer');
    assert.equal(software.offers.price, '0');
    assert.equal(software.offers.priceCurrency, 'USD');
    assert.ok(String(software.license).includes('MIT'), file + ' license');
    assert.deepEqual(software.author, { '@id': personId });
    assert.equal(software.downloadUrl, downloadUrl);
    assert.equal(software.url, url);
    assert.equal(software.description, copy.description);
    assert.equal(software.image, origin + '/images/ai-md-exporter-markdown-export.webp');
    assert.deepEqual(primary.mainEntity, { '@id': software['@id'] });
    assert.equal(ofType('BreadcrumbList').length, 0);
    includes(html, 'href="' + downloadUrl + '"', file);
    assert.ok(!html.includes('archive/refs/heads/main.zip'), file + ' still links the branch ZIP');
    includes(html, 'href="https://github.com/sasha-kunitsyn/ai-md-exporter"', file);
    includes(html, 'src="/images/ai-md-exporter-markdown-export.webp"', file);
    includes(html, 'name="description" content="' + copy.description + '"', file);
    includes(html, 'property="og:description" content="' + copy.description + '"', file);
    includes(html, 'property="og:title" content="AI MD Exporter v2.3.0 — Sasha Kunitsyn"', file);
    includes(visible, '>' + copy.download + '<', file);
    includes(visible, 'v2.3.0', file);
    for (const part of [copy.install, copy.unzip, 'chrome://extensions', copy.mode, copy.unpacked, 'ai-md-exporter-v2.3.0', 'manifest.json', copy.after, copy.videoAlt, copy.summary, copy.source, copy.alt]) {
      includes(visible, part, file);
    }
    assert.ok(!html.includes('screencast') && !html.includes('Short screencast coming soon'), file + ' still has the screencast placeholder');
    assert.ok(!visible.includes('After this, an Export button appears') && !visible.includes('Після цього на чатах'), file + ' still has the old follow-up line');
    assert.ok(!/<iframe|youtube|vimeo/i.test(html), file + ' third-party embed');
    const video = html.match(/<video\b([^>]*)>/);
    assert.ok(video, file + ' missing video');
    assert.equal(html.match(/<video\b/g).length, 1, file + ' video count');
    const attrs = video[1];
    for (const flag of ['autoplay', 'muted', 'loop', 'playsinline']) {
      assert.match(attrs, new RegExp('(?:^|\\s)' + flag + '(?:\\s|=|$)'), file + ' video missing ' + flag);
    }
    for (const attr of [
      'preload="metadata"',
      'poster="/images/ai-md-exporter-install-guide-poster.webp"',
      'width="1000"',
      'height="1126"',
      'aria-label="' + copy.videoAlt + '"',
    ]) includes(attrs, attr, file);
    assert.ok(!/(?:^|\s)controls(?:\s|=|$)/.test(attrs), file + ' video shows controls');
    assert.equal(html.match(/<source\b/g).length, 1, file + ' source count');
    includes(html, '<source src="/videos/ai-md-exporter-install-guide.mp4" type="video/mp4"', file);
    includes(html, '<figcaption class="visually-hidden">' + copy.videoAlt + '</figcaption>', file);
    const clip = one('VideoObject');
    assert.equal(clip.name, copy.videoName);
    assert.equal(clip.description, copy.videoAlt);
    assert.equal(clip.contentUrl, origin + '/videos/ai-md-exporter-install-guide.mp4');
    assert.equal(clip.thumbnailUrl, origin + '/images/ai-md-exporter-install-guide-poster.webp');
    assert.equal(clip.uploadDate, '2026-12-14');
    assert.equal(clip.duration, 'PT19S');
    assert.equal(clip['@id'], url + '#install-guide');
    assert.deepEqual(primary.video, { '@id': clip['@id'] });
    if (lang === 'en') {
      const main = html.match(/<main\b[^>]*>[\s\S]*<\/main>/)[0];
      assert.doesNotMatch(main, /\p{Script=Cyrillic}/u, file + ' main has Cyrillic');
      const bits = [
        html.match(/<title>([^<]*)<\/title>/)[1],
        html.match(/name="description" content="([^"]*)"/)[1],
        html.match(/property="og:title" content="([^"]*)"/)[1],
        html.match(/property="og:description" content="([^"]*)"/)[1],
        html.match(/name="twitter:title" content="([^"]*)"/)[1],
        html.match(/name="twitter:description" content="([^"]*)"/)[1],
      ];
      for (const bit of bits) assert.doesNotMatch(bit, /\p{Script=Cyrillic}/u, file + ' metadata has Cyrillic');
    }
  } else {
    assert.equal(ofType('SoftwareApplication').length, 0, file + ' unexpected SoftwareApplication');
    assert.equal(ofType('VideoObject').length, 0, file + ' unexpected VideoObject');
  }
}
assert.ok(statSync('dist/images/quiet-builder.jpg').size > 0);
const sha256 = file => createHash('sha256').update(readFileSync(file)).digest('hex');
const guide = 'dist/videos/ai-md-exporter-install-guide.mp4';
const poster = 'dist/images/ai-md-exporter-install-guide-poster.webp';
assert.equal(statSync(guide).size, 1014863, 'install guide video size');
assert.equal(sha256(guide), '6410be1b72910dae0f405d6e24d573db841359b4cbe31f901c03b1150af07d23');
assert.equal(statSync(poster).size, 62412, 'install guide poster size');
assert.equal(sha256(poster), 'feb16fb7cbd773dc298fef75f822acd8b3e53709f7f56fbc4196739e4ab56207');
assert.ok(!readFileSync('src/styles/global.css', 'utf8').includes('screencast'), 'unused screencast CSS');
console.log('Verified ' + files.length + ' pages, internal links, metadata, JSON-LD, sitemap, robots.txt and llms.txt.');

import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const draftPaths = () => {
  const paths = new Set(['/tags/draft/', '/uk/tags/draft/']);
  for (const collection of ['diary', 'cases', 'projects', 'goals']) {
    for (const lang of ['en', 'uk']) {
      const dir = `./src/content/${collection}/${lang}`;
      for (const file of readdirSync(dir).filter(name => name.endsWith('.md'))) {
        const source = readFileSync(`${dir}/${file}`, 'utf8');
        if (!/^draft:\s*true\s*$/m.test(source)) continue;
        const slug = file.slice(0, -3);
        const prefix = lang === 'uk' ? '/uk' : '';
        if (collection === 'diary') paths.add(`${prefix}/notes/${slug}/`);
        else paths.add(`${prefix}/${collection}/${slug}/`);
      }
    }
  }
  return paths;
};

const drafts = draftPaths();

export default defineConfig({
  site: 'https://sasha-kunitsyn.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects: {
    '/path': '/diary/',
    '/uk/path': '/uk/diary/',
    '/products': '/projects/',
    '/uk/products': '/uk/projects/',
  },
  integrations: [
    sitemap({
      filter: (url) => {
        if (url.includes('/404') || url.includes('/rss.xml')) return false;
        const path = new URL(url).pathname;
        return !drafts.has(path);
      },
      i18n: { defaultLocale: 'en', locales: { en: 'en', uk: 'uk' } },
      serialize(item) {
        const english = item.links?.find((link) => link.lang === 'en');
        if (english && !item.links.some((link) => link.lang === 'x-default')) {
          item.links.push({ lang: 'x-default', url: english.url });
        }
        return item;
      },
    }),
  ],
});

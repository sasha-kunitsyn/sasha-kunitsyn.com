import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sasha-kunitsyn.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (url) => !url.includes('/404'),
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

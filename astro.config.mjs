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
    }),
  ],
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Con un dominio proprio: SITO=https://esempio.it BASE=/ npm run build
const site = process.env.SITO || 'https://mrtartuf0.github.io';
const base = process.env.BASE || '/sammalindinu-sito';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
  integrations: [
    sitemap({ i18n: { defaultLocale: 'it', locales: { it: 'it-IT', en: 'en-GB' } } }),
  ],
});

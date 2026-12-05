// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// User site: the repository must be named "BryanCarrera37.github.io",
// so the site lives at the root and no `base` is needed.
// If you ever publish it from a normal repository (e.g. "portfolio"),
// uncomment `base` and set it to "/portfolio". See docs/DEPLOYMENT.md.
export default defineConfig({
  site: 'https://bryancarrera37.github.io',
  // base: '/portfolio',
  integrations: [sitemap()],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});

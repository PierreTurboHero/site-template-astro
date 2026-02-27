import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // TODO: Update with client URL from site.config.ts
  site: 'https://example.fr',
  output: 'server',
  adapter: cloudflare(),
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) =>
        !page.includes('/mentions-legales/') &&
        !page.includes('/politique-confidentialite/'),
    }),
  ],
});

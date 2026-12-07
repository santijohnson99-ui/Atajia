import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://atajia.es',
  trailingSlash: 'never',
  integrations: [sitemap()],
});

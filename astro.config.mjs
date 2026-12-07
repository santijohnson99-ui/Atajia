import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://atajia.es',
  trailingSlash: 'never',
  // 'file' genera /estudiantes.html en vez de /estudiantes/index.html.
  // Cloudflare Pages sirve así /estudiantes sin redirigir a /estudiantes/,
  // que es la URL que usan las canónicas, el sitemap y los enlaces.
  build: { format: 'file' },
  integrations: [sitemap()],
});

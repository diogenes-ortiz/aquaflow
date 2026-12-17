import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Demo publicada en GitHub Pages. Para el dominio final cambiar site y base.
export default defineConfig({
  site: 'https://diogenes-ortiz.github.io',
  base: '/aquaflow/',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: page => !page.includes('/transicion') })],
});

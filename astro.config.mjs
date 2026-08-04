import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://frontierops.dev',
  integrations: [mdx(), sitemap()],
  output: 'static',
  redirects: {
    '/articles/designing-the-seam-layer': '/articles/designing-the-handoff'
  }
});

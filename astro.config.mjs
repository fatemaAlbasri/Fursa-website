// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static marketing site for https://fursabh.com.
// Independent from the Fursa recruitment platform (no shared code or config).
export default defineConfig({
  site: 'https://fursabh.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Start loading a page when its link is hovered/focused, so page changes feel instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap()],
});

import { defineConfig } from 'astro/config';

// Cloudflare Pages serves the site from the root, so no base path is needed.
// SITE and BASE_PATH can still be set to override the site URL or serve from a sub-path.
export default defineConfig({
  site: process.env.SITE ?? 'http://localhost:4321',
  base: process.env.BASE_PATH ?? '/',
});

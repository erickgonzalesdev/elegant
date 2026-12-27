import { defineConfig } from 'astro/config';

// SITE and BASE_PATH are set by the GitHub Pages workflow in
// .github/workflows/deploy.yml. Locally they default to dev-friendly values.
export default defineConfig({
  site: process.env.SITE ?? 'http://localhost:4321',
  base: process.env.BASE_PATH ?? '/',
});

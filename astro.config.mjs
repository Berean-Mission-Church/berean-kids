// @ts-check
import { defineConfig } from 'astro/config';

// Static site. Vercel detects Astro and serves dist/ with no extra setup.
// When Planning Center or parent sign-in need server code, add the
// @astrojs/vercel adapter and put those routes under src/pages/api/.
export default defineConfig({
  build: { format: 'file', assets: 'assets' },
});

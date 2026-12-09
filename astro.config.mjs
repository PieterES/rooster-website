// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Old URLs that redirect elsewhere; kept out of the sitemap.
const redirects = {
  // The features page was merged into "how it works"; keep old links and search results working.
  '/functies': '/hoe-het-werkt',
  '/en/features': '/en/how-it-works',
  // The guides overview was merged into the help centre.
  '/gidsen': '/handleiding?view=guides',
  '/en/guides': '/en/manual?view=guides',
  // Over ons was merged into the contact page.
  '/over-ons': '/contact#verhaal',
  '/en/about': '/en/contact#verhaal',
};

// https://astro.build/config
export default defineConfig({
  site: 'https://gedekt.com',
  redirects,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/proto/') && !Object.keys(redirects).some((from) => page === `https://gedekt.com${from}/`),
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});

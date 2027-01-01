// @ts-check
import { readFileSync } from 'node:fs';
import { rename, rm } from 'node:fs/promises';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const site = 'https://rhomuel.com';

// @astrojs/sitemap always writes sitemap-index.xml plus sitemap-0.xml. The live URL is
// /sitemap.xml, and one file is enough for this site, so keep only that.
const singleSitemap = {
  name: 'single-sitemap',
  hooks: {
    /** @param {{ dir: URL }} options */
    'astro:build:done': async ({ dir }) => {
      await rename(new URL('sitemap-0.xml', dir), new URL('sitemap.xml', dir));
      await rm(new URL('sitemap-index.xml', dir));
    },
  },
};

export default defineConfig({
  site,
  output: 'static',
  // "preserve" keeps the live URLs: web3.astro -> /web3, blog/index.astro -> /blog/.
  // Everything under /blog/ ends in a slash. The older pages do not.
  trailingSlash: 'ignore',
  build: { format: 'preserve', inlineStylesheets: 'always' },
  // Keep the spaces between inline elements, so the pages render as written.
  compressHTML: true,
  // Keep the CSS prefixes that older phones need.
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'] } },
  integrations: [
    mdx(),
    sitemap({
      // Plain HTML pages in public/ that Astro does not know about. The two legal pages are noindex.
      customPages: [`${site}/web3/tips-001`, `${site}/web3/tips-002`],
      serialize(item) {
        if (/\/blog(\/|$)/.test(item.url) && !item.url.endsWith('/')) item.url += '/';
        // Posts carry their date in the built page. Use it as <lastmod>.
        const { pathname } = new URL(item.url);
        if (/^\/blog\/[^/]+\/$/.test(pathname)) {
          const html = readFileSync(new URL(`./dist${pathname}index.html`, import.meta.url), 'utf8');
          item.lastmod = html.match(/article:modified_time" content="([^"]+)"/)?.[1];
        }
        return item;
      },
    }),
    singleSitemap,
  ],
});

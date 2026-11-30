// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// Static build, served from Cloudflare (Workers static assets).
// No adapter is needed: every page is pre-rendered at build time.
export default defineConfig({
  site: 'https://southamelectrical.co.uk',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Inline all CSS into each page – removes render-blocking requests (PageSpeed).
    inlineStylesheets: 'always',
  },
  compressHTML: true,
  prefetch: false,

  // Self-hosted fonts with metric-matched fallbacks (no Google Fonts request, no layout shift).
  // Same families and weights as the original site.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Plus Jakarta Sans',
      cssVariable: '--font-heading',
      weights: [700, 800],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Arial', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Lato',
      cssVariable: '--font-body',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Arial', 'sans-serif'],
    },
  ],
});

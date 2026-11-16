import { defineConfig, type Plugin } from 'vitest/config';

const FONT_FILE = 'inter-latin-wght-normal';

/** Preloads the self-hosted Inter file so text renders in the final font as early as possible. */
function preloadFont(): Plugin {
  return {
    name: 'spaceh:preload-font',
    transformIndexHtml(_html, ctx) {
      const href = ctx.bundle
        ? Object.keys(ctx.bundle).find((f) => f.includes(FONT_FILE) && f.endsWith('.woff2'))
        : `src/assets/fonts/${FONT_FILE}.woff2`;
      if (!href) return [];
      return [
        {
          tag: 'link',
          attrs: {
            rel: 'preload',
            href: `/${href}`,
            as: 'font',
            type: 'font/woff2',
            crossorigin: '',
          },
          injectTo: 'head',
        },
      ];
    },
  };
}

export default defineConfig({
  plugins: [preloadFont()],
  build: {
    target: 'es2022',
    cssMinify: true,
    assetsInlineLimit: 0,
  },
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts'],
  },
});

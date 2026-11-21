import { defineConfig, type Plugin } from 'vitest/config';
import { projects } from './src/data/projects.ts';
import { copy } from './src/data/copy.ts';
import { site } from './src/data/site.ts';
import { validateProjects } from './src/lib/projects.ts';
import { escapeHtml } from './src/render/html.ts';
import { renderBody } from './src/render/page.ts';

const FONT = 'InterVariable-latin';

/** Pre-renders <body> from the data files, so the page needs no JS to show content. */
function prerender(): Plugin {
  return {
    name: 'spaceh:prerender',
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        // End-to-end tests build with fixture projects to exercise the catalogue.
        const fixtures = process.env.SPACEH_FIXTURES === '1';
        const list = fixtures
          ? (await import('./tests/fixtures/projects.ts')).fixtureProjects
          : projects;
        const errors = validateProjects(list, fixtures ? undefined : new URL(site.url).hostname);
        if (errors.length > 0) throw new Error(errors.join('\n'));
        const head = `<title>${escapeHtml(copy.meta.title)}</title>
    <meta name="description" content="${escapeHtml(copy.meta.description)}" />
    <link rel="canonical" href="${escapeHtml(site.url)}" />`;
        return html
          .replace('<!--head-->', () => head)
          .replace('<!--app-->', () => renderBody({ site, projects: list }).value);
      },
    },
  };
}

function preloadFonts(): Plugin {
  return {
    name: 'spaceh:preload-fonts',
    transformIndexHtml(_html, ctx) {
      const files = ctx.bundle
        ? Object.keys(ctx.bundle).filter((f) => f.includes(`/${FONT}-`))
        : [`src/assets/fonts/${FONT}.woff2`];
      return files.map((f) => ({
        tag: 'link',
        attrs: { rel: 'preload', href: `/${f}`, as: 'font', type: 'font/woff2', crossorigin: '' },
        injectTo: 'head' as const,
      }));
    },
  };
}

export default defineConfig({
  plugins: [prerender(), preloadFonts()],
  build: {
    assetsInlineLimit: 0,
  },
  test: {
    include: ['tests/unit/**/*.test.ts'],
  },
});

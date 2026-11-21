import type { Project, Site } from '../data/types.ts';
import { footer } from './footer.ts';
import { header } from './header.ts';
import { html, type SafeHtml } from './html.ts';
import { projectsPage } from './projects.ts';

export interface PageData {
  site: Site;
  projects: readonly Project[];
}

export const renderBody = ({ site, projects }: PageData): SafeHtml => html`
<a class="skip-link" href="#main">Skip to main content</a>
<div id="top" class="site-shell">
  ${header()}
  <main id="main" class="container" tabindex="-1">
    ${projectsPage(projects)}
  </main>
  ${footer(site, new Date().getFullYear())}
</div>`;

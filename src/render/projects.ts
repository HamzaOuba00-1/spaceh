import { copy } from '../data/copy.ts';
import type { Project } from '../data/types.ts';
import { categoriesOf } from '../lib/categories.ts';
import { formatCount } from '../lib/format.ts';
import { link } from './external.ts';
import { html, type SafeHtml } from './html.ts';

const c = copy.projects;

const projectLogo = (title: string, logo: Project['logo'], className: string) => html`
<div class="${className}" aria-hidden="true">
  ${logo ? html`<img src="${logo}" alt="" width="48" height="48" loading="lazy" decoding="async">` : [...title.trim()][0]}
</div>`;

const technologyList = (stack: Project['stack']) =>
  html`<ul class="card-stack" role="list" aria-label="${c.techStack}">${stack.map((technology) => html`<li>${technology}</li>`)}</ul>`;

function projectDialog({
  id,
  title,
  category,
  logo,
  description,
  highlight,
  details,
  stack,
  url,
  sourceUrl,
}: Project): SafeHtml {
  const result = highlight && html`<p class="project-highlight">${highlight}</p>`;
  return html`
<dialog id="details-${id}" class="project-dialog" aria-labelledby="details-title-${id}">
  <header class="dialog-header">
    <div>
      <p class="dialog-category">${category}</p>
      <h2 class="dialog-title" id="details-title-${id}">${title}</h2>
    </div>
    <form method="dialog">
      <button class="btn btn-ghost dialog-close" aria-label="${c.closeDetails}" autofocus>×</button>
    </form>
    ${projectLogo(title, logo, 'dialog-logo')}
  </header>
  <div class="dialog-body" role="region" aria-label="${c.overview}" tabindex="0">
    <p class="dialog-lead">${description}</p>
    ${result}
    ${
      details?.length
        ? html`
    <div class="dialog-details">
      <h3>${c.howItWorks}</h3>
      <ul>${details.map((detail) => html`<li>${detail}</li>`)}</ul>
    </div>`
        : ''
    }
    <div class="dialog-technologies">
      <h3>${c.techStack}</h3>
      ${technologyList(stack)}
    </div>
  </div>
  <div class="dialog-actions">
    ${link({ href: url, label: c.openApp, className: 'btn btn-primary', context: title })}
    ${sourceUrl && link({ href: sourceUrl, label: c.sourceCode, className: 'btn btn-ghost', context: title })}
  </div>
</dialog>`;
}

export function projectCard(project: Project): SafeHtml {
  const { id, title, description, highlight, logo, category, stack, status, url, sourceUrl } =
    project;
  return html`
<li class="card-cell" data-category="${category}">
  <article class="card" aria-labelledby="project-${id}">
    <header class="card-header">
      ${projectLogo(title, logo, 'card-logo')}
      <p class="card-category-tag">${category}</p>
    </header>
    <div class="card-content">
      <div class="card-heading">
        <h2 id="project-${id}" class="card-title">${title}</h2>
        <p class="status" data-status="${status}">${copy.status[status]}</p>
      </div>
      <p class="card-desc">${description}</p>
      ${highlight && html`<p class="project-highlight">${highlight}</p>`}
      ${technologyList(stack)}
    </div>
    <div class="card-actions">
      <button class="btn btn-ghost" type="button" aria-haspopup="dialog" aria-controls="details-${id}" data-project-details hidden>${c.details}<span class="sr-only"> · ${title}</span></button>
      ${sourceUrl && link({ href: sourceUrl, label: c.sourceCode, className: 'btn btn-ghost', context: title, attrs: html` data-source-fallback` })}
      ${link({ href: url, label: c.openApp, className: 'btn btn-primary', context: title })}
    </div>
  </article>
  ${projectDialog(project)}
</li>`;
}

function categoryFilters(projects: readonly Project[]): SafeHtml | null {
  const categories = categoriesOf(projects);
  if (categories.length < 2) return null;
  const button = (label: string, value: string, pressed: boolean) =>
    html`<li><button class="filter-btn" type="button" data-filter="${value}" aria-pressed="${String(pressed)}">${label}</button></li>`;
  return html`
<ul class="filter" role="list" aria-label="${c.filterLabel}" data-category-filters hidden>
  ${button(c.all, '', true)}
  ${categories.map((category) => button(category, category, false))}
</ul>`;
}

export const projectsPage = (projects: readonly Project[]): SafeHtml => html`
<section id="projects" class="catalogue" aria-labelledby="projects-title" tabindex="-1" data-catalogue>
  <header class="catalogue-header">
    <div class="catalogue-heading">
      <h1 id="projects-title" class="page-title">${c.title}</h1>
      <p class="catalogue-description">${c.description}</p>
      <p class="count" role="status" data-count>${formatCount(projects.length)}</p>
    </div>
    <div class="catalogue-illustration" aria-hidden="true">
      <div class="orbit-core">
        <img src="/brand/avatar-192.webp" srcset="/brand/avatar-96.webp 96w, /brand/avatar-192.webp 192w" sizes="(width < 36rem) 2.875rem, 5.75rem" width="192" height="192" alt="">
      </div>
    </div>
  </header>
  ${
    projects.length > 0
      ? html`${categoryFilters(projects)}
  <ul class="project-list" role="list">${projects.map(projectCard)}</ul>`
      : html`<p class="empty">${c.emptyTitle}</p>`
  }
</section>`;

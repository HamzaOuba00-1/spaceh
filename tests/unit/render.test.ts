import { describe, expect, it } from 'vitest';
import { copy } from '../../src/data/copy';
import { site } from '../../src/data/site';
import type { Project } from '../../src/data/types';
import { renderBody } from '../../src/render/page';
import { projectCard } from '../../src/render/projects';
import { fixtureProjects } from '../fixtures/projects';

const [live, wip] = fixtureProjects as readonly [Project, Project];
const body = (projects: readonly Project[] = fixtureProjects) =>
  renderBody({ site, projects }).value;

describe('projectCard', () => {
  it('shows category, status, description, stack and links', () => {
    const out = projectCard(live).value;
    expect(out).toContain(`data-category="${live.category}"`);
    expect(out).toContain('data-status="live">Live<');
    expect(out).toContain(`>${live.description}</p>`);
    for (const technology of live.stack) expect(out).toContain(`<li>${technology}</li>`);
    expect(out).toContain(`href="${live.url}"`);
    expect(out).toContain(`href="${live.sourceUrl}"`);
  });

  it('omits the source link for closed-source projects', () => {
    expect(projectCard(wip).value).not.toContain('<span>Source code</span>');
  });

  it('names the project in the links and announces the new tab', () => {
    const out = projectCard(live).value;
    expect(out).toContain(`<span>Open app</span><span class="sr-only"> ${live.title}</span>`);
    expect(out).toContain('target="_blank" rel="noopener"');
    expect(out).toContain('(opens in a new tab)');
  });
});

describe('renderBody', () => {
  it('has one h1 and a heading order without gaps', () => {
    const levels = [...body().matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
    expect(levels.filter((level) => level === 1)).toHaveLength(1);
    levels.forEach(
      (level, i) => i > 0 && expect(level - (levels[i - 1] ?? 1)).toBeLessThanOrEqual(1),
    );
  });

  it('renders the empty state and a zero count without filters', () => {
    const out = body([]);
    expect(out).toContain(copy.projects.emptyTitle);
    expect(out).toContain('0 apps');
    expect(out).not.toContain('data-category-filters');
  });

  it('offers filters with multiple categories', () => {
    expect(body([live])).not.toContain('data-filter=');
    expect(body()).toContain('data-filter=');
  });

  it('keeps the e-mail address out of the generated HTML and hides its row without JS', () => {
    expect(body()).not.toContain(`${site.email.user}@`);
    expect(body()).not.toContain(site.email.domain);
    expect(body()).toMatch(/<li hidden><a [^>]*data-email-user=/);
  });
});

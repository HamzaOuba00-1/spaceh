import { describe, expect, it } from 'vitest';
import { projects } from '../../src/data/projects';
import { site } from '../../src/data/site';
import type { Project } from '../../src/data/types';
import { DESCRIPTION_MAX, validateProjects } from '../../src/lib/projects';
import { fixtureProjects } from '../fixtures/projects';

const base: Project = {
  id: 'demo',
  title: 'Demo',
  description: 'A demo.',
  category: 'Data',
  stack: ['Python'],
  status: 'live',
  url: 'https://demo.example',
  sourceUrl: null,
};

describe('project data', () => {
  it('has valid site data and fixtures', () => {
    expect(validateProjects(projects, new URL(site.url).hostname)).toEqual([]);
    expect(validateProjects(fixtureProjects)).toEqual([]);
  });
});

describe('validateProjects', () => {
  it('rejects duplicate and non-kebab ids', () => {
    expect(validateProjects([base, base])).toEqual(['project "demo": duplicate id']);
    expect(validateProjects([{ ...base, id: 'Demo_1' }])).toHaveLength(1);
  });

  it('rejects missing and excessively long descriptions', () => {
    expect(validateProjects([{ ...base, description: 'x'.repeat(DESCRIPTION_MAX) }])).toEqual([]);
    expect(
      validateProjects([{ ...base, description: 'x'.repeat(DESCRIPTION_MAX + 1) }]),
    ).toHaveLength(1);
    expect(validateProjects([{ ...base, description: ' ' }])).toHaveLength(1);
  });

  it('requires an actual subdomain when the site domain is supplied', () => {
    const domain = new URL(site.url).hostname;
    expect(validateProjects([{ ...base, url: `https://demo.${domain}` }], domain)).toEqual([]);
    for (const host of [domain, `not-${domain}`, `${domain}.example.com`]) {
      expect(validateProjects([{ ...base, url: `https://${host}` }], domain)).toHaveLength(1);
    }
  });

  it('needs a category and 1 to 10 stack entries', () => {
    expect(validateProjects([{ ...base, category: ' ' }])).toHaveLength(1);
    expect(validateProjects([{ ...base, stack: [] }])).toHaveLength(1);
    expect(
      validateProjects([
        { ...base, stack: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k'] },
      ]),
    ).toHaveLength(1);
  });

  it('only accepts https URLs', () => {
    const errors = validateProjects([
      { ...base, url: 'http://demo.example', sourceUrl: 'ftp://demo.example' },
    ]);
    expect(errors).toEqual([
      'project "demo": url must be https',
      'project "demo": sourceUrl must be https',
    ]);
  });
});

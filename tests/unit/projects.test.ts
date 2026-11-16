import { describe, expect, it } from 'vitest';
import { projects } from '../../src/data/projects';
import { getStatus, validateProjects } from '../../src/lib/projects';
import type { Project } from '../../src/data/types';

const base: Project = {
  id: 'demo',
  title: 'Demo',
  description: 'A demo project.',
  tags: ['Test'],
  liveUrl: null,
  codeUrl: 'https://github.com/example/demo',
  image: null,
};

describe('project data', () => {
  it('is valid', () => {
    expect(validateProjects(projects)).toEqual([]);
  });
});

describe('getStatus', () => {
  it('is wip without a live URL', () => {
    expect(getStatus(base)).toBe('wip');
  });
  it('is live with a live URL', () => {
    expect(getStatus({ ...base, liveUrl: 'https://demo.example' })).toBe('live');
  });
});

describe('validateProjects', () => {
  it('rejects duplicate ids', () => {
    expect(validateProjects([base, base])).toContain('project "demo": duplicate id');
  });
  it('rejects non-https URLs', () => {
    const errors = validateProjects([{ ...base, liveUrl: 'http://demo.example' }]);
    expect(errors).toContain('project "demo": liveUrl must be https');
  });
  it('rejects long descriptions and bad tag counts', () => {
    const errors = validateProjects([{ ...base, description: 'x'.repeat(141), tags: [] }]);
    expect(errors).toHaveLength(2);
  });
  it('rejects ids that are not kebab-case', () => {
    expect(validateProjects([{ ...base, id: 'Demo_1' }])).toHaveLength(1);
  });
});

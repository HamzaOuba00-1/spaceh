import { expect, it } from 'vitest';
import { categoriesOf, matches } from '../../src/lib/categories';
import { formatCount } from '../../src/lib/format';
import { fixtureProjects } from '../fixtures/projects';

it('lists distinct categories in order', () => {
  expect(categoriesOf([...fixtureProjects, ...fixtureProjects])).toEqual(
    fixtureProjects.map((p) => p.category),
  );
});

it('matches everything with no selection, else the exact category', () => {
  expect(matches('Data', null)).toBe(true);
  expect(matches('Data', 'Data')).toBe(true);
  expect(matches('Data', 'Vision')).toBe(false);
});

it('formats the count in French', () => {
  expect(formatCount(0)).toBe('0 apps');
  expect(formatCount(1)).toBe('1 app');
  expect(formatCount(12)).toBe('12 apps');
});

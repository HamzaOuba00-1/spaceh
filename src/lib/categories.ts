import type { Project } from '../data/types';

/** Distinct categories in first-seen order. */
export const categoriesOf = (projects: readonly Project[]): string[] => [
  ...new Set(projects.map((p) => p.category)),
];

/** `null` means "all". */
export const matches = (category: string, selected: string | null): boolean =>
  selected === null || category === selected;

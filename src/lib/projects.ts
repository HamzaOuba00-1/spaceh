import type { Project } from '../data/types';

export const DESCRIPTION_MAX = 240;
const STACK_MAX = 10;

const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function httpsUrl(value: string): URL | null {
  const url = URL.parse(value);
  return url?.protocol === 'https:' && !url.username && !url.password ? url : null;
}

export function validateProjects(list: readonly Project[], domain?: string): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();

  for (const p of list) {
    const at = `project "${p.id}"`;
    if (!KEBAB.test(p.id)) errors.push(`${at}: id must be kebab-case`);
    if (seen.has(p.id)) errors.push(`${at}: duplicate id`);
    seen.add(p.id);
    if (!p.title.trim()) errors.push(`${at}: empty title`);
    if (!p.description.trim()) errors.push(`${at}: empty description`);
    if (p.description.length > DESCRIPTION_MAX)
      errors.push(`${at}: description over ${DESCRIPTION_MAX} characters`);
    if (!p.category.trim()) errors.push(`${at}: empty category`);
    if (p.stack.length === 0 || p.stack.length > STACK_MAX || p.stack.some((t) => !t.trim()))
      errors.push(`${at}: stack needs 1 to ${STACK_MAX} entries`);
    const url = httpsUrl(p.url);
    if (!url) errors.push(`${at}: url must be https`);
    else if (domain && !url.hostname.endsWith(`.${domain}`))
      errors.push(`${at}: url must be on a subdomain of ${domain}`);
    if (p.sourceUrl !== null && !httpsUrl(p.sourceUrl))
      errors.push(`${at}: sourceUrl must be https`);
  }
  return errors;
}

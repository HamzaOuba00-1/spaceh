import type { Project, ProjectStatus } from '../data/types';

export const DESCRIPTION_MAX_LENGTH = 140;
export const MAX_TAGS = 4;

/** A project is "live" as soon as it has a public URL. */
export function getStatus(project: Project): ProjectStatus {
  return project.liveUrl === null ? 'wip' : 'live';
}

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

/** Returns a list of human-readable problems; an empty list means the data is valid. */
export function validateProjects(list: readonly Project[]): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();

  for (const p of list) {
    const at = `project "${p.id}"`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id)) errors.push(`${at}: id must be kebab-case`);
    if (ids.has(p.id)) errors.push(`${at}: duplicate id`);
    ids.add(p.id);
    if (p.title.trim() === '') errors.push(`${at}: empty title`);
    if (p.description.length > DESCRIPTION_MAX_LENGTH)
      errors.push(`${at}: description longer than ${DESCRIPTION_MAX_LENGTH} characters`);
    if (p.tags.length < 1 || p.tags.length > MAX_TAGS)
      errors.push(`${at}: needs 1 to ${MAX_TAGS} tags`);
    if (p.liveUrl !== null && !isHttpsUrl(p.liveUrl)) errors.push(`${at}: liveUrl must be https`);
    if (!isHttpsUrl(p.codeUrl)) errors.push(`${at}: codeUrl must be https`);
  }
  return errors;
}

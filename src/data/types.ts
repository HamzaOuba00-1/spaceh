export type ProjectStatus = 'live' | 'wip';

export interface Project {
  /** Unique kebab-case identifier. */
  id: string;
  title: string;
  description: string;
  highlight?: string;
  details?: readonly string[];
  logo?: string;
  category: string;
  /** One to ten main technologies. */
  stack: readonly string[];
  status: ProjectStatus;
  url: string;
  sourceUrl: string | null;
}

export interface Site {
  url: string;
  projectDomain: string;
  maintainer: string;
  /** Split so the address never appears in the generated HTML. */
  email: { user: string; domain: string };
  github: string;
}

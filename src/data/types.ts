/** A project shown in the lab grid. */
export interface Project {
  /** Unique, URL-safe identifier (kebab-case). Used for anchors and keys. */
  id: string;
  title: string;
  /** Short description, rendered on at most two lines (max 140 characters). */
  description: string;
  /** One to four short tags. */
  tags: readonly string[];
  /**
   * Public URL of the running project. `null` while it is not online yet:
   * the card then shows the "In progress" status and no "Open" button.
   */
  liveUrl: string | null;
  /** Source code repository. */
  codeUrl: string;
  /**
   * Base name of the card image in `src/assets/projects/` (without extension).
   * `null` renders a neutral placeholder of the same size.
   */
  image: string | null;
}

export type ProjectStatus = 'live' | 'wip';

export interface Profile {
  name: string;
  /** Short role line shown in the hero eyebrow. */
  role: string;
  /** One sentence on what the person does. */
  tagline: string;
  /** Paragraphs of the About section. */
  about: readonly string[];
  /** E-mail split in two parts so the full address never appears in the HTML. */
  email: { user: string; domain: string };
  githubUrl: string;
  linkedinUrl: string;
  siteUrl: string;
}

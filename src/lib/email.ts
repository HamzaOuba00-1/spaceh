/**
 * Builds the mailto link at runtime so the address is never present
 * in the static HTML that scrapers read.
 */
export function buildMailto(user: string, domain: string): string {
  return `mailto:${user}@${domain}`;
}

export const reverse = (text: string): string => [...text].reverse().join('');

export const mailto = (user: string, domain: string): string => `mailto:${user}@${domain}`;

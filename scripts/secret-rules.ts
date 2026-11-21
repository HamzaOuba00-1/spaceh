export const MAX_FILE_BYTES = 500 * 1024;

const FORBIDDEN_PATHS = [
  /(^|\/)\.env(\..+)?$/,
  /\.(pem|key|p12|pfx|keystore)$/i,
  /(^|\/)id_(rsa|dsa|ecdsa|ed25519)$/,
];
const ALLOWED_PATHS = [/(^|\/)\.env\.example$/];

const SECRET_PATTERNS: readonly { name: string; re: RegExp }[] = [
  { name: 'private key', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { name: 'AWS access key', re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'GitHub token', re: /\b(gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{60,})\b/ },
  { name: 'Google API key', re: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { name: 'Slack token', re: /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/ },
  { name: 'Stripe live key', re: /\b[rs]k_live_[A-Za-z0-9]{20,}\b/ },
  {
    name: 'hard-coded secret',
    re: /\b(api[_-]?key|secret|password|passwd|token)\b\s*[:=]\s*['"][^'"\s]{12,}['"]/i,
  },
];

export const isForbiddenPath = (path: string): boolean =>
  !ALLOWED_PATHS.some((re) => re.test(path)) && FORBIDDEN_PATHS.some((re) => re.test(path));

export const findSecrets = (text: string): string[] =>
  SECRET_PATTERNS.filter(({ re }) => re.test(text)).map(({ name }) => name);

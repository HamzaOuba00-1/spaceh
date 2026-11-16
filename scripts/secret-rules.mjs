// Pure rules used by the pre-commit hook. Kept separate so they can be unit-tested.

/** Files larger than this are rejected (bytes). */
export const MAX_FILE_BYTES = 500 * 1024;

/** File names that must never be committed. */
export const FORBIDDEN_NAMES = [
  /(^|\/)\.env(\..+)?$/,
  /\.(pem|key|p12|pfx|keystore)$/i,
  /(^|\/)id_(rsa|dsa|ecdsa|ed25519)$/,
];
export const ALLOWED_NAMES = [/(^|\/)\.env\.example$/];

/** Content patterns that look like credentials. */
export const SECRET_PATTERNS = [
  { name: 'private key', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { name: 'AWS access key', re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'GitHub token', re: /\b(gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{60,})\b/ },
  { name: 'Google API key', re: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { name: 'Slack token', re: /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/ },
  { name: 'Stripe live key', re: /\b(sk|rk)_live_[A-Za-z0-9]{20,}\b/ },
  {
    name: 'hard-coded secret',
    re: /\b(api[_-]?key|secret|password|passwd|token)\b\s*[:=]\s*['"][^'"\s]{12,}['"]/i,
  },
];

export function isForbiddenName(path) {
  if (ALLOWED_NAMES.some((re) => re.test(path))) return false;
  return FORBIDDEN_NAMES.some((re) => re.test(path));
}

export function findSecrets(text) {
  return SECRET_PATTERNS.filter(({ re }) => re.test(text)).map(({ name }) => name);
}

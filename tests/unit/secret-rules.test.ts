import { describe, expect, it } from 'vitest';
import { findSecrets, isForbiddenPath } from '../../scripts/secret-rules.ts';

// Samples are assembled at runtime so this file does not trip the hook itself.
const join = (...parts: string[]) => parts.join('');

describe('isForbiddenPath', () => {
  it.each(['.env', 'config/.env.local', 'cert.pem', 'id_ed25519', 'keys/app.p12'])(
    'blocks %s',
    (path) => expect(isForbiddenPath(path)).toBe(true),
  );
  it.each(['.env.example', 'src/main.ts', 'environment.ts'])('allows %s', (path) =>
    expect(isForbiddenPath(path)).toBe(false),
  );
});

describe('findSecrets', () => {
  it('detects a private key', () => {
    expect(findSecrets(join('-----BEGIN', ' OPENSSH PRIVATE ', 'KEY-----'))).toEqual([
      'private key',
    ]);
  });
  it('detects a GitHub token', () => {
    expect(findSecrets(join('gh', 'p_', 'a'.repeat(36)))).toEqual(['GitHub token']);
  });
  it('detects a hard-coded secret', () => {
    expect(findSecrets(join('const api', 'Key = "abcdef1234567890"'))).toEqual([
      'hard-coded secret',
    ]);
  });
  it('ignores ordinary code', () => {
    expect(findSecrets('const title = "Hello world";')).toEqual([]);
  });
});

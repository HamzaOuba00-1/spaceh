import { describe, expect, it } from 'vitest';
// @ts-expect-error -- plain ESM script without type declarations
import { findSecrets, isForbiddenName } from '../../scripts/secret-rules.mjs';

describe('isForbiddenName', () => {
  it.each(['.env', 'config/.env.local', 'cert.pem', 'id_ed25519', 'keys/app.p12'])(
    'blocks %s',
    (path) => expect(isForbiddenName(path)).toBe(true),
  );
  it.each(['.env.example', 'src/main.ts', 'README.md', 'environment.ts'])('allows %s', (path) =>
    expect(isForbiddenName(path)).toBe(false),
  );
});

describe('findSecrets', () => {
  it('detects a private key header', () => {
    expect(findSecrets(['-----BEGIN', 'OPENSSH PRIVATE', 'KEY-----'].join(' '))).toContain(
      'private key',
    );
  });
  it('detects a GitHub token', () => {
    expect(findSecrets(`token ghp_${'a'.repeat(36)}`)).toContain('GitHub token');
  });
  it('detects a hard-coded secret assignment', () => {
    expect(findSecrets('const api' + 'Key = "abcdef1234567890"')).toContain('hard-coded secret');
  });
  it('ignores ordinary code', () => {
    expect(findSecrets('const title = "Hello world";')).toEqual([]);
  });
});

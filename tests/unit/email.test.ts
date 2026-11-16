import { expect, it } from 'vitest';
import { buildMailto } from '../../src/lib/email';

it('builds a mailto link from its parts', () => {
  expect(buildMailto('jane', 'example.com')).toBe('mailto:jane@example.com');
});

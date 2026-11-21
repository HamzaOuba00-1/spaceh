import { expect, it } from 'vitest';
import { mailto, reverse } from '../../src/lib/email';

it('builds a mailto link', () => {
  expect(mailto('jane', 'example.com')).toBe('mailto:jane@example.com');
});

it('reverse is its own inverse', () => {
  expect(reverse(reverse('hamza.ouba'))).toBe('hamza.ouba');
});

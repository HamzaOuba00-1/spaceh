import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contrast, parseColor, type Rgb } from './contrast';

const tokens = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8');

const token = (name: string): ReturnType<typeof parseColor> => {
  const value = new RegExp(`--${name}:\\s*([^;]+);`).exec(tokens)?.[1]?.trim();
  if (!value) throw new Error(`--${name} not found`);
  const alias = /^var\(--([\w-]+)\)$/.exec(value)?.[1];
  return alias ? token(alias) : parseColor(value);
};
const solid = (name: string): Rgb => token(name).rgb;

const surfaces: Record<string, Rgb> = {
  page: solid('bg'),
  panel: solid('panel'),
  'illustration panel': solid('illustration-bg'),
  card: solid('card'),
  'card (hover)': solid('card-hover'),
};

describe('parseColor', () => {
  it('reads hex and oklch', () => {
    expect(parseColor('#ffffff').rgb).toEqual([1, 1, 1]);
    const white = parseColor('oklch(100% 0 0)').rgb;
    white.forEach((c) => expect(c).toBeCloseTo(1, 3));
    expect(parseColor('oklch(50% 0.1 200 / 0.4)').alpha).toBe(0.4);
  });
  it('matches the WCAG reference ratio for black on white', () => {
    expect(contrast([0, 0, 0], [1, 1, 1])).toBeCloseTo(21, 5);
  });
});

describe('text contrast is at least 4.5:1 (WCAG AA)', () => {
  for (const text of ['text', 'text-muted', 'accent']) {
    for (const [name, surface] of Object.entries(surfaces)) {
      it(`--${text} on ${name}`, () => {
        expect(contrast(solid(text), surface)).toBeGreaterThanOrEqual(4.5);
      });
    }
  }

  it.each(['accent', 'accent-hover'])('--on-accent on --%s', (fill) => {
    expect(contrast(solid('on-accent'), solid(fill))).toBeGreaterThanOrEqual(4.5);
  });
});

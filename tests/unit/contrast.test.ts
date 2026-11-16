import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { composite, contrastRatio, parseHex, type Rgb } from '../../src/lib/contrast';

const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8');

function token(name: string): Rgb {
  const m = new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`).exec(css);
  if (!m?.[1]) throw new Error(`Token --${name} not found as a hex colour`);
  return parseHex(m[1]);
}

const bg = token('color-bg');
const accent = token('color-accent');
// Brightest point behind content: the strongest halo (accent at 22 %) over the page background.
const haloPeak = composite(accent, 0.22, bg);
// Glass card (rgb(28 22 44) at 62 %) over that halo peak: worst case for text on glass.
const glassOnHalo = composite([28, 22, 44], 0.62, haloPeak);
const glassFallback = token('glass-bg-fallback');

const AA = 4.5;

describe('contrast helpers', () => {
  it('matches known WCAG values', () => {
    expect(contrastRatio([0, 0, 0], [255, 255, 255])).toBeCloseTo(21, 5);
    expect(contrastRatio([255, 255, 255], [255, 255, 255])).toBe(1);
  });
});

describe('design token contrast (WCAG AA, 4.5:1)', () => {
  const textTokens = ['color-text', 'color-text-muted', 'color-accent-text'] as const;
  const surfaces: Record<string, Rgb> = { bg, haloPeak, glassOnHalo, glassFallback };

  for (const t of textTokens) {
    for (const [surfaceName, surface] of Object.entries(surfaces)) {
      it(`${t} on ${surfaceName}`, () => {
        expect(contrastRatio(token(t), surface)).toBeGreaterThanOrEqual(AA);
      });
    }
  }

  it('white on the primary button', () => {
    expect(
      contrastRatio(token('color-on-accent'), token('color-accent-strong')),
    ).toBeGreaterThanOrEqual(AA);
  });

  it('white on the hovered primary button', () => {
    expect(
      contrastRatio(token('color-on-accent'), token('color-accent-strong-hover')),
    ).toBeGreaterThanOrEqual(AA);
  });

  it('white on the raw accent fails, which is why the accent is decorative only', () => {
    expect(contrastRatio(token('color-on-accent'), accent)).toBeLessThan(AA);
  });
});

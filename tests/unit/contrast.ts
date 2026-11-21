// WCAG 2 contrast for the colour formats used in tokens.css (hex and oklch).

export type Rgb = readonly [r: number, g: number, b: number]; // gamma-encoded, 0–1
interface Rgba {
  rgb: Rgb;
  alpha: number;
}

const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));
const encode = (c: number): number => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const decode = (c: number): number => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

function oklchToRgb(l: number, c: number, hDeg: number): Rgb {
  const h = (hDeg * Math.PI) / 180;
  const a = c * Math.cos(h);
  const b = c * Math.sin(h);
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    encode(clamp01(4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_)),
    encode(clamp01(-1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_)),
    encode(clamp01(-0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_)),
  ];
}

export function parseColor(value: string): Rgba {
  const v = value.trim();
  const hex = /^#([0-9a-f]{6})$/i.exec(v)?.[1];
  if (hex) {
    const n = Number.parseInt(hex, 16);
    return { rgb: [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255], alpha: 1 };
  }
  const m = /^oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+))?\s*\)$/.exec(v);
  if (m) {
    const [, l = '0', c = '0', h = '0', alpha = '1'] = m;
    return { rgb: oklchToRgb(Number(l) / 100, Number(c), Number(h)), alpha: Number(alpha) };
  }
  throw new Error(`Unsupported colour: ${value}`);
}

const luminance = ([r, g, b]: Rgb): number =>
  0.2126 * decode(r) + 0.7152 * decode(g) + 0.0722 * decode(b);

export function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

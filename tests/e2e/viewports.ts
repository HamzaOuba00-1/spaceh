export interface Viewport {
  name: string;
  width: number;
  height: number;
  /** Phones and tablets: emulates touch and a mobile user agent. */
  mobile: boolean;
}

const portrait: [number, number, boolean][] = [
  [320, 568, true],
  [375, 812, true],
  [390, 844, true],
  [430, 932, true],
  [768, 1024, true],
  [1024, 768, false],
  [1440, 900, false],
  [1920, 1080, false],
];

export const VIEWPORTS: Viewport[] = portrait.flatMap(([width, height, mobile]) => {
  const base = { name: `${width}x${height}`, width, height, mobile };
  // Phones and tablets are also checked in landscape.
  return mobile
    ? [base, { name: `${height}x${width} landscape`, width: height, height: width, mobile }]
    : [base];
});

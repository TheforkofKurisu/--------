export const BRAND_INTRO_TIMING = {
  fps: 30,
  totalFrames: 300,
  awakeningEnd: 36,
  fieldStart: 36,
  fieldBuildEnd: 120,
  densityStart: 120,
  convergenceStart: 195,
  convergenceEnd: 240,
  brandStart: 240,
  brandEnd: 270,
  titleStart: 270,
  titleSettleStart: 285,
  outroStart: 300,
} as const;

export const BRAND_FRAGMENT_STARTS = [
  5, 10, 16, 28, 38, 46, 55, 64, 73, 82, 91, 101, 111, 121, 131, 143, 155, 168, 178, 188,
] as const;

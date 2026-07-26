export const INTRO_FONT_FAMILY =
  '"Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';

export const INTRO_COLORS = {
  background: "#020203",
  paper: "#f4f2ed",
  muted: "rgba(220, 218, 210, 0.58)",
  whisper: "rgba(210, 208, 200, 0.3)",
  line: "rgba(228, 225, 215, 0.34)",
  warmGlow: "rgba(196, 182, 151, 0.18)",
  coolGlow: "rgba(119, 133, 169, 0.1)",
} as const;

export type QuestionVisual = {
  left: number;
  top: number;
  fontSize: number;
  maxOpacity: number;
  depth: number;
  rotation: number;
  letterSpacing: number;
  width: number;
};

export const QUESTION_VISUALS: readonly QuestionVisual[] = [
  {
    left: 50,
    top: 47,
    fontSize: 78,
    maxOpacity: 0.98,
    depth: 1,
    rotation: 0,
    letterSpacing: 0.08,
    width: 1500,
  },
  {
    left: 20,
    top: 28,
    fontSize: 53,
    maxOpacity: 0.62,
    depth: 0.56,
    rotation: -7,
    letterSpacing: 0.12,
    width: 720,
  },
  {
    left: 75,
    top: 24,
    fontSize: 48,
    maxOpacity: 0.58,
    depth: 0.48,
    rotation: 5,
    letterSpacing: 0.1,
    width: 680,
  },
  {
    left: 22,
    top: 72,
    fontSize: 56,
    maxOpacity: 0.7,
    depth: 0.66,
    rotation: 2,
    letterSpacing: 0.08,
    width: 900,
  },
  {
    left: 78,
    top: 68,
    fontSize: 62,
    maxOpacity: 0.66,
    depth: 0.72,
    rotation: -6,
    letterSpacing: 0.09,
    width: 630,
  },
  {
    left: 52,
    top: 19,
    fontSize: 39,
    maxOpacity: 0.36,
    depth: 0.28,
    rotation: 1,
    letterSpacing: 0.16,
    width: 720,
  },
  {
    left: 15,
    top: 51,
    fontSize: 46,
    maxOpacity: 0.44,
    depth: 0.38,
    rotation: -4,
    letterSpacing: 0.13,
    width: 600,
  },
  {
    left: 83,
    top: 45,
    fontSize: 36,
    maxOpacity: 0.32,
    depth: 0.22,
    rotation: 4,
    letterSpacing: 0.12,
    width: 680,
  },
];

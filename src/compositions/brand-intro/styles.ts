export const BRAND_FONT_FAMILY =
  '"Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';

export const BRAND_COLORS = {
  background: "#010205",
  paper: "#f3f1eb",
  mist: "rgba(220, 223, 229, 0.58)",
  whisper: "rgba(205, 211, 222, 0.28)",
  blue: "rgba(129, 161, 209, 0.7)",
  amber: "rgba(211, 177, 126, 0.66)",
  line: "rgba(154, 174, 207, 0.4)",
} as const;

export type BrandFragmentMotion =
  | "approach"
  | "slice"
  | "sweep"
  | "float"
  | "echo"
  | "pass"
  | "fall";

export type BrandFragmentVisual = {
  left: number;
  top: number;
  width: number;
  fontSize: number;
  depth: number;
  rotation: number;
  letterSpacing: number;
  opacity: number;
  motion: BrandFragmentMotion;
};

export const BRAND_FRAGMENT_VISUALS: readonly BrandFragmentVisual[] = [
  {left: 50, top: 46, width: 900, fontSize: 68, depth: 0.92, rotation: -2, letterSpacing: 0.1, opacity: 0.86, motion: "approach"},
  {left: 20, top: 26, width: 220, fontSize: 146, depth: 0.24, rotation: -8, letterSpacing: 0.02, opacity: 0.32, motion: "float"},
  {left: 81, top: 18, width: 260, fontSize: 49, depth: 0.32, rotation: 7, letterSpacing: 0.16, opacity: 0.46, motion: "sweep"},
  {left: 19, top: 45, width: 760, fontSize: 52, depth: 0.63, rotation: -5, letterSpacing: 0.1, opacity: 0.66, motion: "slice"},
  {left: 79, top: 45, width: 800, fontSize: 43, depth: 0.53, rotation: 5, letterSpacing: 0.1, opacity: 0.57, motion: "pass"},
  {left: 24, top: 72, width: 440, fontSize: 63, depth: 0.72, rotation: 4, letterSpacing: 0.12, opacity: 0.7, motion: "approach"},
  {left: 80, top: 76, width: 340, fontSize: 50, depth: 0.26, rotation: -7, letterSpacing: 0.12, opacity: 0.42, motion: "sweep"},
  {left: 14, top: 57, width: 390, fontSize: 48, depth: 0.38, rotation: -8, letterSpacing: 0.12, opacity: 0.46, motion: "fall"},
  {left: 65, top: 72, width: 540, fontSize: 56, depth: 0.68, rotation: 3, letterSpacing: 0.1, opacity: 0.65, motion: "slice"},
  {left: 44, top: 19, width: 220, fontSize: 52, depth: 0.44, rotation: 2, letterSpacing: 0.2, opacity: 0.54, motion: "float"},
  {left: 88, top: 34, width: 170, fontSize: 35, depth: 0.22, rotation: 10, letterSpacing: 0.18, opacity: 0.36, motion: "pass"},
  {left: 12, top: 34, width: 190, fontSize: 55, depth: 0.42, rotation: -11, letterSpacing: 0.12, opacity: 0.46, motion: "echo"},
  {left: 53, top: 80, width: 180, fontSize: 42, depth: 0.28, rotation: -4, letterSpacing: 0.2, opacity: 0.42, motion: "float"},
  {left: 34, top: 80, width: 180, fontSize: 44, depth: 0.34, rotation: 8, letterSpacing: 0.18, opacity: 0.42, motion: "fall"},
  {left: 67, top: 28, width: 780, fontSize: 42, depth: 0.45, rotation: 3, letterSpacing: 0.09, opacity: 0.5, motion: "slice"},
  {left: 86, top: 56, width: 250, fontSize: 43, depth: 0.26, rotation: 8, letterSpacing: 0.14, opacity: 0.39, motion: "sweep"},
  {left: 28, top: 18, width: 270, fontSize: 37, depth: 0.3, rotation: -4, letterSpacing: 0.16, opacity: 0.42, motion: "pass"},
  {left: 11, top: 83, width: 190, fontSize: 128, depth: 0.18, rotation: 9, letterSpacing: 0.02, opacity: 0.3, motion: "float"},
  {left: 57, top: 55, width: 150, fontSize: 31, depth: 0.22, rotation: -8, letterSpacing: 0.18, opacity: 0.36, motion: "echo"},
  {left: 92, top: 81, width: 250, fontSize: 28, depth: 0.16, rotation: -10, letterSpacing: 0.16, opacity: 0.28, motion: "sweep"},
];

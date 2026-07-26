import type {CSSProperties} from "react";
import {Easing} from "remotion";
import type {BrandFragment as BrandFragmentContent} from "../content";
import {BRAND_COLORS, BRAND_FONT_FAMILY, type BrandFragmentVisual} from "../styles";
import {BRAND_INTRO_TIMING} from "../timing";
import {mapClamped} from "../../../shared/animation/mapping";

type BrandFragmentProps = {
  content: BrandFragmentContent;
  visual: BrandFragmentVisual;
  start: number;
  frame: number;
};

const MOTION_OFFSETS = {
  approach: {x: 0, y: 100, scale: 0.28, rotate: 3, blur: 12},
  slice: {x: -180, y: 20, scale: 0.14, rotate: -4, blur: 9},
  sweep: {x: 250, y: -40, scale: 0.16, rotate: 6, blur: 13},
  float: {x: -40, y: -110, scale: 0.12, rotate: -8, blur: 10},
  echo: {x: 110, y: 20, scale: 0.1, rotate: 3, blur: 8},
  pass: {x: 420, y: 15, scale: 0.58, rotate: 9, blur: 20},
  fall: {x: 30, y: -190, scale: 0.16, rotate: -6, blur: 14},
} as const;

export const BrandFragment = ({content, visual, start, frame}: BrandFragmentProps) => {
  const offset = MOTION_OFFSETS[visual.motion];
  const entranceDuration = content.kind === "symbol" ? 18 : visual.motion === "pass" ? 20 : 28;
  const entrance = mapClamped(frame, [start, start + entranceDuration], [0, 1], Easing.out(Easing.cubic));
  const convergence = mapClamped(frame, [BRAND_INTRO_TIMING.convergenceStart, BRAND_INTRO_TIMING.convergenceEnd], [0, 1], Easing.inOut(Easing.cubic));
  const forward = mapClamped(frame, [BRAND_INTRO_TIMING.densityStart, BRAND_INTRO_TIMING.convergenceStart], [0, 1], Easing.in(Easing.quad));
  const drift = Math.sin(frame * 0.025 + start * 0.11) * (visual.depth > 0.6 ? 3 : 8);
  const entranceDistance = 1 - entrance;
  const collapseX = (50 - visual.left) * 8.5 * convergence;
  const collapseY = (50 - visual.top) * 6.5 * convergence;
  const opacity = Math.max(0, entrance * visual.opacity * (1 - convergence * 0.96));
  const entryX = offset.x * entranceDistance;
  const entryY = offset.y * entranceDistance;
  const scale = (1 + offset.scale * entranceDistance + (visual.motion === "pass" ? forward * 0.16 : 0)) * (1 - convergence * 0.48);
  const rotation = visual.rotation + offset.rotate * entranceDistance + drift * 0.08;
  const blur = offset.blur * entranceDistance + convergence * 8;
  const reveal = visual.motion === "slice" ? entrance : 1;
  const color = content.kind === "english" ? BRAND_COLORS.blue : content.kind === "keyword" ? BRAND_COLORS.amber : content.kind === "symbol" ? BRAND_COLORS.whisper : content.kind === "question" && visual.depth > 0.7 ? BRAND_COLORS.paper : BRAND_COLORS.mist;
  const echoOpacity = content.kind === "question" && visual.depth < 0.7 ? opacity * 0.22 : 0;

  const style: CSSProperties = {
    position: "absolute",
    left: `${visual.left}%`,
    top: `${visual.top}%`,
    width: visual.width,
    margin: 0,
    color,
    fontFamily: BRAND_FONT_FAMILY,
    fontSize: visual.fontSize,
    fontWeight: content.kind === "keyword" ? 600 : content.kind === "symbol" ? 300 : visual.depth > 0.72 ? 500 : 400,
    lineHeight: 1.16,
    letterSpacing: `${visual.letterSpacing}em`,
    textAlign: "center",
    whiteSpace: "nowrap",
    opacity,
    filter: `blur(${blur}px)`,
    clipPath: `inset(0 ${100 - reveal * 100}% 0 0)`,
    transform: `translate3d(calc(-50% + ${entryX + collapseX}px), calc(-50% + ${entryY + collapseY}px), 0) perspective(1100px) rotateX(${entranceDistance * 9}deg) rotate(${rotation}deg) scale(${scale})`,
    transformOrigin: "center center",
    textShadow: content.kind === "english" ? "0 0 22px rgba(129, 161, 209, 0.18)" : content.kind === "keyword" ? "0 0 20px rgba(211, 177, 126, 0.16)" : "0 0 24px rgba(232, 235, 240, 0.1)",
    willChange: "transform, opacity, filter, clip-path",
  };

  return (
    <>
      {echoOpacity > 0 ? (
        <span
          aria-hidden="true"
          style={{
            ...style,
            color: "rgba(124, 157, 213, 0.3)",
            opacity: echoOpacity,
            transform: `translate3d(calc(-50% + ${entryX + collapseX + 18}px), calc(-50% + ${entryY + collapseY}px), 0) rotate(${rotation}deg) scale(${scale})`,
            filter: `blur(${blur + 2}px)`,
          }}
        >
          {content.text}
        </span>
      ) : null}
      <span style={style}>{content.text}</span>
    </>
  );
};

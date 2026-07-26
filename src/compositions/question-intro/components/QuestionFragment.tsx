import type {CSSProperties} from "react";
import {Easing} from "remotion";
import type {IntroQuestion} from "../content";
import {INTRO_COLORS, INTRO_FONT_FAMILY, type QuestionVisual} from "../styles";
import {INTRO_TIMING} from "../timing";
import {mapClamped} from "../../../shared/animation/mapping";

type QuestionFragmentProps = {
  question: IntroQuestion;
  visual: QuestionVisual;
  start: number;
  frame: number;
};

const MOTION_OFFSETS = {
  anchor: {x: 0, y: 64, rotate: 3, scale: 0.18, blur: 13},
  rise: {x: -24, y: 104, rotate: -4, scale: 0.12, blur: 9},
  glide: {x: -180, y: -34, rotate: 3, scale: 0.1, blur: 11},
  slice: {x: 38, y: 18, rotate: -1, scale: 0.08, blur: 7},
  drift: {x: 170, y: -72, rotate: -5, scale: 0.12, blur: 10},
  echo: {x: -120, y: 8, rotate: -3, scale: 0.08, blur: 6},
  flicker: {x: 8, y: -30, rotate: 1, scale: 0.06, blur: 8},
  rush: {x: 260, y: 18, rotate: 5, scale: 0.22, blur: 17},
} as const;

export const QuestionFragment = ({question, visual, start, frame}: QuestionFragmentProps) => {
  const offset = MOTION_OFFSETS[question.mood];
  const entrance = mapClamped(
    frame,
    [start, start + (question.mood === "rush" ? 16 : 30)],
    [0, 1],
    Easing.out(Easing.cubic),
  );
  const exit = mapClamped(
    frame,
    [INTRO_TIMING.convergenceStart - 30, INTRO_TIMING.blackoutStart + 6],
    [0, 1],
    Easing.in(Easing.quad),
  );
  const distance = 1 - entrance;
  const flicker = question.mood === "flicker" ? Math.sin(frame * 0.72) * 0.12 : 0;
  const opacity = Math.max(
    0,
    entrance * (1 - exit) * visual.maxOpacity * (1 + flicker),
  );
  const entryX = offset.x * distance;
  const entryY = offset.y * distance;
  const collapseX = (50 - visual.left) * 5.5 * exit;
  const collapseY = (50 - visual.top) * 4.5 * exit;
  const scale = (1 + offset.scale * distance) * (1 - exit * 0.2);
  const rotation = visual.rotation + offset.rotate * distance + (50 - visual.left) * exit * 0.018;
  const blur = offset.blur * distance + exit * 9;
  const reveal = question.mood === "slice" ? entrance : 1;
  const echoOpacity = question.mood === "echo" ? opacity * 0.28 : 0;

  const style: CSSProperties = {
    position: "absolute",
    left: `${visual.left}%`,
    top: `${visual.top}%`,
    width: visual.width,
    margin: 0,
    color: visual.depth > 0.75 ? INTRO_COLORS.paper : INTRO_COLORS.muted,
    fontFamily: INTRO_FONT_FAMILY,
    fontSize: visual.fontSize,
    fontWeight: visual.depth > 0.75 ? 500 : 400,
    lineHeight: 1.18,
    letterSpacing: `${visual.letterSpacing}em`,
    textAlign: "center",
    whiteSpace: "nowrap",
    opacity,
    filter: `blur(${blur}px)`,
    clipPath: `inset(0 ${100 - reveal * 100}% 0 0)`,
    transform: `translate3d(calc(-50% + ${entryX + collapseX}px), calc(-50% + ${entryY + collapseY}px), 0) perspective(1000px) rotateX(${distance * 7}deg) rotate(${rotation}deg) scale(${scale})`,
    transformOrigin: "center center",
    textShadow:
      question.mood === "echo"
        ? "0 0 26px rgba(226, 222, 210, 0.18), 18px 0 0 rgba(188, 196, 221, 0.12), -14px 0 0 rgba(222, 193, 161, 0.1)"
        : question.mood === "anchor"
          ? "0 0 36px rgba(240, 232, 211, 0.16)"
          : "0 0 18px rgba(222, 220, 210, 0.08)",
    willChange: "transform, opacity, filter, clip-path",
  };

  return (
    <>
      {echoOpacity > 0 ? (
        <span
          aria-hidden="true"
          style={{
            ...style,
            color: "rgba(160, 174, 205, 0.32)",
            opacity: echoOpacity,
            transform: `translate3d(calc(-50% + ${entryX + collapseX + 22}px), calc(-50% + ${entryY + collapseY}px), 0) rotate(${rotation}deg) scale(${scale})`,
            filter: `blur(${blur + 2}px)`,
          }}
        >
          {question.text}
        </span>
      ) : null}
      <span style={style}>{question.text}</span>
    </>
  );
};

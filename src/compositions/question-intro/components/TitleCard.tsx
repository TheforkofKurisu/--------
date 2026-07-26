import type {CSSProperties} from "react";
import {Easing} from "remotion";
import {mapClamped} from "../../../shared/animation/mapping";
import {INTRO_CONTENT} from "../content";
import {INTRO_COLORS, INTRO_FONT_FAMILY} from "../styles";
import {INTRO_TIMING} from "../timing";

type TitleCardProps = {
  frame: number;
};

export const TitleCard = ({frame}: TitleCardProps) => {
  const reveal = mapClamped(
    frame,
    [INTRO_TIMING.titleStart, INTRO_TIMING.titleStart + 34],
    [0, 1],
    Easing.out(Easing.cubic),
  );
  const settle = mapClamped(
    frame,
    [INTRO_TIMING.titleStart + 22, INTRO_TIMING.titleSettleStart],
    [1.035, 1],
    Easing.out(Easing.quad),
  );
  const subtitleReveal = mapClamped(
    frame,
    [INTRO_TIMING.titleStart + 35, INTRO_TIMING.titleStart + 64],
    [0, 1],
    Easing.out(Easing.cubic),
  );
  const exit = mapClamped(
    frame,
    [INTRO_TIMING.outroStart, INTRO_TIMING.totalFrames],
    [0, 1],
    Easing.in(Easing.quad),
  );
  const opacity = reveal * (1 - exit);
  const lineWidth = mapClamped(
    frame,
    [INTRO_TIMING.titleStart + 3, INTRO_TIMING.titleStart + 42],
    [0, 144],
    Easing.out(Easing.cubic),
  );

  const titleStyle: CSSProperties = {
    margin: 0,
    color: INTRO_COLORS.paper,
    fontFamily: INTRO_FONT_FAMILY,
    fontSize: 88,
    fontWeight: 600,
    lineHeight: 1.18,
    letterSpacing: "0.08em",
    whiteSpace: "nowrap",
    opacity,
    clipPath: `inset(0 ${100 - reveal * 100}% 0 0)`,
    transform: `translateY(${(1 - reveal) * 22}px) scale(${settle})`,
    textShadow: "0 0 38px rgba(244, 236, 216, 0.16)",
  };

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 5,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 100px",
        textAlign: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginBottom: 28,
          color: INTRO_COLORS.muted,
          fontFamily: INTRO_FONT_FAMILY,
          fontSize: 24,
          fontWeight: 400,
          letterSpacing: "0.24em",
          opacity: subtitleReveal,
          transform: `translateY(${(1 - subtitleReveal) * 10}px)`,
        }}
      >
        <span
          style={{
            display: "block",
            width: lineWidth,
            height: 1,
            background: `linear-gradient(90deg, transparent, ${INTRO_COLORS.line})`,
          }}
        />
        <span>{INTRO_CONTENT.kicker}</span>
        <span
          style={{
            display: "block",
            width: lineWidth,
            height: 1,
            background: `linear-gradient(90deg, ${INTRO_COLORS.line}, transparent)`,
          }}
        />
      </div>
      <h1 style={titleStyle}>{INTRO_CONTENT.title}</h1>
      <p
        style={{
          margin: "30px 0 0",
          color: INTRO_COLORS.whisper,
          fontFamily: INTRO_FONT_FAMILY,
          fontSize: 27,
          fontWeight: 400,
          letterSpacing: "0.12em",
          opacity: subtitleReveal * 0.9,
          transform: `translateY(${(1 - subtitleReveal) * 12}px)`,
        }}
      >
        {INTRO_CONTENT.subtitle}
      </p>
    </div>
  );
};

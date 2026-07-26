import type {CSSProperties} from "react";
import {AbsoluteFill, Easing} from "remotion";
import {mapClamped} from "../../../shared/animation/mapping";
import {BRAND_CONTENT} from "../content";
import {BRAND_COLORS, BRAND_FONT_FAMILY} from "../styles";
import {BRAND_INTRO_TIMING} from "../timing";

type BrandAnchorProps = {
  frame: number;
};

export const BrandAnchor = ({frame}: BrandAnchorProps) => {
  const entrance = mapClamped(frame, [BRAND_INTRO_TIMING.brandStart, BRAND_INTRO_TIMING.brandStart + 14], [0, 1], Easing.out(Easing.cubic));
  const exit = mapClamped(frame, [BRAND_INTRO_TIMING.brandEnd - 14, BRAND_INTRO_TIMING.brandEnd], [0, 1], Easing.in(Easing.quad));
  const opacity = entrance * (1 - exit);
  const line = mapClamped(frame, [BRAND_INTRO_TIMING.brandStart + 2, BRAND_INTRO_TIMING.brandStart + 22], [0, 220], Easing.out(Easing.cubic));

  const textStyle: CSSProperties = {
    margin: 0,
    color: BRAND_COLORS.paper,
    fontFamily: BRAND_FONT_FAMILY,
    fontSize: 88,
    fontWeight: 500,
    letterSpacing: "0.3em",
    lineHeight: 1.1,
    opacity,
    transform: `translateY(${(1 - entrance) * 18}px) scale(${0.96 + entrance * 0.04})`,
    textShadow: "0 0 42px rgba(220, 228, 245, 0.18)",
  };

  return (
    <AbsoluteFill
      style={{
        zIndex: 5,
        alignItems: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      <div style={{alignItems: "center", display: "flex", gap: 24, marginBottom: 28, opacity: entrance}}>
        <span style={{background: `linear-gradient(90deg, transparent, ${BRAND_COLORS.line})`, display: "block", height: 1, width: line}} />
        <span style={{color: BRAND_COLORS.whisper, fontFamily: BRAND_FONT_FAMILY, fontSize: 20, letterSpacing: "0.24em"}}>01 / BRAND</span>
        <span style={{background: `linear-gradient(90deg, ${BRAND_COLORS.line}, transparent)`, display: "block", height: 1, width: line}} />
      </div>
      <h1 style={textStyle}>{BRAND_CONTENT.brandLine}</h1>
    </AbsoluteFill>
  );
};

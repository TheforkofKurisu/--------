import type {CSSProperties} from "react";
import {AbsoluteFill, Easing} from "remotion";
import {mapClamped} from "../../../shared/animation/mapping";
import {BRAND_CONTENT} from "../content";
import {BRAND_COLORS, BRAND_FONT_FAMILY} from "../styles";
import {BRAND_INTRO_TIMING} from "../timing";

type BrandTitleProps = {
  frame: number;
};

export const BrandTitle = ({frame}: BrandTitleProps) => {
  const reveal = mapClamped(frame, [BRAND_INTRO_TIMING.titleStart, BRAND_INTRO_TIMING.titleStart + 18], [0, 1], Easing.out(Easing.cubic));
  const settle = mapClamped(frame, [BRAND_INTRO_TIMING.titleStart + 10, BRAND_INTRO_TIMING.titleSettleStart], [1.025, 1], Easing.out(Easing.quad));
  const labelReveal = mapClamped(frame, [BRAND_INTRO_TIMING.titleStart + 4, BRAND_INTRO_TIMING.titleStart + 20], [0, 1], Easing.out(Easing.cubic));

  const titleStyle: CSSProperties = {
    margin: 0,
    color: BRAND_COLORS.paper,
    fontFamily: BRAND_FONT_FAMILY,
    fontSize: 90,
    fontWeight: 600,
    letterSpacing: "0.09em",
    lineHeight: 1.16,
    opacity: reveal,
    transform: `translateY(${(1 - reveal) * 20}px) scale(${settle})`,
    whiteSpace: "nowrap",
    textShadow: "0 0 40px rgba(244, 239, 224, 0.2)",
  };

  return (
    <AbsoluteFill
      style={{
        zIndex: 6,
        alignItems: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          color: BRAND_COLORS.mist,
          fontFamily: BRAND_FONT_FAMILY,
          fontSize: 22,
          letterSpacing: "0.24em",
          marginBottom: 30,
          opacity: labelReveal,
          transform: `translateY(${(1 - labelReveal) * 10}px)`,
        }}
      >
        {BRAND_CONTENT.topicLabel}
      </div>
      <h1 style={titleStyle}>{BRAND_CONTENT.title}</h1>
    </AbsoluteFill>
  );
};

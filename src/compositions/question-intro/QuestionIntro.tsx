import {AbsoluteFill, Easing, useCurrentFrame} from "remotion";
import {mapClamped} from "../../shared/animation/mapping";
import {Atmosphere} from "./components/Atmosphere";
import {QuestionField} from "./components/QuestionField";
import {TitleCard} from "./components/TitleCard";
import {INTRO_COLORS} from "./styles";
import {INTRO_TIMING} from "./timing";

export const QuestionIntro = () => {
  const frame = useCurrentFrame();
  const focusIn = mapClamped(
    frame,
    [INTRO_TIMING.openingPause, INTRO_TIMING.firstQuestionStart + 28],
    [0, 1],
    Easing.out(Easing.cubic),
  );
  const focusOut = mapClamped(
    frame,
    [INTRO_TIMING.convergenceStart - 38, INTRO_TIMING.blackoutStart],
    [1, 0],
    Easing.in(Easing.quad),
  );
  const blackout = mapClamped(
    frame,
    [INTRO_TIMING.blackoutStart, INTRO_TIMING.blackoutStart + 18],
    [0, 1],
    Easing.in(Easing.cubic),
  );
  const centralGlow = focusIn * focusOut * (1 - blackout);
  const focusX = 50 + Math.sin(frame * 0.012) * 1.6;
  const focusY = 48 + Math.cos(frame * 0.014) * 1.2;

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        backgroundColor: INTRO_COLORS.background,
        color: INTRO_COLORS.paper,
      }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at ${focusX}% ${focusY}%, rgba(207, 194, 166, ${0.08 * centralGlow}) 0%, rgba(105, 116, 146, ${0.045 * centralGlow}) 18%, transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.018) 0%, transparent 64%)`,
        }}
      />
      <Atmosphere frame={frame} />
      <AbsoluteFill
        style={{
          opacity: centralGlow * 0.35,
          background: `linear-gradient(90deg, transparent 22%, ${INTRO_COLORS.line} 50%, transparent 78%)`,
          height: 1,
          top: "50%",
          transform: `scaleX(${0.2 + centralGlow * 0.8})`,
          transformOrigin: "center",
          filter: "blur(1px)",
        }}
      />
      <QuestionField frame={frame} />
      <AbsoluteFill
        style={{
          zIndex: 4,
          pointerEvents: "none",
          backgroundColor: "#000",
          opacity: blackout,
        }}
      />
      <TitleCard frame={frame} />
      <AbsoluteFill
        style={{
          zIndex: 10,
          pointerEvents: "none",
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.55) 0%, transparent 16%, transparent 84%, rgba(0,0,0,0.55) 100%), linear-gradient(0deg, rgba(0,0,0,0.5) 0%, transparent 18%, transparent 82%, rgba(0,0,0,0.4) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

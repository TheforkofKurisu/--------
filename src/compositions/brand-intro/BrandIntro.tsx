import {AbsoluteFill, Easing, useCurrentFrame} from "remotion";
import {mapClamped} from "../../shared/animation/mapping";
import {BrandAnchor} from "./components/BrandAnchor";
import {BrandAtmosphere} from "./components/BrandAtmosphere";
import {BrandField} from "./components/BrandField";
import {BrandTitle} from "./components/BrandTitle";
import {BRAND_COLORS} from "./styles";
import {BRAND_INTRO_TIMING} from "./timing";

export const BrandIntro = () => {
  const frame = useCurrentFrame();
  const fieldOpacity = mapClamped(
    frame,
    [0, BRAND_INTRO_TIMING.fieldStart, BRAND_INTRO_TIMING.convergenceStart, BRAND_INTRO_TIMING.convergenceEnd],
    [0.45, 1, 1, 0],
    Easing.inOut(Easing.cubic),
  );
  const convergence = mapClamped(frame, [BRAND_INTRO_TIMING.convergenceStart, BRAND_INTRO_TIMING.convergenceEnd], [0, 1], Easing.inOut(Easing.cubic));
  const blackout = mapClamped(frame, [BRAND_INTRO_TIMING.convergenceStart + 14, BRAND_INTRO_TIMING.convergenceEnd + 10], [0, 0.9], Easing.in(Easing.cubic));
  const cameraZoom = mapClamped(frame, [BRAND_INTRO_TIMING.fieldStart, BRAND_INTRO_TIMING.convergenceStart], [1, 1.12], Easing.in(Easing.cubic));

  return (
    <AbsoluteFill style={{backgroundColor: BRAND_COLORS.background, color: BRAND_COLORS.paper, overflow: "hidden"}}>
      <BrandAtmosphere frame={frame} />
      <AbsoluteFill
        style={{
          opacity: fieldOpacity,
          transform: `scale(${cameraZoom})`,
          transformOrigin: "50% 50%",
          zIndex: 1,
        }}
      >
        <BrandField frame={frame} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          backgroundColor: "#000",
          opacity: blackout,
          pointerEvents: "none",
          zIndex: 4,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(219, 230, 255, ${0.035 * convergence}) 0%, transparent 32%)`,
          opacity: convergence,
          pointerEvents: "none",
          zIndex: 4,
        }}
      />
      <BrandAnchor frame={frame} />
      <BrandTitle frame={frame} />
      <AbsoluteFill
        style={{
          background: "linear-gradient(90deg, rgba(0,0,0,0.62), transparent 18%, transparent 82%, rgba(0,0,0,0.62)), linear-gradient(0deg, rgba(0,0,0,0.52), transparent 18%, transparent 82%, rgba(0,0,0,0.48))",
          pointerEvents: "none",
          zIndex: 10,
        }}
      />
    </AbsoluteFill>
  );
};

import type {CSSProperties} from "react";
import {AbsoluteFill} from "remotion";
import {INTRO_TIMING} from "../timing";
import {INTRO_COLORS} from "../styles";

type AtmosphereProps = {
  frame: number;
};

const DUST = Array.from({length: 30}, (_, index) => ({
  left: ((index * 47 + 13) % 97) + 1,
  top: ((index * 71 + 19) % 91) + 4,
  size: 1 + (index % 3),
  phase: (index * 17) % 90,
  drift: 4 + (index % 5),
}));

export const Atmosphere = ({frame}: AtmosphereProps) => {
  const ambientBreath = Math.sin(frame * 0.018) * 0.5 + 0.5;
  const hazeX = 50 + Math.sin(frame * 0.009) * 3.5;
  const hazeY = 47 + Math.cos(frame * 0.011) * 2.5;
  const fieldOpacity = frame < INTRO_TIMING.blackoutStart ? 1 : 0.2;

  return (
    <>
      <AbsoluteFill
        style={{
          opacity: fieldOpacity,
          background: `radial-gradient(circle at ${hazeX}% ${hazeY}%, ${INTRO_COLORS.warmGlow} 0%, rgba(86, 82, 72, 0.045) 18%, transparent 47%), radial-gradient(circle at 70% 68%, ${INTRO_COLORS.coolGlow} 0%, transparent 42%)`,
          transform: `scale(${1 + ambientBreath * 0.018})`,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.16 + ambientBreath * 0.08,
          backgroundImage:
            "linear-gradient(115deg, transparent 0%, rgba(255,255,255,0.028) 49%, transparent 51%)",
          backgroundSize: "58% 100%",
          mixBlendMode: "screen",
        }}
      />
      {DUST.map((particle) => {
        const local = (frame + particle.phase) % 180;
        const drift = (local / 180 - 0.5) * particle.drift;
        const opacity =
          (0.08 + ((particle.phase % 5) / 5) * 0.12) *
          (0.7 + Math.sin((frame + particle.phase) * 0.04) * 0.3);
        const style: CSSProperties = {
          position: "absolute",
          left: `${particle.left}%`,
          top: `calc(${particle.top}% + ${drift}px)`,
          width: particle.size,
          height: particle.size,
          borderRadius: "50%",
          backgroundColor: "rgba(241, 238, 227, 0.62)",
          opacity,
          filter: "blur(0.4px)",
        };
        return <span key={`dust-${particle.left}-${particle.top}`} style={style} />;
      })}
    </>
  );
};

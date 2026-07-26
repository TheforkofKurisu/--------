import type {CSSProperties} from "react";
import {AbsoluteFill, Easing} from "remotion";
import {mapClamped} from "../../../shared/animation/mapping";
import {BRAND_COLORS} from "../styles";
import {BRAND_INTRO_TIMING} from "../timing";

type BrandAtmosphereProps = {
  frame: number;
};

const RAYS = Array.from({length: 24}, (_, index) => ({
  angle: (index / 24) * Math.PI * 2 + (index % 3) * 0.07,
  speed: 0.007 + (index % 5) * 0.0014,
  phase: (index * 0.19) % 1,
}));

const SHARDS = Array.from({length: 28}, (_, index) => ({
  angle: (index / 28) * Math.PI * 2 + 0.18,
  phase: (index * 0.31) % 1,
  width: 12 + (index % 5) * 9,
  height: 1 + (index % 3),
  rotation: (index * 29) % 180,
}));

export const BrandAtmosphere = ({frame}: BrandAtmosphereProps) => {
  const awakening = mapClamped(frame, [0, BRAND_INTRO_TIMING.awakeningEnd], [0, 1], Easing.out(Easing.quad));
  const field = mapClamped(frame, [BRAND_INTRO_TIMING.fieldStart, BRAND_INTRO_TIMING.densityStart], [0, 1], Easing.out(Easing.cubic));
  const convergence = mapClamped(frame, [BRAND_INTRO_TIMING.convergenceStart, BRAND_INTRO_TIMING.convergenceEnd], [0, 1], Easing.inOut(Easing.cubic));
  const centerGlow = awakening * (0.25 + field * 0.55 + convergence * 0.25);
  const hazeX = 50 + Math.sin(frame * 0.012) * 2.2;
  const hazeY = 48 + Math.cos(frame * 0.015) * 1.8;

  return (
    <>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at ${hazeX}% ${hazeY}%, rgba(185, 196, 218, ${0.08 * centerGlow}) 0%, rgba(95, 112, 146, ${0.045 * centerGlow}) 20%, transparent 56%), radial-gradient(ellipse at 50% 50%, rgba(238, 230, 209, ${0.024 * centerGlow}) 0%, transparent 62%)`,
        }}
      />
      <AbsoluteFill style={{opacity: 0.7 * awakening, mixBlendMode: "screen"}}>
        <svg height="100%" viewBox="0 0 1920 1080" width="100%">
          <defs>
            <radialGradient id="brand-line-fade" cx="50%" cy="50%" r="56%">
              <stop offset="0%" stopColor="rgba(159, 184, 226, 0.12)" />
              <stop offset="72%" stopColor="rgba(159, 184, 226, 0.035)" />
              <stop offset="100%" stopColor="rgba(159, 184, 226, 0)" />
            </radialGradient>
          </defs>
          <rect fill="url(#brand-line-fade)" height="1080" width="1920" />
          {RAYS.map((ray, index) => {
            const depth = (frame * ray.speed + ray.phase) % 1;
            const length = 120 + depth * 1560;
            const startRadius = 42 + depth * 150;
            const x1 = 960 + Math.cos(ray.angle) * startRadius;
            const y1 = 540 + Math.sin(ray.angle) * startRadius * 0.68;
            const x2 = 960 + Math.cos(ray.angle) * length;
            const y2 = 540 + Math.sin(ray.angle) * length * 0.68;
            const opacity = (0.06 + depth * 0.16) * (1 - convergence * 0.85) * awakening;
            return (
              <line
                key={`ray-${index}`}
                opacity={opacity}
                stroke={index % 4 === 0 ? BRAND_COLORS.amber : BRAND_COLORS.line}
                strokeLinecap="round"
                strokeWidth={0.7 + depth * 1.5}
                x1={x1}
                x2={x2}
                y1={y1}
                y2={y2}
              />
            );
          })}
          {SHARDS.map((shard, index) => {
            const depth = (frame * (0.004 + (index % 4) * 0.001) + shard.phase) % 1;
            const radius = 170 + depth * 1280;
            const x = 960 + Math.cos(shard.angle) * radius;
            const y = 540 + Math.sin(shard.angle) * radius * 0.63;
            const opacity = (0.04 + (1 - depth) * 0.12) * (1 - convergence * 0.9) * awakening;
            const style: CSSProperties = {
              transform: `translate(${x}px, ${y}px) rotate(${shard.rotation + frame * 0.12}deg)`,
              transformOrigin: "center",
            };
            return (
              <rect
                key={`shard-${index}`}
                fill={index % 5 === 0 ? BRAND_COLORS.amber : BRAND_COLORS.mist}
                height={shard.height}
                opacity={opacity}
                style={style}
                width={shard.width}
                x={-shard.width / 2}
                y={-shard.height / 2}
              />
            );
          })}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: awakening * (0.1 + field * 0.12) * (1 - convergence),
          background: "linear-gradient(115deg, transparent 0%, rgba(255,255,255,0.035) 49%, transparent 51%)",
          backgroundSize: "54% 100%",
          mixBlendMode: "screen",
        }}
      />
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: "linear-gradient(90deg, rgba(0,0,0,0.72), transparent 16%, transparent 84%, rgba(0,0,0,0.72)), linear-gradient(0deg, rgba(0,0,0,0.55), transparent 20%, transparent 80%, rgba(0,0,0,0.55))",
        }}
      />
    </>
  );
};

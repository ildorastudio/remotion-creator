import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CreativeIntroProps } from "./schema";

const Particle: React.FC<{
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
}> = ({ x, y, size, color, delay }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame - delay,
    [0, 20, 100, 150],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const translateY = interpolate(frame, [0, 150], [0, -150]);

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        backgroundColor: color,
        borderRadius: "50%",
        opacity,
        transform: `translateY(${translateY}px)`,
        boxShadow: `0 0 15px ${color}`,
      }}
    />
  );
};

export const CreativeIntro: React.FC<CreativeIntroProps> = ({
  title,
  subtitle,
  theme,
}) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: {
      damping: 12,
    },
  });

  const subtitleSpring = spring({
    frame: frame - 20,
    fps,
    config: {
      damping: 12,
    },
  });

  const bgGradientOpacity = interpolate(frame, [0, 60], [0, 0.4], {
    extrapolateRight: "clamp",
  });

  const logoScale = spring({
    frame,
    fps,
    config: {
      mass: 2,
      stiffness: 100,
    },
  });

  // Deterministic "random" particles
  const particles = Array.from({ length: 50 }).map((_, i) => ({
    x: ((i * 137.5) % 100),
    y: ((i * 223.7) % 100),
    size: (i % 6) + 2,
    delay: (i % 60),
    color: i % 3 === 0 ? theme.primaryColor : i % 3 === 1 ? theme.secondaryColor : "#ffffff",
  }));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        fontFamily: "'Inter', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          width: "160%",
          height: "160%",
          left: "-30%",
          top: "-30%",
          background: `radial-gradient(circle at center, ${theme.primaryColor}44 0%, ${theme.secondaryColor}22 30%, transparent 70%)`,
          opacity: bgGradientOpacity,
        }}
      />

      {/* Particles Layer */}
      {particles.map((p, i) => (
        <Particle key={i} {...p} />
      ))}

      {/* Semi-transparent overlay (replaces backdropFilter for render determinism) */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.08)",
          pointerEvents: "none",
        }}
      />

      {/* Main Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          textAlign: "center",
          zIndex: 10,
        }}
      >
        {/* Animated Geometric Svg */}
        <div
          style={{
            transform: `scale(${logoScale}) rotate(${frame * 0.5}deg)`,
            marginBottom: 60,
            filter: `drop-shadow(0 0 20px ${theme.primaryColor}88)`,
          }}
        >
          <svg width="180" height="180" viewBox="0 0 200 200">
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: theme.primaryColor, stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: theme.secondaryColor, stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            {/* Outer Hexagon-ish shape */}
            <path
              d="M100 10 L180 50 L180 150 L100 190 L20 150 L20 50 Z"
              fill="none"
              stroke="url(#grad1)"
              strokeWidth="4"
              strokeDasharray="10, 5"
              opacity={0.6}
            />
            {/* Inner Triangle */}
            <path
              d="M100 40 L160 140 L40 140 Z"
              fill="none"
              stroke="url(#grad1)"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            {/* Spinning Core */}
            <rect
              x="85"
              y="85"
              width="30"
              height="30"
              fill="url(#grad1)"
              rx="4"
              style={{
                transformOrigin: "center",
                transform: `rotate(${frame * -1.2}deg)`,
              }}
            />
          </svg>
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: 140,
            fontWeight: 900,
            margin: 0,
            letterSpacing: "-0.05em",
            textTransform: "uppercase",
            background: `linear-gradient(135deg, ${theme.textColor} 30%, ${theme.primaryColor} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            transform: `scale(${titleSpring})`,
            opacity: titleSpring,
            lineHeight: 1,
            filter: `drop-shadow(0 10px 30px rgba(0,0,0,0.5))`,
          }}
        >
          {title}
        </h1>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 36,
            fontWeight: 300,
            marginTop: 30,
            color: theme.textColor,
            opacity: subtitleSpring,
            transform: `translateY(${interpolate(subtitleSpring, [0, 1], [40, 0])}px)`,
            maxWidth: 900,
            padding: "0 20px",
            letterSpacing: "0.2em",
            textTransform: "lowercase",
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Animated Scanline effect */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: `linear-gradient(to right, transparent, ${theme.secondaryColor}, transparent)`,
          opacity: 0.3,
          transform: `translateY(${interpolate(frame % 150, [0, 150], [0, height])}px)`,
        }}
      />

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          boxShadow: `inset 0 0 200px rgba(0,0,0,0.8)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

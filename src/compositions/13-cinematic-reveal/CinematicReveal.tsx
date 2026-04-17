import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { CinematicRevealProps } from "./schema";

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export const CinematicReveal: React.FC<CinematicRevealProps> = ({
  brandName,
  tagline,
  category,
  accentColor,
  backgroundColor,
  textColor,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const bgOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
  });

  // SVG corner brackets: stroke-dashoffset draw animation
  const CORNER = 80;
  const DASH_LEN = CORNER * 2;
  const M = 38;
  const cornerProgress = interpolate(frame, [10, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dashOffset = DASH_LEN * (1 - easeOut(cornerProgress));

  // Title: blur + letter-spacing contraction + opacity
  const titleP = interpolate(frame, [28, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleBlur = interpolate(easeOut(titleP), [0, 1], [40, 0]);
  const titleSpacing = interpolate(titleP, [0, 1], [0.5, 0]);
  const titleOpacity = interpolate(frame, [28, 60], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Category label: clip-path wipe left→right
  const catP = interpolate(frame, [68, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const catClipRight = interpolate(easeOut(catP), [0, 1], [100, 0]);

  // Divider line: scaleX from center
  const divP = interpolate(frame, [90, 138], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tagline: slide up + fade
  const tagP = interpolate(frame, [120, 168], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tagY = interpolate(easeOut(tagP), [0, 1], [50, 0]);

  // 3D card: rotateY 90→0 with perspective
  const cardP = interpolate(frame, [152, 212], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardRotY = interpolate(easeOut(cardP), [0, 1], [90, 0]);
  const cardOpacity = interpolate(frame, [152, 178], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Ambient glow pulse after settle
  const glowBase = interpolate(frame, [152, 215], [0, 0.5], {
    extrapolateRight: "clamp",
  });
  const glowOpacity =
    frame > 215 ? glowBase + Math.sin((frame - 215) * 0.07) * 0.12 : glowBase;

  const corners: [number, number][][] = [
    [
      [CORNER + M, M],
      [M, M],
      [M, CORNER + M],
    ],
    [
      [width - CORNER - M, M],
      [width - M, M],
      [width - M, CORNER + M],
    ],
    [
      [M, height - CORNER - M],
      [M, height - M],
      [CORNER + M, height - M],
    ],
    [
      [width - CORNER - M, height - M],
      [width - M, height - M],
      [width - M, height - CORNER - M],
    ],
  ];

  return (
    <AbsoluteFill
      style={{ backgroundColor, opacity: bgOpacity, overflow: "hidden" }}
    >
      {/* Subtle grid texture */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${accentColor}09 1px, transparent 1px), linear-gradient(90deg, ${accentColor}09 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* SVG corner brackets with stroke-dashoffset draw */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <defs>
          <filter id="cBrktGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {corners.map((pts, i) => (
          <polyline
            key={i}
            points={pts.map(([x, y]) => `${x},${y}`).join(" ")}
            fill="none"
            stroke={accentColor}
            strokeWidth="2.5"
            strokeLinecap="square"
            strokeDasharray={DASH_LEN}
            strokeDashoffset={dashOffset}
            filter="url(#cBrktGlow)"
          />
        ))}
      </svg>

      {/* Center content */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Category: clip-path wipe */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ clipPath: `inset(0 ${catClipRight}% 0 0)` }}>
            <span
              style={{
                color: accentColor,
                fontSize: 15,
                fontFamily: "monospace",
                letterSpacing: "0.42em",
                textTransform: "uppercase" as const,
                fontWeight: 600,
              }}
            >
              ◆&nbsp;{category}&nbsp;◆
            </span>
          </div>
        </div>

        {/* Brand name: blur-to-focus + letter-spacing */}
        <div
          style={{
            opacity: titleOpacity,
            filter: `blur(${titleBlur}px)`,
            letterSpacing: `${titleSpacing}em`,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 148,
              fontWeight: 900,
              color: textColor,
              fontFamily: "sans-serif",
              textTransform: "uppercase" as const,
              lineHeight: 1,
              textAlign: "center" as const,
            }}
          >
            {brandName}
          </h1>
        </div>

        {/* Divider: scaleX from center */}
        <div
          style={{
            width: 520,
            height: 1.5,
            backgroundColor: accentColor,
            transform: `scaleX(${divP})`,
            transformOrigin: "center",
            margin: "28px 0",
            boxShadow: `0 0 16px ${accentColor}80, 0 0 32px ${accentColor}40`,
          }}
        />

        {/* Tagline: slide up */}
        <div
          style={{
            opacity: tagP,
            transform: `translateY(${tagY}px)`,
            marginBottom: 72,
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 26,
              color: `${textColor}99`,
              fontFamily: "sans-serif",
              letterSpacing: "0.14em",
              fontWeight: 300,
              textAlign: "center" as const,
            }}
          >
            {tagline}
          </p>
        </div>

        {/* 3D perspective card: rotateY entrance */}
        <div style={{ perspective: "1400px" }}>
          <div
            style={{
              opacity: cardOpacity,
              transform: `rotateY(${cardRotY}deg)`,
              border: `1px solid ${accentColor}35`,
              background: `linear-gradient(135deg, ${accentColor}0d 0%, transparent 100%)`,
              padding: "22px 80px",
              display: "flex",
              gap: 90,
              alignItems: "center",
            }}
          >
            {[
              { value: "99.9%", label: "Uptime" },
              { value: "A+", label: "Rating" },
              { value: "2025", label: "Vision" },
            ].map(({ value, label }, i) => (
              <div key={i} style={{ textAlign: "center" as const }}>
                <div
                  style={{
                    fontSize: 40,
                    fontWeight: 700,
                    color: accentColor,
                    fontFamily: "sans-serif",
                    lineHeight: 1,
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: `${textColor}55`,
                    fontFamily: "sans-serif",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase" as const,
                    marginTop: 8,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </AbsoluteFill>

      {/* Ambient center glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 48%, ${accentColor}1c 0%, transparent 55%)`,
          opacity: glowOpacity,
          pointerEvents: "none",
        }}
      />

      {/* Radial vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.7) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

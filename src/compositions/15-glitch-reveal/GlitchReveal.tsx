import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { GlitchRevealProps } from "./schema";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&!?";

const scramble = (text: string, progress: number, seed: number): string =>
  text
    .split("")
    .map((char, i) => {
      const charP = (progress * text.length - i) / 2.5;
      if (charP >= 1) return char;
      if (charP <= 0) return "_";
      return CHARS[Math.abs(Math.floor(seed * 7 + i * 13)) % CHARS.length];
    })
    .join("");

export const GlitchReveal: React.FC<GlitchRevealProps> = ({
  title,
  subtitle,
  systemLabel,
  accentColor,
  backgroundColor,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Phase: scanlines reveal
  const scanlineOpacity = interpolate(frame, [10, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase: text scramble → final
  const scrambleP = interpolate(frame, [28, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleText = scrambleP < 1 ? scramble(title, scrambleP, frame) : title;
  const subText =
    scrambleP > 0.4
      ? scramble(
          subtitle,
          interpolate(scrambleP, [0.4, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          frame + 31
        )
      : "";

  // RGB split: red left, cyan right — offset peaks then resolves
  const splitX = interpolate(
    frame,
    [50, 85, 90, 135],
    [0, 14, 14, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const rgbOpacity = interpolate(frame, [50, 72], [0, 0.75], {
    extrapolateRight: "clamp",
  });

  // Horizontal glitch slices: active during glitch frames
  const isGlitching =
    frame > 42 && frame < 140 && frame % 11 < 5;
  const gY1 = ((frame * 7) % 65) + 8;
  const gH1 = ((frame * 3) % 18) + 6;
  const gOX1 = ((frame * 17) % 44) - 22;
  const gY2 = ((frame * 11) % 55) + 32;
  const gH2 = ((frame * 5) % 12) + 4;
  const gOX2 = ((frame * 23) % 36) - 18;

  // Neon glow builds up after scramble resolves
  const neonStrength = interpolate(frame, [80, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const neonPulse =
    frame > 130
      ? neonStrength + Math.sin((frame - 130) * 0.1) * 0.08
      : neonStrength;
  const shadow = `0 0 ${8 * neonPulse}px ${accentColor}, 0 0 ${20 * neonPulse}px ${accentColor}, 0 0 ${45 * neonPulse}px ${accentColor}88`;

  // System label badge
  const badgeP = interpolate(frame, [140, 170], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Residual glitch flash after settle
  const flashOpacity =
    frame > 145 && frame % 19 < 2
      ? interpolate(frame % 19, [0, 1, 2], [0, 0.15, 0])
      : 0;

  const titleFontSize = Math.min(120, (width / title.length) * 1.25);

  return (
    <AbsoluteFill style={{ backgroundColor, overflow: "hidden" }}>
      {/* Scanline overlay */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0px, transparent 3px, rgba(0,255,65,0.04) 3px, rgba(0,255,65,0.04) 4px)",
          opacity: scanlineOpacity,
          pointerEvents: "none",
        }}
      />

      {/* RGB split — red channel left */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateX(${-splitX}px)`,
          opacity: rgbOpacity,
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontSize: titleFontSize,
            fontWeight: 900,
            fontFamily: "monospace",
            textTransform: "uppercase" as const,
            color: "rgba(255,0,80,0.9)",
            letterSpacing: "0.06em",
            whiteSpace: "nowrap" as const,
          }}
        >
          {title}
        </span>
      </AbsoluteFill>

      {/* RGB split — cyan channel right */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateX(${splitX}px)`,
          opacity: rgbOpacity,
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontSize: titleFontSize,
            fontWeight: 900,
            fontFamily: "monospace",
            textTransform: "uppercase" as const,
            color: "rgba(0,255,220,0.9)",
            letterSpacing: "0.06em",
            whiteSpace: "nowrap" as const,
          }}
        >
          {title}
        </span>
      </AbsoluteFill>

      {/* Main content */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Main title — scramble effect */}
        <div style={{ position: "relative" as const }}>
          <span
            style={{
              fontSize: titleFontSize,
              fontWeight: 900,
              fontFamily: "monospace",
              textTransform: "uppercase" as const,
              color: accentColor,
              letterSpacing: "0.06em",
              textShadow: shadow,
              whiteSpace: "nowrap" as const,
              display: "block",
            }}
          >
            {titleText}
          </span>

          {/* Glitch slice 1 */}
          {isGlitching && (
            <span
              style={{
                position: "absolute" as const,
                top: 0,
                left: 0,
                fontSize: titleFontSize,
                fontWeight: 900,
                fontFamily: "monospace",
                textTransform: "uppercase" as const,
                color: accentColor,
                letterSpacing: "0.06em",
                whiteSpace: "nowrap" as const,
                transform: `translateX(${gOX1}px)`,
                clipPath: `polygon(0 ${gY1}%, 100% ${gY1}%, 100% ${gY1 + gH1}%, 0 ${gY1 + gH1}%)`,
              }}
            >
              {title}
            </span>
          )}

          {/* Glitch slice 2 */}
          {isGlitching && (
            <span
              style={{
                position: "absolute" as const,
                top: 0,
                left: 0,
                fontSize: titleFontSize,
                fontWeight: 900,
                fontFamily: "monospace",
                textTransform: "uppercase" as const,
                color: accentColor,
                letterSpacing: "0.06em",
                whiteSpace: "nowrap" as const,
                transform: `translateX(${gOX2}px)`,
                clipPath: `polygon(0 ${gY2}%, 100% ${gY2}%, 100% ${gY2 + gH2}%, 0 ${gY2 + gH2}%)`,
              }}
            >
              {title}
            </span>
          )}
        </div>

        {/* Subtitle scramble */}
        <div
          style={{
            marginTop: 28,
            opacity: scrambleP > 0.4 ? 1 : 0,
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontFamily: "monospace",
              color: `${accentColor}bb`,
              letterSpacing: "0.15em",
              textShadow: `0 0 10px ${accentColor}88`,
            }}
          >
            {subText}
          </span>
        </div>

        {/* Animated divider */}
        <div
          style={{
            width: interpolate(neonStrength, [0, 1], [0, 480]),
            height: 1,
            backgroundColor: accentColor,
            margin: "32px 0",
            boxShadow: `0 0 10px ${accentColor}`,
            opacity: neonStrength,
          }}
        />

        {/* System label badge */}
        <div
          style={{
            opacity: badgeP,
            transform: `scaleX(${interpolate(badgeP, [0, 1], [0.6, 1])})`,
            border: `1px solid ${accentColor}`,
            padding: "8px 32px",
            boxShadow: `0 0 18px ${accentColor}50, inset 0 0 18px ${accentColor}18`,
          }}
        >
          <span
            style={{
              fontSize: 18,
              fontFamily: "monospace",
              color: accentColor,
              letterSpacing: "0.38em",
              textTransform: "uppercase" as const,
              textShadow: shadow,
            }}
          >
            {systemLabel}
          </span>
        </div>
      </AbsoluteFill>

      {/* Residual glitch flash */}
      <AbsoluteFill
        style={{
          backgroundColor: accentColor,
          opacity: flashOpacity,
          pointerEvents: "none",
        }}
      />

      {/* Corner decorations (static lines) */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
        opacity={scanlineOpacity * 0.4}
      >
        <line x1="0" y1="0" x2={width * 0.15} y2="0" stroke={accentColor} strokeWidth="1" />
        <line x1="0" y1="0" x2="0" y2={height * 0.08} stroke={accentColor} strokeWidth="1" />
        <line x1={width} y1={height} x2={width * 0.85} y2={height} stroke={accentColor} strokeWidth="1" />
        <line x1={width} y1={height} x2={width} y2={height * 0.92} stroke={accentColor} strokeWidth="1" />
        <text x={32} y={height - 28} fill={accentColor} fontSize="12" fontFamily="monospace" opacity="0.5">
          {`SYS::${frame.toString().padStart(4, "0")}`}
        </text>
      </svg>
    </AbsoluteFill>
  );
};

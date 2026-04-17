import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { KineticTypeProps } from "./schema";

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// Flash white between word transitions
const flashAt = (frame: number, at: number): number =>
  interpolate(frame, [at, at + 3, at + 10], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const KineticType: React.FC<KineticTypeProps> = ({
  words,
  tagline,
  textColor,
  backgroundColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Timing anchors
  const W0_START = 5;
  const W0_END = 60;
  const FLASH1 = 58;
  const W1_START = 65;
  const W1_END = 122;
  const FLASH2 = 120;
  const W2_START = 127;
  const W2_END = 180;
  const FLASH3 = 178;
  const FINAL_START = 185;

  // ── Word 0: clip-path wipe left → right ──
  const w0Active = frame >= W0_START && frame < W0_END + 5;
  const w0P = interpolate(frame, [W0_START, W0_START + 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const w0Clip = interpolate(easeInOut(w0P), [0, 1], [100, 0]);
  const w0Opacity = interpolate(frame, [W0_END - 6, W0_END + 3], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Word 1: 3D rotateX flip (perspective) ──
  const w1Active = frame >= W1_START && frame < W1_END + 5;
  const w1P = interpolate(frame, [W1_START, W1_START + 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const w1RotX = interpolate(easeOut(w1P), [0, 1], [90, 0]);
  const w1Opacity = interpolate(frame, [W1_END - 6, W1_END + 3], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) * interpolate(frame, [W1_START, W1_START + 12], [0, 1], {
    extrapolateRight: "clamp",
  });

  // ── Word 2: scale from large + hue-rotate gradient sweep ──
  const w2Active = frame >= W2_START && frame < W2_END + 5;
  const w2P = interpolate(frame, [W2_START, W2_START + 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const w2Scale = interpolate(easeOut(w2P), [0, 1], [2.6, 1]);
  const w2Opacity = interpolate(frame, [W2_END - 6, W2_END + 3], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) * interpolate(frame, [W2_START, W2_START + 10], [0, 1], {
    extrapolateRight: "clamp",
  });
  // Gradient hue sweep while word is on screen
  const hueRotate = interpolate(frame, [W2_START, W2_END], [0, 200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Final composite ──
  const finalP = interpolate(frame, [FINAL_START, FINAL_START + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const taglineP = interpolate(frame, [FINAL_START + 10, FINAL_START + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Flash composite
  const flash =
    flashAt(frame, FLASH1) +
    flashAt(frame, FLASH2) +
    flashAt(frame, FLASH3);
  const flashOpacity = Math.min(1, flash);

  const wordFontSize = Math.min(220, width / (words[0].length * 0.55));

  return (
    <AbsoluteFill style={{ backgroundColor, overflow: "hidden" }}>
      {/* ── Word 0: clip-path wipe ── */}
      {w0Active && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: w0Opacity,
          }}
        >
          <div style={{ clipPath: `inset(0 ${w0Clip}% 0 0)` }}>
            <span
              style={{
                fontSize: wordFontSize,
                fontWeight: 900,
                fontFamily: "sans-serif",
                textTransform: "uppercase" as const,
                color: textColor,
                lineHeight: 1,
                display: "block",
                letterSpacing: "-0.03em",
              }}
            >
              {words[0]}
            </span>
          </div>
          {/* Accent underline that extends with the reveal */}
          <div
            style={{
              position: "absolute",
              bottom: height * 0.28,
              left: 0,
              width: `${100 - w0Clip}%`,
              height: 6,
              backgroundColor: accentColor,
              boxShadow: `0 0 20px ${accentColor}`,
            }}
          />
        </AbsoluteFill>
      )}

      {/* ── Word 1: 3D rotateX flip ── */}
      {w1Active && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: "1200px",
            opacity: w1Opacity,
          }}
        >
          <div style={{ transform: `rotateX(${w1RotX}deg)` }}>
            <span
              style={{
                fontSize: wordFontSize,
                fontWeight: 900,
                fontFamily: "sans-serif",
                textTransform: "uppercase" as const,
                color: accentColor,
                lineHeight: 1,
                display: "block",
                letterSpacing: "-0.03em",
              }}
            >
              {words[1]}
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* ── Word 2: scale-from-large + hue-rotate gradient ── */}
      {w2Active && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: w2Opacity,
          }}
        >
          <div style={{ transform: `scale(${w2Scale})` }}>
            <span
              style={{
                fontSize: wordFontSize,
                fontWeight: 900,
                fontFamily: "sans-serif",
                textTransform: "uppercase" as const,
                lineHeight: 1,
                display: "block",
                letterSpacing: "-0.03em",
                background: `linear-gradient(135deg, ${accentColor}, #ff006e, #8338ec, #3a86ff, ${accentColor})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "300% 100%",
                filter: `hue-rotate(${hueRotate}deg)`,
              }}
            >
              {words[2]}
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* ── Final composite ── */}
      {frame >= FINAL_START && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: finalP,
          }}
        >
          {/* All 3 words stacked small */}
          {words.map((word, i) => {
            const staggerP = interpolate(
              frame,
              [FINAL_START + i * 8, FINAL_START + i * 8 + 20],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const dirs = [-1, 0, 1];
            return (
              <div
                key={i}
                style={{
                  opacity: staggerP * 0.28,
                  transform: `translateX(${interpolate(easeOut(staggerP), [0, 1], [dirs[i] * 120, 0])}px)`,
                }}
              >
                <span
                  style={{
                    fontSize: wordFontSize * 0.28,
                    fontWeight: 900,
                    fontFamily: "sans-serif",
                    textTransform: "uppercase" as const,
                    color: textColor,
                    letterSpacing: "0.15em",
                  }}
                >
                  {word}
                </span>
              </div>
            );
          })}

          {/* Tagline */}
          <div
            style={{
              marginTop: 40,
              opacity: easeOut(taglineP),
              transform: `translateY(${interpolate(easeOut(taglineP), [0, 1], [30, 0])}px)`,
              letterSpacing: interpolate(taglineP, [0, 1], [0.4, 0.08]),
            }}
          >
            <span
              style={{
                fontSize: 48,
                fontWeight: 300,
                fontFamily: "sans-serif",
                color: textColor,
              }}
            >
              {tagline}
            </span>
          </div>

          {/* Accent divider */}
          <div
            style={{
              marginTop: 32,
              width: interpolate(taglineP, [0, 1], [0, 360]),
              height: 2,
              backgroundColor: accentColor,
              boxShadow: `0 0 12px ${accentColor}`,
            }}
          />
        </AbsoluteFill>
      )}

      {/* Flash transitions between words */}
      <AbsoluteFill
        style={{
          backgroundColor: textColor,
          opacity: flashOpacity,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

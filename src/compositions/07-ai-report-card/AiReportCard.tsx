import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AiReportCardProps } from "./schema";

function formatNumber(value: number, key: string): string {
  if (key === "tokensUsed") {
    const millions = value / 1_000_000;
    return `${millions.toFixed(1)}M`;
  }
  if (value >= 1000) {
    return value.toLocaleString("en-US");
  }
  return String(value);
}

const StatCard: React.FC<{
  label: string;
  rawValue: number;
  statKey: string;
  delay: number;
  primaryColor: string;
  accentColor: string;
  textColor: string;
  backgroundColor: string;
}> = ({ label, rawValue, statKey, delay, primaryColor, accentColor, textColor, backgroundColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const revealSpring = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const countProgress = interpolate(
    frame,
    [60 + delay * 0.5, 150 + delay * 0.5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const animatedValue = Math.round(rawValue * countProgress);
  const displayValue = formatNumber(animatedValue, statKey);

  const cardOpacity = interpolate(revealSpring, [0, 1], [0, 1]);
  const cardScale = interpolate(revealSpring, [0, 1], [0.7, 1]);
  const cardY = interpolate(revealSpring, [0, 1], [60, 0]);

  return (
    <div
      style={{
        flex: 1,
        background: `linear-gradient(135deg, ${backgroundColor}ee 0%, ${primaryColor}22 100%)`,
        border: `1px solid ${primaryColor}55`,
        borderRadius: 24,
        padding: "48px 40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: cardOpacity,
        transform: `scale(${cardScale}) translateY(${cardY}px)`,
        boxShadow: `0 0 40px ${primaryColor}33, inset 0 1px 0 ${accentColor}22`,
        minHeight: 200,
      }}
    >
      <div
        style={{
          fontSize: 72,
          fontWeight: 800,
          color: textColor,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          background: `linear-gradient(135deg, ${textColor} 40%, ${accentColor} 100%)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontVariantNumeric: "tabular-nums",
          minWidth: 180,
          textAlign: "center",
        }}
      >
        {displayValue}
      </div>
      <div
        style={{
          fontSize: 24,
          fontWeight: 400,
          color: `${textColor}99`,
          marginTop: 16,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          textAlign: "center",
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const AiReportCard: React.FC<AiReportCardProps> = ({
  userName,
  modelUsed,
  stats,
  topCategory,
  theme,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const titleY = interpolate(titleSpring, [0, 1], [80, 0]);
  const titleOpacity = interpolate(titleSpring, [0, 1], [0, 1]);

  const badgeOpacity = interpolate(frame, [130, 155], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgeScale = interpolate(frame, [130, 155], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const glowPulse = interpolate(
    Math.sin(frame * 0.06),
    [-1, 1],
    [0.3, 0.6]
  );

  const statEntries = [
    { key: "conversations", label: "Conversations", value: stats.conversations, delay: 30 },
    { key: "tokensUsed", label: "Tokens Used", value: stats.tokensUsed, delay: 50 },
    { key: "tasksCompleted", label: "Tasks Completed", value: stats.tasksCompleted, delay: 70 },
    { key: "hoursAssisted", label: "Hours Assisted", value: stats.hoursAssisted, delay: 90 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        overflow: "hidden",
        opacity: bgOpacity,
      }}
    >
      {/* Background radial glow */}
      <div
        style={{
          position: "absolute",
          width: "120%",
          height: "120%",
          left: "-10%",
          top: "-10%",
          background: `radial-gradient(ellipse at 30% 40%, ${theme.primaryColor}${Math.round(glowPulse * 255).toString(16).padStart(2, "0")} 0%, transparent 55%), radial-gradient(ellipse at 70% 60%, ${theme.accentColor}28 0%, transparent 50%)`,
          pointerEvents: "none",
        }}
      />

      {/* Subtle grid lines */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundImage: `linear-gradient(${theme.primaryColor}0a 1px, transparent 1px), linear-gradient(90deg, ${theme.primaryColor}0a 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          pointerEvents: "none",
        }}
      />

      {/* Main layout */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          padding: "64px 96px",
          boxSizing: "border-box",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 56,
          }}
        >
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: theme.accentColor,
              marginBottom: 12,
            }}
          >
            {modelUsed} — Year in Review
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: 96,
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              background: `linear-gradient(135deg, ${theme.textColor} 0%, ${theme.primaryColor} 60%, ${theme.accentColor} 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {userName}'s AI Report Card
          </h1>
        </div>

        {/* Stats grid — 2x2 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 28,
            flex: 1,
          }}
        >
          <div style={{ display: "flex", gap: 28 }}>
            {statEntries.slice(0, 2).map((s) => (
              <StatCard
                key={s.key}
                label={s.label}
                rawValue={s.value}
                statKey={s.key}
                delay={s.delay}
                primaryColor={theme.primaryColor}
                accentColor={theme.accentColor}
                textColor={theme.textColor}
                backgroundColor={theme.backgroundColor}
              />
            ))}
          </div>
          <div style={{ display: "flex", gap: 28 }}>
            {statEntries.slice(2, 4).map((s) => (
              <StatCard
                key={s.key}
                label={s.label}
                rawValue={s.value}
                statKey={s.key}
                delay={s.delay}
                primaryColor={theme.primaryColor}
                accentColor={theme.accentColor}
                textColor={theme.textColor}
                backgroundColor={theme.backgroundColor}
              />
            ))}
          </div>
        </div>

        {/* Top Category badge */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 44,
            opacity: badgeOpacity,
            transform: `scale(${badgeScale})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              background: `linear-gradient(135deg, ${theme.primaryColor}33 0%, ${theme.accentColor}22 100%)`,
              border: `1px solid ${theme.accentColor}66`,
              borderRadius: 60,
              padding: "18px 48px",
              boxShadow: `0 0 32px ${theme.accentColor}44`,
            }}
          >
            <span
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: `${theme.textColor}88`,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Top Category
            </span>
            <div
              style={{
                width: 1,
                height: 28,
                background: `${theme.accentColor}55`,
              }}
            />
            <span
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: theme.accentColor,
                letterSpacing: "0.04em",
              }}
            >
              {topCategory}
            </span>
          </div>
        </div>
      </div>

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          boxShadow: "inset 0 0 180px rgba(0,0,0,0.7)",
          pointerEvents: "none",
          zIndex: 5,
        }}
      />
    </AbsoluteFill>
  );
};

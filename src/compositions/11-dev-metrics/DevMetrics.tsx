import React, { useState, useEffect } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  delayRender,
  continueRender,
} from "remotion";
import { DevMetricsProps } from "./schema";

// --------------------------------------------------------------------------
// Contribution grid — deterministic "pseudo-random" intensities
// --------------------------------------------------------------------------
const GRID_CELLS = Array.from({ length: 84 }, (_, i) => ({
  intensity: ((i * 37 + i * i * 7) % 5) as 0 | 1 | 2 | 3 | 4,
}));

const INTENSITY_COLORS: Record<number, string> = {
  0: "#161b22",
  1: "#0e4429",
  2: "#006d32",
  3: "#26a641",
  4: "#39d353",
};

// --------------------------------------------------------------------------
// Sub-components
// --------------------------------------------------------------------------

const Avatar: React.FC<{
  initials: string;
  primaryColor: string;
  textColor: string;
  springValue: number;
}> = ({ initials, primaryColor, textColor, springValue }) => {
  const scale = interpolate(springValue, [0, 1], [0.4, 1]);
  const opacity = interpolate(springValue, [0, 1], [0, 1]);

  return (
    <div
      style={{
        width: 96,
        height: 96,
        borderRadius: "50%",
        background: `linear-gradient(135deg, ${primaryColor} 0%, ${primaryColor}88 100%)`,
        border: `3px solid ${primaryColor}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 36,
        fontWeight: 700,
        color: textColor,
        flexShrink: 0,
        opacity,
        transform: `scale(${scale})`,
        boxShadow: `0 0 24px ${primaryColor}66`,
      }}
    >
      {initials}
    </div>
  );
};

const StatCard: React.FC<{
  label: string;
  value: number | string;
  icon: string;
  delay: number;
  cardColor: string;
  primaryColor: string;
  textColor: string;
  mutedColor: string;
}> = ({ label, value, icon, delay, cardColor, primaryColor, textColor, mutedColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  const opacity = interpolate(cardSpring, [0, 1], [0, 1]);
  const translateY = interpolate(cardSpring, [0, 1], [50, 0]);
  const scale = interpolate(cardSpring, [0, 1], [0.85, 1]);

  return (
    <div
      style={{
        flex: 1,
        background: cardColor,
        border: `1px solid ${primaryColor}33`,
        borderRadius: 12,
        padding: "32px 28px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        boxShadow: `0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 ${primaryColor}22`,
      }}
    >
      <div style={{ fontSize: 32 }}>{icon}</div>
      <div
        style={{
          fontSize: 52,
          fontWeight: 800,
          color: textColor,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {typeof value === "number" ? value.toLocaleString("en-US") : value}
      </div>
      <div
        style={{
          fontSize: 18,
          fontWeight: 500,
          color: mutedColor,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          textAlign: "center",
        }}
      >
        {label}
      </div>
    </div>
  );
};

const ContributionGrid: React.FC<{
  primaryColor: string;
  frame: number;
}> = ({ primaryColor: _primaryColor, frame }) => {
  const COLS = 12;
  const ROWS = 7;
  const CELL = 26;
  const GAP = 5;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${COLS}, ${CELL}px)`,
        gridTemplateRows: `repeat(${ROWS}, ${CELL}px)`,
        gap: GAP,
      }}
    >
      {GRID_CELLS.map((cell, i) => {
        // Wave reveal: cells fade in from left to right, top to bottom
        const col = Math.floor(i / ROWS);
        const waveDelay = 90 + col * 8 + (i % ROWS) * 2;
        const cellOpacity = interpolate(
          frame,
          [waveDelay, waveDelay + 20],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        return (
          <div
            key={i}
            style={{
              width: CELL,
              height: CELL,
              borderRadius: 4,
              backgroundColor: INTENSITY_COLORS[cell.intensity],
              opacity: cellOpacity,
              border: "1px solid rgba(255,255,255,0.04)",
            }}
          />
        );
      })}
    </div>
  );
};

const LanguageBar: React.FC<{
  languages: DevMetricsProps["languages"];
  frame: number;
  primaryColor: string;
  cardColor: string;
  textColor: string;
  mutedColor: string;
}> = ({ languages, frame, cardColor, textColor, mutedColor }) => {
  // Animate the width of each segment from 0 to its actual percentage
  const barProgress = interpolate(frame, [60, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const labelOpacity = interpolate(frame, [100, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        background: cardColor,
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 12,
        padding: "28px 32px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      {/* Section label */}
      <div
        style={{
          fontSize: 16,
          fontWeight: 600,
          color: mutedColor,
          textTransform: "uppercase",
          letterSpacing: "0.12em",
        }}
      >
        Languages
      </div>

      {/* Segmented bar */}
      <div
        style={{
          display: "flex",
          height: 16,
          borderRadius: 8,
          overflow: "hidden",
          gap: 2,
        }}
      >
        {languages.map((lang) => (
          <div
            key={lang.name}
            style={{
              width: `${lang.percentage * barProgress}%`,
              backgroundColor: lang.color,
              transition: "width 0.1s",
              borderRadius: 4,
            }}
          />
        ))}
      </div>

      {/* Language legend */}
      <div
        style={{
          display: "flex",
          gap: 28,
          flexWrap: "wrap",
          opacity: labelOpacity,
        }}
      >
        {languages.map((lang) => (
          <div
            key={lang.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: lang.color,
                flexShrink: 0,
              }}
            />
            <span style={{ fontSize: 18, color: textColor, fontWeight: 500 }}>
              {lang.name}
            </span>
            <span style={{ fontSize: 16, color: mutedColor }}>
              {lang.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// Main component
// --------------------------------------------------------------------------

export const DevMetrics: React.FC<DevMetricsProps> = (props) => {
  const { developerName, username, avatarInitials, year, languages, theme } = props;

  // ---- delayRender / continueRender demonstration ----
  const [handle] = useState(() => delayRender("Loading developer metrics..."));
  const [resolvedMetrics, setResolvedMetrics] = useState<typeof props.metrics | null>(null);

  useEffect(() => {
    // Simulate fetching data from a GitHub API
    const timer = setTimeout(() => {
      setResolvedMetrics(props.metrics); // In real usage: fetch from API
      continueRender(handle);
    }, 100); // 100 ms simulated delay
    return () => clearTimeout(timer);
  }, [handle, props.metrics]);

  // While data is "loading", render nothing (Remotion will wait)
  if (!resolvedMetrics) return null;

  // ---- Animation values ----
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background fade-in
  const bgOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Header spring
  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  const headerY = interpolate(headerSpring, [0, 1], [60, 0]);
  const headerOpacity = interpolate(headerSpring, [0, 1], [0, 1]);

  // Streak badge pulse glow
  const glowPulse = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.4, 0.8]);

  // Format linesAdded
  const linesDisplay =
    resolvedMetrics.linesAdded >= 1000
      ? `${(resolvedMetrics.linesAdded / 1000).toFixed(1)}k`
      : String(resolvedMetrics.linesAdded);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.backgroundColor,
        fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
        color: theme.textColor,
        overflow: "hidden",
        opacity: bgOpacity,
      }}
    >
      {/* Subtle dot-grid background texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${theme.mutedColor}22 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
          pointerEvents: "none",
        }}
      />

      {/* Top-right ambient glow */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          right: -100,
          top: -100,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.primaryColor}${Math.round(glowPulse * 80).toString(16).padStart(2, "0")} 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Main layout */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          padding: "52px 80px",
          boxSizing: "border-box",
          position: "relative",
          zIndex: 10,
          gap: 36,
        }}
      >
        {/* ---- Header ---- */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            opacity: headerOpacity,
            transform: `translateY(${headerY}px)`,
          }}
        >
          <Avatar
            initials={avatarInitials}
            primaryColor={theme.primaryColor}
            textColor={theme.textColor}
            springValue={headerSpring}
          />

          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 48,
                fontWeight: 800,
                color: theme.textColor,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              {developerName}
            </div>
            <div
              style={{
                fontSize: 22,
                color: theme.mutedColor,
                marginTop: 4,
                fontWeight: 400,
              }}
            >
              @{username}
            </div>
          </div>

          {/* Year badge */}
          <div
            style={{
              background: theme.cardColor,
              border: `1px solid ${theme.primaryColor}55`,
              borderRadius: 10,
              padding: "12px 28px",
              fontSize: 28,
              fontWeight: 700,
              color: theme.primaryColor,
              letterSpacing: "0.04em",
              boxShadow: `0 0 20px ${theme.primaryColor}33`,
            }}
          >
            {year}
          </div>

          {/* Streak badge */}
          <div
            style={{
              background: `linear-gradient(135deg, ${theme.primaryColor}33 0%, ${theme.primaryColor}11 100%)`,
              border: `1px solid ${theme.primaryColor}66`,
              borderRadius: 10,
              padding: "12px 28px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              boxShadow: `0 0 28px ${theme.primaryColor}${Math.round(glowPulse * 150).toString(16).padStart(2, "0")}`,
            }}
          >
            <div
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: theme.primaryColor,
                lineHeight: 1,
              }}
            >
              {resolvedMetrics.streak}🔥
            </div>
            <div
              style={{
                fontSize: 14,
                color: theme.mutedColor,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginTop: 4,
              }}
            >
              Day Streak
            </div>
          </div>
        </div>

        {/* ---- Stat Cards Row ---- */}
        <div style={{ display: "flex", gap: 20 }}>
          <StatCard
            label="Commits"
            value={resolvedMetrics.commits}
            icon="⚡"
            delay={30}
            cardColor={theme.cardColor}
            primaryColor={theme.primaryColor}
            textColor={theme.textColor}
            mutedColor={theme.mutedColor}
          />
          <StatCard
            label="Pull Requests"
            value={resolvedMetrics.pullRequests}
            icon="🔀"
            delay={50}
            cardColor={theme.cardColor}
            primaryColor={theme.primaryColor}
            textColor={theme.textColor}
            mutedColor={theme.mutedColor}
          />
          <StatCard
            label="Reviews"
            value={resolvedMetrics.reviews}
            icon="👁"
            delay={70}
            cardColor={theme.cardColor}
            primaryColor={theme.primaryColor}
            textColor={theme.textColor}
            mutedColor={theme.mutedColor}
          />
          <StatCard
            label="Lines Added"
            value={linesDisplay}
            icon="📈"
            delay={90}
            cardColor={theme.cardColor}
            primaryColor={theme.primaryColor}
            textColor={theme.textColor}
            mutedColor={theme.mutedColor}
          />
        </div>

        {/* ---- Language Bar ---- */}
        <LanguageBar
          languages={languages}
          frame={frame}
          primaryColor={theme.primaryColor}
          cardColor={theme.cardColor}
          textColor={theme.textColor}
          mutedColor={theme.mutedColor}
        />

        {/* ---- Contribution Grid ---- */}
        <div
          style={{
            background: theme.cardColor,
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 12,
            padding: "28px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: theme.mutedColor,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
            }}
          >
            Contribution Activity
          </div>
          <ContributionGrid primaryColor={theme.primaryColor} frame={frame} />
        </div>

        {/* ---- Footer ---- */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            opacity: interpolate(frame, [180, 210], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              fontSize: 16,
              color: theme.mutedColor,
              fontStyle: "italic",
              letterSpacing: "0.04em",
            }}
          >
            Data fetched via delayRender / continueRender
          </div>
        </div>
      </div>

      {/* Inner shadow vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          boxShadow: "inset 0 0 140px rgba(0,0,0,0.6)",
          pointerEvents: "none",
          zIndex: 5,
        }}
      />
    </AbsoluteFill>
  );
};

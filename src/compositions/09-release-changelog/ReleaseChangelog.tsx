import React from "react";
import {
  AbsoluteFill,
  Sequence,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ReleaseChangelogProps } from "./schema";

type FeatureType = "feature" | "fix" | "improvement" | "breaking";

const FEATURE_TYPE_COLORS: Record<FeatureType, string> = {
  feature: "#3b82f6",
  fix: "#22c55e",
  improvement: "#f59e0b",
  breaking: "#ef4444",
};

const FEATURE_TYPE_LABELS: Record<FeatureType, string> = {
  feature: "New Feature",
  fix: "Bug Fix",
  improvement: "Improvement",
  breaking: "Breaking Change",
};

interface Theme {
  backgroundColor: string;
  primaryColor: string;
  textColor: string;
  mutedColor: string;
}

interface Feature {
  type: FeatureType;
  title: string;
  description: string;
  tag: string;
}

const IntroSlide: React.FC<{
  product: string;
  version: string;
  releaseDate: string;
  tagline: string;
  theme: Theme;
}> = ({ product, version, releaseDate, tagline, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const versionProgress = spring({
    frame: frame - 8,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const taglineProgress = spring({
    frame: frame - 18,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const dateProgress = spring({
    frame: frame - 28,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const dividerScale = interpolate(frame, [10, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bgGlowOpacity = interpolate(frame, [0, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.backgroundColor,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          width: "80%",
          height: "80%",
          top: "10%",
          left: "10%",
          background: `radial-gradient(ellipse at center, ${theme.primaryColor}18 0%, transparent 70%)`,
          opacity: bgGlowOpacity,
          pointerEvents: "none",
        }}
      />

      {/* Grid lines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${theme.mutedColor}10 1px, transparent 1px), linear-gradient(90deg, ${theme.mutedColor}10 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          opacity: 0.6,
          pointerEvents: "none",
        }}
      />

      {/* Main content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          zIndex: 10,
          padding: "0 120px",
        }}
      >
        {/* Version badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: `${theme.primaryColor}22`,
            border: `1px solid ${theme.primaryColor}55`,
            borderRadius: 100,
            padding: "10px 28px",
            marginBottom: 48,
            opacity: versionProgress,
            transform: `scale(${versionProgress})`,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: theme.primaryColor,
              boxShadow: `0 0 10px ${theme.primaryColor}`,
            }}
          />
          <span
            style={{
              color: theme.primaryColor,
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "0.1em",
            }}
          >
            {version}
          </span>
        </div>

        {/* Product name */}
        <h1
          style={{
            fontSize: 160,
            fontWeight: 900,
            margin: 0,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: theme.textColor,
            opacity: titleProgress,
            transform: `translateY(${interpolate(titleProgress, [0, 1], [60, 0])}px)`,
            textShadow: `0 0 80px ${theme.primaryColor}44`,
          }}
        >
          {product}
        </h1>

        {/* Animated divider */}
        <div
          style={{
            width: 120,
            height: 3,
            backgroundColor: theme.primaryColor,
            borderRadius: 2,
            margin: "40px auto",
            transform: `scaleX(${dividerScale})`,
            boxShadow: `0 0 16px ${theme.primaryColor}88`,
          }}
        />

        {/* Tagline */}
        <p
          style={{
            fontSize: 40,
            fontWeight: 300,
            color: theme.textColor,
            margin: "0 0 32px",
            maxWidth: 900,
            lineHeight: 1.4,
            opacity: taglineProgress,
            transform: `translateY(${interpolate(taglineProgress, [0, 1], [30, 0])}px)`,
            letterSpacing: "0.01em",
          }}
        >
          {tagline}
        </p>

        {/* Release date */}
        <span
          style={{
            fontSize: 22,
            color: theme.mutedColor,
            fontWeight: 400,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            opacity: dateProgress,
          }}
        >
          Released {releaseDate}
        </span>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          background: `linear-gradient(to right, transparent, ${theme.primaryColor}, transparent)`,
          opacity: bgGlowOpacity,
        }}
      />
    </AbsoluteFill>
  );
};

const FeatureCard: React.FC<{
  feature: Feature;
  theme: Theme;
  index: number;
  total: number;
}> = ({ feature, theme, index, total }) => {
  const frame = useCurrentFrame(); // resets to 0 inside Sequence
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const badgeProgress = spring({
    frame: frame - 6,
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  const titleProgress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const descProgress = spring({
    frame: frame - 18,
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const tagProgress = spring({
    frame: frame - 24,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const typeColor = FEATURE_TYPE_COLORS[feature.type];
  const typeLabel = FEATURE_TYPE_LABELS[feature.type];

  const cardY = interpolate(progress, [0, 1], [80, 0]);
  const cardOpacity = progress;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.backgroundColor,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Ambient background glow */}
      <div
        style={{
          position: "absolute",
          width: "60%",
          height: "60%",
          top: "20%",
          left: "20%",
          background: `radial-gradient(ellipse at center, ${typeColor}12 0%, transparent 65%)`,
          pointerEvents: "none",
        }}
      />

      {/* Subtle grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${theme.mutedColor}08 1px, transparent 1px), linear-gradient(90deg, ${theme.mutedColor}08 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          pointerEvents: "none",
        }}
      />

      {/* Feature counter */}
      <div
        style={{
          position: "absolute",
          top: 60,
          right: 80,
          display: "flex",
          alignItems: "center",
          gap: 12,
          opacity: cardOpacity,
        }}
      >
        <span style={{ color: theme.mutedColor, fontSize: 20, fontWeight: 500 }}>
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Card content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          maxWidth: 1100,
          width: "100%",
          padding: "0 120px",
          zIndex: 10,
          opacity: cardOpacity,
          transform: `translateY(${cardY}px)`,
        }}
      >
        {/* Type badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            backgroundColor: `${typeColor}20`,
            border: `1px solid ${typeColor}60`,
            borderRadius: 8,
            padding: "8px 20px",
            marginBottom: 36,
            opacity: badgeProgress,
            transform: `scale(${badgeProgress})`,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: typeColor,
              boxShadow: `0 0 8px ${typeColor}`,
            }}
          />
          <span
            style={{
              color: typeColor,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {typeLabel}
          </span>
        </div>

        {/* Title */}
        <h2
          style={{
            fontSize: 100,
            fontWeight: 900,
            margin: "0 0 32px",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: theme.textColor,
            opacity: titleProgress,
            transform: `translateY(${interpolate(titleProgress, [0, 1], [40, 0])}px)`,
          }}
        >
          {feature.title}
        </h2>

        {/* Accent line */}
        <div
          style={{
            width: interpolate(descProgress, [0, 1], [0, 80]),
            height: 4,
            backgroundColor: typeColor,
            borderRadius: 2,
            marginBottom: 40,
            boxShadow: `0 0 12px ${typeColor}88`,
          }}
        />

        {/* Description */}
        <p
          style={{
            fontSize: 36,
            fontWeight: 300,
            color: theme.textColor,
            margin: "0 0 48px",
            maxWidth: 860,
            lineHeight: 1.55,
            opacity: descProgress,
            transform: `translateY(${interpolate(descProgress, [0, 1], [24, 0])}px)`,
          }}
        >
          {feature.description}
        </p>

        {/* Tag chip */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            backgroundColor: `${theme.mutedColor}20`,
            border: `1px solid ${theme.mutedColor}40`,
            borderRadius: 100,
            padding: "10px 28px",
            opacity: tagProgress,
            transform: `translateY(${interpolate(tagProgress, [0, 1], [16, 0])}px)`,
          }}
        >
          <span
            style={{
              color: theme.mutedColor,
              fontSize: 22,
              fontWeight: 500,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            #{feature.tag}
          </span>
        </div>
      </div>

      {/* Side accent bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: "15%",
          width: 5,
          height: `${interpolate(progress, [0, 1], [0, 70])}%`,
          backgroundColor: typeColor,
          borderRadius: "0 4px 4px 0",
          boxShadow: `4px 0 20px ${typeColor}66`,
        }}
      />

      {/* Bottom progress bar — shows how far through the feature sequence we are */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          backgroundColor: `${theme.mutedColor}20`,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${interpolate(frame, [0, 89], [0, 100], { extrapolateRight: "clamp" })}%`,
            background: `linear-gradient(to right, ${typeColor}88, ${typeColor})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const ReleaseChangelog: React.FC<ReleaseChangelogProps> = ({
  product,
  version,
  releaseDate,
  tagline,
  features,
  theme,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.backgroundColor }}>
      <Sequence from={0} durationInFrames={60}>
        <IntroSlide
          product={product}
          version={version}
          releaseDate={releaseDate}
          tagline={tagline}
          theme={theme}
        />
      </Sequence>
      {features.map((feature, index) => (
        <Sequence key={index} from={60 + index * 90} durationInFrames={90}>
          <FeatureCard
            feature={feature}
            theme={theme}
            index={index}
            total={features.length}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

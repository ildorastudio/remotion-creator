import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ModelComparisonProps } from "./schema";

// ─── Radar math helpers ───────────────────────────────────────────────────────

const AXES = ["Speed", "Reasoning", "Creativity", "Coding", "Cost Eff."] as const;
const NUM_AXES = AXES.length;
const NUM_RINGS = 5; // 20 % increments

/** Angle for axis i, starting straight up (−π/2). */
function axisAngle(i: number): number {
  return (i * (2 * Math.PI)) / NUM_AXES - Math.PI / 2;
}

/** Cartesian point at given radius along axis i. */
function axisPoint(cx: number, cy: number, r: number, i: number) {
  const a = axisAngle(i);
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

/** Build the SVG points string for a model polygon at given scale (0→1). */
function modelPoints(
  cx: number,
  cy: number,
  maxR: number,
  scores: Record<string, number>,
  scale: number
): string {
  const scoreValues = [
    scores.speed,
    scores.reasoning,
    scores.creativity,
    scores.coding,
    scores.costEfficiency,
  ];
  return scoreValues
    .map((score, i) => {
      const r = (score / 100) * maxR * scale;
      const pt = axisPoint(cx, cy, r, i);
      return `${pt.x},${pt.y}`;
    })
    .join(" ");
}

/** Average of all score values. */
function overallScore(scores: Record<string, number>): number {
  const vals = Object.values(scores);
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

interface RadarGridProps {
  cx: number;
  cy: number;
  maxR: number;
  gridColor: string;
  labelColor: string;
  ringOpacity: number[];
  axisOpacity: number;
}

const RadarGrid: React.FC<RadarGridProps> = ({
  cx,
  cy,
  maxR,
  gridColor,
  labelColor,
  ringOpacity,
  axisOpacity,
}) => {
  return (
    <g>
      {/* Pentagon rings */}
      {Array.from({ length: NUM_RINGS }, (_, ri) => {
        const r = ((ri + 1) / NUM_RINGS) * maxR;
        const pts = Array.from({ length: NUM_AXES }, (_, i) => {
          const p = axisPoint(cx, cy, r, i);
          return `${p.x},${p.y}`;
        }).join(" ");
        return (
          <polygon
            key={`ring-${ri}`}
            points={pts}
            fill="none"
            stroke={gridColor}
            strokeWidth={1}
            opacity={ringOpacity[ri] ?? 0}
          />
        );
      })}

      {/* Axis lines */}
      {Array.from({ length: NUM_AXES }, (_, i) => {
        const outer = axisPoint(cx, cy, maxR, i);
        return (
          <line
            key={`axis-${i}`}
            x1={cx}
            y1={cy}
            x2={outer.x}
            y2={outer.y}
            stroke={gridColor}
            strokeWidth={1}
            opacity={axisOpacity * 0.6}
          />
        );
      })}

      {/* Percentage labels on rightmost axis (axis 0 = top → use axis 1 for right) */}
      {Array.from({ length: NUM_RINGS }, (_, ri) => {
        const r = ((ri + 1) / NUM_RINGS) * maxR;
        // Place label slightly off center along axis 1 (bottom-right region)
        const labelPt = axisPoint(cx, cy, r, 1);
        return (
          <text
            key={`pct-${ri}`}
            x={labelPt.x + 6}
            y={labelPt.y + 4}
            fill={labelColor}
            fontSize={11}
            fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
            opacity={(ringOpacity[ri] ?? 0) * 0.7}
          >
            {(ri + 1) * 20}%
          </text>
        );
      })}

      {/* Axis labels */}
      {AXES.map((label, i) => {
        const labelR = maxR + 36;
        const pt = axisPoint(cx, cy, labelR, i);
        const angle = axisAngle(i);
        // Nudge label alignment based on horizontal position
        let textAnchor: "start" | "middle" | "end" = "middle";
        if (Math.cos(angle) > 0.2) textAnchor = "start";
        if (Math.cos(angle) < -0.2) textAnchor = "end";
        return (
          <text
            key={`axislabel-${i}`}
            x={pt.x}
            y={pt.y + 5}
            textAnchor={textAnchor}
            fill={labelColor}
            fontSize={16}
            fontWeight={600}
            fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
            opacity={axisOpacity}
            letterSpacing="0.04em"
          >
            {label.toUpperCase()}
          </text>
        );
      })}
    </g>
  );
};

interface ModelCardProps {
  name: string;
  tagline: string;
  color: string;
  scores: Record<string, number>;
  cardOpacity: number;
  cardY: number;
  index: number;
  textColor: string;
  labelColor: string;
  gridColor: string;
}

const ModelCard: React.FC<ModelCardProps> = ({
  name,
  tagline,
  color,
  scores,
  cardOpacity,
  cardY,
  textColor,
  labelColor,
  gridColor,
}) => {
  const overall = overallScore(scores);

  return (
    <div
      style={{
        opacity: cardOpacity,
        transform: `translateY(${cardY}px)`,
        background: `linear-gradient(135deg, ${gridColor}cc 0%, ${gridColor}66 100%)`,
        border: `1px solid ${color}44`,
        borderRadius: 12,
        padding: "20px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: color,
            boxShadow: `0 0 8px ${color}aa`,
            flexShrink: 0,
          }}
        />
        <div style={{ flex: 1 }}>
          <div
            style={{
              color: textColor,
              fontSize: 18,
              fontWeight: 700,
              fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
              lineHeight: 1.2,
            }}
          >
            {name}
          </div>
          <div
            style={{
              color: labelColor,
              fontSize: 13,
              fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
              fontWeight: 400,
              marginTop: 2,
            }}
          >
            {tagline}
          </div>
        </div>
        {/* Overall score badge */}
        <div
          style={{
            color: color,
            fontSize: 22,
            fontWeight: 800,
            fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
          }}
        >
          {Math.round(overall)}
        </div>
      </div>

      {/* Overall bar */}
      <div
        style={{
          height: 6,
          borderRadius: 3,
          background: `${color}22`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${overall}%`,
            borderRadius: 3,
            background: `linear-gradient(90deg, ${color}aa, ${color})`,
          }}
        />
      </div>

      {/* Mini score bars */}
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {(
          [
            ["Speed", scores.speed],
            ["Reasoning", scores.reasoning],
            ["Creativity", scores.creativity],
            ["Coding", scores.coding],
            ["Cost Eff.", scores.costEfficiency],
          ] as [string, number][]
        ).map(([label, value]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 72,
                color: labelColor,
                fontSize: 11,
                fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                fontWeight: 500,
                letterSpacing: "0.04em",
              }}
            >
              {label.toUpperCase()}
            </div>
            <div
              style={{
                flex: 1,
                height: 4,
                borderRadius: 2,
                background: `${color}1a`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${value}%`,
                  borderRadius: 2,
                  background: `linear-gradient(90deg, ${color}66, ${color})`,
                }}
              />
            </div>
            <div
              style={{
                width: 28,
                color: color,
                fontSize: 11,
                fontWeight: 600,
                fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                textAlign: "right",
              }}
            >
              {value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Main component ───────────────────────────────────────────────────────────

export const ModelComparison: React.FC<ModelComparisonProps> = ({
  title,
  subtitle,
  models,
  theme,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  // ── Layout constants ───────────────────────────────────────────────────────
  const chartAreaWidth = width * 0.58;
  const sidebarWidth = width - chartAreaWidth;

  // Radar chart center & radius
  const cx = chartAreaWidth / 2;
  const cy = height / 2 + 20;
  const maxR = Math.min(chartAreaWidth, height) * 0.33;

  // ── Title animation (frames 0–30) ──────────────────────────────────────────
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [0, 30], [20, 0], {
    extrapolateRight: "clamp",
  });
  const subtitleOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateRight: "clamp",
  });

  // ── Grid animation (frames 30–60, each ring 6 frames apart) ───────────────
  const ringOpacity = Array.from({ length: NUM_RINGS }, (_, ri) => {
    const start = 30 + ri * 6;
    return interpolate(frame, [start, start + 12], [0, 1], {
      extrapolateRight: "clamp",
      extrapolateLeft: "clamp",
    });
  });
  const axisOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateRight: "clamp",
  });

  // ── Model polygon animations (frames 60/75/90 → +60 each) ─────────────────
  const modelDelays = [60, 75, 90];
  const polygonScales = models.map((_, mi) => {
    const delay = modelDelays[mi] ?? 60 + mi * 15;
    return interpolate(frame - delay, [0, 60], [0, 1], {
      extrapolateRight: "clamp",
      extrapolateLeft: "clamp",
    });
  });

  // ── Legend card animations (frame 120+, spring) ────────────────────────────
  const cardAnimations = models.map((_, mi) => {
    const cardDelay = 120 + mi * 15;
    const sp = spring({
      frame: Math.max(0, frame - cardDelay),
      fps,
      config: { damping: 14, stiffness: 160, mass: 0.8 },
    });
    return {
      opacity: interpolate(frame, [cardDelay, cardDelay + 10], [0, 1], {
        extrapolateRight: "clamp",
        extrapolateLeft: "clamp",
      }),
      translateY: interpolate(sp, [0, 1], [30, 0]),
    };
  });

  return (
    <AbsoluteFill
      style={{ backgroundColor: theme.backgroundColor, overflow: "hidden" }}
    >
      {/* Subtle radial ambient glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 80% 60% at 35% 55%, #8b5cf608 0%, transparent 65%)`,
          pointerEvents: "none",
        }}
      />

      {/* ── Left panel: SVG radar chart ── */}
      <svg
        width={chartAreaWidth}
        height={height}
        style={{ position: "absolute", left: 0, top: 0 }}
        viewBox={`0 0 ${chartAreaWidth} ${height}`}
      >
        <defs>
          {/* Glow filter for polygons */}
          <filter id="polygonGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Radar grid */}
        <RadarGrid
          cx={cx}
          cy={cy}
          maxR={maxR}
          gridColor={theme.gridColor}
          labelColor={theme.labelColor}
          ringOpacity={ringOpacity}
          axisOpacity={axisOpacity}
        />

        {/* Model polygons — rendered back-to-front */}
        <g filter="url(#polygonGlow)">
          {models.map((model, mi) => {
            const scale = polygonScales[mi];
            const pts = modelPoints(cx, cy, maxR, model.scores, scale);
            return (
              <polygon
                key={`model-poly-${mi}`}
                points={pts}
                fill={model.color}
                fillOpacity={0.18}
                stroke={model.color}
                strokeWidth={2.5}
                strokeOpacity={scale}
                strokeLinejoin="round"
              />
            );
          })}
        </g>

        {/* Center dot */}
        <circle
          cx={cx}
          cy={cy}
          r={4}
          fill={theme.labelColor}
          opacity={axisOpacity * 0.5}
        />
      </svg>

      {/* ── Right panel: model cards ── */}
      <div
        style={{
          position: "absolute",
          left: chartAreaWidth,
          top: 0,
          width: sidebarWidth,
          height,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "40px 48px 40px 32px",
          gap: 20,
        }}
      >
        {models.map((model, mi) => (
          <ModelCard
            key={model.name}
            name={model.name}
            tagline={model.tagline}
            color={model.color}
            scores={model.scores}
            cardOpacity={cardAnimations[mi].opacity}
            cardY={cardAnimations[mi].translateY}
            index={mi}
            textColor={theme.textColor}
            labelColor={theme.labelColor}
            gridColor={theme.gridColor}
          />
        ))}

        {/* Legend colour dots */}
        <div
          style={{
            display: "flex",
            gap: 20,
            paddingTop: 4,
            opacity: cardAnimations[models.length - 1]?.opacity ?? 0,
          }}
        >
          {models.map((model) => (
            <div
              key={`legend-${model.name}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: model.color,
                  boxShadow: `0 0 6px ${model.color}`,
                }}
              />
              <span
                style={{
                  color: theme.labelColor,
                  fontSize: 12,
                  fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                  fontWeight: 500,
                }}
              >
                {model.name.replace("Claude ", "")}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Title overlay ── */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 0,
          width: chartAreaWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 40,
            fontWeight: 800,
            color: theme.textColor,
            fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {title}
        </h1>
        <p
          style={{
            margin: 0,
            fontSize: 17,
            fontWeight: 300,
            color: theme.labelColor,
            fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
            letterSpacing: "0.10em",
            opacity: subtitleOpacity,
          }}
        >
          {subtitle}
        </p>
      </div>
    </AbsoluteFill>
  );
};

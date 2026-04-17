import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { IsometricCityProps } from "./schema";

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

const ISO_COS = Math.cos(Math.PI / 6);
const ISO_SIN = Math.sin(Math.PI / 6);

const project = (
  ix: number,
  iy: number,
  iz: number,
  cx: number,
  cy: number,
  scale: number
): { x: number; y: number } => ({
  x: cx + (ix - iy) * ISO_COS * scale,
  y: cy + (ix + iy) * ISO_SIN * scale - iz * scale,
});

const polyPts = (pts: { x: number; y: number }[]): string =>
  pts.map(({ x, y }) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

const hexToRgb = (hex: string) => ({
  r: parseInt(hex.slice(1, 3), 16),
  g: parseInt(hex.slice(3, 5), 16),
  b: parseInt(hex.slice(5, 7), 16),
});

const shadeColor = (hex: string, factor: number): string => {
  const { r, g, b } = hexToRgb(hex);
  return `rgb(${Math.min(255, Math.round(r * factor))},${Math.min(255, Math.round(g * factor))},${Math.min(255, Math.round(b * factor))})`;
};

interface Building {
  col: number;
  row: number;
  label: string;
  value: number;
  targetH: number;
  delay: number;
  color: string;
}

export const IsometricCity: React.FC<IsometricCityProps> = ({
  title,
  subtitle,
  data,
  primaryColor,
  backgroundColor,
  textColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const COLS = Math.min(4, data.length);
  const ROWS = Math.ceil(data.length / COLS);
  const SCALE = 68;
  const MAX_H = 7;

  const maxVal = Math.max(...data.map((d) => d.value));

  const cx = width * 0.5 + (ROWS - 1) * SCALE * ISO_COS * 0.5;
  const cy = height * 0.56;

  const buildings: Building[] = data.map((d, i) => {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const valueFrac = d.value / maxVal;
    const targetH = valueFrac * MAX_H + 0.5;
    const delay = (col + row) * 12 + 30;
    const hue = valueFrac;
    const color =
      valueFrac > 0.75
        ? accentColor
        : valueFrac > 0.5
        ? primaryColor
        : shadeColor(primaryColor, 0.7);
    return { col, row, label: d.label, value: d.value, targetH, delay, color };
  });

  // Sort back-to-front for correct SVG z-ordering
  const sorted = [...buildings].sort(
    (a, b) => b.col + b.row - (a.col + a.row)
  );

  const headerP = interpolate(frame, [0, 28], [0, 1], {
    extrapolateRight: "clamp",
  });

  const groundP = interpolate(frame, [15, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor, overflow: "hidden" }}>
      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 80,
          opacity: headerP,
          transform: `translateY(${interpolate(easeOut(headerP), [0, 1], [-20, 0])}px)`,
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: 48,
            fontWeight: 800,
            color: textColor,
            fontFamily: "sans-serif",
          }}
        >
          {title}
        </h2>
        <p
          style={{
            margin: "6px 0 0",
            fontSize: 20,
            color: `${textColor}60`,
            fontFamily: "sans-serif",
          }}
        >
          {subtitle}
        </p>
      </div>

      {/* SVG isometric scene */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <defs>
          <filter id="icGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ground grid tiles */}
        {Array.from({ length: COLS }).map((_, col) =>
          Array.from({ length: ROWS }).map((_, row) => {
            const tileP = interpolate(
              groundP,
              [(col + row) / ((COLS + ROWS) * 2), (col + row) / ((COLS + ROWS) * 2) + 0.25],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const corners = [
              project(col, row, 0, cx, cy, SCALE),
              project(col + 1, row, 0, cx, cy, SCALE),
              project(col + 1, row + 1, 0, cx, cy, SCALE),
              project(col, row + 1, 0, cx, cy, SCALE),
            ];
            return (
              <polygon
                key={`g-${col}-${row}`}
                points={polyPts(corners)}
                fill={`${primaryColor}15`}
                stroke={`${accentColor}30`}
                strokeWidth="1"
                opacity={tileP}
              />
            );
          })
        )}

        {/* Buildings */}
        {sorted.map((b) => {
          const growP = interpolate(frame, [b.delay, b.delay + 55], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const currentH = easeOut(growP) * b.targetH;

          if (currentH < 0.02) return null;

          const p = (ix: number, iy: number, iz: number) =>
            project(ix, iy, iz, cx, cy, SCALE);

          const topFace = [
            p(b.col, b.row, currentH),
            p(b.col + 1, b.row, currentH),
            p(b.col + 1, b.row + 1, currentH),
            p(b.col, b.row + 1, currentH),
          ];
          const leftFace = [
            p(b.col, b.row + 1, 0),
            p(b.col + 1, b.row + 1, 0),
            p(b.col + 1, b.row + 1, currentH),
            p(b.col, b.row + 1, currentH),
          ];
          const rightFace = [
            p(b.col + 1, b.row, 0),
            p(b.col + 1, b.row + 1, 0),
            p(b.col + 1, b.row + 1, currentH),
            p(b.col + 1, b.row, currentH),
          ];

          const topP = p(b.col + 0.5, b.row + 0.5, currentH);
          const labelOpacity = interpolate(growP, [0.7, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <g key={`b-${b.col}-${b.row}`}>
              {/* Right face (darkest) */}
              <polygon
                points={polyPts(rightFace)}
                fill={shadeColor(b.color, 0.55)}
                stroke={`${backgroundColor}40`}
                strokeWidth="0.5"
              />
              {/* Left face (medium) */}
              <polygon
                points={polyPts(leftFace)}
                fill={shadeColor(b.color, 0.75)}
                stroke={`${backgroundColor}40`}
                strokeWidth="0.5"
              />
              {/* Top face (brightest) */}
              <polygon
                points={polyPts(topFace)}
                fill={shadeColor(b.color, 1.25)}
                stroke={`${backgroundColor}40`}
                strokeWidth="0.5"
                filter={b.value === maxVal ? "url(#icGlow)" : undefined}
              />
              {/* Value label above building */}
              <text
                x={topP.x}
                y={topP.y - 14}
                textAnchor="middle"
                fill={b.value === maxVal ? accentColor : textColor}
                fontSize="15"
                fontWeight="700"
                fontFamily="sans-serif"
                opacity={labelOpacity}
              >
                {b.value}%
              </text>
              {/* Building label */}
              <text
                x={topP.x}
                y={topP.y - 32}
                textAnchor="middle"
                fill={`${textColor}80`}
                fontSize="12"
                fontFamily="sans-serif"
                opacity={labelOpacity}
              >
                {b.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend bar */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 32,
          alignItems: "center",
          opacity: interpolate(frame, [180, 220], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {[
          { color: accentColor, label: "High (>75%)" },
          { color: primaryColor, label: "Medium (50–75%)" },
          { color: shadeColor(primaryColor, 0.7), label: "Low (<50%)" },
        ].map(({ color, label }) => (
          <div
            key={label}
            style={{ display: "flex", alignItems: "center", gap: 8 }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                backgroundColor: color,
                borderRadius: 2,
              }}
            />
            <span
              style={{
                fontSize: 14,
                color: `${textColor}80`,
                fontFamily: "sans-serif",
              }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.5) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

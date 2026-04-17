import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { LiveChartProps } from "./schema";

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

const buildPath = (pts: [number, number][]): string =>
  pts
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");

const calcPathLen = (pts: [number, number][]): number =>
  pts
    .slice(1)
    .reduce(
      (s, [x2, y2], i) => s + Math.hypot(x2 - pts[i][0], y2 - pts[i][1]),
      0
    );

const posAtProgress = (
  pts: [number, number][],
  progress: number
): [number, number] => {
  if (progress <= 0) return pts[0];
  if (progress >= 1) return pts[pts.length - 1];
  const total = calcPathLen(pts);
  const target = total * progress;
  let cum = 0;
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i][0] - pts[i - 1][0];
    const dy = pts[i][1] - pts[i - 1][1];
    const seg = Math.hypot(dx, dy);
    if (cum + seg >= target) {
      const t = (target - cum) / seg;
      return [pts[i - 1][0] + t * dx, pts[i - 1][1] + t * dy];
    }
    cum += seg;
  }
  return pts[pts.length - 1];
};

export const LiveChart: React.FC<LiveChartProps> = ({
  title,
  subtitle,
  yAxisLabel,
  data,
  accentColor,
  backgroundColor,
  textColor,
  gridColor,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const PAD_L = 130;
  const PAD_R = 80;
  const PAD_T = 150;
  const PAD_B = 110;
  const chartW = width - PAD_L - PAD_R;
  const chartH = height - PAD_T - PAD_B;

  const maxVal = Math.max(...data.map((d) => d.value));
  const minVal = Math.min(...data.map((d) => d.value)) * 0.82;
  const valRange = maxVal - minVal;

  const pts: [number, number][] = data.map((d, i) => [
    PAD_L + (i / (data.length - 1)) * chartW,
    PAD_T + chartH - ((d.value - minVal) / valRange) * chartH,
  ]);

  const totalLen = calcPathLen(pts);
  const linePath = buildPath(pts);
  const areaPath = `${linePath} L${(PAD_L + chartW).toFixed(1)},${(PAD_T + chartH).toFixed(1)} L${PAD_L},${(PAD_T + chartH).toFixed(1)} Z`;

  // Animation timings
  const headerP = interpolate(frame, [0, 25], [0, 1], {
    extrapolateRight: "clamp",
  });
  const axisP = interpolate(frame, [18, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineP = easeInOut(
    interpolate(frame, [55, 188], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const dashOffset = totalLen * (1 - lineP);

  const areaOpacity = interpolate(frame, [80, 145], [0, 0.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const [dotX, dotY] = posAtProgress(pts, lineP);
  const dotOpacity = interpolate(frame, [62, 82], [0, 1], {
    extrapolateRight: "clamp",
  });

  const calloutP = interpolate(frame, [185, 215], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const statsP = interpolate(frame, [215, 255], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const maxIdx = data.reduce(
    (mi, d, i) => (d.value > data[mi].value ? i : mi),
    0
  );
  const calloutPt = pts[maxIdx];

  const gridLines = 5;
  const gridOpacity = interpolate(axisP, [0.3, 1], [0, 0.22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const labelOpacity = interpolate(axisP, [0.6, 1], [0, 0.65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const total = data.reduce((s, d) => s + d.value, 0);
  const avg = Math.round(total / data.length);
  const growth = Math.round(
    ((data[data.length - 1].value - data[0].value) / data[0].value) * 100
  );

  return (
    <AbsoluteFill style={{ backgroundColor, overflow: "hidden" }}>
      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: PAD_L,
          opacity: headerP,
          transform: `translateY(${interpolate(easeOut(headerP), [0, 1], [-20, 0])}px)`,
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: 44,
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
            fontSize: 18,
            color: `${textColor}60`,
            fontFamily: "sans-serif",
            letterSpacing: "0.04em",
          }}
        >
          {subtitle}
        </p>
      </div>

      {/* SVG chart */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <defs>
          <linearGradient id="lcAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.55" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.01" />
          </linearGradient>
          <filter id="lcLineGlow" x="-10%" y="-80%" width="120%" height="260%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="lcDotGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* clip path for area fill — expands as line draws */}
          <clipPath id="lcAreaClip">
            <rect
              x={PAD_L}
              y={0}
              width={lineP * chartW}
              height={height}
            />
          </clipPath>
        </defs>

        {/* Horizontal grid lines */}
        {Array.from({ length: gridLines + 1 }).map((_, i) => {
          const frac = i / gridLines;
          const yPx = PAD_T + chartH - frac * chartH;
          const val = Math.round(minVal + frac * valRange);
          return (
            <g key={i}>
              <line
                x1={PAD_L}
                y1={yPx}
                x2={PAD_L + chartW}
                y2={yPx}
                stroke={gridColor}
                strokeWidth="1"
                opacity={gridOpacity}
              />
              <text
                x={PAD_L - 14}
                y={yPx + 5}
                fill={`${textColor}60`}
                fontSize="16"
                textAnchor="end"
                fontFamily="sans-serif"
                opacity={labelOpacity}
              >
                {val}
                {yAxisLabel}
              </text>
            </g>
          );
        })}

        {/* X axis */}
        <line
          x1={PAD_L}
          y1={PAD_T + chartH}
          x2={PAD_L + axisP * chartW}
          y2={PAD_T + chartH}
          stroke={gridColor}
          strokeWidth="2"
          opacity={axisP}
        />

        {/* Y axis */}
        <line
          x1={PAD_L}
          y1={PAD_T + chartH}
          x2={PAD_L}
          y2={PAD_T + chartH - axisP * chartH}
          stroke={gridColor}
          strokeWidth="2"
          opacity={axisP}
        />

        {/* X axis labels */}
        {data.map((d, i) => {
          const x = PAD_L + (i / (data.length - 1)) * chartW;
          return (
            <text
              key={i}
              x={x}
              y={PAD_T + chartH + 36}
              fill={`${textColor}60`}
              fontSize="16"
              textAnchor="middle"
              fontFamily="sans-serif"
              opacity={labelOpacity}
            >
              {d.label}
            </text>
          );
        })}

        {/* Area fill — revealed by clipPath that tracks line progress */}
        <path
          d={areaPath}
          fill="url(#lcAreaGrad)"
          opacity={areaOpacity}
          clipPath="url(#lcAreaClip)"
        />

        {/* Line: stroke-dashoffset drawing animation */}
        <path
          d={linePath}
          fill="none"
          stroke={accentColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={totalLen}
          strokeDashoffset={dashOffset}
          filter="url(#lcLineGlow)"
        />

        {/* Data point dots — pop in as line reaches them */}
        {pts.map(([x, y], i) => {
          const revealAt = i / (data.length - 1);
          const dotP = interpolate(lineP, [revealAt, revealAt + 0.08], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={4.5}
              fill={backgroundColor}
              stroke={accentColor}
              strokeWidth="2.5"
              opacity={dotP}
            />
          );
        })}

        {/* Moving endpoint dot */}
        <circle
          cx={dotX}
          cy={dotY}
          r={7}
          fill={accentColor}
          opacity={dotOpacity}
          filter="url(#lcDotGlow)"
        />
        <circle
          cx={dotX}
          cy={dotY}
          r={13}
          fill="none"
          stroke={accentColor}
          strokeWidth="1.5"
          opacity={dotOpacity * 0.4}
        />

        {/* Peak callout annotation */}
        {calloutP > 0 && (
          <g opacity={easeOut(calloutP)}>
            <line
              x1={calloutPt[0]}
              y1={calloutPt[1] - 10}
              x2={calloutPt[0]}
              y2={calloutPt[1] - 62}
              stroke={accentColor}
              strokeWidth="1.5"
              strokeDasharray="4,3"
            />
            <rect
              x={calloutPt[0] - 68}
              y={calloutPt[1] - 100}
              width={136}
              height={36}
              rx="4"
              fill={`${accentColor}20`}
              stroke={accentColor}
              strokeWidth="1"
            />
            <text
              x={calloutPt[0]}
              y={calloutPt[1] - 76}
              fill={accentColor}
              fontSize="16"
              fontWeight="700"
              textAnchor="middle"
              fontFamily="sans-serif"
            >
              Peak ▲ {data[maxIdx].value}
              {yAxisLabel}
            </text>
          </g>
        )}
      </svg>

      {/* Stats cards */}
      <div
        style={{
          position: "absolute",
          top: 58,
          right: 60,
          display: "flex",
          gap: 18,
          opacity: statsP,
          transform: `translateY(${interpolate(easeOut(statsP), [0, 1], [24, 0])}px)`,
        }}
      >
        {[
          { label: "Total", value: `${total}${yAxisLabel}` },
          { label: "Average", value: `${avg}${yAxisLabel}` },
          { label: "Growth", value: `+${growth}%` },
        ].map(({ label, value }, i) => (
          <div
            key={i}
            style={{
              backgroundColor: `${accentColor}10`,
              border: `1px solid ${accentColor}2e`,
              padding: "12px 26px",
              textAlign: "center" as const,
            }}
          >
            <div
              style={{
                fontSize: 30,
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
                letterSpacing: "0.16em",
                textTransform: "uppercase" as const,
                marginTop: 6,
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.4) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

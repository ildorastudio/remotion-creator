import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { NeuralNetworkProps } from "./schema";

const WAVE_PERIOD = 120;
const LAYER_OFFSETS = [0, 30, 60, 90];
const ACTIVATION_DURATION = 30;

interface NodeProps {
  x: number;
  y: number;
  activated: number; // 0..1
  nodeColor: string;
  activeColor: string;
}

const Node: React.FC<NodeProps> = ({ x, y, activated, nodeColor, activeColor }) => {
  const baseRadius = 20;
  const scale = 1 + activated * 0.35;
  const radius = baseRadius * scale;

  // Blend nodeColor → activeColor based on activation
  const glowOpacity = 0.15 + activated * 0.65;
  const glowRadius = radius * (1.8 + activated * 1.2);

  return (
    <g>
      {/* Outer glow */}
      <circle
        cx={x}
        cy={y}
        r={glowRadius}
        fill={activeColor}
        opacity={activated * 0.25}
      />
      {/* Inner glow ring */}
      <circle
        cx={x}
        cy={y}
        r={radius + 4}
        fill="none"
        stroke={activeColor}
        strokeWidth={2}
        opacity={activated * 0.6}
      />
      {/* Main node body */}
      <circle
        cx={x}
        cy={y}
        r={radius}
        fill={nodeColor}
        stroke={activeColor}
        strokeWidth={2 + activated * 2}
        opacity={0.6 + activated * 0.4}
      />
      {/* Core highlight */}
      <circle
        cx={x - radius * 0.25}
        cy={y - radius * 0.25}
        r={radius * 0.3}
        fill={activeColor}
        opacity={glowOpacity * 0.5}
      />
    </g>
  );
};

interface ConnectionProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  activated: number; // 0..1
  connectionColor: string;
  activeColor: string;
}

const Connection: React.FC<ConnectionProps> = ({ x1, y1, x2, y2, activated, connectionColor, activeColor }) => {
  const strokeOpacity = interpolate(activated, [0, 1], [0.06, 0.75]);
  const strokeWidth = interpolate(activated, [0, 1], [0.5, 1.8]);

  // Blend from connectionColor to activeColor
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={activated > 0.5 ? activeColor : connectionColor}
      strokeWidth={strokeWidth}
      strokeOpacity={strokeOpacity}
      strokeLinecap="round"
    />
  );
};

interface LayerPosition {
  nodes: Array<{ x: number; y: number }>;
  label: string;
  x: number;
}

export const NeuralNetwork: React.FC<NeuralNetworkProps> = ({ title, subtitle, layers, theme }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const loopFrame = frame % WAVE_PERIOD;

  // Layout constants
  const networkWidth = width * 0.68;
  const networkLeft = (width - networkWidth) / 2;
  const networkTop = height * 0.18;
  const networkHeight = height * 0.62;

  // Calculate layer positions
  const layerPositions: LayerPosition[] = layers.map((layer, li) => {
    const xFraction = layers.length === 1 ? 0.5 : li / (layers.length - 1);
    const x = networkLeft + xFraction * networkWidth;

    const nodeSpacing = networkHeight / (layer.nodes + 1);
    const nodes = Array.from({ length: layer.nodes }, (_, ni) => ({
      x,
      y: networkTop + nodeSpacing * (ni + 1),
    }));

    return { nodes, label: layer.label, x };
  });

  // Calculate per-layer activation value (0..1) using spring for nodes
  const layerActivations = LAYER_OFFSETS.slice(0, layers.length).map((offset, li) => {
    const localFrame = loopFrame - offset;
    if (localFrame < 0) return 0;
    return spring({
      frame: localFrame,
      fps,
      config: { damping: 12, stiffness: 180, mass: 0.6 },
      durationInFrames: ACTIVATION_DURATION,
    });
  });

  // Connection activation: midpoint between source and target layer activation
  const connectionActivations = layerActivations.slice(0, -1).map((srcAct, li) => {
    const tgtAct = layerActivations[li + 1];
    return (srcAct + tgtAct) / 2;
  });

  // Title fade-in
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const subtitleOpacity = interpolate(frame, [10, 30], [0, 1], { extrapolateRight: "clamp" });

  // Overall pulse for background glow
  const bgPulse = interpolate(Math.max(...layerActivations), [0, 1], [0, 0.04]);

  return (
    <AbsoluteFill style={{ backgroundColor: theme.backgroundColor, overflow: "hidden" }}>
      {/* Subtle radial background glow that pulses with network activity */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 70% 60% at 50% 50%, ${theme.activeColor}${Math.round(bgPulse * 255).toString(16).padStart(2, "0")} 0%, transparent 70%)`,
        }}
      />

      {/* SVG network diagram */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0 }}
        viewBox={`0 0 ${width} ${height}`}
      >
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connections — render before nodes so nodes appear on top */}
        <g filter="url(#glow)">
          {layerPositions.slice(0, -1).map((srcLayer, li) => {
            const tgtLayer = layerPositions[li + 1];
            const activation = connectionActivations[li];
            return srcLayer.nodes.map((srcNode, si) =>
              tgtLayer.nodes.map((tgtNode, ti) => (
                <Connection
                  key={`conn-${li}-${si}-${ti}`}
                  x1={srcNode.x}
                  y1={srcNode.y}
                  x2={tgtNode.x}
                  y2={tgtNode.y}
                  activated={activation}
                  connectionColor={theme.connectionColor}
                  activeColor={theme.activeColor}
                />
              ))
            );
          })}
        </g>

        {/* Nodes */}
        <g filter="url(#glow)">
          {layerPositions.map((layer, li) =>
            layer.nodes.map((node, ni) => (
              <Node
                key={`node-${li}-${ni}`}
                x={node.x}
                y={node.y}
                activated={layerActivations[li]}
                nodeColor={theme.nodeColor}
                activeColor={theme.activeColor}
              />
            ))
          )}
        </g>

        {/* Layer labels */}
        {layerPositions.map((layer, li) => {
          const labelY = networkTop + networkHeight + 36;
          const labelOpacity = interpolate(
            frame,
            [li * 8, li * 8 + 20],
            [0, 1],
            { extrapolateRight: "clamp" }
          );
          return (
            <text
              key={`label-${li}`}
              x={layer.x}
              y={labelY}
              textAnchor="middle"
              fill={theme.textColor}
              fontSize={18}
              fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
              fontWeight="500"
              opacity={labelOpacity * 0.7}
              letterSpacing="0.08em"
            >
              {layer.label.toUpperCase()}
            </text>
          );
        })}

        {/* Node count indicators */}
        {layerPositions.map((layer, li) => {
          const labelOpacity = interpolate(
            frame,
            [li * 8 + 5, li * 8 + 25],
            [0, 1],
            { extrapolateRight: "clamp" }
          );
          return (
            <text
              key={`count-${li}`}
              x={layer.x}
              y={networkTop + networkHeight + 58}
              textAnchor="middle"
              fill={theme.activeColor}
              fontSize={13}
              fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
              fontWeight="400"
              opacity={labelOpacity * 0.5}
            >
              {layers[li].nodes} {layers[li].nodes === 1 ? "neuron" : "neurons"}
            </text>
          );
        })}
      </svg>

      {/* Title and subtitle overlay */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          opacity: titleOpacity,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 52,
            fontWeight: 700,
            color: theme.textColor,
            fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          {title}
        </h1>
        <p
          style={{
            margin: 0,
            fontSize: 22,
            fontWeight: 300,
            color: theme.activeColor,
            fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
            letterSpacing: "0.12em",
            opacity: subtitleOpacity,
          }}
        >
          {subtitle}
        </p>
      </div>
    </AbsoluteFill>
  );
};

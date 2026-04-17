import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HelloWorldProps } from "./schema";
import { SafeArea } from "../../components/layout/SafeArea";
import { AnimatedTitle } from "../../components/typography/AnimatedTitle";

export const HelloWorld: React.FC<HelloWorldProps> = ({ title, subtitle, theme }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const isPortrait = height > width;

  const subtitleProgress = spring({
    frame: frame - 15,
    fps,
    config: {
      damping: 12,
    },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.primaryColor,
        color: theme.textColor,
        fontFamily: "sans-serif",
      }}
    >
      <SafeArea>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
          <AnimatedTitle
            text={title}
            style={{
              fontSize: isPortrait ? width * 0.1 : width * 0.05,
              fontWeight: "bold",
              textAlign: "center",
              marginBottom: 20,
            }}
          />
          <div
            style={{
              opacity: subtitleProgress,
              transform: `translateY(${interpolate(subtitleProgress, [0, 1], [20, 0])}px)`,
              fontSize: isPortrait ? width * 0.05 : width * 0.025,
              textAlign: "center",
            }}
          >
            {subtitle}
          </div>
        </div>
      </SafeArea>
      <AbsoluteFill
        style={{
          border: `20px solid ${theme.secondaryColor}`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

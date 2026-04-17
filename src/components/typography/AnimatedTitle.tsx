import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

interface AnimatedTitleProps {
  text: string;
  style?: React.CSSProperties;
  delay?: number;
}

export const AnimatedTitle: React.FC<AnimatedTitleProps> = ({ text, style, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 12,
      stiffness: 100,
    },
  });

  return (
    <div
      style={{
        transform: `scale(${progress})`,
        opacity: progress,
        ...style,
      }}
    >
      {text}
    </div>
  );
};

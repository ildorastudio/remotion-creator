import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

interface TypewriterTextProps {
  text: string;
  speed?: number;
  style?: React.CSSProperties;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({ text, speed = 1, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const visibleChars = Math.floor(frame * speed);
  const displayText = text.slice(0, visibleChars);
  const blinkPeriod = fps / 2;

  return (
    <div style={{ fontFamily: "monospace", ...style }}>
      {displayText}
      <span style={{ opacity: Math.floor(frame / blinkPeriod) % 2 === 0 ? 1 : 0 }}>|</span>
    </div>
  );
};

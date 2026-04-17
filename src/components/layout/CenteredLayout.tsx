import React from "react";
import { AbsoluteFill } from "remotion";

interface CenteredLayoutProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const CenteredLayout: React.FC<CenteredLayoutProps> = ({ children, style }) => {
  return (
    <AbsoluteFill
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

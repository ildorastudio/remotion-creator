import React from "react";
import { AbsoluteFill } from "remotion";

export const SafeArea: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <AbsoluteFill
      style={{
        padding: "5%",
        boxSizing: "border-box",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

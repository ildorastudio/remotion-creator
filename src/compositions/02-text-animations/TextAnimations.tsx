import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { CenteredLayout } from "../../components/layout/CenteredLayout";
import { AnimatedTitle } from "../../components/typography/AnimatedTitle";
import { TypewriterText } from "../../components/typography/TypewriterText";
import { TextAnimationsProps } from "./schema";

export const TextAnimations: React.FC<TextAnimationsProps> = ({ title, subtitle, typewriterText }) => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#111" }}>
      <CenteredLayout>
        <AnimatedTitle
          text={title}
          style={{
            fontSize: height * 0.08,
            fontWeight: "bold",
            color: "white",
            marginBottom: 20,
          }}
        />
        <AnimatedTitle
          text={subtitle}
          delay={20}
          style={{
            fontSize: height * 0.04,
            color: "#aaa",
            marginBottom: 50,
          }}
        />
        <TypewriterText
          text={typewriterText}
          speed={0.5}
          style={{
            fontSize: height * 0.03,
            color: "#00ff00",
          }}
        />
      </CenteredLayout>
    </AbsoluteFill>
  );
};

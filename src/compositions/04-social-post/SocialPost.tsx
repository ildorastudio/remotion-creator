import React from "react";
import { AbsoluteFill, useVideoConfig, spring, useCurrentFrame, interpolate } from "remotion";
import { CenteredLayout } from "../../components/layout/CenteredLayout";
import { SafeArea } from "../../components/layout/SafeArea";
import { ImageWithFallback } from "../../components/media/ImageWithFallback";
import { SocialPostProps } from "./schema";

export const SocialPost: React.FC<SocialPostProps> = ({
  username,
  avatarUrl,
  postDate,
  imageText,
  backgroundColor,
}) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 60 },
  });

  const contentOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor }}>
      <SafeArea>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "20px 0",
            opacity: contentOpacity,
          }}
        >
          <img
            src={avatarUrl}
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              marginRight: 20,
              border: "3px solid white",
            }}
          />
          <div>
            <div style={{ color: "white", fontSize: 32, fontWeight: "bold" }}>{username}</div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 24 }}>{postDate}</div>
          </div>
        </div>

        <CenteredLayout style={{ flex: 1 }}>
          <div
            style={{
              padding: 60,
              backgroundColor: "white",
              borderRadius: 40,
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
              transform: `scale(${entrance}) translateY(${(1 - entrance) * 100}px)`,
            }}
          >
            <div
              style={{
                color: "#333",
                fontSize: 64,
                fontWeight: "900",
                textAlign: "center",
                lineHeight: 1.2,
              }}
            >
              {imageText}
            </div>
          </div>
        </CenteredLayout>

        <div
          style={{
            textAlign: "center",
            padding: 40,
            color: "white",
            fontSize: 28,
            opacity: contentOpacity,
          }}
        >
          Swipe up to learn more
        </div>
      </SafeArea>
    </AbsoluteFill>
  );
};

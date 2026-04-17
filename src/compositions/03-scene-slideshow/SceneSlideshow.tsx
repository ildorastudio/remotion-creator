import React from "react";
import { AbsoluteFill, Series, useVideoConfig, interpolate, useCurrentFrame } from "remotion";
import { ImageWithFallback } from "../../components/media/ImageWithFallback";
import { CenteredLayout } from "../../components/layout/CenteredLayout";
import { SceneSlideshowProps } from "./schema";

export const SceneSlideshow: React.FC<SceneSlideshowProps> = ({ scenes }) => {
  const { fps } = useVideoConfig();
  const sceneDuration = fps; // 1 second per scene

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Series>
        {scenes.map((scene, i) => (
          <Series.Sequence key={i} durationInFrames={sceneDuration}>
            <SceneContent scene={scene} />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};

const SceneContent: React.FC<{ scene: { imageUrl: string; caption: string } }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  
  const opacity = interpolate(
    frame,
    [0, 5, durationInFrames - 5, durationInFrames],
    [0, 1, 1, 0]
  );

  return (
    <AbsoluteFill style={{ opacity }}>
      <ImageWithFallback
        src={scene.imageUrl}
        style={{ width: "100%", height: "100%" }}
      />
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          paddingBottom: 100,
          background: "linear-gradient(transparent, rgba(0,0,0,0.8))",
        }}
      >
        <CenteredLayout>
          <div
            style={{
              color: "white",
              fontSize: 48,
              textAlign: "center",
              padding: "0 50px",
              textShadow: "0 2px 10px rgba(0,0,0,0.5)",
            }}
          >
            {scene.caption}
          </div>
        </CenteredLayout>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

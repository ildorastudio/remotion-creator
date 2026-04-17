import React from "react";
import { AbsoluteFill, useVideoConfig, useCurrentFrame, staticFile } from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { AudioPlayer } from "../../components/audio/AudioPlayer";
import { AudioVisualizerProps } from "./schema";

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  audioUrl,
  barCount,
  color,
}) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const audioAsset = audioUrl.startsWith("http") ? audioUrl : staticFile(audioUrl.replace(/^\/public\//, ""));

  const audioData = useAudioData(audioAsset);

  if (!audioData) {
    return null;
  }

  const visualization = visualizeAudio({
    fps,
    frame,
    audioData,
    numberOfSamples: barCount,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#121212" }}>
      <AudioPlayer src={audioUrl} />
      
      <div
        style={{
          display: "flex",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        {visualization.map((v, i) => {
          return (
            <div
              key={i}
              style={{
                width: 20,
                height: v * 400,
                backgroundColor: color,
                borderRadius: 10,
                boxShadow: `0 0 20px ${color}88`,
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

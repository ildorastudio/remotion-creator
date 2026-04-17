import React from "react";
import { Audio, interpolate, useCurrentFrame, useVideoConfig, staticFile } from "remotion";

interface AudioPlayerProps {
  src: string;
  volume?: number;
  fadeInDuration?: number;
  fadeOutDuration?: number;
  startFrom?: number;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  src,
  volume = 1,
  fadeInDuration = 30,
  fadeOutDuration = 30,
  startFrom = 0,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const volumeLevel = interpolate(
    frame,
    [0, fadeInDuration, durationInFrames - fadeOutDuration, durationInFrames],
    [0, volume, volume, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <Audio
      src={src.startsWith("http") ? src : staticFile(src)}
      volume={volumeLevel}
      startFrom={startFrom}
    />
  );
};


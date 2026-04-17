# Capability: Audio Support and Extraction

## Technical Detail

Remotion treats `<Audio />` functionally much like images or text. Remotion synchronizes it strictly with FFmpeg when bundled.

### Embedding Audio
You can pull MP3, WAV, or AAC files via HTTP URLs or locally.

```tsx
import { Audio } from "remotion";
import myMusic from "./soundtrack.mp3";

export const VideoWithSound = () => {
  return (
    <AbsoluteFill>
      <Audio src={myMusic} volume={0.8} />
      {/* Visuals below */}
    </AbsoluteFill>
  );
};
```

### Intelligent Features

- **Volume Fading**: By using the `interpolate` module combined with `useCurrentFrame()`, you can fade audio tracks in and out over time without external audio splicing.
- **Trimming and Offsets**: Sequences act as bounds. If an `<Audio />` is placed inside a `<Sequence from={30} duration={60} />`, the audio file automatically seeks and starts playing its 1-second mark exactly at frame 30! This removes the need for complex metadata handling.

### The AudioVisualizer Package (`@remotion/media-utils`)

Because Remotion runs on Node and Chromium, we can extract binary waveform data using an API called `getAudioData()`.

```tsx
// Abstract implementation concept
const audioData = useAudioData(myMusic);
const visualizedData = useAudioVisualization({
  resolvedAudioData: audioData,
  frame,
  fps
});
// Render frequency bars based on visualizedData heights
```
This feature powers dynamic music podcasts, Spotify wraparounds, or EQ layers seamlessly rendering mathematically precise audio visualizations.

import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { audioVisualizerSchema } from "./schema";
import { AudioVisualizer } from "./AudioVisualizer";
import { AudioVisualizerProps } from "./schema";

export const audioVisualizerMetadata: TemplateDefinition<AudioVisualizerProps> = {
  id: "05-audio-visualizer",
  version: "1.0.0",
  category: "utility",
  title: "Audio Visualizer",
  description: "A synchronized waveform visualizer for audio files.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  defaultProps: {
    audioUrl: "sample-audio.mp3",
    barCount: 64,
    color: "#1db954",
  },
  schema: audioVisualizerSchema,
  component: AudioVisualizer,
};

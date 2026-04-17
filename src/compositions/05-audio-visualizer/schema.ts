import { z } from "zod";

export const audioVisualizerSchema = z.object({
  audioUrl: z.string(),
  barCount: z.number().default(64),
  color: z.string().default("#1db954"),
});

export type AudioVisualizerProps = z.infer<typeof audioVisualizerSchema>;

import { z } from "zod";

const ModelSchema = z.object({
  name: z.string(),
  tagline: z.string(),
  color: z.string(),
  scores: z.object({
    speed: z.number().min(0).max(100),
    reasoning: z.number().min(0).max(100),
    creativity: z.number().min(0).max(100),
    coding: z.number().min(0).max(100),
    costEfficiency: z.number().min(0).max(100),
  }),
});

export const ModelComparisonSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  models: z.array(ModelSchema),
  theme: z.object({
    backgroundColor: z.string(),
    gridColor: z.string(),
    textColor: z.string(),
    labelColor: z.string(),
  }),
});

export type ModelComparisonProps = z.infer<typeof ModelComparisonSchema>;

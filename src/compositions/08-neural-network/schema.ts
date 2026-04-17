import { z } from "zod";

export const NeuralNetworkSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  layers: z.array(z.object({
    label: z.string(),
    nodes: z.number().min(1).max(8),
  })),
  theme: z.object({
    backgroundColor: z.string(),
    nodeColor: z.string(),
    connectionColor: z.string(),
    activeColor: z.string(),
    textColor: z.string(),
  }),
});

export type NeuralNetworkProps = z.infer<typeof NeuralNetworkSchema>;

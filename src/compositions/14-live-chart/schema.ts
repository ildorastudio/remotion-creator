import { z } from "zod";

const DataPointSchema = z.object({
  label: z.string(),
  value: z.number(),
});

export const LiveChartSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  yAxisLabel: z.string(),
  data: z.array(DataPointSchema).min(2),
  accentColor: z.string(),
  backgroundColor: z.string(),
  textColor: z.string(),
  gridColor: z.string(),
});

export type LiveChartProps = z.infer<typeof LiveChartSchema>;

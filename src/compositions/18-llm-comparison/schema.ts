import { z } from "zod";

export const LlmComparisonSchema = z.object({
  showSubtitle: z.boolean().default(true),
});

export type LlmComparisonProps = z.infer<typeof LlmComparisonSchema>;

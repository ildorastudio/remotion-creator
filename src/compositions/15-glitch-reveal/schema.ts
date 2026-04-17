import { z } from "zod";

export const GlitchRevealSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  systemLabel: z.string(),
  accentColor: z.string(),
  backgroundColor: z.string(),
});

export type GlitchRevealProps = z.infer<typeof GlitchRevealSchema>;

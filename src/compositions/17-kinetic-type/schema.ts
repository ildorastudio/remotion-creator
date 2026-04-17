import { z } from "zod";

export const KineticTypeSchema = z.object({
  words: z.array(z.string()).min(3).max(3),
  tagline: z.string(),
  textColor: z.string(),
  backgroundColor: z.string(),
  accentColor: z.string(),
});

export type KineticTypeProps = z.infer<typeof KineticTypeSchema>;

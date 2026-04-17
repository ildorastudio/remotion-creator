import { z } from "zod";

export const CinematicRevealSchema = z.object({
  brandName: z.string(),
  tagline: z.string(),
  category: z.string(),
  accentColor: z.string(),
  backgroundColor: z.string(),
  textColor: z.string(),
});

export type CinematicRevealProps = z.infer<typeof CinematicRevealSchema>;

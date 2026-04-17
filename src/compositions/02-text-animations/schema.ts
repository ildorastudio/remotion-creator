import { z } from "zod";

export const textAnimationsSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  typewriterText: z.string(),
});

export type TextAnimationsProps = z.infer<typeof textAnimationsSchema>;

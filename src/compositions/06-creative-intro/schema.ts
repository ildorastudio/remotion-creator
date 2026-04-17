import { z } from "zod";

export const CreativeIntroSchema = z.object({
  title: z.string().default("ANTIGRAVITY"),
  subtitle: z.string().default("Pioneering the Future of Agentic Coding"),
  theme: z.object({
    primaryColor: z.string().default("#a855f7"), // Purple
    secondaryColor: z.string().default("#06b6d4"), // Cyan
    backgroundColor: z.string().default("#030712"), // Darkest slate
    textColor: z.string().default("#f8fafc"), // Slate white
  }),
});

export type CreativeIntroProps = z.infer<typeof CreativeIntroSchema>;

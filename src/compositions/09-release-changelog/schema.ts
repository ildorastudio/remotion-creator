import { z } from "zod";

const FeatureSchema = z.object({
  type: z.enum(["feature", "fix", "improvement", "breaking"]),
  title: z.string(),
  description: z.string(),
  tag: z.string(),
});

export const ReleaseChangelogSchema = z.object({
  product: z.string(),
  version: z.string(),
  releaseDate: z.string(),
  tagline: z.string(),
  features: z.array(FeatureSchema),
  theme: z.object({
    backgroundColor: z.string(),
    primaryColor: z.string(),
    textColor: z.string(),
    mutedColor: z.string(),
  }),
});

export type ReleaseChangelogProps = z.infer<typeof ReleaseChangelogSchema>;

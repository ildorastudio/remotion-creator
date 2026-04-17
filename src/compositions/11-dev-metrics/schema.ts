import { z } from "zod";

export const DevMetricsSchema = z.object({
  developerName: z.string(),
  username: z.string(),
  avatarInitials: z.string(),
  year: z.number(),
  // In real usage these would be fetched, but we define them as props
  // to allow parameterized override; the component also demos delayRender
  metrics: z.object({
    commits: z.number(),
    pullRequests: z.number(),
    reviews: z.number(),
    issues: z.number(),
    streak: z.number(),
    linesAdded: z.number(),
  }),
  languages: z.array(z.object({
    name: z.string(),
    percentage: z.number(),
    color: z.string(),
  })),
  theme: z.object({
    backgroundColor: z.string(),
    cardColor: z.string(),
    primaryColor: z.string(),
    textColor: z.string(),
    mutedColor: z.string(),
  }),
});

export type DevMetricsProps = z.infer<typeof DevMetricsSchema>;

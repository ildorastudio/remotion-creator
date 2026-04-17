import { z } from "zod";

export const AiReportCardSchema = z.object({
  userName: z.string(),
  modelUsed: z.string(),
  stats: z.object({
    conversations: z.number(),
    tokensUsed: z.number(),
    tasksCompleted: z.number(),
    hoursAssisted: z.number(),
  }),
  topCategory: z.string(),
  theme: z.object({
    primaryColor: z.string(),
    accentColor: z.string(),
    backgroundColor: z.string(),
    textColor: z.string(),
  }),
});

export type AiReportCardProps = z.infer<typeof AiReportCardSchema>;

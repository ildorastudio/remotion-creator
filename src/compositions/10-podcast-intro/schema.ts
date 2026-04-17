import { z } from "zod";

export const PodcastIntroSchema = z.object({
  showName: z.string(),
  episodeNumber: z.number(),
  episodeTitle: z.string(),
  hostName: z.string(),
  guestName: z.string(),
  audioUrl: z.string(),
  theme: z.object({
    backgroundColor: z.string(),
    primaryColor: z.string(),
    accentColor: z.string(),
    textColor: z.string(),
  }),
});

export type PodcastIntroProps = z.infer<typeof PodcastIntroSchema>;

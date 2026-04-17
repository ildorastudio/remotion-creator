import { z } from "zod";

export const socialPostSchema = z.object({
  username: z.string(),
  avatarUrl: z.string(),
  postDate: z.string(),
  imageText: z.string(),
  backgroundColor: z.string(),
});

export type SocialPostProps = z.infer<typeof socialPostSchema>;

import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { socialPostSchema } from "./schema";
import { SocialPost } from "./SocialPost";
import { SocialPostProps } from "./schema";

export const socialPostMetadata: TemplateDefinition<SocialPostProps> = {
  id: "04-social-post",
  version: "1.0.0",
  category: "social",
  title: "Social Post",
  description: "A vertical story-style post for social media.",
  width: DEFAULTS.portrait.width,
  height: DEFAULTS.portrait.height,
  fps: DEFAULTS.fps,
  defaultProps: {
    username: "@antigravity_ai",
    avatarUrl: "https://github.com/shadcn.png",
    postDate: "April 14, 2026",
    imageText: "Code Your Dreams into Reality",
    backgroundColor: "#6366f1",
  },
  schema: socialPostSchema,
  component: SocialPost,
};

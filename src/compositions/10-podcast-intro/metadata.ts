import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { PodcastIntro } from "./PodcastIntro";
import { PodcastIntroProps, PodcastIntroSchema } from "./schema";

export const podcastIntroMetadata: TemplateDefinition<PodcastIntroProps> = {
  id: "10-podcast-intro",
  version: "1.0.0",
  category: "creative",
  title: "Podcast Intro",
  description: "An animated podcast intro with synced audio waveform visualization.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  schema: PodcastIntroSchema,
  defaultProps: {
    showName: "The Inference Engine",
    episodeNumber: 42,
    episodeTitle: "Claude 3.7 and the Future of Agentic AI",
    hostName: "Alex Chen",
    guestName: "Adarsh Kumar",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    theme: {
      backgroundColor: "#0c0c14",
      primaryColor: "#8b5cf6",
      accentColor: "#f59e0b",
      textColor: "#fafafa",
    },
  },
  component: PodcastIntro,
};

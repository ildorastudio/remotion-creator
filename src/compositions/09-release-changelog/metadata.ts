import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { ReleaseChangelog } from "./ReleaseChangelog";
import { ReleaseChangelogProps, ReleaseChangelogSchema } from "./schema";

export const releaseChangelogMetadata: TemplateDefinition<ReleaseChangelogProps> = {
  id: "09-release-changelog",
  version: "1.0.0",
  category: "marketing",
  title: "Release Changelog",
  description: "A software release changelog video using Sequences to present features one by one.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  schema: ReleaseChangelogSchema,
  calculateDuration: (props) => props.features.length * 90 + 60,
  defaultProps: {
    product: "Claude",
    version: "v3.7",
    releaseDate: "April 2026",
    tagline: "Faster. Smarter. More capable than ever.",
    features: [
      {
        type: "feature",
        title: "Extended Thinking",
        description: "Claude now reasons through complex problems step by step before answering.",
        tag: "AI",
      },
      {
        type: "improvement",
        title: "2x Faster Response",
        description: "Optimized inference pipeline delivers results in half the time.",
        tag: "Performance",
      },
      {
        type: "feature",
        title: "Computer Use",
        description: "Control desktop interfaces and automate workflows with natural language.",
        tag: "Agentic",
      },
      {
        type: "fix",
        title: "Improved Code Generation",
        description: "Fewer hallucinations, better syntax accuracy across 40+ languages.",
        tag: "Engineering",
      },
      {
        type: "breaking",
        title: "Legacy API Sunset",
        description: "v1 API endpoints will be removed. Migrate to v3 for enhanced features.",
        tag: "Breaking",
      },
    ],
    theme: {
      backgroundColor: "#0f172a",
      primaryColor: "#3b82f6",
      textColor: "#f1f5f9",
      mutedColor: "#64748b",
    },
  },
  component: ReleaseChangelog,
};

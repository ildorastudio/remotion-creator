import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { DevMetrics } from "./DevMetrics";
import { DevMetricsProps, DevMetricsSchema } from "./schema";

export const devMetricsMetadata: TemplateDefinition<DevMetricsProps> = {
  id: "11-dev-metrics",
  version: "1.0.0",
  category: "data-viz",
  title: "Developer Metrics",
  description:
    "A developer activity dashboard using delayRender/continueRender to simulate async data fetching.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  schema: DevMetricsSchema,
  defaultProps: {
    developerName: "Adarsh Kumar",
    username: "ildora",
    avatarInitials: "AK",
    year: 2026,
    metrics: {
      commits: 847,
      pullRequests: 203,
      reviews: 156,
      issues: 94,
      streak: 42,
      linesAdded: 127500,
    },
    languages: [
      { name: "TypeScript", percentage: 45, color: "#3178c6" },
      { name: "Python", percentage: 28, color: "#3572A5" },
      { name: "Rust", percentage: 15, color: "#dea584" },
      { name: "Go", percentage: 12, color: "#00ADD8" },
    ],
    theme: {
      backgroundColor: "#0d1117",
      cardColor: "#161b22",
      primaryColor: "#238636",
      textColor: "#e6edf3",
      mutedColor: "#848d97",
    },
  },
  component: DevMetrics,
};

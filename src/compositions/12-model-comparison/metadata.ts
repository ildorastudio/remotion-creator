import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { ModelComparison } from "./ModelComparison";
import { ModelComparisonProps, ModelComparisonSchema } from "./schema";

export const modelComparisonMetadata: TemplateDefinition<ModelComparisonProps> = {
  id: "12-model-comparison",
  version: "1.0.0",
  category: "data-viz",
  title: "Model Comparison",
  description:
    "An animated radar chart comparing Claude model capabilities using SVG and spring animations.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  durationInFrames: 210,
  schema: ModelComparisonSchema,
  defaultProps: {
    title: "Claude Model Lineup",
    subtitle: "Choose the right model for your use case",
    models: [
      {
        name: "Claude Haiku",
        tagline: "Lightning fast",
        color: "#06b6d4",
        scores: {
          speed: 95,
          reasoning: 72,
          creativity: 68,
          coding: 75,
          costEfficiency: 98,
        },
      },
      {
        name: "Claude Sonnet",
        tagline: "Best balance",
        color: "#8b5cf6",
        scores: {
          speed: 78,
          reasoning: 88,
          creativity: 85,
          coding: 90,
          costEfficiency: 82,
        },
      },
      {
        name: "Claude Opus",
        tagline: "Maximum intelligence",
        color: "#f59e0b",
        scores: {
          speed: 52,
          reasoning: 98,
          creativity: 97,
          coding: 96,
          costEfficiency: 55,
        },
      },
    ],
    theme: {
      backgroundColor: "#030712",
      gridColor: "#1e293b",
      textColor: "#f8fafc",
      labelColor: "#94a3b8",
    },
  },
  component: ModelComparison,
} as TemplateDefinition<ModelComparisonProps>;

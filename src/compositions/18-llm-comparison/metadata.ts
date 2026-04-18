import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { LlmComparison } from "./LlmComparison";
import { LlmComparisonProps, LlmComparisonSchema } from "./schema";
import { TOTAL_FRAMES } from "./data";

export const llmComparisonMetadata: TemplateDefinition<LlmComparisonProps> = {
  id: "18-llm-comparison",
  version: "1.0.0",
  category: "marketing",
  title: "Which AI Should I Use?",
  description:
    "A 17-scene explainer video covering OpenAI, Anthropic Claude, Google Gemini, Qwen, Kimi, Minimax, Nvidia, and Xiaomi — unbiased, version-free, beginner-friendly.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  schema: LlmComparisonSchema,
  calculateDuration: () => TOTAL_FRAMES,
  defaultProps: {
    showSubtitle: true,
  },
  tags: ["ai", "llm", "explainer", "comparison", "education"],
  component: LlmComparison,
};

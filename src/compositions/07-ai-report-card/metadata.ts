import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { AiReportCard } from "./AiReportCard";
import { AiReportCardProps, AiReportCardSchema } from "./schema";

export const aiReportCardMetadata: TemplateDefinition<AiReportCardProps> = {
  id: "07-ai-report-card",
  version: "1.0.0",
  category: "data-viz",
  title: "AI Report Card",
  description: "A personalized AI usage report card powered by parameterized generation.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  schema: AiReportCardSchema,
  defaultProps: {
    userName: "Adarsh",
    modelUsed: "Claude Sonnet",
    stats: {
      conversations: 1247,
      tokensUsed: 8540000,
      tasksCompleted: 892,
      hoursAssisted: 156,
    },
    topCategory: "Software Engineering",
    theme: {
      backgroundColor: "#0a0a0f",
      primaryColor: "#7c3aed",
      accentColor: "#06b6d4",
      textColor: "#f8fafc",
    },
  },
  calculateDuration: () => 210,
  component: AiReportCard,
};

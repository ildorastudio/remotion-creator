import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { LiveChart } from "./LiveChart";
import { LiveChartProps, LiveChartSchema } from "./schema";

export const liveChartMetadata: TemplateDefinition<LiveChartProps> = {
  id: "14-live-chart",
  version: "1.0.0",
  category: "data-viz",
  title: "Live Line Chart",
  description:
    "Animated SVG line chart with stroke-dashoffset path drawing, moving endpoint dot, clip-path area fill reveal, animated axes, and a floating peak callout.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  calculateDuration: () => 270,
  defaultProps: {
    title: "Monthly Revenue",
    subtitle: "Q1–Q4 2025 Performance",
    yAxisLabel: "K",
    data: [
      { label: "Jan", value: 42 },
      { label: "Feb", value: 58 },
      { label: "Mar", value: 51 },
      { label: "Apr", value: 74 },
      { label: "May", value: 68 },
      { label: "Jun", value: 89 },
      { label: "Jul", value: 95 },
      { label: "Aug", value: 82 },
      { label: "Sep", value: 110 },
      { label: "Oct", value: 104 },
      { label: "Nov", value: 128 },
      { label: "Dec", value: 145 },
    ],
    accentColor: "#3b82f6",
    backgroundColor: "#060d1f",
    textColor: "#e2e8f0",
    gridColor: "#1e2d4a",
  },
  schema: LiveChartSchema,
  component: LiveChart,
};

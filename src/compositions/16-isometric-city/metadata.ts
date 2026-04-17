import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { IsometricCity } from "./IsometricCity";
import { IsometricCityProps, IsometricCitySchema } from "./schema";

export const isometricCityMetadata: TemplateDefinition<IsometricCityProps> = {
  id: "16-isometric-city",
  version: "1.0.0",
  category: "data-viz",
  title: "Isometric City Chart",
  description:
    "3D-projected SVG bar chart where buildings represent data values, with staggered height-growth animation, shaded isometric faces, and floating value labels.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  calculateDuration: () => 270,
  defaultProps: {
    title: "Global AI Adoption",
    subtitle: "Market penetration by sector — 2025",
    data: [
      { label: "Finance", value: 92 },
      { label: "Health", value: 78 },
      { label: "Transport", value: 83 },
      { label: "Retail", value: 61 },
      { label: "Energy", value: 57 },
      { label: "Media", value: 69 },
      { label: "Education", value: 45 },
      { label: "Gov", value: 38 },
    ],
    primaryColor: "#4f46e5",
    backgroundColor: "#050816",
    textColor: "#e2e8f0",
    accentColor: "#818cf8",
  },
  schema: IsometricCitySchema,
  component: IsometricCity,
};

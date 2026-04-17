import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { CinematicReveal } from "./CinematicReveal";
import { CinematicRevealProps, CinematicRevealSchema } from "./schema";

export const cinematicRevealMetadata: TemplateDefinition<CinematicRevealProps> = {
  id: "13-cinematic-reveal",
  version: "1.0.0",
  category: "creative",
  title: "Cinematic Brand Reveal",
  description:
    "Premium brand reveal using blur-to-focus typography, SVG stroke-dasharray corner bracket draw, clip-path wipe reveal, and a 3D perspective card entrance.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  calculateDuration: () => 240,
  defaultProps: {
    brandName: "NEXUS",
    tagline: "The future of intelligent systems",
    category: "Technology Platform",
    accentColor: "#00d4ff",
    backgroundColor: "#020810",
    textColor: "#f0f8ff",
  },
  schema: CinematicRevealSchema,
  component: CinematicReveal,
};

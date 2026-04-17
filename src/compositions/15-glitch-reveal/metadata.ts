import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { GlitchReveal } from "./GlitchReveal";
import { GlitchRevealProps, GlitchRevealSchema } from "./schema";

export const glitchRevealMetadata: TemplateDefinition<GlitchRevealProps> = {
  id: "15-glitch-reveal",
  version: "1.0.0",
  category: "creative",
  title: "Cyberpunk Glitch Reveal",
  description:
    "Cyberpunk text reveal with RGB channel split, text scramble animation, horizontal slice displacement, repeating-gradient scanlines, and neon text-shadow glow.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  calculateDuration: () => 210,
  defaultProps: {
    title: "SYSTEM OVERRIDE",
    subtitle: "Initializing neural interface...",
    systemLabel: "ACCESS GRANTED",
    accentColor: "#00ff41",
    backgroundColor: "#000000",
  },
  schema: GlitchRevealSchema,
  component: GlitchReveal,
};

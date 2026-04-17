import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { KineticType } from "./KineticType";
import { KineticTypeProps, KineticTypeSchema } from "./schema";

export const kineticTypeMetadata: TemplateDefinition<KineticTypeProps> = {
  id: "17-kinetic-type",
  version: "1.0.0",
  category: "creative",
  title: "Kinetic Typography",
  description:
    "Full-screen kinetic typography with clip-path directional wipe reveals, 3D rotateX perspective flip, scale-from-large entrance, hue-rotate gradient sweep, and white flash-cut transitions.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  calculateDuration: () => 210,
  defaultProps: {
    words: ["CREATE", "DISRUPT", "LAUNCH"],
    tagline: "Build the future. Ship today.",
    textColor: "#ffffff",
    backgroundColor: "#000000",
    accentColor: "#ff6b35",
  },
  schema: KineticTypeSchema,
  component: KineticType,
};

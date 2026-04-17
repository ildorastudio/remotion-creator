import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { textAnimationsSchema } from "./schema";
import { TextAnimations } from "./TextAnimations";
import { TextAnimationsProps } from "./schema";

export const textAnimationsMetadata: TemplateDefinition<TextAnimationsProps> = {
  id: "02-text-animations",
  version: "1.0.0",
  category: "foundation",
  title: "Text Animations",
  description: "Showcase various text animation techniques.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  defaultProps: {
    title: "Dynamic Text",
    subtitle: "Built with Remotion",
    typewriterText: "Initializing system... Loading assets...",
  },
  schema: textAnimationsSchema,
  component: TextAnimations,
};

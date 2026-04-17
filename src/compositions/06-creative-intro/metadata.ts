import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { CreativeIntro } from "./CreativeIntro";
import { CreativeIntroProps, CreativeIntroSchema } from "./schema";

export const creativeIntroMetadata: TemplateDefinition<CreativeIntroProps> = {
  id: "06-creative-intro",
  version: "1.0.0",
  category: "creative",
  title: "Creative Intro",
  description: "A visually stunning, high-energy introduction with geometric animations and particles.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  schema: CreativeIntroSchema,
  defaultProps: {
    title: "ANTIGRAVITY",
    subtitle: "pioneering the future of agentic coding",
    theme: {
      primaryColor: "#a855f7",
      secondaryColor: "#06b6d4",
      backgroundColor: "#030712",
      textColor: "#f8fafc",
    },
  },
  component: CreativeIntro,
};

import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { HelloWorld } from "./HelloWorld";
import { HelloWorldProps, HelloWorldSchema } from "./schema";

export const helloWorldMetadata: TemplateDefinition<HelloWorldProps> = {
  id: "01-hello-world",
  version: "1.0.0",
  category: "foundation",
  title: "Hello World",
  description: "A simple introduction template with animated title and subtitle.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  schema: HelloWorldSchema,
  defaultProps: {
    title: "Hello Remotion!",
    subtitle: "Welcome to the world of programmatic video.",
    theme: {
      primaryColor: "#000000",
      secondaryColor: "#0070f3",
      textColor: "#ffffff",
    },
  },
  component: HelloWorld,
};

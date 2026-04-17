import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { sceneSlideshowSchema } from "./schema";
import { SceneSlideshow } from "./SceneSlideshow";
import { SceneSlideshowProps } from "./schema";

export const sceneSlideshowMetadata: TemplateDefinition<SceneSlideshowProps> = {
  id: "03-scene-slideshow",
  version: "1.0.0",
  category: "marketing",
  title: "Scene Slideshow",
  description: "A dynamic slideshow with image scenes and captions.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  defaultProps: {
    scenes: [
      {
        imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80",
        caption: "Explore the Mountains",
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80",
        caption: "Relax by the Sea",
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=80",
        caption: "Deep in the Forest",
      },
    ],
  },
  schema: sceneSlideshowSchema,
  calculateDuration: (props) => props.scenes.length * DEFAULTS.fps,
  component: SceneSlideshow,
};

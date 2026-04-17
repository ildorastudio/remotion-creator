import { z } from "zod";

export const sceneSlideshowSchema = z.object({
  scenes: z.array(
    z.object({
      imageUrl: z.string(),
      caption: z.string(),
    })
  ),
});

export type SceneSlideshowProps = z.infer<typeof sceneSlideshowSchema>;

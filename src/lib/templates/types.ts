import { z } from "zod";

export type TemplateCategory = "foundation" | "social" | "marketing" | "data-viz" | "utility" | "creative";

export interface TemplateDefinition<TProps = any> {
  id: string;
  version: string;
  category: TemplateCategory;
  title: string;
  description: string;
  width: number;
  height: number;
  fps: number;
  defaultProps: TProps;
  schema: z.ZodSchema<TProps>;
  calculateDuration?: (props: TProps) => number;
  tags?: string[];
  component: React.ComponentType<TProps>;
}

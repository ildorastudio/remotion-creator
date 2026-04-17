import { z } from "zod";

const BuildingSchema = z.object({
  label: z.string(),
  value: z.number().min(0).max(100),
});

export const IsometricCitySchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  data: z.array(BuildingSchema).min(1).max(16),
  primaryColor: z.string(),
  backgroundColor: z.string(),
  textColor: z.string(),
  accentColor: z.string(),
});

export type IsometricCityProps = z.infer<typeof IsometricCitySchema>;

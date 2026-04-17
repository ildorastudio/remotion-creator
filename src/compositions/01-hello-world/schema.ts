import { z } from "zod";

export const HelloWorldSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  theme: z.object({
    primaryColor: z.string(),
    secondaryColor: z.string(),
    textColor: z.string(),
  }),
});

export type HelloWorldProps = z.infer<typeof HelloWorldSchema>;

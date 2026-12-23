import { z } from "zod";

// Mirrors the public content_leads INSERT policy.
export const contentLeadSchema = z.object({
  email: z.string().trim().min(6).max(320)
    .regex(/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/, "Enter a valid email address"),
  name: z.string().max(120).nullish(),
  source: z.string().max(120).nullish(),
  tool: z.string().max(120).nullish(),
});
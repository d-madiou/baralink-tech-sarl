import { z } from "zod";
import { serviceSlugs } from "@/lib/site";

export const budgetOptions = [
  "lt10",
  "10to25",
  "25to50",
  "50to100",
  "gt100",
  "unknown",
] as const;
export const serviceOptions = [...serviceSlugs, "other"] as const;

/**
 * Error messages are translation keys under `contactPage.errors`,
 * so the same schema serves French and English on client and server.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "nameRequired").max(120, "nameRequired"),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  email: z.string().trim().email("emailInvalid"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s().-]{6,20}$/, "phoneInvalid")
    .optional()
    .or(z.literal("")),
  service: z.enum(serviceOptions, { error: "serviceRequired" }),
  budget: z.enum(budgetOptions, { error: "budgetRequired" }),
  message: z.string().trim().min(20, "messageMin").max(2000, "messageMax"),
  consent: z.literal(true, { error: "consentRequired" }),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactErrorKey =
  | "nameRequired"
  | "emailInvalid"
  | "phoneInvalid"
  | "serviceRequired"
  | "budgetRequired"
  | "messageMin"
  | "messageMax"
  | "consentRequired";

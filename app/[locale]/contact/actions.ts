"use server";

import { contactSchema } from "@/lib/contact-schema";

export type ContactResult =
  | { ok: true }
  | { ok: false; fieldErrors?: Record<string, string[] | undefined> };

/**
 * Contact form server action. Sending is stubbed: the input is validated and logged.
 * TODO(email): send the message (e.g. Resend / SMTP) and add spam protection (rate limit, honeypot or captcha).
 */
export async function submitContact(input: unknown): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const { name, company, email, service, budget } = parsed.data;
  console.info("[contact] new request", {
    name,
    company,
    email,
    service,
    budget,
    at: new Date().toISOString(),
  });
  return { ok: true };
}

import { isEmail } from "./email";

export const NEWSLETTER_API_PATH = "/api/newsletter";

export type NewsletterRequest = {
  email: string;
  website?: string;
};

export function cleanEmail(value: string): string {
  return value.replace(/[\p{Cf}\p{Cc}]/gu, "").trim();
}

export function parseNewsletterRequest(body: unknown): { email: string; isBot: boolean } | null {
  if (typeof body !== "object" || body === null) return null;
  const { email: rawEmail, website } = body as Record<string, unknown>;
  if (typeof rawEmail !== "string") return null;
  const email = cleanEmail(rawEmail);
  if (!isEmail(email)) return null;
  return { email, isBot: typeof website === "string" && website !== "" };
}

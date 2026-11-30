import { z } from 'zod';

export const ExplainerOutput = z.object({
  red_flags: z.array(z.string()),
  why: z.array(z.string()),
  next_step: z.string(),
  verify_reminder: z.string(),
});

export function redactSensitive(text: string): { redacted: string; found: boolean } {
  const patterns = [
    /\b\d{6}\b/g, // OTP
    /\b\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\b/g, // card-like
    /\b\d{10,11}\b/g, // account/phone-like
  ];
  let found = false;
  let out = text;
  for (const re of patterns) {
    if (re.test(out)) {
      found = true;
      out = out.replace(re, '[REDACTED]');
    }
  }
  return { redacted: out, found };
}

export function extractUrls(text: string): string[] {
  const m = text.match(/https?:\/\/[^\s)]+/gi) ?? [];
  return [...new Set(m)].slice(0, 5);
}

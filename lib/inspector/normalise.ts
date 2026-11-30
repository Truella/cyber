import type { ParsedInput } from './types';

export const MAX_URL_LENGTH = 2048;

const SCHEME_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//;

export function normalise(input: string): ParsedInput {
  const trimmed = (input ?? '').trim();

  if (!trimmed) {
    return { url: null, error: 'Empty link. Paste a link to check it.' };
  }

  if (trimmed.length > MAX_URL_LENGTH) {
    return {
      url: null,
      error: `Link is too long (${trimmed.length} characters, limit ${MAX_URL_LENGTH}).`,
    };
  }

  // Reject internal whitespace (pasted with spaces/newlines inside).
  if (/\s/.test(trimmed)) {
    return { url: null, error: 'Link contains spaces. Paste a single link.' };
  }

  const withScheme = SCHEME_RE.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const url = new URL(withScheme);
    return { url, error: null };
  } catch {
    return { url: null, error: 'We could not parse this link.' };
  }
}

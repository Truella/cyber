import { toUnicode } from 'punycode';
import type { HostInfo } from './types';

export function extractHost(url: URL): HostInfo {
  const rawHost = url.hostname.toLowerCase();
  const host = rawHost.endsWith('.') ? rawHost.slice(0, -1) : rawHost;

  return {
    host,
    hasUserinfo: url.username !== '' || url.password !== '',
    port: url.port,
    protocol: url.protocol.toLowerCase(),
    pathAndQuery: `${url.pathname}${url.search}${url.hash}`,
  };
}

export function decodeHost(host: string): {
  unicodeHost: string;
  isPunycode: boolean;
  mixedScript: boolean;
} {
  const labels = host.split('.');
  const isPunycode = labels.some((l) => l.startsWith('xn--'));

  let unicodeHost = host;
  try {
    unicodeHost = toUnicode(host);
  } catch {
    unicodeHost = host;
  }

  return { unicodeHost, isPunycode, mixedScript: detectMixedScript(unicodeHost) };
}

const CYRILLIC_RE = /[\u0400-\u04FF]/;
const GREEK_RE = /[\u0370-\u03FF]/;
const ARMENIAN_RE = /[\u0530-\u058F]/;
const HEBREW_RE = /[\u0590-\u05FF]/;
const ARABIC_RE = /[\u0600-\u06FF]/;
const CJK_RE = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF]/;
const LATIN_RE = /[a-zA-Z]/;

export function detectMixedScript(host: string): boolean {
  if (!LATIN_RE.test(host)) return false;
  return (
    CYRILLIC_RE.test(host) ||
    GREEK_RE.test(host) ||
    ARMENIAN_RE.test(host) ||
    HEBREW_RE.test(host) ||
    ARABIC_RE.test(host) ||
    CJK_RE.test(host)
  );
}

import { getDomain, parse } from 'tldts';

export function registeredDomain(host: string): string | null {
  if (!host) return null;
  if (isIpHost(host)) return null;
  try {
    const domain = getDomain(host, { allowPrivateDomains: false });
    return domain ? domain.toLowerCase() : null;
  } catch {
    return null;
  }
}

export function isIpHost(host: string): boolean {
  const h = host.toLowerCase();
  if (h.includes(':')) {
    // Possible IPv6 (URL.hostname strips brackets).
    return /^[0-9a-f:.]+$/i.test(h) && h.includes(':');
  }
  const parts = h.split('.');
  if (parts.length !== 4) return false;
  return parts.every((p) => {
    if (!/^\d+$/.test(p)) return false;
    const n = Number(p);
    return n >= 0 && n <= 255 && String(n) === String(Number(p)) ? true : n >= 0 && n <= 255;
  });
}

export function isIpParsed(host: string): boolean {
  try {
    return parse(host).isIp === true;
  } catch {
    return false;
  }
}

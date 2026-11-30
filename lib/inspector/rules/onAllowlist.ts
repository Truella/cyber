import type { Rule } from '../types';

function normaliseList(list: string[]): string[] {
  return list
    .map((d) => d.trim().toLowerCase().replace(/\.$/, ''))
    .filter(Boolean);
}

export function isOnAllowlist(host: string, allowlist: string[]): boolean {
  const h = host.toLowerCase();
  for (const official of normaliseList(allowlist)) {
    if (h === official || h.endsWith(`.${official}`)) return true;
  }
  return false;
}

export function officialBaseLabels(allowlist: string[]): string[] {
  const bases = new Set<string>();
  for (const official of normaliseList(allowlist)) {
    const first = official.split('.')[0];
    if (first) bases.add(first);
  }
  return [...bases];
}

export const onAllowlist: Rule = (ctx) => {
  if (ctx.registeredDomain && isOnAllowlist(ctx.host, ctx.allowlist)) {
    return {
      id: 'onAllowlist',
      severity: 'info',
      message: `The real domain ${ctx.registeredDomain} is on the list of official domains.`,
      evidence: ctx.registeredDomain,
    };
  }
  return null;
};

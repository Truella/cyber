import type { Rule } from '../types';

export const officialNameAsSubdomain: Rule = (ctx) => {
  const host = ctx.host.toLowerCase();
  for (const raw of ctx.allowlist) {
    const official = raw.trim().toLowerCase().replace(/\.$/, '');
    if (!official) continue;
    if (host === official || host.endsWith(`.${official}`)) continue;
    if (host.startsWith(`${official}.`) || host.includes(`.${official}.`)) {
      return {
        id: 'officialNameAsSubdomain',
        severity: 'high',
        message: `The official name ${official} appears as a subdomain of a different domain. The real domain is ${ctx.registeredDomain ?? host}.`,
        evidence: host,
      };
    }
    // Also catch official without dots used as full left label, e.g. lasu.edu.ng embedded.
    if (host.includes(official)) {
      return {
        id: 'officialNameAsSubdomain',
        severity: 'high',
        message: `The official name ${official} is embedded in a different domain. The real domain is ${ctx.registeredDomain ?? host}.`,
        evidence: host,
      };
    }
  }
  return null;
};

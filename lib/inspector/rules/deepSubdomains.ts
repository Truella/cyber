import type { Rule } from '../types';

export const deepSubdomains: Rule = (ctx) => {
  if (ctx.isIp) return null;
  const labels = ctx.host.split('.').filter(Boolean);
  if (labels.length >= 5) {
    return {
      id: 'deepSubdomains',
      severity: 'low',
      message: 'This link has many layers before the real domain. Read from the right to find the real domain.',
      evidence: ctx.host,
    };
  }
  return null;
};

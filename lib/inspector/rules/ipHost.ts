import type { Rule } from '../types';

export const ipHost: Rule = (ctx) => {
  if (!ctx.isIp) return null;
  return {
    id: 'ipHost',
    severity: 'high',
    message: 'This link opens a numbered address instead of a named domain. Organisations use named domains.',
    evidence: ctx.host,
  };
};

import type { Rule } from '../types';

export const userinfoTrick: Rule = (ctx) => {
  if (!ctx.hasUserinfo) return null;
  return {
    id: 'userinfoTrick',
    severity: 'high',
    message:
      'This link uses the @ trick. Everything before the last @ is ignored by the browser.',
    evidence: ctx.url.host,
  };
};

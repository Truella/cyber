import type { Rule } from '../types';

export const noHttps: Rule = (ctx) => {
  if (ctx.protocol !== 'http:') return null;
  return {
    id: 'noHttps',
    severity: 'low',
    message: 'This link uses http instead of https. The connection is not encrypted, and https alone never proves trust.',
    evidence: ctx.protocol,
  };
};

import type { Rule } from '../types';

export const homograph: Rule = (ctx) => {
  if (ctx.isPunycode || ctx.mixedScript || /[^\x00-\x7F]/.test(ctx.unicodeHost)) {
    return {
      id: 'homograph',
      severity: 'high',
      message:
        'This domain uses special or foreign letters that can mimic familiar letters.',
      evidence: ctx.isPunycode ? `${ctx.host} (${ctx.unicodeHost})` : ctx.unicodeHost,
    };
  }
  return null;
};

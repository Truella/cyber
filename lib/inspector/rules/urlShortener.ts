import type { Rule } from '../types';

export const SHORTENERS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'ow.ly',
  'is.gd',
  'buff.ly',
  'shorturl.at',
  'tiny.cc',
  'rb.gy',
  'cutt.ly',
  'rebrand.ly',
  's.id',
  'short.link',
  'bl.ink',
  'lnkd.in',
]);

export const urlShortener: Rule = (ctx) => {
  const reg = (ctx.registeredDomain ?? ctx.host).toLowerCase();
  if (SHORTENERS.has(reg)) {
    return {
      id: 'urlShortener',
      severity: 'medium',
      message: `The real domain ${reg} is a link shortener, so the final destination is hidden.`,
      evidence: reg,
    };
  }
  return null;
};

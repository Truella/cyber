import type { Rule } from '../types';

const KEYWORDS = [
  'login',
  'logon',
  'signin',
  'verify',
  'verification',
  'account',
  'secure',
  'update',
  'confirm',
  'password',
  'otp',
  'bank',
  'prize',
  'grant',
  'claim',
  'winner',
  'free',
  'urgent',
];

export const suspiciousPathKeywords: Rule = (ctx) => {
  const hay = ctx.pathAndQuery.toLowerCase();
  const found = KEYWORDS.filter((k) => hay.includes(k));
  if (found.length === 0) return null;
  return {
    id: 'suspiciousPathKeywords',
    severity: found.length >= 2 ? 'medium' : 'low',
    message: `The link path uses pressure words (${found.slice(0, 3).join(', ')}). This is common in lures.`,
    evidence: ctx.pathAndQuery.slice(0, 120),
  };
};

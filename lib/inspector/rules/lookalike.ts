import type { Rule } from '../types';
import { isOnAllowlist } from './onAllowlist';

const EXTRA_WORDS = [
  'portal',
  'login',
  'logon',
  'signin',
  'sign-in',
  'secure',
  'security',
  'verify',
  'verification',
  'account',
  'update',
  'confirm',
  'support',
  'help',
  'service',
  'official',
  'online',
  'web',
  'app',
  'student',
  'scholarship',
  'grant',
];

export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const cur = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = cur;
    }
  }
  return dp[n];
}

function domainWithoutSuffix(registered: string): string {
  // registered = label + . + suffix (suffix may contain dots, e.g. edu.ng).
  // We approximate: first label is the registrable label.
  return registered.split('.')[0];
}

export const lookalikeOfOfficial: Rule = (ctx) => {
  const reg = ctx.registeredDomain;
  if (!reg) return null;
  if (isOnAllowlist(ctx.host, ctx.allowlist)) return null;

  const regLower = reg.toLowerCase();

  for (const raw of ctx.allowlist) {
    const official = raw.trim().toLowerCase().replace(/\.$/, '');
    if (!official) continue;
    if (regLower === official) continue;

    // 1. Typosquat: edit distance on full registered domain.
    if (levenshtein(regLower, official) <= 2) {
      return {
        id: 'lookalikeOfOfficial',
        severity: 'high',
        message: `The real domain ${reg} looks like the official domain ${official} with altered letters.`,
        evidence: reg,
      };
    }

    // 2b. Same base with different suffix, e.g. example.edu.com vs example.edu.
    const officialBase = official.split('.')[0];
    const regLabel = domainWithoutSuffix(regLower);
    // Host contains the official base as a full label but is not allowlisted,
    // e.g. example.edu.com (registered edu.com, subdomain example).
    const hostLabels = ctx.host.toLowerCase().split('.');
    if (officialBase && hostLabels.includes(officialBase)) {
      return {
        id: 'lookalikeOfOfficial',
        severity: 'high',
        message: `This link places ${officialBase} inside a domain that is not official. The real domain is ${reg}, not ${official}.`,
        evidence: reg,
      };
    }
    if (officialBase && regLabel === officialBase) {
      return {
        id: 'lookalikeOfOfficial',
        severity: 'high',
        message: `The real domain ${reg} uses ${officialBase} with the wrong ending. The official domain is ${official}.`,
        evidence: reg,
      };
    }
    if (
      officialBase &&
      regLabel !== officialBase &&
      levenshtein(regLabel, officialBase) <= 2 &&
      Math.max(regLabel.length, officialBase.length) >= 3
    ) {
      return {
        id: 'lookalikeOfOfficial',
        severity: 'high',
        message: `The real domain ${reg} is a close misspelling of ${official}.`,
        evidence: reg,
      };
    }

    // 3. Official base + extra word, e.g. example-portal.com, examplesecure.com.
    if (officialBase && regLabel.includes(officialBase)) {
      const remainder = regLabel.replace(officialBase, '').replace(/^[-_]+|[-_]+$/g, '');
      if (remainder.length > 0) {
        return {
          id: 'lookalikeOfOfficial',
          severity: 'high',
          message: `The real domain ${reg} adds extra words to ${official}. Official sites use the exact domain.`,
          evidence: reg,
        };
      }
    }

    // 4. Extra-word list combined with official base anywhere in registered domain.
    if (
      officialBase &&
      regLower.includes(officialBase) &&
      EXTRA_WORDS.some((w) => regLower.includes(w))
    ) {
      return {
        id: 'lookalikeOfOfficial',
        severity: 'high',
        message: `The real domain ${reg} combines ${officialBase} with words like login or portal. Treat it as impersonation.`,
        evidence: reg,
      };
    }
  }
  return null;
};

import { normalise } from './normalise';
import { extractHost, decodeHost } from './host';
import { registeredDomain, isIpHost } from './psl';
import { explain, REMINDER } from './explain';
import type { InspectResult, RuleContext } from './types';
import { officialNameAsSubdomain } from './rules/officialNameAsSubdomain';
import { userinfoTrick } from './rules/userinfoTrick';
import { lookalikeOfOfficial } from './rules/lookalike';
import { homograph } from './rules/homograph';
import { ipHost } from './rules/ipHost';
import { urlShortener } from './rules/urlShortener';
import { suspiciousPathKeywords } from './rules/suspiciousPathKeywords';
import { deepSubdomains } from './rules/deepSubdomains';
import { noHttps } from './rules/noHttps';
import { onAllowlist } from './rules/onAllowlist';

// Demo institution impersonated across the training examples.
// The real allowlist is managed in Admin (official_domains table).
export const DEFAULT_OFFICIAL_DOMAINS = ['lasu.edu.ng'];

const RULES = [
  officialNameAsSubdomain,
  userinfoTrick,
  lookalikeOfOfficial,
  homograph,
  ipHost,
  urlShortener,
  suspiciousPathKeywords,
  deepSubdomains,
  noHttps,
  onAllowlist,
];

export function inspect(input: string, allowlist: string[] = DEFAULT_OFFICIAL_DOMAINS): InspectResult {
  const cleanAllowlist = (allowlist ?? []).map((d) => d.trim().toLowerCase()).filter(Boolean);

  const { url, error } = normalise(input);

  if (!url || error) {
    const explanation = explain('unknown', null, []);
    return {
      verdict: 'unknown',
      registeredDomain: null,
      host: null,
      flags: [
        {
          id: 'unparsable',
          severity: 'medium',
          message: error ?? 'We could not parse this link.',
          evidence: String(input ?? '').slice(0, 120),
        },
      ],
      notes: [REMINDER, 'Paste a single link starting with http or https.'],
      explanation,
    };
  }

  const hostInfo = extractHost(url);
  const { unicodeHost, isPunycode, mixedScript } = decodeHost(hostInfo.host);
  const reg = registeredDomain(hostInfo.host);
  const isIp = isIpHost(hostInfo.host);

  const ctx: RuleContext = {
    rawInput: input,
    url,
    host: hostInfo.host,
    unicodeHost,
    isPunycode,
    mixedScript,
    registeredDomain: reg,
    allowlist: cleanAllowlist,
    protocol: hostInfo.protocol,
    hasUserinfo: hostInfo.hasUserinfo,
    isIp,
    pathAndQuery: hostInfo.pathAndQuery,
  };

  const flags = RULES.map((rule) => rule(ctx)).filter((f) => f !== null);

  let verdict: InspectResult['verdict'];
  if (flags.some((f) => f.severity === 'high')) {
    verdict = 'red_flags';
  } else if (flags.some((f) => f.id === 'urlShortener' || f.id === 'unparsable')) {
    verdict = 'unknown';
  } else {
    verdict = 'no_red_flags';
  }

  const notes: string[] = [];
  if (verdict === 'no_red_flags') {
    notes.push(REMINDER);
    if (flags.some((f) => f.id === 'onAllowlist')) {
      notes.push('The domain matches the official list you provided.');
    }
    if (flags.length === 0) {
      notes.push('No issues spotted in this static check.');
    }
  } else if (verdict === 'unknown') {
    notes.push('The final destination is hidden. Ask the sender for the full link, or type the official address yourself.');
    notes.push(REMINDER);
  } else {
    notes.push('Do not enter your password, OTP, or account details from this link.');
    notes.push(REMINDER);
  }

  return {
    verdict,
    registeredDomain: reg,
    host: hostInfo.host,
    flags,
    notes,
    explanation: explain(verdict, reg, flags),
  };
}

export type { Flag, InspectResult, Verdict } from './types';
export { REMINDER };

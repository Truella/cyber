import type { Flag, Verdict } from './types';

export const REMINDER =
  'Still confirm through the official site or app you find yourself if you were not expecting this message. STOP, CHECK, VERIFY.';

export function explain(
  verdict: Verdict,
  registeredDomain: string | null,
  flags: Flag[]
): string {
  const lines: string[] = [];

  if (registeredDomain) {
    lines.push(`Real domain: ${registeredDomain}`);
  } else {
    lines.push('Real domain: could not be determined from this link.');
  }

  if (verdict === 'red_flags') {
    lines.push('Result: this link shows red flags. Do not enter details.');
  } else if (verdict === 'unknown') {
    lines.push('Result: destination is hidden or unclear. Treat it with caution.');
  } else {
    lines.push('Result: no red flags found in this check.');
  }

  for (const flag of flags) {
    lines.push(`- ${flag.message}`);
  }

  if (verdict === 'no_red_flags') {
    lines.push(
      'Note: no red flags does not prove trust. Attackers can buy new domains.'
    );
  }

  lines.push(`Reminder: ${REMINDER}`);
  return lines.join('\n');
}

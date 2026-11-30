import dataset from '../lib/inspector/__tests__/dataset.json';
import { inspect } from '../lib/inspector/index';

const ALLOW = ['lasu.edu.ng'];
type Row = { input: string; registeredDomain: string | null; verdict: string };

let correct = 0;
const misses: string[] = [];
for (const row of dataset as Row[]) {
  const r = inspect(row.input, ALLOW);
  const ok = r.verdict === row.verdict && r.registeredDomain === row.registeredDomain;
  if (ok) correct++;
  else console.log(`MISS: ${row.input} expected ${row.verdict}/${row.registeredDomain} got ${r.verdict}/${r.registeredDomain}`);
  if (row.verdict === 'red_flags' && r.verdict === 'no_red_flags') misses.push(row.input);
}
console.log(`\nAgreement: ${correct}/${(dataset as Row[]).length} = ${((correct / (dataset as Row[]).length) * 100).toFixed(1)}%`);
if (misses.length > 0) {
  console.log(`Dangerous misses (red_flags -> no_red_flags):\n${misses.join('\n')}`);
  process.exitCode = 1;
}

import { describe, it, expect } from 'vitest';
import dataset from './dataset.json';
import { inspect } from '../index';

const ALLOW = ['lasu.edu.ng'];

type Row = { input: string; registeredDomain: string | null; verdict: string };

describe('F1 labelled dataset agreement', () => {
  it('reports agreement and has zero dangerous misses', () => {
    const rows = dataset as Row[];
    expect(rows.length).toBeGreaterThanOrEqual(50);

    let correct = 0;
    const misses: string[] = [];
    const mismatches: string[] = [];

    for (const row of rows) {
      const r = inspect(row.input, ALLOW);
      if (r.verdict === row.verdict && r.registeredDomain === row.registeredDomain) {
        correct++;
      } else {
        mismatches.push(
          `${row.input} expected ${row.verdict}/${row.registeredDomain} got ${r.verdict}/${r.registeredDomain}`
        );
      }
      // Dangerous: expected red_flags but got no_red_flags.
      if (row.verdict === 'red_flags' && r.verdict === 'no_red_flags') {
        misses.push(row.input);
      }
    }

    const agreement = correct / rows.length;
    console.log(`Dataset: ${correct}/${rows.length} agreement=${(agreement * 100).toFixed(1)}%`);
    if (mismatches.length > 0) {
      console.log(`Mismatches:\n${mismatches.join('\n')}`);
    }
    if (misses.length > 0) {
      console.log(`DANGEROUS MISSES (expected red_flags, got no_red_flags):\n${misses.join('\n')}`);
    }

    expect(misses).toEqual([]);
    expect(agreement).toBeGreaterThanOrEqual(0.9);
  });
});

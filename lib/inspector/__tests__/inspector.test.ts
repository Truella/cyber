import { describe, it, expect, vi, afterEach } from 'vitest';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { inspect } from '../index';

const ALLOW = ['lasu.edu.ng'];

describe('F1 core test cases (PRD 7.4)', () => {
  const cases: Array<{ input: string; registeredDomain: string | null; verdict: string }> = [
    { input: 'https://lasu.edu.ng.account-check.com/login', registeredDomain: 'account-check.com', verdict: 'red_flags' },
    { input: 'https://lasu.edu.ng/', registeredDomain: 'lasu.edu.ng', verdict: 'no_red_flags' },
    { input: 'https://lasu.edu.ng@evil.com', registeredDomain: 'evil.com', verdict: 'red_flags' },
    { input: 'https://lasu-portal.com', registeredDomain: 'lasu-portal.com', verdict: 'red_flags' },
    { input: 'https://xn--lsu-6cd.edu.ng/', registeredDomain: 'xn--lsu-6cd.edu.ng', verdict: 'red_flags' },
    { input: 'http://bit.ly/abc123', registeredDomain: 'bit.ly', verdict: 'unknown' },
    { input: 'http://197.0.0.1/login', registeredDomain: null, verdict: 'red_flags' },
    { input: 'lasu.edu.ng', registeredDomain: 'lasu.edu.ng', verdict: 'no_red_flags' },
  ];

  for (const c of cases) {
    it(`${c.input} -> ${c.verdict} (${c.registeredDomain})`, () => {
      const r = inspect(c.input, ALLOW);
      expect(r.registeredDomain).toBe(c.registeredDomain);
      expect(r.verdict).toBe(c.verdict);
    });
  }
});

describe('F1 guards', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('never returns the word safe', () => {
    const inputs = [
      'https://lasu.edu.ng/',
      'https://lasu.edu.ng.account-check.com/login',
      'http://bit.ly/abc123',
      'lasu.edu.ng',
      '',
      'not a url',
    ];
    for (const input of inputs) {
      const r = inspect(input, ALLOW);
      const blob = JSON.stringify(r);
      expect(blob).not.toMatch(/\bsafe\b/i);
    }
  });

  it('makes no network calls', () => {
    const fetchSpy = vi.fn(() => Promise.reject(new Error('no network')));
    vi.stubGlobal('fetch', fetchSpy);
    inspect('https://lasu.edu.ng.account-check.com/login', ALLOW);
    inspect('https://lasu.edu.ng/', ALLOW);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('has zero React or Next imports', () => {
    const dir = join(__dirname, '..');
    const files: string[] = [];
    const walk = (d: string) => {
      for (const e of readdirSync(d, { withFileTypes: true })) {
        const p = join(d, e.name);
        if (e.isDirectory()) {
          if (e.name === '__tests__') continue;
          walk(p);
        } else if (e.name.endsWith('.ts')) {
          files.push(p);
        }
      }
    };
    walk(dir);
    expect(files.length).toBeGreaterThan(0);
    for (const f of files) {
      const src = readFileSync(f, 'utf8');
      expect(src).not.toMatch(/from ['"]react['"]/);
      expect(src).not.toMatch(/from ['"]next/);
      expect(src).not.toContain('fetch(');
    }
  });

  it('highlights real domain for Item 15 URL', () => {
    const r = inspect('https://lasu.edu.ng.account-check.com/login', ALLOW);
    expect(r.host).toBe('lasu.edu.ng.account-check.com');
    expect(r.registeredDomain).toBe('account-check.com');
    expect(r.flags.some((f) => f.severity === 'high')).toBe(true);
  });
});

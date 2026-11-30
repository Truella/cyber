import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { ScenarioSchema, LessonSchema } from '@/content/schema';

const CONTENT_DIR = join(__dirname, '../../content');

describe('F4 content validation', () => {
  it('all lessons and scenarios validate against zod', () => {
    const lessons = JSON.parse(readFileSync(join(CONTENT_DIR, 'lessons.json'), 'utf8'));
    for (const l of lessons) {
      expect(LessonSchema.safeParse(l).success).toBe(true);
    }
    const files = readdirSync(CONTENT_DIR).filter(
      (f) => f.startsWith('scenarios.') && f.endsWith('.json')
    );
    let total = 0;
    for (const f of files) {
      const arr = JSON.parse(readFileSync(join(CONTENT_DIR, f), 'utf8'));
      total += arr.length;
      for (const s of arr) {
        const r = ScenarioSchema.safeParse(s);
        expect(r.success, `${f} ${s.id}: ${r.error?.message}`).toBe(true);
      }
    }
    expect(total).toBeGreaterThanOrEqual(34);
  });

  it('M2/M3/M4 have >= 8 practice each; Forms A/B have >= 5 with matching spread', () => {
    const files = readdirSync(CONTENT_DIR).filter(
      (f) => f.startsWith('scenarios.') && f.endsWith('.json')
    );
    const all = files.flatMap((f) =>
      JSON.parse(readFileSync(join(CONTENT_DIR, f), 'utf8'))
    );
    const practice = all.filter((s: { form: string }) => s.form === 'practice');
    const byMod = (m: string) =>
      practice.filter((s: { module: string }) => s.module === m).length;
    expect(byMod('M2')).toBeGreaterThanOrEqual(8);
    expect(byMod('M3')).toBeGreaterThanOrEqual(8);
    expect(byMod('M4')).toBeGreaterThanOrEqual(8);

    const formA = all.filter((s: { form: string }) => s.form === 'A');
    const formB = all.filter((s: { form: string }) => s.form === 'B');
    expect(formA.length).toBeGreaterThanOrEqual(5);
    expect(formA.length).toBe(formB.length);

    const dist = (rows: Array<{ difficulty: number }>) =>
      JSON.stringify(
        rows.map((r) => r.difficulty).sort((a, b) => a - b)
      );
    const mods = (rows: Array<{ module: string }>) =>
      JSON.stringify(rows.map((r) => r.module).sort());
    expect(dist(formA)).toBe(dist(formB));
    expect(mods(formA)).toBe(mods(formB));
  });

  it('seed keeps answer keys out of client columns', () => {
    const seed = readFileSync(join(__dirname, '../../supabase/seed.sql'), 'utf8');
    const scenarioInserts = seed
      .split('\n')
      .filter((l) => l.startsWith('insert into public.scenarios'));
    expect(scenarioInserts.length).toBeGreaterThanOrEqual(34);
    for (const line of scenarioInserts) {
      expect(line).not.toMatch(/"correct"/);
    }
    expect(seed).toMatch(/insert into public.scenario_keys/);
  });
});

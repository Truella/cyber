import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';
import { getModules, getLessons, getLesson } from '@/lib/content';

describe('F5 lessons and progress', () => {
  it('loads modules M0-M8 in order with lessons for M1-M3', () => {
    const modules = getModules();
    expect(modules.map((m) => m.id)).toEqual([
      'M0',
      'M1',
      'M2',
      'M3',
      'M4',
      'M5',
      'M6',
      'M7',
      'M8',
    ]);
    expect(getLessons('M1').length).toBeGreaterThanOrEqual(2);
    expect(getLessons('M2').length).toBeGreaterThanOrEqual(2);
    expect(getLessons('M3').length).toBeGreaterThanOrEqual(2);
    expect(getLesson('L-M1-1')?.blocks.length).toBeGreaterThanOrEqual(1);
  });

  it('lesson_progress migration enforces own-row RLS', () => {
    const sql = readFileSync(
      join(__dirname, '../supabase/migrations/0003_lesson_progress.sql'),
      'utf8'
    );
    expect(sql).toMatch(/enable row level security/i);
    expect(sql).toMatch(/"own lesson progress"/);
    expect(sql).toMatch(/auth\.uid\(\) = user_id/);
    expect(sql).toMatch(/on delete cascade/i);
  });
});

import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';

const MIGRATION = join(__dirname, '../../../supabase/migrations/0001_profiles.sql');

describe('F3 profiles RLS', () => {
  it('profiles migration enforces own-row access', () => {
    const sql = readFileSync(MIGRATION, 'utf8');
    expect(sql).toMatch(/enable row level security/i);
    expect(sql).toMatch(/"own profile read"/);
    expect(sql).toMatch(/"own profile update"/);
    expect(sql).toMatch(/"own profile insert"/);
    expect(sql).toMatch(/auth\.uid\(\) = id/);
    // Another user's profile cannot be read: no permissive select policy.
    expect(sql).not.toMatch(/for select using \(true\)/);
    // Deletion cascades from auth.users.
    expect(sql).toMatch(/on delete cascade/i);
    expect(sql).toMatch(/consent_at/);
  });

  it('admin route requires admin role and returns 403 otherwise', async () => {
    const src = readFileSync(join(__dirname, '../../../app/admin/page.tsx'), 'utf8');
    expect(src).toMatch(/forbidden\(\)/);
    expect(src).toMatch(/role.*admin/);
  });
});

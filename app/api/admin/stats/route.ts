import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();
  if (profile?.role !== 'admin') return null;
  const admin = createAdminClient();
  if (!admin) return null;
  return admin;
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });

  const [profiles, progress, assessments, attempts] = await Promise.all([
    admin.from('profiles').select('id', { count: 'exact', head: true }),
    admin.from('module_progress').select('status', { count: 'exact' }).eq('status', 'completed'),
    admin.from('assessments').select('type, score'),
    admin.from('attempts').select('scenario_id, correct'),
  ]);

  const pre = (assessments.data ?? []).filter((a) => a.type === 'pre').map((a) => a.score);
  const post = (assessments.data ?? []).filter((a) => a.type === 'post').map((a) => a.score);
  const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);

  const missByScenario: Record<string, { total: number; wrong: number }> = {};
  for (const a of attempts.data ?? []) {
    const e = (missByScenario[a.scenario_id] ??= { total: 0, wrong: 0 });
    e.total++;
    if (!a.correct) e.wrong++;
  }
  const mostMissed = Object.entries(missByScenario)
    .map(([scenario_id, v]) => ({ scenario_id, ...v, rate: v.wrong / v.total }))
    .sort((a, b) => b.rate - a.rate)
    .slice(0, 5);

  return NextResponse.json({
    registrations: profiles.count ?? 0,
    completions: progress.count ?? 0,
    meanPre: mean(pre),
    meanPost: mean(post),
    mostMissed,
  });
}

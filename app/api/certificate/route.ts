import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { makeCode } from '@/lib/certificate';

export const dynamic = 'force-dynamic';

const REQUIRED = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7'];
const PASS_SCORE = 4; // 4/5 = 80% >= 70% default

export async function POST() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Sign in first.' }, { status: 401 });

  const [{ data: progress }, { data: assessments }] = await Promise.all([
    supabase.from('module_progress').select('module_id, status').eq('user_id', user.id),
    supabase.from('assessments').select('type, score').eq('user_id', user.id),
  ]);

  const done = new Set(
    (progress ?? []).filter((p) => p.status === 'completed').map((p) => p.module_id)
  );
  if (!REQUIRED.every((m) => done.has(m))) {
    return NextResponse.json({ error: 'Complete M1 to M7 first.' }, { status: 403 });
  }
  const post = assessments?.find((a) => a.type === 'post');
  if (!post || post.score < PASS_SCORE) {
    return NextResponse.json({ error: 'Post-test score of 4/5 or higher is required.' }, { status: 403 });
  }

  const { data: existing } = await supabase
    .from('certificates')
    .select('id')
    .eq('user_id', user.id)
    .limit(1)
    .single();
  if (existing) return NextResponse.json({ code: existing.id });

  const code = makeCode();
  const { error } = await supabase
    .from('certificates')
    .insert({ id: code, user_id: user.id, score: post.score });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ code });
}

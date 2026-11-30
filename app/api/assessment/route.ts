import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { getFormItems, scoreAnswers } from '@/lib/assessment';

export const dynamic = 'force-dynamic';

const PostSchema = z.object({
  type: z.enum(['pre', 'post']),
  form: z.enum(['A', 'B']),
  answers: z.array(
    z.object({ scenario_id: z.string().min(1).max(40), chosen_option: z.string().min(1).max(10) })
  ).min(1).max(20),
});

export async function GET(req: NextRequest) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return NextResponse.json({ error: 'Assessment needs Supabase. Sign in is unavailable.' }, { status: 503 });
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Sign in to take the assessment.' }, { status: 401 });

  const mode = new URL(req.url).searchParams.get('mode');
  const { data: existing } = await supabase
    .from('assessments')
    .select('type, form')
    .eq('user_id', user.id);
  const pre = existing?.find((r) => r.type === 'pre');

  if (mode === 'pre') {
    if (pre) return NextResponse.json({ error: 'Pre-test already taken.' }, { status: 400 });
    const form = Math.random() < 0.5 ? 'A' : 'B';
    return NextResponse.json({ form, items: getFormItems(form as 'A' | 'B') });
  }

  if (mode === 'post') {
    if (!pre) return NextResponse.json({ error: 'Take the pre-test first.' }, { status: 400 });
    const form = pre.form === 'A' ? 'B' : 'A';
    return NextResponse.json({ form, items: getFormItems(form as 'A' | 'B') });
  }

  return NextResponse.json({ error: 'Use ?mode=pre or ?mode=post.' }, { status: 400 });
}

export async function POST(req: NextRequest) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return NextResponse.json({ error: 'Assessment needs Supabase. Sign in is unavailable.' }, { status: 503 });
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Sign in to submit.' }, { status: 401 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Send JSON.' }, { status: 400 });
  }
  const parsed = PostSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });

  const { type, form, answers } = parsed.data;
  const { score, total, missedModules } = scoreAnswers(form, answers);

  const { error } = await supabase.from('assessments').upsert(
    { user_id: user.id, type, form, score, completed_at: new Date().toISOString() },
    { onConflict: 'user_id,type' }
  );
  // Allow offline demo to still see score even if DB write fails.
  if (error && error.code !== '23505') {
    // unique violation means already taken; report score anyway.
  }

  return NextResponse.json({ score, total, missedModules });
}

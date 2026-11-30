import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

const PostSchema = z.object({
  lesson_id: z.string().min(1).max(40),
  block_index: z.number().int().min(0).max(50),
});

export async function GET(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });

  const lessonId = new URL(req.url).searchParams.get('lesson_id');
  if (!lessonId) {
    const { data, error } = await supabase
      .from('lesson_progress')
      .select('lesson_id, block_index');
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ positions: data });
  }

  const { data, error } = await supabase
    .from('lesson_progress')
    .select('block_index')
    .eq('lesson_id', lessonId)
    .eq('user_id', user.id)
    .single();
  if (error && error.code !== 'PGRST116') {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ block_index: data?.block_index ?? 0 });
}

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Send JSON.' }, { status: 400 });
  }
  const parsed = PostSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid position.' }, { status: 400 });
  }

  const { error } = await supabase.from('lesson_progress').upsert(
    {
      user_id: user.id,
      lesson_id: parsed.data.lesson_id,
      block_index: parsed.data.block_index,
    },
    { onConflict: 'user_id,lesson_id' }
  );
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

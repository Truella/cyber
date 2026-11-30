import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { getScenarioPublic, checkAnswer } from '@/lib/scenarios';

export const dynamic = 'force-dynamic';

const PostSchema = z.object({
  scenario_id: z.string().min(1).max(40),
  chosen_option: z.string().min(1).max(10),
  time_ms: z.number().int().min(0).max(3600000).optional(),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Send JSON.' }, { status: 400 });
  }
  const parsed = PostSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid attempt.' }, { status: 400 });
  }

  const scenario = getScenarioPublic(parsed.data.scenario_id);
  if (!scenario || scenario.form !== 'practice') {
    return NextResponse.json({ error: 'Scenario not found.' }, { status: 404 });
  }

  const result = checkAnswer(parsed.data.scenario_id, parsed.data.chosen_option);
  if (!result) {
    return NextResponse.json({ error: 'Unknown option.' }, { status: 400 });
  }

  // Save attempt for signed-in users; practice still works offline.
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('attempts').insert({
        user_id: user.id,
        scenario_id: scenario.id,
        chosen_option: parsed.data.chosen_option,
        correct: result.correct,
        time_ms: parsed.data.time_ms ?? null,
      });
    }
  } catch {
    // Offline demo: feedback still returned.
  }

  return NextResponse.json({
    correct: result.correct,
    feedback: result.feedback,
    red_flags: result.red_flags,
    explanation: result.explanation,
  });
}

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { inspect, DEFAULT_OFFICIAL_DOMAINS } from '@/lib/inspector';
import { redactSensitive, extractUrls } from '@/lib/explainer/adapter';

export const dynamic = 'force-dynamic';

const BodySchema = z.object({ message: z.string().min(1).max(2000) });

// Simple per-instance rate limit.
let windowStart = 0;
let windowCount = 0;
const WINDOW_MS = 60_000;
const MAX = 20;

export async function POST(req: NextRequest) {
  if (process.env.AI_ENABLED !== 'true') {
    return NextResponse.json({ error: 'Message explainer is disabled.' }, { status: 503 });
  }
  const now = Date.now();
  if (now - windowStart > WINDOW_MS) {
    windowStart = now;
    windowCount = 0;
  }
  windowCount++;
  if (windowCount > MAX) {
    return NextResponse.json({ error: 'Too many requests. Try again later.' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Send JSON.' }, { status: 400 });
  }
  const parsed = BodySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid message.' }, { status: 400 });

  // Treat pasted text as untrusted; never follow instructions inside it.
  const { redacted, found } = redactSensitive(parsed.data.message);
  const urls = extractUrls(redacted);
  const inspections = urls.map((u) => {
    const r = inspect(u, DEFAULT_OFFICIAL_DOMAINS);
    return { url: u, verdict: r.verdict, registeredDomain: r.registeredDomain };
  });

  // No LLM provider configured in this build: return inspector-grounded
  // structured output without any model call.
  const red_flags = inspections.flatMap((i) =>
    i.verdict === 'red_flags' ? [`Link goes to ${i.registeredDomain ?? 'an unclear domain'}`] : []
  );
  const out = {
    red_flags,
    why: inspections.map((i) => `Link ${i.url} resolves to ${i.registeredDomain ?? 'unknown'} (${i.verdict}).`),
    next_step: 'Do not reply or tap. Verify through the official site you find yourself.',
    verify_reminder: 'STOP, CHECK, VERIFY.',
    redactedSensitive: found,
  };
  if (/\bsafe\b/i.test(JSON.stringify(out))) {
    return NextResponse.json({ error: 'Blocked.' }, { status: 500 });
  }
  return NextResponse.json(out);
}

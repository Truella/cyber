import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { inspect } from '@/lib/inspector';
import { getOfficialDomains } from '@/lib/supabase/allowlist';

const BodySchema = z.object({
  url: z.string().min(1, 'Paste a link to check it.').max(2048, 'Link is too long.'),
});

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 30;
const hits = new Map<string, number[]>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return req.headers.get('x-real-ip') ?? 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const times = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  times.push(now);
  hits.set(ip, times);
  return times.length > MAX_REQUESTS;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many checks. Please wait a minute and try again.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Send JSON with { url: string }.' }, { status: 400 });
  }

  const parsed = BodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid link.' },
      { status: 400 }
    );
  }

  const allowlist = await getOfficialDomains();
  const result = inspect(parsed.data.url, allowlist);
  return NextResponse.json(result);
}

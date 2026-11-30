import { createClient } from '@/lib/supabase/server';
import { buildCertificatePdf } from '@/lib/certificate';

export const dynamic = 'force-dynamic';

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const supabase = await createClient();
  const { data: cert } = await supabase.from('certificates').select('score, issued_at, user_id').eq('id', code).single();
  if (!cert) return new Response('Invalid code.', { status: 404 });

  const { data: profile } = await supabase
    .from('profiles')
    .select('display_name')
    .eq('id', cert.user_id)
    .single();

  const pdf = await buildCertificatePdf({
    displayName: profile?.display_name ?? 'Student',
    score: `${cert.score}/5`,
    code,
    date: new Date(cert.issued_at).toDateString(),
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return new Response(pdf as any, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="phishwise-${code}.pdf"`,
    },
  });
}

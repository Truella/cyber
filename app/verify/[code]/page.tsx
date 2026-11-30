import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function VerifyPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const supabase = await createClient();
  const { data: cert } = await supabase
    .from('certificates')
    .select('issued_at, user_id')
    .eq('id', code)
    .single();

  if (!cert) {
    return (
      <main className="mx-auto w-full max-w-md px-4 py-6">
        <h1 className="text-2xl font-bold">Verification</h1>
        <p className="mt-2 rounded bg-red-50 px-3 py-2 font-semibold text-red-900">Invalid code.</p>
      </main>
    );
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('display_name')
    .eq('id', cert.user_id)
    .single();

  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <h1 className="text-2xl font-bold">Verification</h1>
      <div className="mt-3 rounded-lg border border-zinc-200 p-4">
        <p className="text-base font-semibold text-green-700">Valid certificate</p>
        <p className="mt-1 text-base">Name: {profile?.display_name ?? '—'}</p>
        <p className="text-base">Date: {new Date(cert.issued_at).toDateString()}</p>
      </div>
    </main>
  );
}

import Link from 'next/link';
import { Alert02Icon, ArrowLeft01Icon, CheckmarkCircle02Icon } from '@hugeicons/core-free-icons';
import { createClient } from '@/lib/supabase/server';
import { Icon } from '@/components/ui/Icon';
import { Card, PageHeader } from '@/components/ui/Card';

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
      <div className="py-6">
        <PageHeader kicker="Verification" title="Check a certificate" />
        <Card className="mt-4 border-red-200 bg-red-50/60 p-5 text-center">
          <Icon icon={Alert02Icon} size={30} strokeWidth={2} className="mx-auto text-red-700" />
          <p className="mt-2 text-base font-extrabold text-red-800">Invalid code</p>
          <p className="mt-1 text-sm text-red-700">No certificate matches “{code}”. Check the code and try again.</p>
        </Card>
      </div>
    );
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('display_name')
    .eq('id', cert.user_id)
    .single();

  return (
    <div className="py-6">
      <PageHeader kicker="Verification" title="Check a certificate" />
      <Card className="animate-pop mt-4 overflow-hidden p-0 text-center">
        <div className="bg-emerald-700 px-4 py-5 text-white">
          <Icon icon={CheckmarkCircle02Icon} size={32} strokeWidth={2} className="mx-auto" />
          <p className="mt-1 text-lg font-extrabold">Valid certificate</p>
        </div>
        <div className="p-5">
          <p className="text-xl font-extrabold text-slate-900">{profile?.display_name ?? '—'}</p>
          <p className="mt-1 text-sm text-slate-600">Completed PhishWise anti-phishing training · {new Date(cert.issued_at).toDateString()}</p>
          <p className="mt-2 font-mono text-sm font-bold tracking-[0.2em] text-slate-500">{code}</p>
          <Link href="/inspect" className="mt-3 inline-flex min-h-[44px] items-center gap-1 text-sm font-bold text-blue-800">
            <Icon icon={ArrowLeft01Icon} size={16} strokeWidth={2.4} className="rotate-180" /> Inspect a link
          </Link>
        </div>
      </Card>
    </div>
  );
}

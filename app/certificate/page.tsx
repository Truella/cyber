'use client';

import { useState } from 'react';
import {
  ArrowRight01Icon,
  Certificate01Icon,
  CheckmarkCircle02Icon,
  Download01Icon,
  TrophyIcon,
} from '@hugeicons/core-free-icons';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Card, PageHeader } from '@/components/ui/Card';
import { Alert } from '@/components/ui/Field';
import { Confetti } from '@/components/ui/Confetti';

export default function CertificatePage() {
  const [code, setCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function issue() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/certificate', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) setError(data.error ?? 'Not eligible yet.');
      else setCode(data.code);
    } catch {
      setError('Network error.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="py-6">
      <PageHeader
        kicker="Proof of completion"
        title="Certificate"
        lede="Finish M1–M7 and score 4/5 or higher on the post-test to unlock your certificate."
      />
      {error && <div className="mt-3"><Alert>{error}</Alert></div>}
      {!code ? (
        <Card className="mt-4 p-6 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-amber-100 text-amber-800">
            <Icon icon={TrophyIcon} size={28} strokeWidth={1.8} />
          </span>
          <p className="mt-3 text-base font-extrabold text-slate-900">Almost there</p>
          <p className="mt-1 text-sm text-slate-600">Your certificate is issued once you meet the requirements above.</p>
          <Button onClick={issue} loading={loading} className="mt-4 w-full min-h-[52px]">
            <Icon icon={Certificate01Icon} size={19} strokeWidth={2} /> Issue my certificate
          </Button>
        </Card>
      ) : (
        <Card className="animate-pop mt-4 overflow-hidden p-0 text-center">
          <div className="bg-slate-900 px-4 py-6 text-white">
            <Icon icon={CheckmarkCircle02Icon} size={34} strokeWidth={2} className="mx-auto text-emerald-300" />
            <p className="mt-2 text-lg font-extrabold">Certificate unlocked</p>
            <p className="mt-1 font-mono text-xl font-bold tracking-[0.2em] text-amber-300">{code}</p>
            <div className="mt-1 flex justify-center"><Confetti pieces={20} /></div>
          </div>
          <div className="flex flex-col gap-2 p-4">
            <a href={`/api/certificate/${code}`} className="block">
              <Button className="w-full"><Icon icon={Download01Icon} size={18} strokeWidth={2.2} /> Download PDF</Button>
            </a>
            <a href={`/verify/${code}`} className="inline-flex min-h-[44px] items-center justify-center gap-1 text-sm font-bold text-blue-800">
              Open verification page <Icon icon={ArrowRight01Icon} size={16} strokeWidth={2.4} />
            </a>
          </div>
        </Card>
      )}
    </div>
  );
}

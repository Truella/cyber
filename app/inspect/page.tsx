'use client';

import { useState } from 'react';
import { ArrowRight01Icon, Link01Icon, LockKeyIcon, ScanIcon } from '@hugeicons/core-free-icons';
import type { InspectResult } from '@/lib/inspector';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Card, PageHeader } from '@/components/ui/Card';
import { VerdictBadge, SeverityPill } from '@/components/ui/Verdict';
import { Alert, Skeleton } from '@/components/ui/Field';
import { Confetti } from '@/components/ui/Confetti';

function HighlightedHost({ host, registeredDomain }: { host: string; registeredDomain: string | null }) {
  if (!registeredDomain || !host.toLowerCase().includes(registeredDomain.toLowerCase())) {
    return <code className="font-mono text-sm break-all">{host}</code>;
  }
  const idx = host.toLowerCase().indexOf(registeredDomain.toLowerCase());
  return (
    <code className="text-sm break-all">
      <span className="font-mono">{host.slice(0, idx)}</span>
      <mark className="rounded bg-amber-200 px-1 font-mono font-bold text-slate-900">{host.slice(idx, idx + registeredDomain.length)}</mark>
      <span className="font-mono">{host.slice(idx + registeredDomain.length)}</span>
    </code>
  );
}

export default function InspectPage() {
  const [input, setInput] = useState('https://example.edu.account-check.com/login');
  const [result, setResult] = useState<InspectResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  async function onCheck(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    setCelebrate(false);
    try {
      const res = await fetch('/api/inspect-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: input }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Something went wrong. Try again.');
      } else {
        setResult(data as InspectResult);
        if ((data as InspectResult).verdict === 'no_red_flags') setCelebrate(true);
      }
    } catch {
      setError('Network error. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="py-6">
      <PageHeader
        kicker="Link inspector"
        title="Is this link what it claims?"
        lede="Paste a suspicious link. We reveal the real domain and explain every trick — free, no sign-in."
      />

      <Card className="mt-4 p-4 sm:p-5">
        <form onSubmit={onCheck} className="flex flex-col gap-3">
          <label htmlFor="link-input" className="text-sm font-bold text-slate-800">
            Link to check
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-3 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100">
            <Icon icon={Link01Icon} size={19} className="shrink-0 text-slate-400" />
            <input
              id="link-input"
              type="text"
              inputMode="url"
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="https://…"
              maxLength={2048}
              className="min-h-[48px] w-full bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400"
            />
          </div>
          <Button type="submit" loading={loading} className="min-h-[48px]">
            <Icon icon={ScanIcon} size={19} strokeWidth={2.2} />
            {loading ? 'Inspecting…' : 'Check link'}
          </Button>
        </form>
        <p className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-slate-500">
          <Icon icon={LockKeyIcon} size={15} />
          Private by design — we never visit or store this link. Checks run on text only.
        </p>
      </Card>

      {loading && (
        <Card className="mt-3 p-4" aria-label="Inspecting">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="mt-2 h-4 w-2/3" />
          <Skeleton className="mt-2 h-4 w-1/2" />
        </Card>
      )}

      {error && (
        <div className="mt-3"><Alert>{error}</Alert></div>
      )}

      {result && (
        <section aria-live="polite" className="animate-rise mt-3">
          <VerdictBadge verdict={result.verdict} />
          <Card className="mt-3 p-4 sm:p-5">
            <p className="text-xs font-bold tracking-[0.1em] text-slate-500 uppercase">Real domain</p>
            <p className="mt-1 text-lg font-extrabold text-slate-900">
              {result.registeredDomain ?? 'could not be determined'}
            </p>
            {result.host && (
              <div className="mt-2 rounded-xl bg-slate-50 p-3 ring-1 ring-inset ring-slate-200">
                <HighlightedHost host={result.host} registeredDomain={result.registeredDomain} />
                <p className="mt-1.5 text-xs text-slate-500">Highlighted = the part that actually controls where you go.</p>
              </div>
            )}
            {celebrate && <div className="mt-2"><Confetti pieces={12} /></div>}

            {result.flags.length > 0 && (
              <ul className="mt-3 flex flex-col gap-2">
                {result.flags.map((f) => (
                  <li key={f.id} className="rounded-xl bg-slate-50 px-3 py-2.5 text-sm ring-1 ring-inset ring-slate-200">
                    <SeverityPill severity={f.severity} />
                    <span className="mt-1 block leading-6 text-slate-800">{f.message}</span>
                    {f.evidence && (
                      <span className="mt-1 block font-mono text-xs break-all text-slate-500">{f.evidence}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-4 border-t border-slate-200 pt-3">
              <p className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
                What to do next <Icon icon={ArrowRight01Icon} size={16} strokeWidth={2.4} />
              </p>
              <ul className="mt-1.5 flex flex-col gap-1.5">
                {result.notes.map((n, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-6 text-slate-700">
                    <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </section>
      )}
    </div>
  );
}

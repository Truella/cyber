'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft01Icon, ArrowRight01Icon, CheckmarkCircle02Icon, Target01Icon } from '@hugeicons/core-free-icons';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Card, PageHeader } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Alert } from '@/components/ui/Field';
import { Confetti } from '@/components/ui/Confetti';

interface Item {
  id: string;
  module: string;
  channel: string;
  content: Record<string, string | string[]>;
  question: string;
  options: Array<{ id: string; text: string }>;
}

export default function AssessmentPage() {
  const [mode, setMode] = useState<'pre' | 'post'>('pre');
  const [form, setForm] = useState<string | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ score: number; total: number; missedModules: string[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function load(m: 'pre' | 'post') {
    setMode(m);
    setError(null);
    setResult(null);
    setAnswers({});
    setForm(null);
    setItems([]);
    setLoading(true);
    try {
      const res = await fetch(`/api/assessment?mode=${m}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Could not load.');
      } else {
        setForm(data.form);
        setItems(data.items);
      }
    } catch {
      setError('Network error.');
    } finally {
      setLoading(false);
    }
  }

  async function submit() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: mode,
          form,
          answers: items.map((i) => ({ scenario_id: i.id, chosen_option: answers[i.id] ?? '' })),
        }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error ?? 'Submit failed.');
      else {
        setResult(data);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch {
      setError('Network error.');
    } finally {
      setLoading(false);
    }
  }

  const answered = items.filter((i) => answers[i.id]).length;

  return (
    <div className="py-6">
      <PageHeader
        kicker={mode === 'pre' ? 'Baseline check' : 'Final check'}
        title="Assessment"
        lede="Five questions, one form each. Items are fictional simulations — answer everything, then submit."
      />
      <div className="mt-3 grid grid-cols-2 gap-2" role="tablist" aria-label="Test type">
        {(['pre', 'post'] as const).map((m) => (
          <button
            key={m}
            role="tab"
            aria-selected={mode === m && items.length > 0}
            onClick={() => load(m)}
            className={`press min-h-[48px] rounded-xl border-2 text-base font-bold ${mode === m && items.length > 0 ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-300 bg-white text-slate-700'}`}
          >
            {m === 'pre' ? 'Pre-test' : 'Post-test'}
          </button>
        ))}
      </div>

      {items.length === 0 && !result && (
        <Card className="mt-3 p-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
            <Icon icon={Target01Icon} size={24} strokeWidth={1.9} />
          </span>
          <p className="mt-2 text-base font-extrabold text-slate-900">Ready when you are</p>
          <p className="mt-1 text-sm text-slate-600">Choose pre-test or post-test above to load your questions. Sign-in required.</p>
        </Card>
      )}

      {error && <div className="mt-3"><Alert>{error}</Alert></div>}

      {items.length > 0 && !result && (
        <div className="mt-3">
          <ProgressBar value={answered} max={items.length} label={`${answered} of ${items.length} answered · Form ${form}`} />
        </div>
      )}

      {items.map((item, idx) => (
        !result && (
          <Card key={item.id} className="animate-rise mt-3 p-4">
            <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">Question {idx + 1} of {items.length} · {item.channel}</p>
            <p className="mt-1 text-[15px] font-bold leading-7 text-slate-900">{item.question}</p>
            <div className="mt-2 flex flex-col gap-2">
              {item.options.map((o) => (
                <button
                  key={o.id}
                  onClick={() => setAnswers((a) => ({ ...a, [item.id]: o.id }))}
                  aria-pressed={answers[item.id] === o.id}
                  className={`press flex min-h-[48px] items-center gap-3 rounded-xl border-2 px-3.5 py-2.5 text-left text-sm font-semibold ${answers[item.id] === o.id ? 'border-blue-700 bg-blue-50 text-slate-900' : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'}`}
                >
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${answers[item.id] === o.id ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-600'}`}>
                    {o.id.toUpperCase()}
                  </span>
                  {o.text}
                </button>
              ))}
            </div>
          </Card>
        )
      ))}

      {items.length > 0 && !result && (
        <Button onClick={submit} loading={loading} disabled={answered < items.length} className="mt-4 w-full min-h-[52px]">
          Submit answers {answered < items.length ? `(${items.length - answered} left)` : ''} <Icon icon={ArrowRight01Icon} size={18} strokeWidth={2.4} />
        </Button>
      )}

      {result && (
        <Card className="animate-pop mt-3 overflow-hidden p-0 text-center">
          <div className="bg-slate-900 px-4 py-6 text-white">
            <p className="text-xs font-bold tracking-[0.15em] uppercase text-slate-400">Your score</p>
            <p className="mt-1 text-5xl font-extrabold">{result.score}<span className="text-2xl text-slate-400">/{result.total}</span></p>
            <div className="mt-2 flex justify-center"><Confetti pieces={18} /></div>
          </div>
          <div className="p-4">
            {result.missedModules.length > 0 ? (
              <>
                <p className="text-sm font-bold text-slate-800">Worth revisiting</p>
                <ul className="mt-2 flex flex-wrap justify-center gap-2">
                  {result.missedModules.map((m) => (
                    <li key={m}>
                      <Link href={`/modules/${m}`} className="press inline-block min-h-[44px] rounded-full bg-amber-100 px-4 py-2 text-sm font-extrabold text-amber-900 ring-1 ring-amber-300">
                        {m} — revise
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="flex items-center justify-center gap-2 text-sm font-bold text-emerald-800">
                <Icon icon={CheckmarkCircle02Icon} size={19} strokeWidth={2.2} /> Flawless — no weak topics.
              </p>
            )}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link href="/dashboard"><Button variant="secondary" className="w-full">Dashboard</Button></Link>
              <Link href="/modules"><Button className="w-full">Keep learning</Button></Link>
            </div>
          </div>
        </Card>
      )}

      <Link href="/practice" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-800">
        <Icon icon={ArrowLeft01Icon} size={17} strokeWidth={2.4} /> Back to practice
      </Link>
    </div>
  );
}

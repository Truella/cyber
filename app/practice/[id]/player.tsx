'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Call02Icon,
  CheckmarkCircle02Icon,
  Cancel01Icon,
  Flag01Icon,
  Link01Icon,
  ScanIcon,
} from '@hugeicons/core-free-icons';
import { inspect } from '@/lib/inspector';
import { addXP } from '@/lib/xp';
import type { ScenarioPublic } from '@/lib/scenarios';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Field';
import { Confetti } from '@/components/ui/Confetti';

function ChannelView({ scenario }: { scenario: ScenarioPublic }) {
  const c = scenario.content as Record<string, string | string[]>;
  const bubble = 'max-w-[92%] rounded-2xl rounded-tl-md bg-white px-3 py-2 text-sm leading-6 text-slate-800 shadow-sm';
  if (scenario.channel === 'whatsapp') {
    const messages = (c.messages as string[]) ?? [];
    return (
      <div className="rounded-2xl bg-[#dfe8d8] p-3" role="img" aria-label={`WhatsApp chat from ${String(c.sender ?? 'unknown number')}`}>
        <p className="px-1 text-xs font-bold text-slate-600">{String(c.sender ?? 'Unknown number')}</p>
        <div className="mt-1.5 flex flex-col gap-1.5">
          {messages.map((m, i) => <p key={i} className={bubble}>{m}</p>)}
        </div>
      </div>
    );
  }
  if (scenario.channel === 'sms') {
    return (
      <div className="rounded-2xl bg-slate-100 p-3">
        <p className="text-xs font-bold text-slate-500">SMS · {String(c.sender ?? 'Unknown')}</p>
        <p className={`${bubble} mt-1.5`}>{String(c.message ?? '')}</p>
      </div>
    );
  }
  if (scenario.channel === 'email') {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 bg-slate-50 px-3.5 py-2.5">
          <p className="truncate text-sm"><span className="font-bold text-slate-500">From:</span> <span className="font-semibold">{String(c.from ?? '')}</span></p>
          <p className="truncate text-sm"><span className="font-bold text-slate-500">Subject:</span> <span className="font-semibold">{String(c.subject ?? '')}</span></p>
        </div>
        <p className="whitespace-pre-wrap px-3.5 py-3 text-sm leading-6 text-slate-800">{String(c.body ?? '')}</p>
      </div>
    );
  }
  if (scenario.channel === 'call') {
    return (
      <div className="rounded-2xl bg-slate-900 p-4 text-white">
        <p className="flex items-center gap-2 text-sm font-bold"><Icon icon={Call02Icon} size={17} strokeWidth={2} /> {String(c.caller ?? 'Unknown caller')}</p>
        <p className="mt-2 border-l-2 border-white/25 pl-3 text-sm leading-6 whitespace-pre-wrap text-slate-200">{String(c.script ?? '')}</p>
      </div>
    );
  }
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
      <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-500 uppercase">
        <Icon icon={Link01Icon} size={14} /> Address bar
      </p>
      <p className="mt-1.5 rounded-xl bg-slate-900 px-3 py-2.5 font-mono text-sm break-all text-emerald-300">{String(c.url ?? '')}</p>
      {c.context && <p className="mt-2 text-sm leading-6 text-slate-700">{String(c.context)}</p>}
      {typeof c.url === 'string' && c.url.length > 0 && (
        <div className="mt-2.5 rounded-xl bg-amber-50 p-3 text-sm ring-1 ring-inset ring-amber-200">
          <p className="font-bold text-amber-900">Try the inspector on it</p>
          {(() => {
            const r = inspect(c.url as string, ['lasu.edu.ng']);
            return (
              <p className="mt-0.5 text-amber-900">
                Real domain: <span className="font-mono font-bold">{r.registeredDomain ?? 'unknown'}</span>{' '}
                {r.verdict === 'red_flags' ? '⚠ Red flags' : r.verdict === 'unknown' ? '? Unclear' : '✓ No red flags'}
              </p>
            );
          })()}
          <Link href="/inspect" className="mt-1 inline-flex items-center gap-1 font-bold text-blue-800">
            <Icon icon={ScanIcon} size={15} strokeWidth={2.2} /> Open full inspector
          </Link>
        </div>
      )}
    </div>
  );
}

export default function Player({ scenario }: { scenario: ScenarioPublic }) {
  const [chosen, setChosen] = useState<string | null>(null);
  const [result, setResult] = useState<{ correct: boolean; feedback: string; red_flags: string[]; explanation: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [xp, setXp] = useState(0);

  async function answer(optionId: string) {
    if (result) return;
    setChosen(optionId);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario_id: scenario.id, chosen_option: optionId }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error ?? 'Could not check answer.');
      else {
        setResult(data);
        if (data.correct) {
          setXp((x) => x + 10);
          addXP(10);
        }
      }
    } catch {
      setError('Network error. Your answer was not saved, but you can keep practising.');
    } finally {
      setLoading(false);
    }
  }

  function retry() {
    setChosen(null);
    setResult(null);
    setError(null);
  }

  return (
    <div className="py-6">
      <div className="flex items-center justify-between">
        <Link href="/practice" className="inline-flex items-center gap-1 text-sm font-bold text-blue-800">
          <Icon icon={ArrowLeft01Icon} size={17} strokeWidth={2.4} /> Practice
        </Link>
        {xp > 0 && (
          <span className="animate-pop rounded-full bg-amber-100 px-3 py-1 text-sm font-extrabold text-amber-900 ring-1 ring-amber-300" aria-live="polite">
            +{xp} XP this session
          </span>
        )}
      </div>

      <div className="mt-3"><ChannelView scenario={scenario} /></div>

      <h1 className="mt-4 text-lg font-extrabold leading-7 text-slate-900">{scenario.question}</h1>

      <div className="mt-2 flex flex-col gap-2" role="group" aria-label="Answer options">
        {scenario.options.map((o) => {
          const selected = chosen === o.id;
          const revealed = result !== null;
          const isRight = revealed && result.correct && selected;
          const isWrong = revealed && !result.correct && selected;
          return (
            <button
              key={o.id}
              onClick={() => answer(o.id)}
              disabled={loading || revealed}
              aria-pressed={selected}
              className={`press flex min-h-[52px] items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-[15px] font-semibold transition-colors disabled:cursor-default ${
                isRight
                  ? 'animate-pop border-emerald-600 bg-emerald-50 text-emerald-900'
                  : isWrong
                    ? 'animate-shake border-red-500 bg-red-50 text-red-900'
                    : selected
                      ? 'border-blue-700 bg-blue-50 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'
              }`}
            >
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${isRight ? 'bg-emerald-600 text-white' : isWrong ? 'bg-red-600 text-white' : selected ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-600'}`}>
                {isRight ? <Icon icon={CheckmarkCircle02Icon} size={17} strokeWidth={2.4} /> : isWrong ? <Icon icon={Cancel01Icon} size={17} strokeWidth={2.4} /> : o.id.toUpperCase()}
              </span>
              <span className="flex-1">{o.text}</span>
            </button>
          );
        })}
      </div>

      {loading && <p className="mt-2 text-sm font-semibold text-slate-500" role="status">Checking your answer…</p>}
      {error && <div className="mt-2"><Alert>{error}</Alert></div>}

      {result && (
        <section aria-live="polite" className="animate-rise mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgb(15_30_51/0.06),0_10px_28px_-16px_rgb(15_30_51/0.22)]">
          <div className={`flex items-center gap-3 px-4 py-3 ${result.correct ? 'bg-emerald-600' : 'bg-red-600'} text-white`}>
            <Icon icon={result.correct ? CheckmarkCircle02Icon : Cancel01Icon} size={24} strokeWidth={2.2} />
            <div>
              <p className="text-base font-extrabold">{result.correct ? 'Correct — sharp eye.' : 'Not quite — good instinct to pause.'}</p>
              {result.correct && <Confetti pieces={10} />}
            </div>
            {result.correct && <span className="ml-auto text-sm font-extrabold">+10 XP</span>}
          </div>
          <div className="p-4">
            <p className="text-[15px] leading-6 text-slate-800">{result.feedback}</p>
            {result.red_flags.length > 0 && (
              <div className="mt-3 rounded-xl bg-amber-50 p-3 ring-1 ring-inset ring-amber-200">
                <p className="flex items-center gap-1.5 text-sm font-extrabold text-amber-900">
                  <Icon icon={Flag01Icon} size={16} strokeWidth={2.2} /> Red flags to remember
                </p>
                <ul className="mt-1 flex flex-col gap-1">
                  {result.red_flags.map((f, i) => (
                    <li key={i} className="flex gap-2 text-sm leading-6 text-amber-900">
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />{f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <p className="mt-3 text-sm leading-6 text-slate-600">{result.explanation}</p>
            <p className="mt-2 rounded-xl bg-slate-900 px-3 py-2 text-center text-sm font-extrabold tracking-wide text-white">
              STOP · CHECK · VERIFY
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={retry}>Retry</Button>
              <Link href="/practice" className="block">
                <Button className="w-full">Next <Icon icon={ArrowRight01Icon} size={17} strokeWidth={2.4} /></Button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

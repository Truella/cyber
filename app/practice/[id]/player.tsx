'use client';

import { useState } from 'react';
import Link from 'next/link';
import { inspect } from '@/lib/inspector';
import type { ScenarioPublic } from '@/lib/scenarios';

function ChannelView({ scenario }: { scenario: ScenarioPublic }) {
  const c = scenario.content as Record<string, string | string[]>;
  if (scenario.channel === 'whatsapp') {
    const messages = (c.messages as string[]) ?? [];
    return (
      <div className="rounded-lg bg-green-50 p-3">
        <p className="text-sm font-semibold">{String(c.sender ?? 'Unknown number')}</p>
        <div className="mt-2 flex flex-col gap-2">
          {messages.map((m, i) => (
            <p key={i} className="max-w-[90%] rounded-lg bg-white px-3 py-2 text-sm shadow">
              {m}
            </p>
          ))}
        </div>
      </div>
    );
  }
  if (scenario.channel === 'sms') {
    return (
      <div className="rounded-lg bg-zinc-100 p-3">
        <p className="text-sm font-semibold">SMS from {String(c.sender ?? 'Unknown')}</p>
        <p className="mt-2 rounded-lg bg-white px-3 py-2 text-sm">{String(c.message ?? '')}</p>
      </div>
    );
  }
  if (scenario.channel === 'email') {
    return (
      <div className="rounded-lg border border-zinc-200 p-3">
        <p className="text-sm"><span className="font-semibold">From:</span> {String(c.from ?? '')}</p>
        <p className="text-sm"><span className="font-semibold">Subject:</span> {String(c.subject ?? '')}</p>
        <p className="mt-2 whitespace-pre-wrap text-sm">{String(c.body ?? '')}</p>
      </div>
    );
  }
  if (scenario.channel === 'call') {
    return (
      <div className="rounded-lg bg-blue-50 p-3">
        <p className="text-sm font-semibold">Call from {String(c.caller ?? 'Unknown caller')}</p>
        <p className="mt-2 whitespace-pre-wrap text-sm italic">{String(c.script ?? '')}</p>
      </div>
    );
  }
  return (
    <div className="rounded-lg border border-zinc-200 p-3">
      <p className="rounded bg-zinc-100 px-2 py-1 font-mono text-sm break-all">
        {String(c.url ?? '')}
      </p>
      {c.context && <p className="mt-2 text-sm">{String(c.context)}</p>}
      {typeof c.url === 'string' && c.url.length > 0 && (
        <div className="mt-2 rounded bg-yellow-50 p-2 text-sm">
          <p className="font-semibold">Try it yourself (static check):</p>
          {(() => {
            const r = inspect(c.url as string, ['lasu.edu.ng']);
            return (
              <p>
                Real domain: <span className="font-mono font-bold">{r.registeredDomain ?? 'unknown'}</span>{' '}
                — {r.verdict === 'red_flags' ? '⚠ Red flags' : r.verdict === 'unknown' ? '? Unclear' : '✓ No red flags'}
              </p>
            );
          })()}
          <Link href="/inspect" className="font-semibold underline">
            Open full inspector
          </Link>
        </div>
      )}
    </div>
  );
}

export default function Player({ scenario }: { scenario: ScenarioPublic }) {
  const [chosen, setChosen] = useState<string | null>(null);
  const [result, setResult] = useState<{
    correct: boolean;
    feedback: string;
    red_flags: string[];
    explanation: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function answer(optionId: string) {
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
      if (!res.ok) {
        setError(data.error ?? 'Could not check answer.');
      } else {
        setResult(data);
      }
    } catch {
      setError('Network error.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Link href="/practice" className="text-sm font-semibold underline">
        ← Practice
      </Link>
      <h1 className="mt-2 text-2xl font-bold">{scenario.id}</h1>
      <div className="mt-3">
        <ChannelView scenario={scenario} />
      </div>
      <p className="mt-3 text-base font-semibold">{scenario.question}</p>
      <div className="mt-2 flex flex-col gap-2">
        {scenario.options.map((o) => (
          <button
            key={o.id}
            onClick={() => answer(o.id)}
            disabled={loading}
            className={`min-h-[44px] rounded-md border px-4 py-2 text-left text-base ${chosen === o.id ? 'border-black bg-zinc-100 font-semibold' : 'border-zinc-300'} disabled:opacity-60`}
          >
            {o.id}. {o.text}
          </button>
        ))}
      </div>
      {error && (
        <p role="alert" className="mt-3 rounded bg-red-50 px-3 py-2 text-sm text-red-900">
          {error}
        </p>
      )}
      {result && (
        <section aria-live="polite" className="mt-3 rounded-lg border border-zinc-200 p-4">
          <p className={`text-base font-bold ${result.correct ? 'text-green-700' : 'text-red-700'}`}>
            {result.correct ? '✓ Correct' : '✗ Not quite'} — {result.feedback}
          </p>
          {result.red_flags.length > 0 && (
            <div className="mt-2">
              <p className="text-sm font-semibold">Red flags:</p>
              <ul className="list-disc pl-5 text-sm">
                {result.red_flags.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          )}
          <p className="mt-2 text-sm">{result.explanation}</p>
          <p className="mt-2 text-sm font-semibold">
            STOP, CHECK, VERIFY — confirm through a channel you find yourself.
          </p>
        </section>
      )}
    </div>
  );
}

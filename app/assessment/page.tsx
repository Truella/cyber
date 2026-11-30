'use client';

import { useState } from 'react';
import Link from 'next/link';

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

  async function load(m: 'pre' | 'post') {    setMode(m);
    setError(null);
    setResult(null);
    setAnswers({});
    setLoading(true);
    try {
      const res = await fetch(`/api/assessment?mode=${m}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Could not load.');
        setItems([]);
        setForm(null);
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
      else setResult(data);
    } catch {
      setError('Network error.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <h1 className="text-2xl font-bold">Assessment</h1>
      <div className="mt-2 flex gap-2">
        <button onClick={() => load('pre')} className={`min-h-[44px] flex-1 rounded-md border px-4 py-2 font-semibold ${mode === 'pre' ? 'bg-black text-white' : 'border-zinc-300'}`}>
          Pre-test
        </button>
        <button onClick={() => load('post')} className={`min-h-[44px] flex-1 rounded-md border px-4 py-2 font-semibold ${mode === 'post' ? 'bg-black text-white' : 'border-zinc-300'}`}>
          Post-test
        </button>
      </div>
      {form && <p className="mt-2 text-sm text-zinc-600">Form {form} — answer all {items.length} items, then submit.</p>}
      {!form && !error && <p className="mt-2 text-sm text-zinc-600">Choose Pre-test or Post-test to load your form. Sign in required.</p>}
      {error && <p role="alert" className="mt-3 rounded bg-red-50 px-3 py-2 text-sm text-red-900">{error}</p>}
      {items.map((item, idx) => (
        <div key={item.id} className="mt-3 rounded-lg border border-zinc-200 p-3">
          <p className="text-sm font-bold">Q{idx + 1} [{item.channel}] {item.question}</p>
          <div className="mt-2 flex flex-col gap-2">
            {item.options.map((o) => (
              <button
                key={o.id}
                onClick={() => setAnswers((a) => ({ ...a, [item.id]: o.id }))}
                className={`min-h-[44px] rounded-md border px-3 py-2 text-left text-sm ${answers[item.id] === o.id ? 'border-black bg-zinc-100 font-semibold' : 'border-zinc-300'}`}
              >
                {o.id}. {o.text}
              </button>
            ))}
          </div>
        </div>
      ))}
      {items.length > 0 && !result && (
        <button onClick={submit} disabled={loading} className="mt-3 min-h-[44px] w-full rounded-md bg-black px-4 py-2 font-semibold text-white disabled:opacity-50">
          {loading ? 'Submitting…' : 'Submit'}
        </button>
      )}
      {result && (
        <section aria-live="polite" className="mt-3 rounded-lg border border-zinc-200 p-4">
          <p className="text-lg font-bold">Score: {result.score} / {result.total}</p>
          {result.missedModules.length > 0 ? (
            <p className="mt-1 text-sm">Review these topics: {result.missedModules.join(', ')}</p>
          ) : (
            <p className="mt-1 text-sm">No weak topics — all correct.</p>
          )}
          <Link href="/dashboard" className="mt-2 block text-sm font-semibold underline">Back to dashboard</Link>
        </section>
      )}
    </main>
  );
}

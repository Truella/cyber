'use client';

import { useState } from 'react';
import { getModules } from '@/lib/content';

export default function FeedbackPage() {
  const modules = getModules();
  const [moduleId, setModuleId] = useState('M2');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ module_id: moduleId, rating, comment }),
    });
    if (!res.ok) setError((await res.json()).error ?? 'Failed.');
    else setDone(true);
  }

  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <h1 className="text-2xl font-bold">Module feedback</h1>
      {done ? (
        <p className="mt-2 rounded bg-green-50 px-3 py-2 font-semibold text-green-900">Thanks — saved.</p>
      ) : (
        <form onSubmit={submit} className="mt-3 flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Module
            <select value={moduleId} onChange={(e) => setModuleId(e.target.value)} className="min-h-[44px] rounded-md border border-zinc-300 px-3 py-2">
              {modules.map((m) => (
                <option key={m.id} value={m.id}>{m.id} {m.title}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Rating (1–5)
            <input type="number" min={1} max={5} value={rating} onChange={(e) => setRating(Number(e.target.value))} className="min-h-[44px] rounded-md border border-zinc-300 px-3 py-2" />
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Comment (optional)
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} maxLength={1000} className="rounded-md border border-zinc-300 px-3 py-2" />
          </label>
          {error && <p role="alert" className="rounded bg-red-50 px-3 py-2 text-sm text-red-900">{error}</p>}
          <button type="submit" className="min-h-[44px] rounded-md bg-black px-4 py-2 font-semibold text-white">
            Save feedback
          </button>
        </form>
      )}
    </main>
  );
}

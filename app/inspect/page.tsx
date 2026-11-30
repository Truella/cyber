'use client';

import { useState } from 'react';
import type { InspectResult } from '@/lib/inspector';

function VerdictBadge({ verdict }: { verdict: InspectResult['verdict'] }) {
  if (verdict === 'red_flags') {
    return (
      <p role="status" className="flex items-center gap-2 rounded-md bg-red-100 px-3 py-2 text-base font-semibold text-red-900">
        <span aria-hidden="true">⚠</span>
        <span>Red flags found — do not enter details</span>
      </p>
    );
  }
  if (verdict === 'unknown') {
    return (
      <p role="status" className="flex items-center gap-2 rounded-md bg-yellow-100 px-3 py-2 text-base font-semibold text-yellow-900">
        <span aria-hidden="true">?</span>
        <span>Unclear destination — treat with caution</span>
      </p>
    );
  }
  return (
    <p role="status" className="flex items-center gap-2 rounded-md bg-green-100 px-3 py-2 text-base font-semibold text-green-900">
      <span aria-hidden="true">✓</span>
      <span>No red flags found</span>
    </p>
  );
}

function HighlightedHost({ host, registeredDomain }: { host: string; registeredDomain: string | null }) {
  if (!registeredDomain || !host.toLowerCase().includes(registeredDomain.toLowerCase())) {
    return <code className="break-all font-mono text-sm">{host}</code>;
  }
  const lowerHost = host.toLowerCase();
  const lowerReg = registeredDomain.toLowerCase();
  const idx = lowerHost.indexOf(lowerReg);
  const before = host.slice(0, idx);
  const match = host.slice(idx, idx + registeredDomain.length);
  const after = host.slice(idx + registeredDomain.length);
  return (
    <code className="break-all font-mono text-sm">
      <span>{before}</span>
      <mark className="rounded bg-yellow-200 px-1 font-bold">{match}</mark>
      <span>{after}</span>
    </code>
  );
}

export default function InspectPage() {
  const [input, setInput] = useState('https://lasu.edu.ng.account-check.com/login');
  const [result, setResult] = useState<InspectResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onCheck(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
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
      }
    } catch {
      setError('Network error. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <h1 className="text-2xl font-bold">Link inspector</h1>
      <p className="mt-1 text-sm text-zinc-600">
        Paste a suspicious link. We show the real domain and explain red flags.
      </p>
      <p className="mt-1 text-sm font-medium text-zinc-700">
        Privacy: we do not visit or store this link. Checks run on text only.
      </p>

      <form onSubmit={onCheck} className="mt-4 flex flex-col gap-3">
        <label htmlFor="link-input" className="text-sm font-semibold">
          Link to check
        </label>
        <input
          id="link-input"
          type="text"
          inputMode="url"
          autoComplete="off"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="https://..."
          maxLength={2048}
          className="min-h-[44px] w-full rounded-md border border-zinc-300 px-3 py-2 text-base"
        />
        <button
          type="submit"
          disabled={loading}
          className="min-h-[44px] rounded-md bg-black px-4 py-2 text-base font-semibold text-white disabled:opacity-50"
        >
          {loading ? 'Checking…' : 'Check link'}
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-900">
          {error}
        </p>
      )}

      {result && (
        <section aria-live="polite" className="mt-4 rounded-lg border border-zinc-200 p-4">
          <VerdictBadge verdict={result.verdict} />
          <div className="mt-3">
            <p className="text-sm font-semibold">Real domain: {result.registeredDomain ?? 'could not be determined'}</p>
            {result.host && (
              <div className="mt-1 rounded bg-zinc-50 p-2">
                <HighlightedHost host={result.host} registeredDomain={result.registeredDomain} />
              </div>
            )}
          </div>
          {result.flags.length > 0 && (
            <ul className="mt-3 flex flex-col gap-2">
              {result.flags.map((f) => (
                <li key={f.id} className="rounded-md border border-zinc-200 px-3 py-2 text-sm">
                  <span className="font-semibold">[{f.severity}] </span>
                  <span>{f.message}</span>
                  {f.evidence && (
                    <span className="mt-1 block break-all font-mono text-xs text-zinc-600">{f.evidence}</span>
                  )}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-3 border-t pt-3">
            <p className="text-sm font-semibold">What to do next</p>
            <ul className="mt-1 flex list-disc flex-col gap-1 pl-5 text-sm">
              {result.notes.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}

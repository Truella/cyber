'use client';

import { useState } from 'react';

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
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <h1 className="text-2xl font-bold">Certificate</h1>
      <p className="mt-1 text-sm text-zinc-600">
        Requires M1–M7 complete and post-test score of 4/5 or higher.
      </p>
      {error && <p role="alert" className="mt-3 rounded bg-red-50 px-3 py-2 text-sm text-red-900">{error}</p>}
      {!code ? (
        <button onClick={issue} disabled={loading} className="mt-3 min-h-[44px] w-full rounded-md bg-black px-4 py-2 font-semibold text-white disabled:opacity-50">
          {loading ? 'Checking…' : 'Issue my certificate'}
        </button>
      ) : (
        <div className="mt-3 rounded-lg border p-4">
          <p className="text-base font-semibold">Code: <span className="font-mono">{code}</span></p>
          <a href={`/api/certificate/${code}`} className="mt-2 block min-h-[44px] rounded-md bg-black px-4 py-2 text-center font-semibold text-white">
            Download PDF
          </a>
          <a href={`/verify/${code}`} className="mt-2 block text-sm font-semibold underline">
            Open verification page
          </a>
        </div>
      )}
    </main>
  );
}

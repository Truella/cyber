'use client';

import { useEffect, useState } from 'react';

export default function AdminClient({ initial }: { initial: unknown }) {
  const [stats, setStats] = useState<{ registrations: number; completions: number; meanPre: number | null; meanPost: number | null } | null>(null);
  const [domains, setDomains] = useState<Array<{ id: string; domain: string }>>(
    ((initial as { domains?: Array<{ id: string; domain: string }> })?.domains) ?? []
  );
  const [scenarios, setScenarios] = useState<Array<{ id: string; published: boolean }>>(
    ((initial as { scenarios?: Array<{ id: string; published: boolean }> })?.scenarios) ?? []
  );
  const [newDomain, setNewDomain] = useState('');

  useEffect(() => {
    fetch('/api/admin/stats').then(async (r) => {
      if (r.ok) setStats(await r.json());
    }).catch(() => {});
  }, []);

  async function addDomain() {
    const res = await fetch('/api/admin/domains', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ domain: newDomain }),
    });
    if (res.ok) {
      setNewDomain('');
      const r = await fetch('/api/admin/domains');
      if (r.ok) setDomains((await r.json()).domains);
    }
  }

  async function toggleScenario(id: string, published: boolean) {
    await fetch('/api/admin/scenarios', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, published: !published }),
    });
    setScenarios((s) => s.map((x) => (x.id === id ? { ...x, published: !published } : x)));
  }

  return (
    <div className="mt-3 flex flex-col gap-4">
      <section className="rounded-lg border p-3">
        <h2 className="font-bold">Statistics</h2>
        {stats ? (
          <p className="text-sm">
            Registrations: {stats.registrations} — Completions: {stats.completions} — Mean pre:{' '}
            {stats.meanPre?.toFixed(2) ?? '—'} — Mean post: {stats.meanPost?.toFixed(2) ?? '—'}
          </p>
        ) : (
          <p className="text-sm text-zinc-600">Loading (requires Supabase + service key)…</p>
        )}
      </section>
      <section className="rounded-lg border p-3">
        <h2 className="font-bold">Official domains</h2>
        <ul className="mt-1 text-sm">
          {domains.map((d) => (
            <li key={d.id} className="font-mono">{d.domain}</li>
          ))}
        </ul>
        <div className="mt-2 flex gap-2">
          <input
            value={newDomain}
            onChange={(e) => setNewDomain(e.target.value)}
            placeholder="example.edu.ng"
            className="min-h-[44px] flex-1 rounded-md border border-zinc-300 px-3 py-2 text-sm"
          />
          <button onClick={addDomain} className="min-h-[44px] rounded-md bg-black px-4 py-2 text-sm font-semibold text-white">
            Add
          </button>
        </div>
      </section>
      <section className="rounded-lg border p-3">
        <h2 className="font-bold">Scenarios ({scenarios.length})</h2>
        <ul className="mt-1 flex max-h-64 flex-col gap-1 overflow-auto text-sm">
          {scenarios.map((s) => (
            <li key={s.id} className="flex items-center justify-between gap-2">
              <span className="font-mono">{s.id}</span>
              <button
                onClick={() => toggleScenario(s.id, s.published)}
                className="min-h-[44px] rounded border px-3 py-1"
              >
                {s.published ? 'Unpublish' : 'Publish'}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

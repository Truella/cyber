'use client';

import { useEffect, useState } from 'react';
import { CheckmarkCircle02Icon, Link01Icon, PlusSignIcon, Target01Icon } from '@hugeicons/core-free-icons';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';

type DomainRow = { id: string; domain: string };
type ScenarioRow = { id: string; module_id?: string; published: boolean };

export default function AdminClient({ initial }: { initial: unknown }) {
  const [stats, setStats] = useState<{ registrations: number; completions: number; meanPre: number | null; meanPost: number | null } | null>(null);
  const [domains, setDomains] = useState<DomainRow[]>(
    ((initial as { domains?: DomainRow[] })?.domains) ?? []
  );
  const [scenarios, setScenarios] = useState<ScenarioRow[]>(
    ((initial as { scenarios?: ScenarioRow[] })?.scenarios) ?? []
  );
  const [newDomain, setNewDomain] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/stats').then(async (r) => {
      if (r.ok) setStats(await r.json());
    }).catch(() => {});
  }, []);

  async function addDomain() {
    setNotice(null);
    const res = await fetch('/api/admin/domains', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ domain: newDomain }),
    });
    if (res.ok) {
      setNewDomain('');
      setNotice('Domain added.');
      const r = await fetch('/api/admin/domains');
      if (r.ok) setDomains((await r.json()).domains);
    } else {
      setNotice('Could not add domain.');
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
    <div className="flex flex-col gap-5">
      <section aria-label="Statistics">
        <h2 className="text-base font-extrabold text-slate-900">Statistics</h2>
        {stats ? (
          <dl className="mt-2 grid grid-cols-2 gap-2">
            {[
              ['Registrations', String(stats.registrations)],
              ['Completions', String(stats.completions)],
              ['Mean pre', stats.meanPre?.toFixed(2) ?? '—'],
              ['Mean post', stats.meanPost?.toFixed(2) ?? '—'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-slate-50 px-3 py-2.5 ring-1 ring-inset ring-slate-200">
                <dt className="text-xs font-bold tracking-wide text-slate-500 uppercase">{k}</dt>
                <dd className="text-xl font-extrabold text-slate-900">{v}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-1 text-sm text-slate-500">Loading (needs Supabase + service key)…</p>
        )}
      </section>

      <section aria-label="Official domains">
        <h2 className="flex items-center gap-1.5 text-base font-extrabold text-slate-900">
          <Icon icon={Link01Icon} size={17} strokeWidth={2.2} /> Allowlist
        </h2>
        <ul className="mt-2 flex flex-col gap-1.5">
          {domains.map((d) => (
            <li key={d.id} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 font-mono text-sm ring-1 ring-inset ring-slate-200">
              <Icon icon={CheckmarkCircle02Icon} size={16} strokeWidth={2.2} className="text-emerald-700" />
              {d.domain}
            </li>
          ))}
          {domains.length === 0 && <li className="text-sm text-slate-500">No domains loaded.</li>}
        </ul>
        <div className="mt-2 flex gap-2">
          <input
            value={newDomain}
            onChange={(e) => setNewDomain(e.target.value)}
            placeholder="example.edu.ng"
            aria-label="New official domain"
            className="min-h-[44px] flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
          <Button variant="secondary" onClick={addDomain} className="text-sm">
            <Icon icon={PlusSignIcon} size={17} strokeWidth={2.4} /> Add
          </Button>
        </div>
        {notice && <p className="mt-1.5 text-sm font-semibold text-slate-600" role="status">{notice}</p>}
      </section>

      <section aria-label="Scenarios">
        <h2 className="flex items-center gap-1.5 text-base font-extrabold text-slate-900">
          <Icon icon={Target01Icon} size={17} strokeWidth={2.2} /> Scenarios ({scenarios.length})
        </h2>
        <ul className="mt-2 flex max-h-72 flex-col gap-1.5 overflow-auto">
          {scenarios.map((s) => (
            <li key={s.id} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 ring-1 ring-inset ring-slate-200">
              <span className="min-w-0 flex-1 truncate font-mono text-[13px] font-semibold">{s.id}</span>
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${s.published ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>
                {s.published ? 'live' : 'hidden'}
              </span>
              <button
                onClick={() => toggleScenario(s.id, s.published)}
                className="press min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold"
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

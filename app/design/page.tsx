'use client';

import { useState } from 'react';
import './design.css';

type Theme = 'coach' | 'campus' | 'drill';

const THEMES: Array<{ id: Theme; name: string; blurb: string }> = [
  { id: 'coach', name: 'Playful coach', blurb: 'Duolingo rhythm: chunky press buttons, XP badges, confetti. Green = your progress, never = link is safe.' },
  { id: 'campus', name: 'Campus clean', blurb: 'Coursera calm: indigo primary, quiet cards, minimal motion. Institutional trust.' },
  { id: 'drill', name: 'Cyber drill', blurb: 'HackerRank arena: dark, mono accents, neon pass/fail. Practice feels like a drill.' },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="d-card mt-3 p-4">
      <h3 className="text-base font-bold">{title}</h3>
      <div className="mt-2">{children}</div>
    </section>
  );
}

export default function DesignDemoPage() {
  const [theme, setTheme] = useState<Theme>('coach');
  const [progress, setProgress] = useState(40);
  const [shakeKey, setShakeKey] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const active = THEMES.find((t) => t.id === theme)!;

  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <p className="d-mono text-xs">/design — demo only, app untouched</p>
      <h1 className="mt-1 text-2xl font-bold">UI direction demo</h1>
      <div className="mt-3 flex gap-2" role="tablist" aria-label="Theme">
        {THEMES.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={theme === t.id}
            onClick={() => setTheme(t.id)}
            className={`min-h-[44px] flex-1 rounded-md border px-2 py-2 text-sm font-bold ${theme === t.id ? 'bg-black text-white' : 'border-zinc-300'}`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div key={theme} data-theme={theme} className="design-scope mt-3 p-4">
        <p className="text-lg font-bold">{active.name}</p>
        <p className="d-muted text-sm">{active.blurb}</p>

        <Section title="Progress + streak">
          <div className="d-progress"><div style={{ width: `${progress}%` }} /></div>
          <div className="mt-2 flex items-center gap-2">
            <button className="d-btn d-btn-ghost text-sm" onClick={() => setProgress((p) => Math.max(5, p - 10))}>−10</button>
            <button className="d-btn d-btn-ghost text-sm" onClick={() => setProgress((p) => Math.min(100, p + 10))}>+10</button>
            <span className="d-mono text-sm" aria-live="polite">{progress}%</span>
            <span className="d-muted text-sm" aria-label="3 day streak">🔥 3</span>
          </div>
        </Section>

        <Section title="Buttons (tap = squish)">
          <div className="flex gap-2">
            <button className="d-btn d-btn-primary flex-1">Check link</button>
            <button className="d-btn d-btn-ghost flex-1">Back</button>
          </div>
        </Section>

        <Section title="Verdict badges (icon + text, never colour alone)">
          <div className="flex flex-col gap-2">
            <p className="d-verdict d-verdict-bad"><span aria-hidden="true">⚠</span> Red flags found — do not enter details</p>
            <p className="d-verdict d-verdict-unknown"><span aria-hidden="true">?</span> Unclear destination — treat with caution</p>
            <p className="d-verdict d-verdict-ok"><span aria-hidden="true">✓</span> No red flags found</p>
          </div>
        </Section>

        <Section title="Scenario card + feedback">
          <div className="rounded-lg bg-green-50 p-3 text-sm text-zinc-800">
            <p className="font-semibold">Unknown number</p>
            <p className="mt-1 rounded bg-white px-2 py-1 shadow">Bursary approved N50,000 for you. Claim: bit.ly/lasu-grant</p>
          </div>
          <div className="mt-2 flex flex-col gap-2" key={shakeKey}>
            <button className="d-btn d-btn-ghost text-left text-sm" onClick={() => setShakeKey((k) => k + 1)}>
              a. Tap the link at once
            </button>
            <button className="d-btn d-btn-primary d-shake text-left text-sm" onClick={() => setShakeKey((k) => k + 1)}>
              b. Verify on portal.lasu.edu.ng yourself
            </button>
          </div>
          <p className="d-muted mt-1 text-xs">Tap either option to preview the wrong-answer shake.</p>
        </Section>

        <Section title="Badges + celebration">
          <ul className="flex flex-wrap gap-2">
            {['M1', 'M2', 'M3'].map((m) => (
              <li key={m} className="d-pop rounded-full px-3 py-1 text-sm font-bold" style={{ background: 'var(--primary)', color: '#fff' }}>✓ {m}</li>
            ))}
            {['M4', 'M5'].map((m) => (
              <li key={m} className="d-muted rounded-full border px-3 py-1 text-sm">{m}</li>
            ))}
          </ul>
          <button className="d-btn d-btn-ghost mt-2 text-sm" onClick={() => setBurstKey((k) => k + 1)}>
            Celebrate module complete
          </button>
          {burstKey > 0 && (
            <p key={burstKey} className="d-confetti mt-2" aria-hidden="true">
              {Array.from({ length: 12 }).map((_, i) => <span key={i} style={{ animationDelay: `${i * 40}ms` }} />)}
            </p>
          )}
        </Section>

        <Section title="Loading skeleton">
          <div className="flex flex-col gap-2">
            <div className="d-skeleton h-4 w-3/4" />
            <div className="d-skeleton h-4 w-1/2" />
            <div className="d-skeleton h-11 w-full" />
          </div>
        </Section>

        <p className="d-mono mt-3 text-xs">Real domain: <mark>account-check.com</mark> inside lasu.edu.ng.account-check.com</p>
      </div>
    </main>
  );
}

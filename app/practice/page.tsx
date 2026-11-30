import Link from 'next/link';
import { getPracticeScenarios } from '@/lib/scenarios';
import { getModules } from '@/lib/content';

export default function PracticePage() {
  const modules = getModules().filter((m) => ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7'].includes(m.id));
  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <h1 className="text-2xl font-bold">Practice scenarios</h1>
      <p className="mt-1 text-sm text-zinc-600">
        Realistic messages with instant feedback. Attempts save when you are signed in.
      </p>
      {modules.map((m) => {
        const items = getPracticeScenarios(m.id);
        if (items.length === 0) return null;
        return (
          <section key={m.id} className="mt-4">
            <h2 className="text-lg font-bold">
              {m.id}: {m.title} ({items.length})
            </h2>
            <ul className="mt-2 flex flex-col gap-2">
              {items.map((s) => (
                <li key={s.id} className="rounded-lg border border-zinc-200 p-3">
                  <p className="text-sm font-semibold">
                    [{s.channel}] {s.id} — {s.is_phishing ? 'suspicious' : 'genuine'}
                  </p>
                  <Link
                    href={`/practice/${s.id}`}
                    className="mt-2 flex min-h-[44px] items-center justify-center rounded-md bg-black px-4 py-2 text-base font-semibold text-white"
                  >
                    Open scenario
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}

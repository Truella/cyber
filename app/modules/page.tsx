import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { getModules } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function ModulesPage() {
  const modules = getModules();
  const statusByModule: Record<string, string> = {};
  let signedIn = false;

  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      signedIn = !!user;
      if (user) {
        const { data } = await supabase
          .from('module_progress')
          .select('module_id, status');
        for (const row of data ?? []) {
          statusByModule[row.module_id] = row.status;
        }
      }
    } catch {
      // Fall back to list without status.
    }
  }

  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <h1 className="text-2xl font-bold">Modules</h1>
      <p className="mt-1 text-sm text-zinc-600">
        Short lessons, 5 to 10 minutes each. {signedIn ? 'Your progress is saved.' : 'Sign in to save progress.'}
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        {modules.map((m) => (
          <li key={m.id} className="rounded-lg border border-zinc-200 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-base font-semibold">
                {m.id}: {m.title}
              </p>
              <span className="shrink-0 rounded bg-zinc-100 px-2 py-1 text-xs font-semibold">
                {statusByModule[m.id] ?? 'not started'}
              </span>
            </div>
            <p className="mt-1 text-sm text-zinc-600">{m.est_minutes} min</p>
            <Link
              href={`/modules/${m.id}`}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-md bg-black px-4 py-2 text-base font-semibold text-white"
            >
              Open
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

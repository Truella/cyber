import Link from 'next/link';
import {
  ArrowRight01Icon,
  BookOpen01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
} from '@hugeicons/core-free-icons';
import { createClient } from '@/lib/supabase/server';
import { getModules } from '@/lib/content';
import { Icon } from '@/components/ui/Icon';
import { Card, PageHeader } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';

export const dynamic = 'force-dynamic';

export default async function ModulesPage() {
  const modules = getModules().filter((m) => m.id !== 'M0' && m.id !== 'M8');
  const statusByModule: Record<string, string> = {};
  let signedIn = false;

  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();
      signedIn = !!user;
      if (user) {
        const { data } = await supabase.from('module_progress').select('module_id, status');
        for (const row of data ?? []) statusByModule[row.module_id] = row.status;
      }
    } catch { /* offline: list without status */ }
  }

  const done = modules.filter((m) => statusByModule[m.id] === 'completed').length;

  return (
    <div className="py-6">
      <PageHeader
        kicker="Learn"
        title="Modules"
        lede={signedIn ? 'Your progress saves automatically.' : 'Sign in to save progress across devices.'}
      />
      <Card className="mt-4 p-4">
        <ProgressBar value={done} max={modules.length} label={`${done} of ${modules.length} modules complete`} />
      </Card>
      <ol className="mt-3 flex flex-col gap-3">
        {modules.map((m) => {
          const status = statusByModule[m.id] ?? 'not started';
          const complete = status === 'completed';
          return (
            <li key={m.id}>
              <Link href={`/modules/${m.id}`} className="press block rounded-[1.25rem] border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgb(15_30_51/0.06),0_10px_28px_-16px_rgb(15_30_51/0.22)] hover:border-blue-300">
                <div className="flex items-center gap-3">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${complete ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-50 text-blue-700'}`}>
                    {complete
                      ? <Icon icon={CheckmarkCircle02Icon} size={22} strokeWidth={2} />
                      : <Icon icon={BookOpen01Icon} size={22} strokeWidth={1.9} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold tracking-[0.1em] text-slate-500 uppercase">
                      {m.id} · {status}
                    </span>
                    <span className="block truncate text-base font-extrabold text-slate-900">{m.title}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-slate-500">
                      <Icon icon={Clock01Icon} size={13} /> {m.est_minutes} min
                    </span>
                  </span>
                  <Icon icon={ArrowRight01Icon} size={20} strokeWidth={2.2} className="shrink-0 text-slate-400" />
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

import Link from 'next/link';
import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { createClient } from '@/lib/supabase/server';
import { getModules, getLessons } from '@/lib/content';
import { getPracticeScenarios } from '@/lib/scenarios';
import { Icon } from '@/components/ui/Icon';
import { Card, PageHeader } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ModulesAccordion, type ModuleSection } from './accordion';

export const dynamic = 'force-dynamic';

const DIFFICULTY = ['', 'Starter', 'Tricky', 'Expert'];

export default async function ModulesPage() {
  const modules = getModules().filter((m) => m.id !== 'M0' && m.id !== 'M8');
  const statusByModule: Record<string, string> = {};
  const doneLessons = new Set<string>();
  const attempted = new Set<string>();
  let signedIn = false;

  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();
      signedIn = !!user;
      if (user) {
        const [prog, pos, att] = await Promise.all([
          supabase.from('module_progress').select('module_id, status'),
          supabase.from('lesson_progress').select('lesson_id, block_index'),
          supabase.from('attempts').select('scenario_id').limit(500),
        ]);
        for (const row of prog.data ?? []) statusByModule[row.module_id] = row.status;
        const posByLesson: Record<string, number> = {};
        for (const row of pos.data ?? []) posByLesson[row.lesson_id] = row.block_index;
        for (const m of modules) {
          for (const l of getLessons(m.id)) {
            const saved = posByLesson[l.id];
            if (saved !== undefined && saved >= l.blocks.length - 1) doneLessons.add(l.id);
          }
        }
        for (const row of att.data ?? []) attempted.add(row.scenario_id);
      }
    } catch { /* offline: list without status */ }
  }

  const sections: ModuleSection[] = modules.map((m) => {
    const lessons = getLessons(m.id).map((l, i) => ({
      id: l.id,
      index: i + 1,
      title: l.title,
      minutes: l.minutes,
      steps: l.blocks.length,
      done: doneLessons.has(l.id) || statusByModule[m.id] === 'completed',
    }));
    const practice = getPracticeScenarios(m.id).map((s) => ({
      id: s.id,
      channel: s.channel,
      difficulty: DIFFICULTY[s.difficulty] ?? 'Practice',
      attempted: attempted.has(s.id),
    }));
    return {
      id: m.id,
      title: m.title,
      estMinutes: m.est_minutes,
      status: statusByModule[m.id] ?? 'not started',
      lessons,
      practice,
    };
  });

  const totalSteps = sections.reduce((n, s) => n + s.lessons.length + s.practice.length, 0);
  const doneSteps = sections.reduce(
    (n, s) => n + s.lessons.filter((l) => l.done).length + s.practice.filter((p) => p.attempted).length,
    0
  );
  const defaultOpen = sections.find((s) => s.status !== 'completed')?.id ?? sections[0]?.id;

  return (
    <div className="py-6">
      <PageHeader
        kicker="Learn"
        title="Modules"
        lede={signedIn ? 'Lessons and practice in one place — your progress saves automatically.' : 'Sign in to save progress across devices.'}
      />
      <Card className="mt-4 p-4">
        <ProgressBar value={doneSteps} max={Math.max(totalSteps, 1)} label={`${doneSteps} of ${totalSteps} steps complete`} />
      </Card>

      <ModulesAccordion sections={sections} defaultOpenId={defaultOpen} />

      <Card className="mt-3 flex items-center gap-3 p-4">
        <div className="min-w-0 flex-1">
          <p className="text-base font-extrabold text-slate-900">Baseline & final checks</p>
          <p className="text-sm text-slate-600">M0 pre-test and M8 post-test live under Assessment.</p>
        </div>
        <Link href="/assessment" className="press flex min-h-[44px] shrink-0 items-center gap-1 rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white">
          Tests <Icon icon={ArrowRight01Icon} size={16} strokeWidth={2.4} />
        </Link>
      </Card>
    </div>
  );
}

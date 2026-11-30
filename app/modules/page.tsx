import { createClient } from '@/lib/supabase/server';
import { getModules, getLessons } from '@/lib/content';
import { getPracticeScenarios } from '@/lib/scenarios';
import type { ModuleSection } from './accordion';
import { ModulesView } from './modules-view';

export const dynamic = 'force-dynamic';

const DIFFICULTY = ['', 'Starter', 'Tricky', 'Expert'];

const SUBTITLES: Record<string, string> = {
  M1: 'Bait, urgency & impersonation',
  M2: 'Subdomains, look-alikes & shorteners',
  M3: 'Grants, airtime & giveaways',
  M4: 'Deadlines, threats & authority',
  M5: 'OTP calls & impersonation',
  M6: 'Passwords & account lock-down',
  M7: 'Mixed real-or-fake drills',
};

export default async function ModulesPage() {
  const modules = getModules().filter((m) => m.id !== 'M0' && m.id !== 'M8');
  const statusByModule: Record<string, string> = {};
  const doneLessons = new Set<string>();
  const attempted = new Set<string>();

  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();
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
    } catch { /* offline */ }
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
      attempted: attempted.has(s.id) || statusByModule[m.id] === 'completed',
    }));
    const nextLesson = lessons.find((l) => !l.done);
    return {
      id: m.id,
      title: m.title,
      subtitle: SUBTITLES[m.id] ?? '',
      estMinutes: m.est_minutes,
      status: statusByModule[m.id] ?? 'not started',
      lessons,
      practice,
      nextUp: nextLesson
        ? { kind: 'lesson' as const, ref: nextLesson.id, label: `${nextLesson.title} · ${nextLesson.minutes} min` }
        : null,
    };
  });

  return (
    <div className="py-4">
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgb(15_30_51/0.06),0_10px_28px_-16px_rgb(15_30_51/0.22)]">
        <div className="p-4 sm:p-5">
          <div className="min-w-0">
            <h1 className="text-xl font-extrabold leading-tight tracking-tight text-slate-900">Phishing Awareness</h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Spot real campus scams: fake portals, bursary lures, OTP calls and malicious links.
            </p>
          </div>
        </div>
      </section>

      <ModulesView initial={sections} />
    </div>
  );
}

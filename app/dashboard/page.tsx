import { redirect } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight01Icon,
  BookOpen01Icon,
  CheckmarkBadge01Icon,
  Medal01Icon,
  ScanIcon,
  Target01Icon,
  TrophyIcon,
} from '@hugeicons/core-free-icons';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { getModules } from '@/lib/content';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import SignOutButton from './sign-out-button';
import DeleteAccountButton from './delete-account-button';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  if (!isSupabaseConfigured()) {
    return (
      <div className="py-6">
        <h1 className="text-2xl font-extrabold text-slate-900">Dashboard</h1>
        <Card className="mt-3 p-4">
          <p className="text-sm leading-6 text-slate-600">
            Supabase is not configured. Copy <span className="font-mono">.env.example</span> to{' '}
            <span className="font-mono">.env.local</span> and add your project keys to enable sign-in.
          </p>
          <Link href="/modules" className="mt-3 block"><Button variant="secondary" className="w-full">Browse modules without sign-in</Button></Link>
        </Card>
      </div>
    );
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/sign-in');

  // Backfill for accounts created before the auto-create trigger existed.
  // Insert-only: never overwrites an existing profile.
  await supabase.from('profiles').upsert(
    {
      id: user.id,
      display_name:
        (user.user_metadata as { display_name?: string } | null)?.display_name?.slice(0, 60) ||
        'Student',
    },
    { onConflict: 'id', ignoreDuplicates: true },
  );

  const [{ data: profile }, { data: progress }, { data: assessments }] = await Promise.all([
    supabase.from('profiles').select('display_name, role').eq('id', user.id).single(),
    supabase.from('module_progress').select('module_id, status'),
    supabase.from('assessments').select('type, score'),
  ]);

  const modules = getModules().filter((m) => m.id !== 'M0' && m.id !== 'M8');
  const statusByModule: Record<string, string> = {};
  for (const row of progress ?? []) statusByModule[row.module_id] = row.status;
  const completed = modules.filter((m) => statusByModule[m.id] === 'completed');
  const pre = assessments?.find((a) => a.type === 'pre');
  const post = assessments?.find((a) => a.type === 'post');
  const next = modules.find((m) => statusByModule[m.id] !== 'completed');

  return (
    <div className="py-6">
      <p className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">Your progress</p>
      <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
        Welcome back{profile?.display_name ? `, ${profile.display_name}` : ''}.
      </h1>

      <Card className="mt-4 overflow-hidden p-0">
        <div className="border-b border-slate-100 bg-blue-50/60 p-4">
          <ProgressBar value={completed.length} max={modules.length} label={`${completed.length} of ${modules.length} modules`} />
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-white px-2 py-2.5 ring-1 ring-inset ring-slate-200">
              <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">Pre-test</p>
              <p className="text-2xl font-extrabold text-slate-900">{pre ? `${pre.score}/5` : '–'}</p>
            </div>
            <div className="rounded-xl bg-white px-2 py-2.5 ring-1 ring-inset ring-slate-200">
              <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">Post-test</p>
              <p className="text-2xl font-extrabold text-slate-900">{post ? `${post.score}/5` : '–'}</p>
            </div>
            <div className="rounded-xl bg-white px-2 py-2.5 ring-1 ring-inset ring-slate-200">
              <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">Badges</p>
              <p className="text-2xl font-extrabold text-slate-900">{completed.length}</p>
            </div>
          </div>
        </div>
        <div className="p-4">
          {next ? (
            <Link href={`/modules/${next.id}`}>
              <Button className="w-full min-h-[52px]">
                <Icon icon={BookOpen01Icon} size={19} strokeWidth={2} />
                Continue: {next.id} · {next.title}
                <Icon icon={ArrowRight01Icon} size={18} strokeWidth={2.4} />
              </Button>
            </Link>
          ) : (
            <Link href={post ? '/certificate' : '/assessment'}>
              <Button className="w-full min-h-[52px]">
                <Icon icon={post ? Medal01Icon : Target01Icon} size={19} strokeWidth={2} />
                {post ? 'Claim your certificate' : 'Take the post-test'}
              </Button>
            </Link>
          )}
        </div>
      </Card>

      <h2 className="mt-5 flex items-center gap-2 text-base font-extrabold text-slate-900">
        <Icon icon={CheckmarkBadge01Icon} size={19} strokeWidth={2} className="text-emerald-700" /> Module badges
      </h2>
      <ul className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-7">
        {modules.map((m) => {
          const done = statusByModule[m.id] === 'completed';
          return (
            <li key={m.id}>
              <Link
                href={`/modules/${m.id}`}
                className={`press flex min-h-[64px] flex-col items-center justify-center gap-0.5 rounded-2xl border text-center ${done ? 'border-emerald-300 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-white text-slate-400'}`}
                aria-label={`${m.id} ${done ? 'completed' : 'not completed'}`}
              >
                <Icon icon={done ? Medal01Icon : BookOpen01Icon} size={20} strokeWidth={2} />
                <span className="text-xs font-extrabold">{m.id}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <h2 className="mt-5 text-base font-extrabold text-slate-900">Quick actions</h2>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <Link href="/inspect" className="press flex min-h-[64px] flex-col items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-white text-sm font-bold text-slate-700">
          <Icon icon={ScanIcon} size={20} strokeWidth={1.9} /> Inspect
        </Link>
        <Link href="/practice" className="press flex min-h-[64px] flex-col items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-white text-sm font-bold text-slate-700">
          <Icon icon={Target01Icon} size={20} strokeWidth={1.9} /> Practise
        </Link>
        <Link href="/certificate" className="press flex min-h-[64px] flex-col items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-white text-sm font-bold text-slate-700">
          <Icon icon={TrophyIcon} size={20} strokeWidth={1.9} /> Certificate
        </Link>
      </div>

      <Card className="mt-5 p-4">
        <p className="text-sm text-slate-600">Signed in as <span className="font-bold text-slate-800">{user.email}</span></p>
        <div className="mt-3 flex flex-col gap-2">
          <SignOutButton />
          <DeleteAccountButton />
        </div>
      </Card>
    </div>
  );
}

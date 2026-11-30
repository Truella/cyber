import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { getModules } from '@/lib/content';
import SignOutButton from './sign-out-button';
import DeleteAccountButton from './delete-account-button';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon) {
    return (
      <main className="mx-auto w-full max-w-md px-4 py-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="mt-2 text-sm">
          Supabase is not configured. Copy `.env.example` to `.env.local` and add your project
          keys to enable sign-in.
        </p>
        <Link href="/modules" className="mt-3 block text-sm font-semibold underline">
          Browse modules without sign-in
        </Link>
      </main>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/sign-in');

  const [{ data: profile }, { data: progress }, { data: assessments }] = await Promise.all([
    supabase.from('profiles').select('display_name, level, role').eq('id', user.id).single(),
    supabase.from('module_progress').select('module_id, status'),
    supabase.from('assessments').select('type, score'),
  ]);

  const modules = getModules().filter((m) => m.id !== 'M0' && m.id !== 'M8');
  const statusByModule: Record<string, string> = {};
  for (const row of progress ?? []) statusByModule[row.module_id] = row.status;
  const completed = modules.filter((m) => statusByModule[m.id] === 'completed').length;
  const pre = assessments?.find((a) => a.type === 'pre');
  const post = assessments?.find((a) => a.type === 'post');
  const next = modules.find((m) => statusByModule[m.id] !== 'completed');

  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-1 text-sm text-zinc-600">
        {profile?.display_name ?? user.email} — {completed}/{modules.length} modules complete
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg border p-3">
          <p className="text-sm text-zinc-600">Pre-test</p>
          <p className="text-xl font-bold">{pre ? `${pre.score}/5` : '—'}</p>
        </div>
        <div className="rounded-lg border p-3">
          <p className="text-sm text-zinc-600">Post-test</p>
          <p className="text-xl font-bold">{post ? `${post.score}/5` : '—'}</p>
        </div>
      </div>
      {next ? (
        <Link
          href={`/modules/${next.id}`}
          className="mt-3 flex min-h-[44px] items-center justify-center rounded-md bg-black px-4 py-2 font-semibold text-white"
        >
          Next: {next.id} {next.title}
        </Link>
      ) : (
        <Link
          href="/assessment"
          className="mt-3 flex min-h-[44px] items-center justify-center rounded-md bg-black px-4 py-2 font-semibold text-white"
        >
          Take the post-test
        </Link>
      )}
      <h2 className="mt-4 text-lg font-bold">Badges</h2>
      <ul className="mt-1 flex flex-wrap gap-2">
        {modules.map((m) => (
          <li
            key={m.id}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${statusByModule[m.id] === 'completed' ? 'bg-green-100 text-green-900' : 'bg-zinc-100 text-zinc-600'}`}
          >
            {statusByModule[m.id] === 'completed' ? `✓ ${m.id}` : m.id}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <Link href="/modules" className="flex min-h-[44px] flex-1 items-center justify-center rounded-md border border-zinc-300 px-4 py-2 font-semibold">
          Modules
        </Link>
        <Link href="/practice" className="flex min-h-[44px] flex-1 items-center justify-center rounded-md border border-zinc-300 px-4 py-2 font-semibold">
          Practice
        </Link>
        <Link href="/assessment" className="flex min-h-[44px] flex-1 items-center justify-center rounded-md border border-zinc-300 px-4 py-2 font-semibold">
          Tests
        </Link>
      </div>
      <div className="mt-4 flex flex-col gap-3 border-t pt-4">
        <SignOutButton />
        <DeleteAccountButton />
      </div>
    </main>
  );
}

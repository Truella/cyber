import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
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
      </main>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/sign-in');

  const { data: profile } = await supabase
    .from('profiles')
    .select('display_name, level, role')
    .eq('id', user.id)
    .single();

  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-1 text-sm text-zinc-600">Signed in as {user.email}</p>
      <div className="mt-3 rounded-lg border border-zinc-200 p-4">
        <p className="text-base">
          <span className="font-semibold">Display name:</span> {profile?.display_name ?? '—'}
        </p>
        <p className="text-base">
          <span className="font-semibold">Level:</span> {profile?.level ?? '—'}
        </p>
        <p className="text-base">
          <span className="font-semibold">Role:</span> {profile?.role ?? 'student'}
        </p>
      </div>
      <div className="mt-4 flex flex-col gap-3">
        <SignOutButton />
        <DeleteAccountButton />
      </div>
      <div className="mt-4 border-t pt-4">
        <Link
          href="/modules"
          className="flex min-h-[44px] items-center justify-center rounded-md bg-black px-4 py-2 text-base font-semibold text-white"
        >
          Continue learning
        </Link>
      </div>
    </main>
  );
}

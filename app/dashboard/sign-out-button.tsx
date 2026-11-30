'use client';

import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function SignOutButton() {
  const router = useRouter();
  async function onSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
  }
  return (
    <button
      onClick={onSignOut}
      className="min-h-[44px] rounded-md border border-zinc-300 px-4 py-2 text-base font-semibold"
    >
      Sign out
    </button>
  );
}

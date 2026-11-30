'use client';

import { useRouter } from 'next/navigation';
import { Logout01Icon } from '@hugeicons/core-free-icons';
import { createClient } from '@/lib/supabase/client';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';

export default function SignOutButton() {
  const router = useRouter();
  async function onSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
  }
  return (
    <Button variant="secondary" onClick={onSignOut} className="w-full">
      <Icon icon={Logout01Icon} size={18} strokeWidth={2} /> Sign out
    </Button>
  );
}

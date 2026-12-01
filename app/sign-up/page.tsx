'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheckIcon } from '@hugeicons/core-free-icons';
import { createClient } from '@/lib/supabase/client';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Alert, Field, PasswordInput, TextInput } from '@/components/ui/Field';

export default function SignUpPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function createAccount() {
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName } },
      });
      if (signUpError) {
        setError(signUpError.message);
        return;
      }
      const user = data.user;
      if (!user) {
        setError('Check your email to confirm your account, then sign in.');
        return;
      }
      // Profile row is created by the on_auth_user_created trigger; this is a
      // best-effort fallback for projects where the trigger hasn't been run.
      const { error: profileError } = await supabase.from('profiles').upsert(
        {
          id: user.id,
          display_name: displayName,
          consent_at: new Date().toISOString(),
        },
        { onConflict: 'id', ignoreDuplicates: true },
      );
      if (profileError) {
        setError(profileError.message);
        return;
      }
      router.push('/dashboard');
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    createAccount();
  }

  return (
    <div className="py-6">
      <Card className="p-5 sm:p-6">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
          <Icon icon={ShieldCheckIcon} size={22} strokeWidth={1.9} />
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">Create account</h1>

        <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">
          <Field label="Display name">
            <TextInput value={displayName} onChange={(e) => setDisplayName(e.target.value)} required maxLength={60} autoComplete="nickname" />
          </Field>
          <Field label="Email">
            <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </Field>
          <Field label="Password">
            <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} autoComplete="new-password" />
          </Field>
          {error && <Alert>{error}</Alert>}
          <Button type="submit" loading={loading}>Create account</Button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-600">
          Have an account? <Link href="/sign-in" className="font-bold text-blue-800 underline underline-offset-2">Sign in</Link>
        </p>
      </Card>
    </div>
  );
}

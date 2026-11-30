'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GoogleIcon, LockKeyIcon } from '@hugeicons/core-free-icons';
import { createClient } from '@/lib/supabase/client';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Alert, Field, TextInput } from '@/components/ui/Field';

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) {
        setError(signInError.message);
        return;
      }
      router.push('/dashboard');
    } finally {
      setLoading(false);
    }
  }

  async function onGoogle() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/dashboard` },
    });
  }

  return (
    <div className="py-6">
      <Card className="p-5 sm:p-6">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
          <Icon icon={LockKeyIcon} size={22} strokeWidth={1.9} />
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-600">Sign in to continue your training.</p>
        <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">
          <Field label="Email">
            <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </Field>
          <Field label="Password">
            <TextInput type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
          </Field>
          {error && <Alert>{error}</Alert>}
          <Button type="submit" loading={loading}>Sign in</Button>
          <Button type="button" variant="secondary" onClick={onGoogle}>
            <Icon icon={GoogleIcon} size={18} /> Continue with Google
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-600">
          New here? <Link href="/sign-up" className="font-bold text-blue-800 underline underline-offset-2">Create an account</Link>
        </p>
      </Card>
    </div>
  );
}

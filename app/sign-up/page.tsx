'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GoogleIcon, ShieldCheckIcon } from '@hugeicons/core-free-icons';
import { createClient } from '@/lib/supabase/client';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Alert, Field, Select, TextInput } from '@/components/ui/Field';

const LEVELS = ['100', '200', '300', '400', '500'];

export default function SignUpPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [level, setLevel] = useState('100');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!consent) {
      setError('Please accept the consent notice before creating an account.');
      return;
    }
    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error: signUpError } = await supabase.auth.signUp({ email, password });
      if (signUpError) {
        setError(signUpError.message);
        return;
      }
      const user = data.user;
      if (!user) {
        setError('Check your email to confirm your account, then sign in.');
        return;
      }
      const { error: profileError } = await supabase.from('profiles').insert({
        id: user.id,
        display_name: displayName,
        level,
        consent_at: new Date().toISOString(),
      });
      if (profileError) {
        setError(profileError.message);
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
          <Icon icon={ShieldCheckIcon} size={22} strokeWidth={1.9} />
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">Create account</h1>
        <p className="mt-1 text-sm text-slate-600">Free for LASU students. Takes a minute.</p>

        <div className="mt-3 rounded-2xl bg-slate-50 p-3.5 ring-1 ring-inset ring-slate-200">
          <p className="text-sm font-extrabold text-slate-900">Consent notice</p>
          <p className="mt-0.5 text-sm leading-6 text-slate-600">
            We store only your display name, level of study and learning progress. You can delete
            your account and all linked data anytime from the dashboard.
          </p>
        </div>

        <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Display name">
              <TextInput value={displayName} onChange={(e) => setDisplayName(e.target.value)} required maxLength={60} autoComplete="nickname" />
            </Field>
            <Field label="Level">
              <Select value={level} onChange={(e) => setLevel(e.target.value)}>
                {LEVELS.map((l) => <option key={l} value={l}>{l} Level</option>)}
              </Select>
            </Field>
          </div>
          <Field label="Email">
            <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </Field>
          <Field label="Password">
            <TextInput type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} autoComplete="new-password" />
          </Field>
          <label className="flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm has-checked:border-blue-600 has-checked:bg-blue-50/50">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-blue-700" />
            <span className="font-semibold text-slate-700">I understand and agree to the consent notice above.</span>
          </label>
          {error && <Alert>{error}</Alert>}
          <Button type="submit" loading={loading}>Create account</Button>
          <Button type="button" variant="secondary" onClick={onGoogle}>
            <Icon icon={GoogleIcon} size={18} /> Continue with Google
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-600">
          Have an account? <Link href="/sign-in" className="font-bold text-blue-800 underline underline-offset-2">Sign in</Link>
        </p>
      </Card>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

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
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <h1 className="text-2xl font-bold">Create account</h1>
      <div className="mt-2 rounded-md border border-zinc-200 bg-zinc-50 p-3 text-sm">
        <p className="font-semibold">Consent notice</p>
        <p>
          We store only your display name, level of study, and learning progress. You can delete
          your account and all linked data at any time from the dashboard.
        </p>
      </div>
      <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Display name
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
            maxLength={60}
            className="min-h-[44px] rounded-md border border-zinc-300 px-3 py-2 text-base font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Level
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="min-h-[44px] rounded-md border border-zinc-300 px-3 py-2 text-base font-normal"
          >
            {LEVELS.map((l) => (
              <option key={l} value={l}>
                {l} Level
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="min-h-[44px] rounded-md border border-zinc-300 px-3 py-2 text-base font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="min-h-[44px] rounded-md border border-zinc-300 px-3 py-2 text-base font-normal"
          />
        </label>
        <label className="flex min-h-[44px] items-start gap-2 text-sm">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-5 w-5"
          />
          <span>I understand and agree to the consent notice above.</span>
        </label>
        {error && (
          <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-900">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="min-h-[44px] rounded-md bg-black px-4 py-2 text-base font-semibold text-white disabled:opacity-50"
        >
          {loading ? 'Creating…' : 'Create account'}
        </button>
        <button
          type="button"
          onClick={onGoogle}
          className="min-h-[44px] rounded-md border border-zinc-300 px-4 py-2 text-base font-semibold"
        >
          Continue with Google
        </button>
      </form>
    </main>
  );
}

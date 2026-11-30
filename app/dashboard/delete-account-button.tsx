'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DeleteAccountButton() {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onDelete() {
    setError(null);
    const res = await fetch('/api/account', { method: 'DELETE' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error ?? 'Could not delete account.');
      return;
    }
    router.push('/');
  }

  if (!confirming) {
    return (
      <button
        onClick={() => setConfirming(true)}
        className="min-h-[44px] rounded-md bg-red-700 px-4 py-2 text-base font-semibold text-white"
      >
        Delete account
      </button>
    );
  }

  return (
    <div className="rounded-md border border-red-200 p-3">
      <p className="text-sm font-semibold">Delete your account and all linked data?</p>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="mt-2 flex gap-2">
        <button
          onClick={onDelete}
          className="min-h-[44px] flex-1 rounded-md bg-red-700 px-4 py-2 text-base font-semibold text-white"
        >
          Yes, delete
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="min-h-[44px] flex-1 rounded-md border border-zinc-300 px-4 py-2 text-base font-semibold"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

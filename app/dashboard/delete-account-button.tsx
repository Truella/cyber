'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Delete02Icon } from '@hugeicons/core-free-icons';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Field';

export default function DeleteAccountButton() {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onDelete() {
    setError(null);
    setDeleting(true);
    try {
      const res = await fetch('/api/account', { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? 'Could not delete account.');
        return;
      }
      router.push('/');
    } finally {
      setDeleting(false);
    }
  }

  if (!confirming) {
    return (
      <Button variant="ghost" onClick={() => setConfirming(true)} className="w-full !text-red-700 hover:!bg-red-50">
        <Icon icon={Delete02Icon} size={18} strokeWidth={2} /> Delete account
      </Button>
    );
  }

  return (
    <div className="animate-rise rounded-2xl border border-red-200 bg-red-50/60 p-4">
      <p className="text-sm font-bold text-slate-900">Delete your account and all linked data?</p>
      <p className="mt-0.5 text-sm text-slate-600">This cannot be undone.</p>
      {error && <div className="mt-2"><Alert>{error}</Alert></div>}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button variant="danger" onClick={onDelete} loading={deleting}>
          Yes, delete
        </Button>
        <Button variant="secondary" onClick={() => setConfirming(false)}>
          Cancel
        </Button>
      </div>
    </div>
  );
}

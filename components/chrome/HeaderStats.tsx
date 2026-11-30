'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BoltIcon, FireIcon } from '@hugeicons/core-free-icons';
import { Icon } from '@/components/ui/Icon';
import { getStreak, getXP, touchToday } from '@/lib/xp';

export function HeaderStats() {
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    touchToday();
    const refresh = () => {
      setXp(getXP());
      setStreak(getStreak());
    };
    refresh();
    window.addEventListener('phishwise:xp', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      window.removeEventListener('phishwise:xp', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  return (
    <div className="flex items-center gap-1.5">
      <span className="flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-1" title={`${streak}-day streak`} aria-label={`${streak} day streak`}>
        <Icon icon={FireIcon} size={14} strokeWidth={2.2} className="text-amber-600" />
        <span className="text-xs font-extrabold text-amber-800">{streak}</span>
      </span>
      <span className="flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-1" title={`${xp} total XP`} aria-label={`${xp} total XP`}>
        <Icon icon={BoltIcon} size={14} strokeWidth={2.2} className="text-emerald-700" />
        <span className="text-xs font-extrabold text-emerald-800">{xp} XP</span>
      </span>
      <Link href="/dashboard" aria-label="Your profile and progress" className="press flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-sm font-extrabold text-white ring-2 ring-blue-600/30">
        <span aria-hidden="true">P</span>
      </Link>
    </div>
  );
}

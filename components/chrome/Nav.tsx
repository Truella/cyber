'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen01Icon,
  Home01Icon,
  ScanIcon,
  ChartBarLineIcon,
  Target01Icon,
  ShieldCheckIcon,
} from '@hugeicons/core-free-icons';
import { Icon } from '@/components/ui/Icon';

const TABS = [
  { href: '/', label: 'Home', icon: Home01Icon, match: (p: string) => p === '/' },
  { href: '/modules', label: 'Learn', icon: BookOpen01Icon, match: (p: string) => p.startsWith('/modules') || p.startsWith('/assessment') },
  { href: '/practice', label: 'Practice', icon: Target01Icon, match: (p: string) => p.startsWith('/practice') },
  { href: '/inspect', label: 'Inspect', icon: ScanIcon, match: (p: string) => p.startsWith('/inspect') },
  { href: '/dashboard', label: 'Progress', icon: ChartBarLineIcon, match: (p: string) => p.startsWith('/dashboard') || p.startsWith('/certificate') },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {TABS.map((t) => {
          const active = t.match(pathname);
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-[60px] flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${active ? 'text-blue-700' : 'text-slate-500'}`}
              >
                <Icon icon={t.icon} size={22} strokeWidth={active ? 2.2 : 1.8} />
                {t.label}
                <span aria-hidden="true" className={`h-1 w-6 rounded-full ${active ? 'bg-blue-700' : 'bg-transparent'}`} />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-2xl items-center gap-2 px-4">
        <Link href="/" className="flex items-center gap-2" aria-label="PhishWise home">
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-blue-700 text-white">
            <Icon icon={ShieldCheckIcon} size={19} strokeWidth={2.2} />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">PhishWise</span>
        </Link>
        <nav aria-label="Desktop" className="ml-auto hidden items-center gap-1 sm:flex">
          {TABS.slice(1).map((t) => (
            <Link key={t.href} href={t.href} className="rounded-lg px-3 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900">
              {t.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

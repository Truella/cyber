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
import { HeaderStats } from './HeaderStats';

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
  const pathname = usePathname();
  const isHome = pathname === '/';
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-2xl items-center justify-between gap-2 px-4">
        <Link href="/" className="flex min-w-0 items-center gap-2" aria-label="PhishWise home">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-blue-700 text-white">
            <Icon icon={ShieldCheckIcon} size={19} strokeWidth={2.2} />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[17px] font-extrabold tracking-tight text-slate-900">PhishWise</span>
            <span className="block truncate text-[11px] font-medium text-slate-500">Phishing awareness training</span>
          </span>
        </Link>
        <div className="flex shrink-0 items-center gap-2">
          <nav aria-label="Desktop" className="mr-1 hidden items-center gap-1 lg:flex">
            {TABS.slice(1).map((t) => (
              <Link
                key={t.href}
                href={t.href}
                aria-current={t.match(pathname) ? 'page' : undefined}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold ${t.match(pathname) ? 'bg-blue-50 text-blue-800' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
              >
                <Icon icon={t.icon} size={17} strokeWidth={t.match(pathname) ? 2.2 : 1.9} />
                {t.label}
              </Link>
            ))}
          </nav>
          {!isHome && <HeaderStats />}
        </div>
      </div>
    </header>
  );
}

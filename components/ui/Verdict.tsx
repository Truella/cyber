import { Alert02Icon, CheckmarkCircle02Icon, InformationCircleIcon } from '@hugeicons/core-free-icons';
import { Icon } from './Icon';
import type { Verdict } from '@/lib/inspector';

const CONFIG: Record<Verdict, { title: string; body: string; cls: string; icon: typeof Alert02Icon; iconCls: string }> = {
  red_flags: {
    title: 'Red flags found',
    body: 'Do not enter details from this link.',
    cls: 'border-red-300 bg-red-50',
    icon: Alert02Icon,
    iconCls: 'bg-red-600 text-white',
  },
  unknown: {
    title: 'Unclear destination',
    body: 'Treat with caution — the real page is hidden.',
    cls: 'border-amber-300 bg-amber-50',
    icon: InformationCircleIcon,
    iconCls: 'bg-amber-500 text-white',
  },
  no_red_flags: {
    title: 'No red flags found',
    body: 'Nothing suspicious in this static check.',
    cls: 'border-slate-300 bg-slate-50',
    icon: CheckmarkCircle02Icon,
    iconCls: 'bg-slate-700 text-white',
  },
};

export function VerdictBadge({ verdict }: { verdict: Verdict }) {
  const c = CONFIG[verdict];
  return (
    <div role="status" className={`animate-rise flex items-start gap-3 rounded-2xl border p-3 ${c.cls}`}>
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${c.iconCls}`}>
        <Icon icon={c.icon} size={22} strokeWidth={2} />
      </span>
      <span>
        <span className="block text-base font-extrabold text-slate-900">{c.title}</span>
        <span className="block text-sm text-slate-600">{c.body}</span>
      </span>
    </div>
  );
}

export function SeverityPill({ severity }: { severity: string }) {
  const map: Record<string, string> = {
    high: 'bg-red-100 text-red-800 ring-red-600/20',
    medium: 'bg-amber-100 text-amber-900 ring-amber-600/25',
    low: 'bg-slate-100 text-slate-700 ring-slate-500/20',
    info: 'bg-blue-100 text-blue-800 ring-blue-600/20',
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold ring-1 ring-inset ${map[severity] ?? map.low}`}
    >
      {severity}
    </span>
  );
}

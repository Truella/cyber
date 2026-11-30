'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight01Icon,
  BookOpen01Icon,
  Call02Icon,
  CheckmarkCircle02Icon,
  ChevronDownIcon,
  Link01Icon,
  Mail01Icon,
  Message01Icon,
} from '@hugeicons/core-free-icons';
import { Icon } from '@/components/ui/Icon';

export interface LessonStep {
  id: string;
  index: number;
  title: string;
  minutes: number;
  steps: number;
  done: boolean;
}

export interface PracticeStep {
  id: string;
  channel: string;
  difficulty: string;
  attempted: boolean;
}

export interface ModuleSection {
  id: string;
  title: string;
  estMinutes: number;
  status: string;
  lessons: LessonStep[];
  practice: PracticeStep[];
}

const CHANNEL_META: Record<string, { icon: typeof Message01Icon; label: string }> = {
  whatsapp: { icon: Message01Icon, label: 'WhatsApp' },
  sms: { icon: Message01Icon, label: 'SMS' },
  email: { icon: Mail01Icon, label: 'Email' },
  call: { icon: Call02Icon, label: 'Call' },
  url: { icon: Link01Icon, label: 'Link' },
};

function Check({ done, label }: { done: boolean; label: string }) {
  return done ? (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white" role="img" aria-label={label}>
      <Icon icon={CheckmarkCircle02Icon} size={15} strokeWidth={2.6} />
    </span>
  ) : (
    <span aria-hidden="true" className="h-6 w-6 shrink-0 rounded-full border-2 border-slate-200 bg-white" />
  );
}

export function ModulesAccordion({ sections, defaultOpenId }: { sections: ModuleSection[]; defaultOpenId?: string }) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="mt-3 flex flex-col gap-2.5">
      {sections.map((s) => {
        const open = openId === s.id;
        const doneCount = s.lessons.filter((l) => l.done).length;
        const complete = s.status === 'completed';
        return (
          <div key={s.id} className={`overflow-hidden rounded-[1.25rem] border bg-white transition-colors ${open ? 'border-blue-600 shadow-[0_1px_2px_rgb(15_30_51/0.06),0_10px_28px_-16px_rgb(15_30_51/0.22)]' : 'border-slate-200'}`}>
            <button
              onClick={() => setOpenId(open ? null : s.id)}
              aria-expanded={open}
              className="press flex min-h-[64px] w-full items-center gap-3 px-4 py-3 text-left"
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${complete ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-50 text-blue-700'}`}>
                <Icon icon={BookOpen01Icon} size={20} strokeWidth={2} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold tracking-[0.1em] text-slate-500 uppercase">
                  {s.id} · {s.status} · {s.estMinutes} min
                </span>
                <span className="block truncate text-[15px] font-extrabold text-slate-900">{s.title}</span>
              </span>
              <span className="shrink-0 font-mono text-xs font-bold text-slate-500" aria-label={`${doneCount} of ${s.lessons.length} lessons done`}>
                {doneCount}/{s.lessons.length}
              </span>
              <Icon icon={ChevronDownIcon} size={20} strokeWidth={2.4} className={`shrink-0 text-slate-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
              <div className="animate-rise border-t border-slate-100 px-4 py-3">
                <ol className="relative ml-3 flex flex-col gap-2 border-l-2 border-slate-200 pl-5">
                  {s.lessons.map((l) => (
                    <li key={l.id} className="relative">
                      <span aria-hidden="true" className={`absolute top-4 -left-5 h-2.5 w-2.5 -translate-x-[7px] rounded-full ${l.done ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                      <Link
                        href={`/modules/${s.id}`}
                        aria-label={`Open ${s.id} lesson ${l.index}: ${l.title}`}
                        className="press flex items-center gap-3 rounded-2xl bg-slate-50 px-3 py-2.5 ring-1 ring-inset ring-slate-200 hover:border-blue-300"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-extrabold text-blue-800 ring-1 ring-inset ring-slate-200">
                          {l.index}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-extrabold text-slate-900">{l.title}</span>
                          <span className="block text-xs font-semibold text-slate-500">Lesson · {l.steps} parts · {l.minutes} min</span>
                        </span>
                        <Check done={l.done} label="Lesson complete" />
                      </Link>
                    </li>
                  ))}
                  {s.practice.map((p) => {
                    const meta = CHANNEL_META[p.channel] ?? CHANNEL_META.sms;
                    return (
                      <li key={p.id} className="relative">
                        <span aria-hidden="true" className={`absolute top-4 -left-5 h-2.5 w-2.5 -translate-x-[7px] rounded-full ${p.attempted ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                        <Link
                          href={`/practice/${p.id}`}
                          aria-label={`Open practice ${p.id}, ${meta.label}, ${p.difficulty}`}
                          className="press flex items-center gap-3 rounded-2xl bg-amber-50/60 px-3 py-2.5 ring-1 ring-inset ring-amber-200 hover:border-amber-400"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-slate-700 ring-1 ring-inset ring-slate-200">
                            <Icon icon={meta.icon} size={17} strokeWidth={2} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-extrabold text-slate-900">Practice · {meta.label}</span>
                            <span className="block text-xs font-semibold text-slate-500">{p.difficulty} · {p.id}</span>
                          </span>
                          <span className="shrink-0 rounded-full bg-amber-400/90 px-2 py-0.5 text-[11px] font-extrabold text-slate-900">+10 XP</span>
                          <Check done={p.attempted} label="Attempted" />
                        </Link>
                      </li>
                    );
                  })}
                </ol>
                <Link
                  href={`/modules/${s.id}`}
                  aria-label={`Open ${s.id} module player`}
                  className="mt-2.5 flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-slate-900 text-sm font-bold text-white"
                >
                  Open {s.id} player <Icon icon={ArrowRight01Icon} size={16} strokeWidth={2.4} />
                </Link>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

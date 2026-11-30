'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Alert02Icon,
  ArrowRight01Icon,
  BookOpen01Icon,
  BoltIcon,
  Call02Icon,
  ChevronDownIcon,
  Flag01Icon,
  Link01Icon,
  LockKeyIcon,
  Mail01Icon,
  Message01Icon,
  PlayIcon,
  Target01Icon,
  Tick01Icon,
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
  subtitle: string;
  estMinutes: number;
  status: string;
  lessons: LessonStep[];
  practice: PracticeStep[];
  nextUp: { kind: 'lesson' | 'practice'; ref: string; label: string } | null;
}

const TILE: Record<string, string> = {
  M1: 'bg-teal-500',
  M2: 'bg-emerald-600',
  M3: 'bg-amber-500',
  M4: 'bg-sky-600',
  M5: 'bg-indigo-600',
  M6: 'bg-violet-600',
  M7: 'bg-rose-600',
};

const TILE_ICON: Record<string, typeof BookOpen01Icon> = {
  M1: BookOpen01Icon,
  M2: Link01Icon,
  M3: BoltIcon,
  M4: Flag01Icon,
  M5: Call02Icon,
  M6: LockKeyIcon,
  M7: Target01Icon,
};

const CHANNEL_META: Record<string, { icon: typeof Message01Icon; label: string }> = {
  whatsapp: { icon: Message01Icon, label: 'WhatsApp' },
  sms: { icon: Message01Icon, label: 'SMS' },
  email: { icon: Mail01Icon, label: 'Email' },
  call: { icon: Call02Icon, label: 'Call' },
  url: { icon: Link01Icon, label: 'Link' },
};

function NodeCheck({ done, label }: { done: boolean; label: string }) {
  return done ? (
    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-slate-900 text-white" role="img" aria-label={label}>
      <Icon icon={Tick01Icon} size={10} strokeWidth={3} />
    </span>
  ) : null;
}

export function ModulesAccordion({ sections, defaultOpenId }: { sections: ModuleSection[]; defaultOpenId?: string }) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="mt-3 flex flex-col gap-2.5">
      {sections.map((s, mi) => {
        const open = openId === s.id;
        const doneCount = s.lessons.filter((l) => l.done).length + s.practice.filter((p) => p.attempted).length;
        const totalCount = s.lessons.length + s.practice.length;
        const complete = s.status === 'completed';
        const rows = Math.max(s.lessons.length, s.practice.length);

        if (!open) {
          return (
            <button
              key={s.id}
              onClick={() => setOpenId(s.id)}
              aria-expanded={false}
              className="press flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 text-left"
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white ${TILE[s.id] ?? 'bg-slate-600'}`}>
                <Icon icon={TILE_ICON[s.id] ?? BookOpen01Icon} size={19} strokeWidth={2} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-extrabold text-slate-900">Module {mi + 1}: {s.title}</span>
                <span className="block truncate text-[11px] text-slate-500">{s.subtitle}</span>
              </span>
              <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-bold text-slate-600" aria-label={`${doneCount} of ${totalCount} cleared`}>
                {doneCount}/{totalCount}
              </span>
              <Icon icon={ChevronDownIcon} size={20} strokeWidth={2.4} className="shrink-0 text-slate-400" />
            </button>
          );
        }

        return (
          <section key={s.id} aria-label={`Module ${mi + 1}: ${s.title}`} className="overflow-hidden rounded-2xl border-2 border-blue-600 bg-white">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 p-3.5 pb-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white ${TILE[s.id] ?? 'bg-slate-600'}`}>
                  <Icon icon={TILE_ICON[s.id] ?? BookOpen01Icon} size={19} strokeWidth={2} />
                </span>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-extrabold text-slate-900">Module {mi + 1}: {s.title}</h2>
                  <p className="truncate text-[11px] text-slate-500">{s.subtitle}</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold text-blue-700" aria-label={`${doneCount} of ${totalCount} cleared`}>
                  {doneCount}/{totalCount}
                </span>
                <button onClick={() => setOpenId(null)} aria-label={`Collapse Module ${mi + 1}`} className="press flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100">
                  <Icon icon={ChevronDownIcon} size={22} strokeWidth={2.4} className="rotate-180" />
                </button>
              </div>
            </div>

            <div className="p-3.5">
              <div className="relative space-y-3 pl-6">
                <div aria-hidden="true" className="absolute top-3 bottom-6 left-[7px] w-[2px] bg-slate-200" />
                {Array.from({ length: rows }).map((_, r) => {
                  const lesson = s.lessons[r];
                  const drill = s.practice[r];
                  const isNextLesson = s.nextUp?.kind === 'lesson' && s.nextUp.ref === lesson?.id;
                  const isNextDrill = s.nextUp?.kind === 'practice' && s.nextUp.ref === drill?.id;
                  return (
                    <div key={r} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute top-3 -left-6 z-10 h-3.5 w-3.5 -translate-x-[7px] rounded-[3px] ring-4 ring-white ${
                          lesson?.done && (!drill || drill.attempted) ? 'bg-teal-500' : isNextLesson || isNextDrill ? 'bg-blue-600 ring-blue-100' : 'bg-slate-300'
                        }`}
                      />
                      <div className="grid grid-cols-2 gap-2.5">
                        {lesson ? (
                          <Link
                            href={`/modules/${s.id}`}
                            aria-label={`Open lesson ${mi + 1}.${lesson.index}: ${lesson.title}`}
                            className={`press flex min-h-[78px] flex-col justify-between rounded-xl border p-3 transition ${
                              isNextLesson
                                ? 'border-blue-300 bg-blue-50/70 ring-1 ring-blue-400/40'
                                : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                            }`}
                          >
                            <div>
                              <span className={`block text-[10px] font-bold tracking-tight ${isNextLesson ? 'text-blue-600' : 'text-slate-400'}`}>
                                {mi + 1}.{lesson.index} Lesson
                              </span>
                              <span className={`mt-0.5 line-clamp-2 block text-xs leading-snug font-bold ${isNextLesson ? 'text-blue-950' : 'text-slate-800'}`}>
                                {lesson.title}
                              </span>
                            </div>
                            <div className="mt-2 flex items-center justify-between border-t border-slate-200/60 pt-1">
                              <span className={`text-[10px] ${isNextLesson ? 'font-semibold text-blue-600' : 'text-slate-400'}`}>
                                {lesson.minutes} min
                              </span>
                              {lesson.done ? (
                                <NodeCheck done label="Lesson complete" />
                              ) : isNextLesson ? (
                                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white" role="img" aria-label="Up next">
                                  <Icon icon={PlayIcon} size={10} strokeWidth={3} />
                                </span>
                              ) : null}
                            </div>
                          </Link>
                        ) : <div aria-hidden="true" />}
                        {drill ? (
                          <Link
                            href={`/practice/${drill.id}`}
                            aria-label={`Open practice drill ${drill.id}, ${drill.difficulty}`}
                            className={`press flex min-h-[78px] flex-col justify-between rounded-xl border p-3 transition ${
                              isNextDrill
                                ? 'border-blue-300 bg-blue-50/70 ring-1 ring-blue-400/40'
                                : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                            }`}
                          >
                            <div>
                              <span className="flex items-center justify-between">
                                <span className={`text-[10px] font-bold tracking-tight ${isNextDrill ? 'text-blue-600' : 'text-slate-400'}`}>
                                  {mi + 1}.{s.lessons.length + r + 1} Practice
                                </span>
                                <span className="rounded-sm bg-amber-400 px-1.5 py-px text-[9px] font-extrabold text-amber-950">
                                  {drill.difficulty.toUpperCase()}
                                </span>
                              </span>
                              <span className={`mt-0.5 line-clamp-2 block text-xs leading-snug font-bold ${isNextDrill ? 'text-blue-950' : 'text-slate-800'}`}>
                                {(CHANNEL_META[drill.channel] ?? CHANNEL_META.sms).label} drill
                              </span>
                            </div>
                            <div className="mt-2 flex items-center justify-between border-t border-slate-200/60 pt-1">
                              <span className="rounded bg-emerald-100 px-1 text-[9px] font-bold text-emerald-800">+10 XP</span>
                              {drill.attempted ? (
                                <NodeCheck done label="Attempted" />
                              ) : isNextDrill ? (
                                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white" role="img" aria-label="Up next">
                                  <Icon icon={PlayIcon} size={10} strokeWidth={3} />
                                </span>
                              ) : null}
                            </div>
                          </Link>
                        ) : <div aria-hidden="true" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <p className="flex min-w-0 items-center gap-1 text-[11px] text-slate-500">
                  <Icon icon={Alert02Icon} size={14} className="shrink-0 text-blue-600" />
                  <span className="truncate">
                    {complete ? 'Module complete — review anytime' : s.nextUp ? `Next: ${s.nextUp.label}` : `${s.estMinutes} min module`}
                  </span>
                </p>
                <Link
                  href={`/modules/${s.id}`}
                  aria-label={`Open ${s.id} module player`}
                  className="press flex shrink-0 items-center gap-1 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-blue-500"
                >
                  {complete ? 'Review' : 'Continue'} <Icon icon={ArrowRight01Icon} size={14} strokeWidth={2.6} />
                </Link>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

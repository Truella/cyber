'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft01Icon, ArrowRight01Icon, Cancel01Icon, CheckmarkCircle02Icon } from '@hugeicons/core-free-icons';
import type { CheckpointBlock as Checkpoint, Lesson } from '@/lib/content';
import { addXP } from '@/lib/xp';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Celebration } from '@/components/ui/Celebration';
import { KeyPoint, ListBody, Prose, renderInline, splitSentences } from '@/components/learn/RichText';

function localKey(lessonId: string) {
  return `phishwise:lesson:${lessonId}`;
}

function CheckpointBlock({ block }: { block: Checkpoint }) {
  const [picked, setPicked] = useState<number | null>(null);
  const correct = picked !== null && picked === block.answer;
  return (
    <div className="mt-3">
      <p className="text-[15px] font-bold leading-7 text-slate-900">{block.question}</p>
      <div className="mt-2 flex flex-col gap-2" role="group" aria-label="Checkpoint options">
        {block.options.map((o, i) => {
          const selected = picked === i;
          const revealed = picked !== null;
          return (
            <button
              key={i}
              onClick={() => setPicked(i)}
              aria-pressed={selected}
              className={`press flex min-h-[48px] items-center gap-3 rounded-xl border-2 px-3.5 py-2.5 text-left text-sm font-semibold ${
                revealed && i === block.answer
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                  : revealed && selected
                    ? 'animate-shake border-red-500 bg-red-50 text-red-900'
                    : selected
                      ? 'border-blue-700 bg-blue-50 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-800'
              }`}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-extrabold text-slate-600">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1">{o}</span>
              {revealed && i === block.answer && <Icon icon={CheckmarkCircle02Icon} size={18} strokeWidth={2.4} className="text-emerald-700" />}
              {revealed && selected && i !== block.answer && <Icon icon={Cancel01Icon} size={18} strokeWidth={2.4} className="text-red-700" />}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className={`animate-rise mt-2 rounded-xl px-3 py-2 ring-1 ring-inset ${correct ? 'bg-emerald-50 ring-emerald-200' : 'bg-amber-50 ring-amber-200'}`} role="status">
          <p className={`text-sm leading-6 ${correct ? 'text-emerald-900' : 'text-amber-900'}`}>
            <span className="font-extrabold">{correct ? 'Correct. ' : 'Not quite. '}</span>
          </p>
          <div className={`text-sm leading-6 ${correct ? 'text-emerald-900' : 'text-amber-900'}`}>
            {splitSentences(block.explanation).map((s, i) => (
              <p key={i} className={i > 0 ? 'mt-1.5' : undefined}>
                {renderInline(s, `ex${i}`)}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Player({ moduleId, lessons, nextModuleId }: { moduleId: string; lessons: Lesson[]; nextModuleId?: string | null }) {
  const [lessonIdx, setLessonIdx] = useState(0);
  const [blockIdx, setBlockIdx] = useState(0);
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [awardedXp, setAwardedXp] = useState<number | null>(null);
  const lesson = lessons[lessonIdx] ?? null;

  const lessonId = lesson?.id;
  const blockCount = lesson?.blocks.length ?? 0;
  useEffect(() => {
    if (!lessonId) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/lesson-position?lesson_id=${lessonId}`);
        if (res.ok) {
          const data = await res.json();
          if (!cancelled && typeof data.block_index === 'number') {
            setBlockIdx(Math.min(data.block_index, blockCount - 1));
            return;
          }
        }
      } catch { /* offline fallback below */ }
      const saved = window.localStorage.getItem(localKey(lessonId));
      if (!cancelled && saved !== null) {
        const n = Number(saved);
        if (Number.isInteger(n) && n >= 0) setBlockIdx(Math.min(n, blockCount - 1));
      }
    })();
    return () => { cancelled = true; };
  }, [lessonId, blockCount]);

  const savePosition = useCallback((id: string, idx: number) => {
    try {
      window.localStorage.setItem(localKey(id), String(idx));
      window.dispatchEvent(new Event('phishwise:progress'));
    } catch { /* private mode */ }
    fetch('/api/lesson-position', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lesson_id: id, block_index: idx }),
    }).catch(() => {});
  }, []);

  // Mark module seen when a lesson opens
  useEffect(() => {
    fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ module_id: moduleId, status: 'in_progress' }),
    }).catch(() => {});
  }, [moduleId, lessonIdx]);

  if (!lesson) {
    return (
      <div className="py-6">
        <Link href="/modules" className="inline-flex items-center gap-1 text-sm font-bold text-blue-800">
          <Icon icon={ArrowLeft01Icon} size={17} strokeWidth={2.4} /> Modules
        </Link>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">{moduleId}</h1>
        <Card className="mt-3 p-4">
          <p className="text-sm leading-6 text-slate-600">
            Lessons for this module arrive with the assessment flow — try the practice scenarios instead.
          </p>
          <Link href="/practice" className="mt-3 block">
            <Button variant="secondary" className="w-full">Open practice</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const block = lesson.blocks[blockIdx];
  const isLastBlock = blockIdx === lesson.blocks.length - 1;
  const isLastLesson = lessonIdx === lessons.length - 1;

  function goNext() {
    if (!isLastBlock) {
      const n = blockIdx + 1;
      setBlockIdx(n);
      savePosition(lesson!.id, n);
    } else if (!isLastLesson) {
      const next = lessons[lessonIdx + 1];
      setLessonIdx(lessonIdx + 1);
      setBlockIdx(0);
      savePosition(next.id, 0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function goBack() {
    if (blockIdx > 0) {
      const n = blockIdx - 1;
      setBlockIdx(n);
      savePosition(lesson!.id, n);
    } else if (lessonIdx > 0) {
      const prev = lessons[lessonIdx - 1];
      setLessonIdx(lessonIdx - 1);
      setBlockIdx(prev.blocks.length - 1);
      savePosition(prev.id, prev.blocks.length - 1);
    }
  }

  async function markComplete() {
    setSaving(true);
    setSaveError(null);
    let repeat = false;
    try {
      repeat = window.localStorage.getItem(`phishwise:module:${moduleId}`) === 'completed';
    } catch { /* private mode */ }
    if (!repeat) {
      try {
        const res = await fetch('/api/progress');
        if (res.ok) {
          const data = await res.json();
          const rows = Array.isArray(data) ? data : (data.progress ?? data.rows ?? []);
          repeat = (Array.isArray(rows) ? rows : []).some(
            (r: { module_id?: string; status?: string }) => r.module_id === moduleId && r.status === 'completed',
          );
        }
      } catch { /* offline or signed out — fall back to device record */ }
    }
    try {
      window.localStorage.setItem(`phishwise:module:${moduleId}`, 'completed');
      window.dispatchEvent(new Event('phishwise:progress'));
    } catch { /* private mode */ }
    const award = repeat ? 5 : 20;
    addXP(award);
    setAwardedXp(award);
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ module_id: moduleId, status: 'completed' }),
      });
      if (!res.ok) {
        setSaveError('Could not save to your account (are you signed in?). Kept on this device only.');
      }
    } catch {
      setSaveError('Could not reach the server. Kept on this device only — sign in to sync it.');
    } finally {
      setSaving(false);
      setDone(true);
    }
  }

  return (
    <div className="py-6">
      <Link href="/modules" className="inline-flex items-center gap-1 text-sm font-bold text-blue-800">
        <Icon icon={ArrowLeft01Icon} size={17} strokeWidth={2.4} /> Modules
      </Link>
      <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">{lesson.title}</h1>

      <div
        className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={Math.round(((blockIdx + 1) / lesson.blocks.length) * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Progress in ${lesson.title}`}
      >
        <div
          className="h-full rounded-full bg-blue-600 transition-[width] duration-500 ease-out"
          style={{ width: `${((blockIdx + 1) / lesson.blocks.length) * 100}%` }}
        />
      </div>

      <Card key={`${lesson.id}-${blockIdx}`} className="animate-rise mt-3 p-5">
        <h2 className="text-xl font-extrabold text-slate-900">{block.heading}</h2>
        {block.type === 'checkpoint' ? (
          <CheckpointBlock key={block.question} block={block} />
        ) : block.type === 'list' ? (
          <ListBody items={block.items} style={block.style} />
        ) : block.type === 'key' ? (
          <KeyPoint text={block.text} />
        ) : (
          <Prose text={block.body} />
        )}
      </Card>

      <div className="mt-3 flex items-center justify-between">
        <Button
          variant="secondary"
          onClick={goBack}
          disabled={lessonIdx === 0 && blockIdx === 0}
          aria-label="Previous"
          className="h-12 w-12 !rounded-full !px-0"
        >
          <Icon icon={ArrowLeft01Icon} size={20} strokeWidth={2.4} />
        </Button>
        <Button
          onClick={goNext}
          disabled={isLastBlock && isLastLesson}
          aria-label={isLastBlock && !isLastLesson ? 'Next lesson' : 'Next'}
          className="h-12 w-12 !rounded-full !px-0"
        >
          <Icon icon={ArrowRight01Icon} size={20} strokeWidth={2.4} />
        </Button>
      </div>

      {(!isLastBlock || !isLastLesson) ? null : (
        <Card className="mt-3 border-emerald-200 bg-emerald-50/60 p-4 text-center">
          {done ? (
            <div>
              <Celebration pieces={30} />
              <p className="animate-pop mt-1 text-base font-extrabold text-emerald-800">
                Module complete — well done
              </p>
              {awardedXp !== null && (
                <p className="mt-1 text-sm font-bold text-emerald-700">
                  +{awardedXp} XP{awardedXp < 20 ? ' · revision bonus (already completed before)' : ''}
                </p>
              )}
              {nextModuleId ? (
                <Link href={`/modules/${nextModuleId}`} className="mt-3 block">
                  <Button className="w-full">Proceed to next module</Button>
                </Link>
              ) : (
                <Link href="/modules" className="mt-3 block">
                  <Button className="w-full">Back to modules</Button>
                </Link>
              )}
            </div>
          ) : (
            <>
              <p className="text-sm font-bold text-slate-800">Finished every part? Lock it in.</p>
              <Button onClick={markComplete} loading={saving} className="mt-2 w-full !bg-emerald-600 shadow-[0_3px_0_#065f46] hover:!bg-emerald-500">
                Mark module complete
              </Button>
              {saveError && (
                <p role="status" className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-900 ring-1 ring-inset ring-amber-200">
                  {saveError}
                </p>
              )}
            </>
          )}
        </Card>
      )}
      {lesson.sources.length > 0 && (
        <details className="mt-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
          <summary className="cursor-pointer text-sm font-extrabold text-slate-800">
            Sources & further reading ({lesson.sources.length})
          </summary>
          <ul className="mt-2 flex flex-col gap-1.5">
            {lesson.sources.map((s) => (
              <li key={s.key} className="text-sm leading-6">
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noreferrer" className="font-bold text-blue-800 underline underline-offset-2">
                    [{s.key}] {s.name}
                  </a>
                ) : (
                  <span className="font-bold text-slate-800">[{s.key}] {s.name}</span>
                )}
                <span className="block text-xs text-slate-500">Reviewed {s.reviewed}{s.note ? ` — ${s.note}` : ''}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

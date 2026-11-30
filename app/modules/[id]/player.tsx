'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { Lesson } from '@/lib/content';

function localKey(lessonId: string) {
  return `phishwise:lesson:${lessonId}`;
}

export default function Player({ moduleId, lessons }: { moduleId: string; lessons: Lesson[] }) {
  const [lessonIdx, setLessonIdx] = useState(0);
  const [blockIdx, setBlockIdx] = useState(0);
  const [done, setDone] = useState(false);
  const lesson = lessons[lessonIdx] ?? null;

  // Restore position: server API when signed in, else localStorage.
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
      } catch {
        // fall through to localStorage
      }
      const saved = window.localStorage.getItem(localKey(lessonId));
      if (!cancelled && saved !== null) {
        const n = Number(saved);
        if (Number.isInteger(n) && n >= 0) {
          setBlockIdx(Math.min(n, blockCount - 1));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [lessonId, blockCount]);

  const savePosition = useCallback(
    (lessonId: string, idx: number) => {
      window.localStorage.setItem(localKey(lessonId), String(idx));
      fetch('/api/lesson-position', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lesson_id: lessonId, block_index: idx }),
      }).catch(() => {});
    },
    []
  );

  if (!lesson) {
    return (
      <div>
        <Link href="/modules" className="text-sm font-semibold underline">
          ← Modules
        </Link>
        <h1 className="mt-2 text-2xl font-bold">{moduleId}</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Lessons for this module are coming soon. M0 and M8 are covered by the pre/post
          assessments in F7.
        </p>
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
    window.localStorage.setItem(`phishwise:module:${moduleId}`, 'completed');
    await fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ module_id: moduleId, status: 'completed' }),
    }).catch(() => {});
    setDone(true);
  }

  return (
    <div>
      <Link href="/modules" className="text-sm font-semibold underline">
        ← Modules
      </Link>
      <h1 className="mt-2 text-2xl font-bold">{moduleId}</h1>
      {lessons.length > 1 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {lessons.map((l, i) => (
            <button
              key={l.id}
              onClick={() => {
                setLessonIdx(i);
                setBlockIdx(0);
              }}
              className={`min-h-[44px] rounded-md border px-3 py-2 text-sm font-semibold ${i === lessonIdx ? 'bg-black text-white' : 'border-zinc-300'}`}
            >
              {l.title}
            </button>
          ))}
        </div>
      )}
      <div className="mt-3 rounded-lg border border-zinc-200 p-4">
        <p className="text-sm text-zinc-600">
          Lesson {lessonIdx + 1} of {lessons.length}: {lesson.title} — block {blockIdx + 1} of{' '}
          {lesson.blocks.length}
        </p>
        <h2 className="mt-2 text-xl font-bold">{block.heading}</h2>
        <p className="mt-2 text-base leading-7">{block.body}</p>
        <div className="mt-4 flex gap-2">
          <button
            onClick={goBack}
            disabled={lessonIdx === 0 && blockIdx === 0}
            className="min-h-[44px] flex-1 rounded-md border border-zinc-300 px-4 py-2 text-base font-semibold disabled:opacity-40"
          >
            Back
          </button>
          <button
            onClick={goNext}
            disabled={isLastBlock && isLastLesson}
            className="min-h-[44px] flex-1 rounded-md bg-black px-4 py-2 text-base font-semibold text-white disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
      <button
        onClick={markComplete}
        className="mt-3 min-h-[44px] w-full rounded-md border border-zinc-300 px-4 py-2 text-base font-semibold"
      >
        {done ? '✓ Marked complete' : 'Mark module complete'}
      </button>
      <p className="mt-2 text-sm text-zinc-600">
        Position saves automatically. Leave mid-lesson, sign in later, and you resume here.
      </p>
    </div>
  );
}

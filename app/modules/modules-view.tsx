'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ModulesAccordion, type ModuleSection } from './accordion';

function localModuleDone(id: string): boolean {
  try {
    return window.localStorage.getItem(`phishwise:module:${id}`) === 'completed';
  } catch {
    return false;
  }
}

function localLessonBlock(id: string): number | null {
  try {
    const v = window.localStorage.getItem(`phishwise:lesson:${id}`);
    if (v === null) return null;
    const n = Number(v);
    return Number.isInteger(n) && n >= 0 ? n : null;
  } catch {
    return null;
  }
}

function readLocalFingerprint(): string {
  try {
    const parts: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && (k.startsWith('phishwise:module:') || k.startsWith('phishwise:lesson:'))) {
        parts.push(`${k}=${window.localStorage.getItem(k)}`);
      }
    }
    return parts.sort().join(';');
  } catch {
    return '';
  }
}

function mergeLocal(initial: ModuleSection[]): ModuleSection[] {
  return initial.map((s) => {
    let status = s.status;
    if (status !== 'completed' && localModuleDone(s.id)) status = 'completed';
    const lessons = s.lessons.map((l) => {
      if (l.done) return l;
      const saved = localLessonBlock(l.id);
      return saved !== null && saved >= l.steps - 1 ? { ...l, done: true } : l;
    });
    if (status !== 'completed' && lessons.length > 0 && lessons.every((l) => l.done)) {
      status = 'completed';
    }
    const next = lessons.find((l) => !l.done);
    return {
      ...s,
      status,
      lessons,
      nextUp: next
        ? { kind: 'lesson' as const, ref: next.id, label: `${next.title} · ${next.minutes} min` }
        : null,
    };
  });
}

// Cached snapshot so getSnapshot stays referentially stable.
let cacheKey = '';
let cacheVal: ModuleSection[] | null = null;

function getMergedSnapshot(initial: ModuleSection[]): ModuleSection[] {
  const key =
    initial.map((s) => `${s.id}:${s.status}`).join(',') + '|' + readLocalFingerprint();
  if (cacheVal && key === cacheKey) return cacheVal;
  cacheKey = key;
  cacheVal = mergeLocal(initial);
  return cacheVal;
}

function subscribe(cb: () => void): () => void {
  window.addEventListener('storage', cb);
  window.addEventListener('phishwise:progress', cb);
  return () => {
    window.removeEventListener('storage', cb);
    window.removeEventListener('phishwise:progress', cb);
  };
}

export function ModulesView({ initial }: { initial: ModuleSection[] }) {
  // Server snapshot first (matches SSR HTML), then device-kept progress merges
  // in without a hydration mismatch.
  const sections = useSyncExternalStore(
    subscribe,
    () => getMergedSnapshot(initial),
    () => initial
  );

  // Best-effort sync of device-kept completions to the account (no UI state here).
  useEffect(() => {
    initial.forEach((s, i) => {
      if (sections[i]?.status === 'completed' && s.status !== 'completed') {
        fetch('/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ module_id: s.id, status: 'completed' }),
        }).catch(() => {});
      }
    });
  }, [initial, sections]);

  const total = sections.reduce((n, s) => n + s.lessons.length + s.practice.length, 0);
  const done = sections.reduce(
    (n, s) => n + s.lessons.filter((l) => l.done).length + s.practice.filter((p) => p.attempted).length,
    0
  );

  return (
    <>
      <Card className="mt-4 p-4">
        <ProgressBar value={done} max={Math.max(total, 1)} label={`${done} of ${total} steps complete`} />
      </Card>
      <ModulesAccordion
        sections={sections}
        defaultOpenId={sections.find((s) => s.status !== 'completed')?.id ?? sections[0]?.id}
      />
    </>
  );
}

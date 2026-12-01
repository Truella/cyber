import { notFound } from 'next/navigation';
import { getLessons, getModules } from '@/lib/content';
import Player from './player';

export function generateStaticParams() {
  return getModules().map((m) => ({ id: m.id }));
}

export default async function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lessons = getLessons(id);
  if (lessons.length === 0 && id !== 'M0' && id !== 'M8') {
    // M0/M8 have no lessons yet (assessments in F7); other empty modules are unknown.
    if (!getModules().some((m) => m.id === id)) notFound();
  }
  const modules = getModules();
  const idx = modules.findIndex((m) => m.id === id);
  const nextModuleId = idx >= 0 && idx < modules.length - 1 ? modules[idx + 1].id : null;
  // Sequential locking skips the assessment-only M0/M8: M1 is always open.
  const LESSON_ORDER = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7'];
  const lessonIdx = LESSON_ORDER.indexOf(id);
  const prevModuleId = lessonIdx > 0 ? LESSON_ORDER[lessonIdx - 1] : null;
  const prevModuleTitle = prevModuleId
    ? (modules.find((m) => m.id === prevModuleId)?.title ?? null)
    : null;
  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <Player key={id} moduleId={id} lessons={lessons} nextModuleId={nextModuleId} prevModuleId={prevModuleId} prevModuleTitle={prevModuleTitle} />
    </main>
  );
}

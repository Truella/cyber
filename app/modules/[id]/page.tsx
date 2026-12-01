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
  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <Player moduleId={id} lessons={lessons} nextModuleId={nextModuleId} />
    </main>
  );
}

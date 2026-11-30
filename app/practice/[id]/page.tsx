import { notFound } from 'next/navigation';
import { getScenarioPublic } from '@/lib/scenarios';
import Player from './player';

export default async function ScenarioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const scenario = getScenarioPublic(id);
  if (!scenario || scenario.form !== 'practice') notFound();
  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <Player scenario={scenario} />
    </main>
  );
}

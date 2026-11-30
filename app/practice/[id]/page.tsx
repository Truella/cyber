import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getScenarioPublic } from '@/lib/scenarios';
import { Button } from '@/components/ui/Button';
import { Card, PageHeader } from '@/components/ui/Card';

// Drills are gated for rework: known URLs render a Coming Soon notice,
// unknown ids still 404. Assessment forms (A/B) are unaffected.
export default async function ScenarioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const scenario = getScenarioPublic(id);
  if (!scenario || scenario.form !== 'practice') notFound();
  return (
    <div className="py-6">
      <PageHeader kicker="Practice" title="Drills are being reworked" lede="This drill is temporarily closed while we rebuild the practice set." />
      <Card className="mt-4 p-6 text-center">
        <p className="inline-block rounded-full bg-slate-900 px-3 py-1 text-[11px] font-extrabold tracking-wide text-white uppercase">
          Coming soon
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Lessons, the link inspector and assessments all work. Drills reopen here when ready.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link href="/modules"><Button variant="secondary" className="w-full">Lessons</Button></Link>
          <Link href="/inspect"><Button className="w-full">Inspector</Button></Link>
        </div>
      </Card>
    </div>
  );
}

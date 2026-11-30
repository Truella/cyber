import Link from 'next/link';
import { Alert02Icon, ArrowRight01Icon, Call02Icon, Camera01Icon, ScanIcon, ShieldCheckIcon } from '@hugeicons/core-free-icons';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Card, PageHeader } from '@/components/ui/Card';

const STEPS = [
  { icon: Alert02Icon, title: 'Do not engage', body: 'Do not reply, tap links, or send money, airtime or codes.' },
  { icon: Camera01Icon, title: 'Capture evidence', body: 'Screenshot the message and note the sender number or address.' },
  { icon: Call02Icon, title: 'Report where you got it', body: 'Use the in-app report option in WhatsApp, SMS, email or your bank app.' },
  { icon: ShieldCheckIcon, title: 'Warn and verify', body: 'Warn anyone who forwarded it, then verify through the official site or office.' },
];

export default function ReportPage() {
  return (
    <div className="py-6">
      <PageHeader
        kicker="Stay safe"
        title="Report a suspicious message"
        lede="Four steps. Takes two minutes, protects everyone around you."
      />
      <ol className="mt-4 flex flex-col gap-2.5">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <Card className="animate-rise flex items-start gap-3 p-4" >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Icon icon={s.icon} size={20} strokeWidth={2} />
              </span>
              <span>
                <span className="block text-xs font-bold tracking-wide text-slate-500 uppercase">Step {i + 1}</span>
                <span className="block text-base font-extrabold text-slate-900">{s.title}</span>
                <span className="mt-0.5 block text-sm leading-6 text-slate-600">{s.body}</span>
              </span>
            </Card>
          </li>
        ))}
      </ol>
      <Card className="mt-3 border-amber-200 bg-amber-50/70 p-4">
        <p className="text-sm font-bold text-amber-900">Your school&apos;s ICT contact</p>
        <p className="mt-0.5 text-sm text-amber-900">Added here once confirmed by your school.</p>
      </Card>
      <Link href="/inspect" className="mt-3 block">
        <Button className="w-full min-h-[52px]"><Icon icon={ScanIcon} size={19} strokeWidth={2.2} /> Inspect the link first <Icon icon={ArrowRight01Icon} size={17} strokeWidth={2.4} /></Button>
      </Link>
    </div>
  );
}

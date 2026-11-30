import Link from 'next/link';
import {
  ArrowRight01Icon,
  BookOpen01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  ScanIcon,
  ShieldCheckIcon,
  Target01Icon,
} from '@hugeicons/core-free-icons';
import { Icon } from '@/components/ui/Icon';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { HeroSlideshow } from '@/components/chrome/HeroSlideshow';

const STEPS = [
  {
    icon: BookOpen01Icon,
    title: 'Learn in minutes',
    body: 'Bite-size lessons on links, grants, pressure tactics and OTP scams — built from real student survey findings.',
  },
  {
    icon: Target01Icon,
    title: 'Practise for real',
    body: 'WhatsApp, SMS, email, call and link scenarios with instant explanations for every answer.',
  },
  {
    icon: ScanIcon,
    title: 'Inspect any link',
    body: 'Paste a suspicious link to reveal its real domain and the exact tricks it uses. No sign-in needed.',
  },
];

export default function Home() {
  return (
    <div className="py-6">
      <section className="relative left-1/2 flex min-h-[92svh] w-screen -translate-x-1/2 items-center overflow-hidden text-white shadow-[0_1px_2px_rgb(15_30_51/0.06)]">
        <HeroSlideshow />
        <div className="relative mx-auto w-full max-w-2xl px-4 py-16 pb-20 sm:pb-24">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-wide text-white uppercase ring-1 ring-white/30 backdrop-blur-sm">
            <Icon icon={ShieldCheckIcon} size={14} strokeWidth={2.2} />
            Anti-phishing training
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Think before you click.
          </h1>
          <p className="mt-2 max-w-md text-[15px] leading-6 text-slate-200">
            Learn to recognise phishing attempts, spot suspicious links and verify unexpected requests through short lessons and realistic scenarios.
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <Link href="/modules" className="press flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-base font-bold text-slate-900">
              Start learning
              <Icon icon={ArrowRight01Icon} size={18} strokeWidth={2.2} />
            </Link>
            <Link href="/inspect" className="press flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-base font-bold text-white ring-1 ring-white/40 backdrop-blur-sm">
              <Icon icon={ScanIcon} size={18} strokeWidth={2} />
              Check a link
            </Link>
          </div>
          <ul className="mt-5 flex flex-col gap-2 text-[13px] font-semibold text-slate-200 sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-1.5">
            <li className="inline-flex items-center gap-1.5"><Icon icon={CheckmarkCircle02Icon} size={15} strokeWidth={2.2} className="text-emerald-300" /> Free to use</li>
            <li className="inline-flex items-center gap-1.5"><Icon icon={CheckmarkCircle02Icon} size={15} strokeWidth={2.2} className="text-emerald-300" /> No sign-in required to inspect links</li>
            <li className="inline-flex items-center gap-1.5"><Icon icon={Clock01Icon} size={15} strokeWidth={2} className="text-slate-300" /> 5–10 minute lessons</li>
          </ul>
        </div>
      </section>

      <section aria-label="How it works" className="mt-4 grid gap-3 sm:grid-cols-3">
        {STEPS.map((s, i) => (
          <Card key={s.title} className="p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Icon icon={s.icon} size={21} strokeWidth={2} />
            </span>
            <p className="mt-3 text-sm font-bold text-blue-700">Step {i + 1}</p>
            <h2 className="text-base font-extrabold text-slate-900">{s.title}</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">{s.body}</p>
          </Card>
        ))}
      </section>

      <Card className="mt-3 flex items-center gap-3 p-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
          <Icon icon={Target01Icon} size={22} strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-base font-extrabold text-slate-900">Know your starting level</p>
          <p className="text-sm text-slate-600">Take the 5-question baseline check — about 5 minutes.</p>
        </div>
        <Link href="/assessment">
          <Button variant="secondary" className="min-h-[44px] text-sm whitespace-nowrap">Take pre-test</Button>
        </Link>
      </Card>
    </div>
  );
}

import Link from 'next/link';
import {
  Alert02Icon,
  ArrowRight01Icon,
  BankIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  EyeIcon,
  GiftIcon,
  Link01Icon,
  LockKeyIcon,
  ScanIcon,
  ShieldCheckIcon,
  TruckIcon,
  UserIcon,
} from '@hugeicons/core-free-icons';
import { Icon } from '@/components/ui/Icon';
import { HeroSlideshow } from '@/components/chrome/HeroSlideshow';
import { InspectorCta, InspectorDemo } from '@/components/home/InspectorDemo';

const LURES = [
  {
    icon: GiftIcon,
    tag: 'Unexpected rewards',
    preview: '“You won ₦50,000! Claim in 24 hours: bit.ly/grant-claim”',
    tell: 'A prize that demands fast action.',
  },
  {
    icon: Alert02Icon,
    tag: 'Urgent account alerts',
    preview: '“Your account will be BLOCKED in 2hrs. Re-verify now.”',
    tell: 'Pressure to stop you thinking.',
  },
  {
    icon: TruckIcon,
    tag: 'Delivery notifications',
    preview: '“Parcel held. Pay ₦2,500 clearance fee to release.”',
    tell: 'A fee for something you never ordered.',
  },
  {
    icon: UserIcon,
    tag: 'Familiar contacts',
    preview: '“It’s me — send ₦15,000 here. Don’t call, I’m in a meeting.”',
    tell: 'Urgency plus “don’t verify”.',
  },
];

const AREAS = [
  {
    icon: EyeIcon,
    title: 'Recognise phishing',
    body: 'Understand common tactics and how deceptive messages are designed.',
    href: '/modules/M1',
  },
  {
    icon: Link01Icon,
    title: 'Read suspicious links',
    body: 'Learn to inspect URLs and identify misleading domains.',
    href: '/modules/M2',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Verify before you trust',
    body: 'Know how to check unexpected requests independently.',
    href: '/modules/M3',
  },
  {
    icon: LockKeyIcon,
    title: 'Protect your accounts',
    body: 'Build better habits around passwords, 2FA and account security.',
    href: '/modules/M6',
  },
];

const JOURNEY = [
  {
    icon: ShieldCheckIcon,
    title: 'Start with the lessons',
    body: 'Work through short modules covering common phishing tactics and safer online habits.',
  },
  {
    icon: BankIcon,
    title: 'Test your judgement',
    body: 'Practise with realistic scenarios and get feedback on your decisions.',
  },
  {
    icon: CheckmarkCircle02Icon,
    title: 'Build better habits',
    body: 'Use what you have learned to approach unfamiliar messages, links and requests more carefully.',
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

      <section aria-labelledby="problem-heading" className="mt-10">
        <p className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">Section 02 · Awareness</p>
        <h2 id="problem-heading" className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
          A message can look familiar and still be deceptive.
        </h2>
        <p className="mt-1 max-w-md text-[15px] leading-6 text-slate-600">
          Phishing is not always an obvious email from a stranger. You need to know what to look for, not just what to avoid.
        </p>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {LURES.map((l) => (
            <li key={l.tag} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-slate-500 uppercase">
                <Icon icon={l.icon} size={16} strokeWidth={2} className="text-amber-600" /> {l.tag}
              </p>
              <p className="mt-2 rounded-xl bg-slate-100 px-3 py-2.5 text-sm leading-6 text-slate-800">{l.preview}</p>
              <p className="mt-2 text-[13px] font-semibold text-slate-600">{l.tell}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="learn-heading" className="mt-10">
        <p className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">Section 03 · The curriculum</p>
        <h2 id="learn-heading" className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
          Build the habits that keep you one step ahead.
        </h2>
        <p className="mt-1 max-w-md text-[15px] leading-6 text-slate-600">
          Short, focused lessons take you through the warning signs and the decisions that matter.
        </p>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {AREAS.map((a) => (
            <li key={a.title}>
              <Link
                href={a.href}
                className="press flex h-full flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 hover:border-blue-300"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon icon={a.icon} size={21} strokeWidth={2} />
                </span>
                <span className="text-base font-extrabold text-slate-900">{a.title}</span>
                <span className="text-sm leading-6 text-slate-600">{a.body}</span>
                <span className="mt-auto inline-flex items-center gap-1 pt-1 text-sm font-bold text-blue-800">
                  Start <Icon icon={ArrowRight01Icon} size={15} strokeWidth={2.4} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/modules" className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-blue-800">
          Explore all lessons <Icon icon={ArrowRight01Icon} size={16} strokeWidth={2.4} />
        </Link>
      </section>

      <section aria-labelledby="tool-heading" className="relative left-1/2 mt-10 w-screen -translate-x-1/2 bg-blue-700 py-10 text-white">
        <div className="mx-auto w-full max-w-2xl px-4">
          <p className="text-xs font-bold tracking-[0.12em] text-blue-200 uppercase">Section 05 · The tool</p>
          <h2 id="tool-heading" className="mt-1 text-2xl font-extrabold tracking-tight">
            Not sure about a link? Take a closer look.
          </h2>
          <p className="mt-1 max-w-md text-[15px] leading-6 text-blue-100">
            Before opening an unfamiliar link, inspect its structure. Veyra helps you understand the domain and spot suspicious patterns.
          </p>
          <div className="mt-4">
            <InspectorDemo />
          </div>
          <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <InspectorCta />
            <p className="text-xs text-blue-200">Structure only. Never visits the page or guarantees safety.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="how-heading" className="mt-10">
        <p className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">Section 06 · Getting started</p>
        <h2 id="how-heading" className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
          Learn at your own pace. Put it into practice.
        </h2>
        <ol className="mt-4 flex flex-col gap-2.5">
          {JOURNEY.map((j, i) => (
            <li key={j.title} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-extrabold text-white">
                {i + 1}
              </span>
              <span>
                <span className="flex items-center gap-1.5 text-base font-extrabold text-slate-900">
                  <Icon icon={j.icon} size={18} strokeWidth={2} className="text-blue-700" /> {j.title}
                </span>
                <span className="mt-0.5 block text-sm leading-6 text-slate-600">{j.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="cta-heading" className="mt-10 rounded-[1.5rem] border border-blue-100 bg-gradient-to-b from-blue-50 to-white p-6 text-center sm:p-8">
        <h2 id="cta-heading" className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          A safer click starts with a better decision.
        </h2>
        <p className="mx-auto mt-2 max-w-md text-[15px] leading-6 text-slate-600">
          Take a few minutes to learn what to look for. Your next suspicious message could be easier to recognise.
        </p>
        <Link href="/modules" className="press mx-auto mt-5 flex min-h-[52px] max-w-xs items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-base font-bold text-white shadow-[0_3px_0_#1e40af]">
          Start learning <Icon icon={ArrowRight01Icon} size={18} strokeWidth={2.2} />
        </Link>
        <p className="mt-3 text-[13px] font-semibold text-slate-500">Free to use · Learn at your own pace</p>
      </section>
    </div>
  );
}

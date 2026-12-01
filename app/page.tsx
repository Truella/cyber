import Link from 'next/link';
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  ScanIcon,
  ShieldCheckIcon,
} from '@hugeicons/core-free-icons';
import { Icon } from '@/components/ui/Icon';
import { HeroSlideshow } from '@/components/chrome/HeroSlideshow';

export default function Home() {
  return (
    <div className="-mb-24 sm:-mb-10">
      <section className="relative left-1/2 flex min-h-[calc(100svh-4rem-61px)] w-screen -translate-x-1/2 items-center overflow-hidden text-white shadow-[0_1px_2px_rgb(15_30_51/0.06)] sm:min-h-[calc(100svh-4rem-1px)]">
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
            <li className="inline-flex items-center gap-1.5"><Icon icon={Clock01Icon} size={15} strokeWidth={2} className="text-slate-300" /> 5–10 minute lessons</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

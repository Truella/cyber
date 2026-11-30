import Link from 'next/link';
import {
  ArrowRight01Icon,
  Call02Icon,
  Link01Icon,
  Mail01Icon,
  Message01Icon,
  Target01Icon,
} from '@hugeicons/core-free-icons';
import { getPracticeScenarios } from '@/lib/scenarios';
import { getModules } from '@/lib/content';
import { Icon } from '@/components/ui/Icon';
import { PageHeader } from '@/components/ui/Card';

const CHANNEL_META: Record<string, { icon: typeof Message01Icon; label: string }> = {
  whatsapp: { icon: Message01Icon, label: 'WhatsApp' },
  sms: { icon: Message01Icon, label: 'SMS' },
  email: { icon: Mail01Icon, label: 'Email' },
  call: { icon: Call02Icon, label: 'Call' },
  url: { icon: Link01Icon, label: 'Link' },
};

const DIFFICULTY_LABEL = ['', 'Starter', 'Tricky', 'Expert'];

export default function PracticePage() {
  const modules = getModules().filter((m) => ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7'].includes(m.id));
  return (
    <div className="py-6">
      <PageHeader
        kicker="Practice"
        title="Spot it in the wild"
        lede="Realistic messages with instant feedback. Everything here is a fictional training simulation — real units never send these exact messages."
      />
      {modules.map((m) => {
        const items = getPracticeScenarios(m.id);
        if (items.length === 0) return null;
        return (
          <section key={m.id} aria-label={`${m.id} scenarios`} className="mt-5">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <Icon icon={Target01Icon} size={18} strokeWidth={2} />
              </span>
              {m.id} · {m.title}
            </h2>
            <ul className="mt-2 flex flex-col gap-2">
              {items.map((s) => {
                const meta = CHANNEL_META[s.channel] ?? CHANNEL_META.sms;
                return (
                  <li key={s.id}>
                    <Link
                      href={`/practice/${s.id}`}
                      className="press flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[0_1px_2px_rgb(15_30_51/0.06)] hover:border-blue-300"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                        <Icon icon={meta.icon} size={20} strokeWidth={1.9} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-extrabold text-slate-900">{meta.label} scenario</span>
                        <span className="mt-0.5 block text-xs font-semibold text-slate-500">
                          {DIFFICULTY_LABEL[s.difficulty] ?? 'Practice'} · {s.id}
                        </span>
                      </span>
                      <Icon icon={ArrowRight01Icon} size={19} strokeWidth={2.4} className="shrink-0 text-slate-400" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

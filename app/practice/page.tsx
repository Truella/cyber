import {
  Call02Icon,
  Link01Icon,
  Mail01Icon,
  Message01Icon,
  Target01Icon,
} from '@hugeicons/core-free-icons';
import { getPracticeScenarios } from '@/lib/scenarios';
import { getModules } from '@/lib/content';
import { Icon } from '@/components/ui/Icon';
import { Card, PageHeader } from '@/components/ui/Card';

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
      <Card className="mt-4 border-amber-200 bg-amber-50/70 p-4">
        <p className="text-sm font-extrabold text-amber-900">Drills are being reworked</p>
        <p className="mt-0.5 text-sm leading-6 text-amber-900">
          Soon you will be able to drill realistic scenarios here — WhatsApp chats, emails,
          calls and links with instant feedback. Lessons, the inspector and assessments
          all work in the meantime.
        </p>
      </Card>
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
            <ul className="mt-2 flex flex-col gap-2" aria-label="Drills coming soon">
              {items.map((s) => {
                const meta = CHANNEL_META[s.channel] ?? CHANNEL_META.sms;
                return (
                  <li key={s.id} className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div
                      role="img"
                      aria-label={`${meta.label} drill — coming soon`}
                      className="flex items-center gap-3 p-3.5"
                    >
                      <span aria-hidden="true" className="flex items-center gap-3 blur-[3px]">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                          <Icon icon={meta.icon} size={20} strokeWidth={1.9} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-extrabold text-slate-900">{meta.label} scenario</span>
                          <span className="mt-0.5 block text-xs font-semibold text-slate-500">
                            {DIFFICULTY_LABEL[s.difficulty] ?? 'Practice'} · {s.id}
                          </span>
                        </span>
                      </span>
                      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                        <span className="rounded-full bg-slate-900/85 px-3 py-1 text-[11px] font-extrabold tracking-wide text-white uppercase">
                          Coming soon
                        </span>
                      </span>
                    </div>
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

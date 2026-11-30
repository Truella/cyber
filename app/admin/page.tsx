import { forbidden, redirect } from 'next/navigation';
import { ChartBarLineIcon, Grid02Icon, Link01Icon, Target01Icon } from '@hugeicons/core-free-icons';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { Icon } from '@/components/ui/Icon';
import { Card, PageHeader } from '@/components/ui/Card';
import AdminClient from './admin-client';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/sign-in');

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'admin') forbidden();

  const admin = createAdminClient();
  let initial: unknown = null;
  if (admin) {
    const [stats, domains, scenarios] = await Promise.all([
      admin.from('profiles').select('id', { count: 'exact', head: true }),
      admin.from('official_domains').select('id, domain, notes').order('domain'),
      admin.from('scenarios').select('id, module_id, channel, form, published').order('id').limit(200),
    ]);
    initial = {
      registrations: stats.count ?? 0,
      domains: domains.data ?? [],
      scenarios: scenarios.data ?? [],
    };
  }

  const tiles = [
    { icon: ChartBarLineIcon, label: 'Aggregate stats' },
    { icon: Link01Icon, label: 'Allowlist' },
    { icon: Target01Icon, label: 'Scenarios' },
    { icon: Grid02Icon, label: 'Content' },
  ];

  return (
    <div className="py-6">
      <PageHeader
        kicker="Restricted"
        title="Admin tools"
        lede="Aggregate statistics only — no individual answers are ever exposed here."
      />
      <div className="mt-3 grid grid-cols-4 gap-2">
        {tiles.map((t) => (
          <div key={t.label} className="flex min-h-[64px] flex-col items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-white text-slate-600">
            <Icon icon={t.icon} size={20} strokeWidth={1.9} />
            <span className="text-[11px] font-bold">{t.label}</span>
          </div>
        ))}
      </div>
      <Card className="mt-3 p-4">
        <AdminClient initial={initial} />
      </Card>
    </div>
  );
}

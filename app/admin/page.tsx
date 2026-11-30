import { forbidden, redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import AdminClient from './admin-client';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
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

  return (
    <main className="mx-auto w-full max-w-md px-4 py-6">
      <h1 className="text-2xl font-bold">Admin tools</h1>
      <p className="mt-1 text-sm text-zinc-600">
        Aggregate statistics only — no individual answers exposed.
      </p>
      <AdminClient initial={initial} />
    </main>
  );
}

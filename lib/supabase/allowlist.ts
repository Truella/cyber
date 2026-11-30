import { createClient } from '@/lib/supabase/server';
import { DEFAULT_OFFICIAL_DOMAINS } from '@/lib/inspector';
import { isSupabaseConfigured } from './env';

export async function getOfficialDomains(): Promise<string[]> {
  if (!isSupabaseConfigured()) return DEFAULT_OFFICIAL_DOMAINS;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from('official_domains').select('domain');
    if (error || !data) return DEFAULT_OFFICIAL_DOMAINS;
    const domains = data
      .map((r: { domain: string }) => r.domain?.trim().toLowerCase())
      .filter(Boolean);
    return domains.length > 0 ? domains : DEFAULT_OFFICIAL_DOMAINS;
  } catch {
    return DEFAULT_OFFICIAL_DOMAINS;
  }
}

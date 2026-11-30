import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function DELETE() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }

  // Delete profile rows owned by the user (cascades to linked rows).
  await supabase.from('profiles').delete().eq('id', user.id);

  const admin = createAdminClient();
  if (admin) {
    const { error } = await admin.auth.admin.deleteUser(user.id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  } else {
    // Without a service-role key we cannot delete the auth user server-side.
    // Profile rows are removed; client signs out to finish the flow.
    await supabase.auth.signOut();
  }

  return NextResponse.json({ ok: true });
}

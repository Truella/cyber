-- Auto-create a profile row when a user signs up.
-- Runs as the table owner (security definer), so it works even before the
-- user confirms their email and has no session yet. Sign-up passes
-- display_name via user_metadata; backfilled names fall back to 'Student'.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, consent_at)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data->>'display_name', ''), 'Student'),
    now()
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

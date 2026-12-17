create table public.cornod_scripts(
  account uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check(name ~ '^[a-zA-Z0-9_-][a-zA-Z0-9_.-]{0,59}[.]js$'),
  source text not null check(octet_length(source)<=65536),
  revision uuid not null default gen_random_uuid(),
  primary key(account,name)
);
alter table public.cornod_scripts enable row level security;
revoke all on public.cornod_scripts from public,anon,authenticated;
grant select,insert(name,source),update(source,revision),delete on public.cornod_scripts to authenticated;
create policy owner_or_approved_personal_scripts on public.cornod_scripts
for all to authenticated
using(account=(select auth.uid()) and exists(
  select 1 from public.account_approvals where user_id=(select auth.uid()) and status in ('approved','owner')
))
with check(account=(select auth.uid()) and exists(
  select 1 from public.account_approvals where user_id=(select auth.uid()) and status in ('approved','owner')
));
notify pgrst,'reload schema';
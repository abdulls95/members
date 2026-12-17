create table public.osintar_cases (
  id uuid primary key default gen_random_uuid(),
  account uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check(char_length(btrim(title)) between 1 and 100),
  entries jsonb not null default '[]' check(jsonb_typeof(entries)='array' and octet_length(entries::text)<=524288),
  version uuid not null default gen_random_uuid(),
  updated_at timestamptz not null default now()
);
create index osintar_by_owner on public.osintar_cases(account,updated_at desc);
alter table public.osintar_cases enable row level security;
revoke all on public.osintar_cases from public,anon,authenticated;
grant select,insert(title,entries),update(title,entries,version,updated_at),delete on public.osintar_cases to authenticated;
create policy personal_cases on public.osintar_cases for all to authenticated
using(account=(select auth.uid()) and exists(select from public.account_approvals where user_id=(select auth.uid()) and status in ('approved','owner')))
with check(account=(select auth.uid()) and exists(select from public.account_approvals where user_id=(select auth.uid()) and status in ('approved','owner')));
notify pgrst,'reload schema';
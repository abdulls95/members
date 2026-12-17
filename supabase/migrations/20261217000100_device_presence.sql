-- Supabase only. Requires the existing cornod_private.is_confirmed_owner() guard.
create table cornod_private.device_presence (
  sid uuid primary key references auth.sessions(id) on delete cascade,
  account uuid not null references auth.users(id) on delete cascade,
  label text not null check (char_length(label) between 1 and 32),
  seen timestamptz not null default now(),
  signal uuid, sent timestamptz, received timestamptz
);
alter table cornod_private.device_presence enable row level security;
revoke all on cornod_private.device_presence from public, anon, authenticated;
create function cornod_private.device_sync(action text, label_input text, receipt uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  me uuid := auth.uid();
  current_sid uuid := (auth.jwt()->>'session_id')::uuid;
  batch uuid;
  devices jsonb;
begin
  if not cornod_private.is_confirmed_owner() or not exists (
    select from auth.sessions where id=current_sid and user_id=me and (not_after is null or not_after>now())
  ) then raise insufficient_privilege; end if;
  perform pg_advisory_xact_lock(hashtextextended(me::text, 0));
  if action='leave' then
    delete from cornod_private.device_presence where account=me and sid=current_sid;
    return '[]'::jsonb;
  elsif action='join' then
    delete from cornod_private.device_presence where account=me and seen<now()-interval '1 hour';
    insert into cornod_private.device_presence(sid,account,label)
      values(current_sid,me,btrim(label_input))
      on conflict(sid) do update set label=excluded.label,seen=now();
  elsif action in ('poll','send') then
    update cornod_private.device_presence set seen=now(),
      received=case when receipt=signal then coalesce(received,now()) else received end
      where account=me and sid=current_sid;
    if not found then return '[]'::jsonb; end if;
    if action='send' then
      batch:=gen_random_uuid();
      update cornod_private.device_presence set signal=batch,sent=now(),received=null
        where account=me and sid<>current_sid and seen>now()-interval '20 seconds';
    end if;
  else raise invalid_parameter_value; end if;
  select jsonb_agg(jsonb_build_object(
    'name',label,'self',sid=current_sid,'online',seen>now()-interval '20 seconds',
    'signal',case when sent>now()-interval '30 seconds' then signal end,
    'received',received is not null,'targeted',coalesce(signal=batch,false)
  ) order by (sid=current_sid) desc,label,sid) into devices
  from cornod_private.device_presence where account=me and seen>now()-interval '1 minute';
  return coalesce(devices,'[]'::jsonb);
end $$;
revoke all on function cornod_private.device_sync(text,text,uuid) from public,anon;
grant execute on function cornod_private.device_sync(text,text,uuid) to authenticated;
create function public.cornod_devices(action text,label_input text,receipt uuid)
returns jsonb language sql security invoker set search_path='' as $$
  select cornod_private.device_sync(action,label_input,receipt)
$$;
revoke all on function public.cornod_devices(text,text,uuid) from public,anon;
grant execute on function public.cornod_devices(text,text,uuid) to authenticated;
notify pgrst,'reload schema';
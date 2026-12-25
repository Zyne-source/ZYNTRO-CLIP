-- Zyntro Clip license foundation
-- Run this in the Supabase SQL Editor. Do not expose the service-role key.

create extension if not exists pgcrypto;

create table if not exists public.zyntro_licenses (
  id uuid primary key default gen_random_uuid(),
  key_hash text not null unique,
  plan text not null default 'starter',
  status text not null default 'active' check (status in ('active', 'disabled', 'revoked')),
  expires_at timestamptz,
  max_devices integer not null default 1 check (max_devices between 1 and 20),
  created_at timestamptz not null default now()
);

create table if not exists public.zyntro_license_devices (
  id uuid primary key default gen_random_uuid(),
  license_id uuid not null references public.zyntro_licenses(id) on delete cascade,
  device_id text not null,
  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  unique (license_id, device_id)
);

alter table public.zyntro_licenses enable row level security;
alter table public.zyntro_license_devices enable row level security;

-- No public policies are created. Only trusted server code using the service role
-- should access license records. The RPC is callable by the server role.
create or replace function public.activate_zyntro_license(
  p_key_hash text,
  p_device_id text
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  lic public.zyntro_licenses%rowtype;
  device_count integer;
begin
  select * into lic
  from public.zyntro_licenses
  where key_hash = p_key_hash
  for update;

  if not found then
    return jsonb_build_object('ok', false, 'code', 'invalid');
  end if;

  if lic.status <> 'active' then
    return jsonb_build_object('ok', false, 'code', 'inactive');
  end if;

  if lic.expires_at is not null and lic.expires_at <= now() then
    return jsonb_build_object('ok', false, 'code', 'expired');
  end if;

  select count(*) into device_count
  from public.zyntro_license_devices
  where license_id = lic.id;

  if not exists (
    select 1 from public.zyntro_license_devices
    where license_id = lic.id and device_id = p_device_id
  ) and device_count >= lic.max_devices then
    return jsonb_build_object('ok', false, 'code', 'device_limit');
  end if;

  insert into public.zyntro_license_devices (license_id, device_id)
  values (lic.id, p_device_id)
  on conflict (license_id, device_id)
  do update set last_seen_at = now();

  return jsonb_build_object(
    'ok', true,
    'license_id', lic.id,
    'plan', lic.plan
  );
end;
$$;

revoke all on function public.activate_zyntro_license(text, text) from public, anon, authenticated;
grant execute on function public.activate_zyntro_license(text, text) to service_role;

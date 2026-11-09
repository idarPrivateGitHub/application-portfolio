create table public.portfolio_invitations (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  code_hash text not null unique check (length(code_hash) = 64),
  expires_at timestamptz not null,
  redeemed_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.portfolio_sessions (
  token_hash text primary key check (length(token_hash) = 64),
  invitation_id uuid not null references public.portfolio_invitations(id) on delete cascade,
  expires_at timestamptz not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

create index portfolio_sessions_invitation_id_idx
  on public.portfolio_sessions(invitation_id);

create table public.portfolio_access_attempts (
  client_hash text primary key check (length(client_hash) = 64),
  window_started_at timestamptz not null,
  attempt_count integer not null check (attempt_count > 0)
);

alter table public.portfolio_invitations enable row level security;
alter table public.portfolio_sessions enable row level security;
alter table public.portfolio_access_attempts enable row level security;

revoke all on public.portfolio_invitations from anon, authenticated;
revoke all on public.portfolio_sessions from anon, authenticated;
revoke all on public.portfolio_access_attempts from anon, authenticated;
grant all on public.portfolio_invitations to service_role;
grant all on public.portfolio_sessions to service_role;
grant all on public.portfolio_access_attempts to service_role;

create or replace function public.redeem_portfolio_invitation(
  p_code_hash text,
  p_session_hash text,
  p_session_expires_at timestamptz
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  invitation_id uuid;
begin
  update public.portfolio_invitations
  set redeemed_at = pg_catalog.now()
  where code_hash = p_code_hash
    and expires_at > pg_catalog.now()
    and redeemed_at is null
    and revoked_at is null
  returning id into invitation_id;

  if invitation_id is null then
    return false;
  end if;

  insert into public.portfolio_sessions (token_hash, invitation_id, expires_at)
  values (p_session_hash, invitation_id, p_session_expires_at);

  return true;
end;
$$;

create or replace function public.validate_portfolio_session(p_session_hash text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.portfolio_sessions s
    join public.portfolio_invitations i on i.id = s.invitation_id
    where s.token_hash = p_session_hash
      and s.expires_at > pg_catalog.now()
      and s.revoked_at is null
      and i.revoked_at is null
      and i.redeemed_at is not null
  );
$$;

create or replace function public.revoke_portfolio_session(p_session_hash text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.portfolio_sessions
  set revoked_at = pg_catalog.now()
  where token_hash = p_session_hash
    and revoked_at is null;
  return found;
end;
$$;

create or replace function public.consume_portfolio_access_attempt(p_client_hash text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  permitted boolean;
begin
  insert into public.portfolio_access_attempts as attempts (
    client_hash,
    window_started_at,
    attempt_count
  )
  values (p_client_hash, pg_catalog.now(), 1)
  on conflict (client_hash) do update
  set
    attempt_count = case
      when attempts.window_started_at <= pg_catalog.now() - interval '15 minutes' then 1
      else case
        when attempts.attempt_count < 6 then attempts.attempt_count + 1
        else 6
      end
    end,
    window_started_at = case
      when attempts.window_started_at <= pg_catalog.now() - interval '15 minutes' then pg_catalog.now()
      else attempts.window_started_at
    end
  returning attempt_count <= 5 into permitted;

  return permitted;
end;
$$;

revoke all on function public.redeem_portfolio_invitation(text, text, timestamptz) from public, anon, authenticated;
revoke all on function public.validate_portfolio_session(text) from public, anon, authenticated;
revoke all on function public.revoke_portfolio_session(text) from public, anon, authenticated;
revoke all on function public.consume_portfolio_access_attempt(text) from public, anon, authenticated;
grant execute on function public.redeem_portfolio_invitation(text, text, timestamptz) to service_role;
grant execute on function public.validate_portfolio_session(text) to service_role;
grant execute on function public.revoke_portfolio_session(text) to service_role;
grant execute on function public.consume_portfolio_access_attempt(text) to service_role;

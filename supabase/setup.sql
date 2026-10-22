-- Roomize database setup. Run once in Supabase → SQL Editor → New query → Run.
-- Safe to run again: everything uses "if not exists" / "or replace".

-- 1. Profiles: one row per signed-in (non-guest) user ------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (char_length(display_name) <= 40),
  settings jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

drop policy if exists "profiles: read own" on public.profiles;
create policy "profiles: read own" on public.profiles for select using (auth.uid() = id);
drop policy if exists "profiles: insert own" on public.profiles;
create policy "profiles: insert own" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- New accounts get a profile automatically. The name comes from email sign-up or from Kakao.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(new.is_anonymous, false) then return new; end if;
  insert into public.profiles (id, display_name)
  values (new.id, left(coalesce(
    new.raw_user_meta_data ->> 'display_name',
    new.raw_user_meta_data ->> 'name',
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'nickname',
    split_part(new.email, '@', 1)), 40))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- A guest who later signs up keeps their user id; give them a profile then.
drop trigger if exists on_auth_user_upgraded on auth.users;
create trigger on_auth_user_upgraded after update of is_anonymous on auth.users
  for each row when (old.is_anonymous and not new.is_anonymous)
  execute function public.handle_new_user();

-- 2. Rooms: each user's saved rooms --------------------------------------------------------
create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null default 'current' check (char_length(name) <= 60),
  data jsonb not null,
  updated_at timestamptz not null default now(),
  unique (user_id, name)
);
alter table public.rooms enable row level security;

drop policy if exists "rooms: own rows" on public.rooms;
create policy "rooms: own rows" on public.rooms for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 3. AI usage: counted by the server only (no policies, so the web page can't read or change it)
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default current_date,
  designs int not null default 0,
  translations int not null default 0,
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;

-- Counts one AI request if the user is under their limit. Returns false when they are out.
-- p_daily: limit for today. p_lifetime: overall limit (used for guests), or null for none.
create or replace function public.use_ai(p_user uuid, p_kind text, p_daily int, p_lifetime int)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  total int;
  counted int;
begin
  if p_lifetime is not null then
    select coalesce(sum(case when p_kind = 'design' then designs else translations end), 0)
      into total from ai_usage where user_id = p_user;
    if total >= p_lifetime then return false; end if;
  end if;
  insert into ai_usage (user_id, day) values (p_user, current_date) on conflict do nothing;
  if p_kind = 'design' then
    update ai_usage set designs = designs + 1
      where user_id = p_user and day = current_date and designs < p_daily returning designs into counted;
  else
    update ai_usage set translations = translations + 1
      where user_id = p_user and day = current_date and translations < p_daily returning translations into counted;
  end if;
  return counted is not null;
end $$;

revoke all on function public.use_ai(uuid, text, int, int) from public, anon, authenticated;
grant execute on function public.use_ai(uuid, text, int, int) to service_role;
